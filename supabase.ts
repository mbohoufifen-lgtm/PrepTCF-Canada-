import { createClient, SupabaseClient } from "@supabase/supabase-js";
import { getAdminHeaders } from "../utils/accessControlHelper";

export interface SupabaseConfig {
  url: string;
  anonKey: string;
  candidateLabel?: string;
  autoSync: boolean;
}

export interface RemoteQuizRecord {
  id?: string;
  candidate_code?: string;
  candidate_label?: string;
  module: "CO" | "CE";
  series_id?: string;
  score: number;
  total: number;
  percentage: number;
  nclc_estimated?: number;
  created_at?: string;
}

export interface RemoteEvaluationRecord {
  id?: string;
  candidate_code?: string;
  candidate_label?: string;
  module: "EE" | "EO";
  task_number: number;
  task_prompt: string;
  user_submission: string;
  score_out_of_20: number;
  estimated_nclc: number;
  evaluation_json: any;
  created_at?: string;
}

const STORAGE_KEY_SUPABASE = "tcf_supabase_client_config";

let cachedClient: SupabaseClient | null = null;
let lastUsedConfigSignature = "";
let serverRuntimeCache: { url: string; anonKey: string; candidateLabel?: string; autoSync?: boolean } | null = null;

export function normalizeSupabaseUrl(rawUrl: string): string {
  let clean = String(rawUrl || "").trim();
  if (!clean) return "";
  const dashboardMatch = clean.match(/supabase\.com\/dashboard\/project\/([a-z0-9]+)/i);
  if (dashboardMatch && dashboardMatch[1]) {
    clean = `https://${dashboardMatch[1]}.supabase.co`;
  } else if (!/^https?:\/\//i.test(clean) && clean.includes(".")) {
    clean = `https://${clean}`;
  }
  return clean.replace(/\/+$/, "");
}

const DEFAULT_PUBLIC_SUPABASE_URL = "https://trllkkunohdvyegfagxa.supabase.co";
const DEFAULT_PUBLIC_SUPABASE_ANON_KEY = "sb_publishable_4Hiwg73vF2_YJagSZEDHtg_m1aImFS4";

function isPlaceholder(val: string): boolean {
  const s = String(val || "").trim().toLowerCase();
  return !s || s.includes("your-project-id") || s.includes("your-anon-public-key") || s.includes("your-service-role");
}

function isValidSupabaseKeyFormat(val: string): boolean {
  const s = String(val || "").trim();
  if (!s || isPlaceholder(s)) return false;
  if (s.startsWith("sb_publishable_") || s.startsWith("sb_secret_")) {
    return s.length >= 24;
  }
  if (s.startsWith("eyJ") && s.split(".").length === 3 && s.length >= 80) {
    return true;
  }
  return false;
}

export function getSupabaseConfig(): SupabaseConfig {
  const metaEnv = (import.meta as any).env || {};
  const rawEnvUrl = isPlaceholder(metaEnv.VITE_SUPABASE_URL || "") ? "" : metaEnv.VITE_SUPABASE_URL || "";
  const rawEnvKey = isValidSupabaseKeyFormat(metaEnv.VITE_SUPABASE_ANON_KEY || "")
    ? String(metaEnv.VITE_SUPABASE_ANON_KEY).trim()
    : "";
  const envUrl = normalizeSupabaseUrl(rawEnvUrl);
  const envKey = rawEnvKey;

  let localUrl = "";
  let localKey = "";
  let localCandidate = "";
  let localAutoSync = true;
  let explicitlyDisconnected = false;

  try {
    const raw = localStorage.getItem(STORAGE_KEY_SUPABASE);
    if (raw) {
      const parsed = JSON.parse(raw);
      explicitlyDisconnected = parsed?.disconnected === true;
      localUrl = isPlaceholder(parsed.url || "") ? "" : normalizeSupabaseUrl(parsed.url || "");
      localKey = isValidSupabaseKeyFormat(parsed.anonKey || "") ? String(parsed.anonKey || "").trim() : "";
      localCandidate = (parsed.candidateLabel || "").trim();
      localAutoSync = parsed.autoSync !== false;
    }
  } catch (err) {
    console.warn("Failed to read Supabase config from localStorage:", err);
  }

  const serverUrl = serverRuntimeCache?.url ? normalizeSupabaseUrl(serverRuntimeCache.url) : "";
  const serverKey = isValidSupabaseKeyFormat(serverRuntimeCache?.anonKey || "")
    ? String(serverRuntimeCache?.anonKey || "").trim()
    : "";

  const chosenUrl = localUrl || serverUrl || envUrl || (explicitlyDisconnected ? "" : DEFAULT_PUBLIC_SUPABASE_URL);
  let chosenKey = localKey || serverKey || envKey;
  if (!chosenKey && !explicitlyDisconnected && chosenUrl === DEFAULT_PUBLIC_SUPABASE_URL) {
    chosenKey = DEFAULT_PUBLIC_SUPABASE_ANON_KEY;
  }

  return {
    url: chosenUrl,
    anonKey: chosenKey,
    candidateLabel: localCandidate || serverRuntimeCache?.candidateLabel || "",
    autoSync: localAutoSync,
  };
}

export function saveSupabaseConfig(url: string, anonKey: string, candidateLabel?: string, autoSync = true): boolean {
  try {
    const cleanUrl = normalizeSupabaseUrl(url);
    const cleanKey = anonKey.trim();
    localStorage.setItem(
      STORAGE_KEY_SUPABASE,
      JSON.stringify({
        url: cleanUrl,
        anonKey: cleanKey,
        candidateLabel: candidateLabel?.trim() || "",
        autoSync,
        disconnected: false,
      })
    );
    cachedClient = null;
    lastUsedConfigSignature = "";
    return true;
  } catch (err) {
    console.error("Error saving Supabase config:", err);
    return false;
  }
}

export async function hydrateSupabaseConfigFromServer(): Promise<boolean> {
  try {
    const res = await fetch("/api/supabase/config?_t=" + Date.now(), {
      cache: "no-store",
      headers: { Pragma: "no-cache" },
    });
    if (!res.ok) return isSupabaseConfigured();
    const data = await res.json();
    const serverKeyValid = isValidSupabaseKeyFormat(data?.anonKey || "");
    if (data?.configured && data.url && serverKeyValid && !isPlaceholder(data.url)) {
      const cleanUrl = normalizeSupabaseUrl(data.url);
      const cleanKey = String(data.anonKey).trim();
      serverRuntimeCache = {
        url: cleanUrl,
        anonKey: cleanKey,
        candidateLabel: data.candidateLabel || "",
        autoSync: data.autoSync !== false,
      };
      // Sync local cache if empty or invalid so all tabs & components see valid config immediately
      const existing = getSupabaseConfig();
      if (!existing.url || !isValidSupabaseKeyFormat(existing.anonKey)) {
        saveSupabaseConfig(cleanUrl, cleanKey, data.candidateLabel || "", data.autoSync !== false);
      }
      cachedClient = null;
      lastUsedConfigSignature = "";
      return true;
    }

    // If Cloud Run lost ephemeral runtime config while an authenticated Admin has valid config, heal server immediately
    const adminHeaders = getAdminHeaders({ "Content-Type": "application/json" });
    const localCfg = getSupabaseConfig();
    if ("X-Admin-Pin" in adminHeaders && localCfg.url && isValidSupabaseKeyFormat(localCfg.anonKey)) {
      await fetch("/api/supabase/config", {
        method: "POST",
        headers: adminHeaders,
        body: JSON.stringify({
          url: localCfg.url,
          anonKey: localCfg.anonKey,
          candidateLabel: localCfg.candidateLabel || "",
          autoSync: localCfg.autoSync,
        }),
      }).catch(() => {});
    }
  } catch {
    // Offline fallback
  }
  return isSupabaseConfigured();
}

export async function saveSupabaseConfigToServer(
  url: string,
  anonKey: string,
  candidateLabel?: string,
  autoSync = true
): Promise<{ success: boolean; multiInstanceReady?: boolean; error?: string }> {
  const cleanUrl = normalizeSupabaseUrl(url);
  const cleanKey = anonKey.trim();
  saveSupabaseConfig(cleanUrl, cleanKey, candidateLabel, autoSync);
  try {
    const res = await fetch("/api/supabase/config", {
      method: "POST",
      headers: getAdminHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({ url: cleanUrl, anonKey: cleanKey, candidateLabel, autoSync }),
    });
    const data = await res.json().catch(() => null);
    if (res.ok && data?.success) {
      serverRuntimeCache = { url: cleanUrl, anonKey: cleanKey, candidateLabel, autoSync };
      return { success: true, multiInstanceReady: Boolean(data.multiInstanceReady) };
    }
    return { success: false, error: data?.error || "Impossible d'enregistrer sur le serveur Cloud Run." };
  } catch {
    return { success: false, error: "Serveur Cloud Run injoignable lors de la sauvegarde Supabase." };
  }
}

export function clearSupabaseConfig(): void {
  try {
    localStorage.removeItem(STORAGE_KEY_SUPABASE);
    serverRuntimeCache = null;
    cachedClient = null;
    lastUsedConfigSignature = "";
  } catch (err) {
    console.error("Error clearing Supabase config:", err);
  }
}

export async function clearSupabaseConfigOnServer(): Promise<void> {
  clearSupabaseConfig();
  try {
    await fetch("/api/supabase/disconnect", {
      method: "POST",
      headers: getAdminHeaders(),
    });
  } catch {
    // ignore
  }
}

export function isSupabaseConfigured(): boolean {
  const cfg = getSupabaseConfig();
  return Boolean(cfg.url && cfg.anonKey && cfg.url.startsWith("http"));
}

export function getSupabase(): SupabaseClient | null {
  const cfg = getSupabaseConfig();
  if (!cfg.url || !cfg.anonKey || !cfg.url.startsWith("http")) {
    return null;
  }

  const sig = `${cfg.url}:::${cfg.anonKey}`;
  if (cachedClient && lastUsedConfigSignature === sig) {
    return cachedClient;
  }

  try {
    cachedClient = createClient(cfg.url, cfg.anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    });
    lastUsedConfigSignature = sig;
    return cachedClient;
  } catch (err) {
    console.error("Failed to initialize Supabase client:", err);
    return null;
  }
}

export async function testSupabaseConnection(): Promise<{
  ok: boolean;
  message: string;
  details?: {
    tableMissing?: boolean;
    browserOk?: boolean;
    serverOk?: boolean;
    multiInstanceReady?: boolean;
    error?: any;
  };
}> {
  const cfg = getSupabaseConfig();
  const client = getSupabase();

  // Always check Cloud Run -> Supabase connectivity too
  let serverCheck: any = null;
  try {
    const res = await fetch("/api/supabase/test", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cfg.url && cfg.anonKey ? { url: cfg.url, anonKey: cfg.anonKey } : {}),
    });
    if (res.ok) {
      serverCheck = await res.json();
    }
  } catch {
    // ignore
  }

  if (!client) {
    return {
      ok: false,
      message:
        serverCheck?.message ||
        "Supabase n'est pas encore configuré. Renseignez l'URL du projet (https://...supabase.co) et la clé publique Anon.",
      details: { browserOk: false, serverOk: Boolean(serverCheck?.ok) },
    };
  }

  try {
    const { data, error } = await client.from("tcf_results").select("id").limit(1);

    if (error) {
      const isTableMissing =
        error.code === "PGRST205" ||
        error.code === "PGRST116" ||
        error.code === "42P01" ||
        error.message?.includes("schema cache") ||
        error.message?.includes("does not exist");

      if (isTableMissing) {
        return {
          ok: true,
          message:
            "Connexion Supabase réussie ! Votre projet est bien connecté, mais la table 'tcf_results' n'a pas encore été créée. Allez dans l'onglet 'Script SQL Tables' ci-dessus, copiez le script et exécutez-le dans Supabase SQL Editor.",
          details: {
            tableMissing: true,
            browserOk: true,
            serverOk: Boolean(serverCheck?.reachable),
          },
        };
      }

      if (serverCheck?.ok) {
        return {
          ok: true,
          message:
            "Relais Cloud Run ↔ Supabase actif ! (Le navigateur passe automatiquement par le serveur sécurisé Cloud Run pour synchroniser les données.)",
          details: {
            tableMissing: Boolean(serverCheck.tableMissing),
            browserOk: false,
            serverOk: true,
            multiInstanceReady: Boolean(serverCheck.multiInstanceReady),
          },
        };
      }

      return {
        ok: false,
        message: `Erreur Supabase (${error.code || error.message}) : Vérifiez que vos permissions et politiques RLS autorisent l'accès (exécutez le script SQL mis à jour).`,
        details: { browserOk: false, serverOk: false, error },
      };
    }

    const multiReady = Boolean(serverCheck?.multiInstanceReady);
    return {
      ok: true,
      message: multiReady
        ? "Connexion 100% active : Navigateur ↔ Cloud Run ↔ Supabase opérationnels (scores + persistance multi-instances) !"
        : `Connexion Supabase active et table 'tcf_results' prête (${data?.length ?? 0} aperçu) ! Exécutez aussi le script SQL complet si vous souhaitez la synchronisation 'app_settings' sur Cloud Run.`,
      details: {
        tableMissing: false,
        browserOk: true,
        serverOk: serverCheck ? Boolean(serverCheck.ok) : true,
        multiInstanceReady: multiReady,
      },
    };
  } catch (err: any) {
    if (serverCheck?.ok) {
      return {
        ok: true,
        message:
          "Connexion directe bloquée par le navigateur, mais le relais serveur Cloud Run ↔ Supabase est actif et fonctionnel !",
        details: {
          tableMissing: Boolean(serverCheck.tableMissing),
          browserOk: false,
          serverOk: true,
          multiInstanceReady: Boolean(serverCheck.multiInstanceReady),
        },
      };
    }
    return {
      ok: false,
      message: `Échec de connexion au serveur Supabase : ${err?.message || String(err)}`,
      details: { browserOk: false, serverOk: false, error: err },
    };
  }
}

/**
 * Synchronise an exam result (Compréhension Orale / Compréhension Écrite) to Supabase
 * with transparent Cloud Run server relay fallback.
 */
export async function syncQuizResultToSupabase(record: RemoteQuizRecord): Promise<{ success: boolean; error?: string }> {
  const payload = {
    candidate_code: (record.candidate_code || "CANDIDAT").trim().toUpperCase(),
    candidate_label: (record.candidate_label || "Session TCF").trim(),
    module: record.module,
    series_id: record.series_id || null,
    score: record.score,
    total: record.total,
    percentage: record.percentage,
    nclc_estimated: record.nclc_estimated || null,
    created_at: new Date().toISOString(),
  };

  const client = getSupabase();
  if (client) {
    try {
      const { error } = await client.from("tcf_results").insert([payload]);
      if (!error) return { success: true };
      console.warn("Direct Supabase insert warning, attempting Cloud Run relay:", error.message);
    } catch (err) {
      console.warn("Direct Supabase sync unreachable, attempting Cloud Run relay:", err);
    }
  }

  try {
    const res = await fetch("/api/supabase/results", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => null);
    if (res.ok && data?.success) return { success: true };
    return { success: false, error: data?.error || "Supabase non connecté (stockage local conservé)" };
  } catch (err: any) {
    return { success: false, error: err?.message || "Supabase non connecté (stockage local conservé)" };
  }
}

/**
 * Synchronise an AI evaluation result (Expression Écrite / Expression Orale) to Supabase
 * with transparent Cloud Run server relay fallback.
 */
export async function syncEvaluationToSupabase(
  record: RemoteEvaluationRecord
): Promise<{ success: boolean; error?: string }> {
  const payload = {
    candidate_code: (record.candidate_code || "CANDIDAT").trim().toUpperCase(),
    candidate_label: (record.candidate_label || "Session TCF").trim(),
    module: record.module,
    task_number: record.task_number,
    task_prompt: record.task_prompt,
    user_submission: record.user_submission,
    score_out_of_20: record.score_out_of_20,
    estimated_nclc: record.estimated_nclc,
    evaluation_json: record.evaluation_json,
    created_at: new Date().toISOString(),
  };

  const client = getSupabase();
  if (client) {
    try {
      const { error } = await client.from("tcf_evaluations").insert([payload]);
      if (!error) return { success: true };
      console.warn("Direct Supabase evaluation warning, attempting Cloud Run relay:", error.message);
    } catch (err) {
      console.warn("Direct Supabase evaluation unreachable, attempting Cloud Run relay:", err);
    }
  }

  try {
    const res = await fetch("/api/supabase/evaluations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => null);
    if (res.ok && data?.success) return { success: true };
    return { success: false, error: data?.error || "Supabase non connecté (stockage local conservé)" };
  } catch (err: any) {
    return { success: false, error: err?.message || "Supabase non connecté (stockage local conservé)" };
  }
}

/**
 * Fetch remote history stored in Supabase for the active candidate (case-insensitive)
 */
export async function fetchRemoteStudentHistory(candidateCode?: string): Promise<{
  results: RemoteQuizRecord[];
  evaluations: RemoteEvaluationRecord[];
}> {
  const cleanCode = candidateCode ? candidateCode.trim() : "";
  const client = getSupabase();

  if (client) {
    try {
      let qResults = client.from("tcf_results").select("*").order("created_at", { ascending: false }).limit(50);
      let qEvals = client.from("tcf_evaluations").select("*").order("created_at", { ascending: false }).limit(50);

      if (cleanCode) {
        qResults = qResults.ilike("candidate_code", cleanCode);
        qEvals = qEvals.ilike("candidate_code", cleanCode);
      }

      const [resResults, resEvals] = await Promise.all([qResults, qEvals]);
      if (!resResults.error && !resEvals.error) {
        return {
          results: resResults.data || [],
          evaluations: resEvals.data || [],
        };
      }
    } catch (err) {
      console.warn("Direct Supabase history fetch failed, attempting Cloud Run relay:", err);
    }
  }

  try {
    const qs = cleanCode ? `?candidateCode=${encodeURIComponent(cleanCode)}` : "";
    const res = await fetch(`/api/supabase/history${qs}`, { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      return {
        results: Array.isArray(data.results) ? data.results : [],
        evaluations: Array.isArray(data.evaluations) ? data.evaluations : [],
      };
    }
  } catch {
    // ignore
  }

  return { results: [], evaluations: [] };
}

export async function deleteRemoteQuizRecord(id: string): Promise<boolean> {
  if (!id) return false;
  const client = getSupabase();
  if (client) {
    try {
      const { error } = await client.from("tcf_results").delete().eq("id", id);
      if (!error) return true;
    } catch {
      // fallback to server relay
    }
  }
  try {
    const res = await fetch(`/api/supabase/results/${encodeURIComponent(id)}`, { method: "DELETE" });
    const data = await res.json().catch(() => null);
    return Boolean(res.ok && data?.success);
  } catch {
    return false;
  }
}

export async function deleteRemoteEvaluationRecord(id: string): Promise<boolean> {
  if (!id) return false;
  const client = getSupabase();
  if (client) {
    try {
      const { error } = await client.from("tcf_evaluations").delete().eq("id", id);
      if (!error) return true;
    } catch {
      // fallback to server relay
    }
  }
  try {
    const res = await fetch(`/api/supabase/evaluations/${encodeURIComponent(id)}`, { method: "DELETE" });
    const data = await res.json().catch(() => null);
    return Boolean(res.ok && data?.success);
  } catch {
    return false;
  }
}

/**
 * Returns clean SQL script to create tables in Supabase SQL editor
 */
export function getSupabaseSchemaSql(): string {
  return `-- Script SQL complet à exécuter dans l'éditeur SQL de Supabase (SQL Editor)
-- 1. Table des résultats QCM (Compréhension Orale & Compréhension Écrite)
CREATE TABLE IF NOT EXISTS public.tcf_results (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  candidate_code TEXT NOT NULL DEFAULT 'CANDIDAT',
  candidate_label TEXT DEFAULT 'Session TCF',
  module TEXT NOT NULL CHECK (module IN ('CO', 'CE')),
  series_id TEXT,
  score INTEGER NOT NULL,
  total INTEGER NOT NULL,
  percentage INTEGER NOT NULL,
  nclc_estimated INTEGER,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_tcf_results_candidate ON public.tcf_results(candidate_code, created_at DESC);

-- 2. Table des évaluations IA (Expression Écrite & Expression Orale)
CREATE TABLE IF NOT EXISTS public.tcf_evaluations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  candidate_code TEXT NOT NULL DEFAULT 'CANDIDAT',
  candidate_label TEXT DEFAULT 'Session TCF',
  module TEXT NOT NULL CHECK (module IN ('EE', 'EO')),
  task_number INTEGER NOT NULL,
  task_prompt TEXT NOT NULL,
  user_submission TEXT NOT NULL,
  score_out_of_20 NUMERIC(4, 2) NOT NULL,
  estimated_nclc INTEGER NOT NULL,
  evaluation_json JSONB,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_tcf_evaluations_candidate ON public.tcf_evaluations(candidate_code, created_at DESC);

-- 3. Table des paramètres partagés Cloud Run multi-instances
CREATE TABLE IF NOT EXISTS public.app_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- 4. Table des codes d'accès et candidats (optionnelle / synchronisation Cloud Run)
CREATE TABLE IF NOT EXISTS public.access_codes (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  username TEXT,
  password_hash TEXT,
  label TEXT,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  expires_at TIMESTAMPTZ,
  active BOOLEAN DEFAULT true NOT NULL,
  bound_device_id TEXT,
  is_premium BOOLEAN DEFAULT false NOT NULL,
  simulations_used INTEGER DEFAULT 0 NOT NULL,
  max_simulations INTEGER,
  notes TEXT
);

-- 5. Activer Row Level Security (RLS)
ALTER TABLE public.tcf_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tcf_evaluations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.app_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.access_codes ENABLE ROW LEVEL SECURITY;

-- 6. Permissions pour anon, authenticated et service_role
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON TABLE public.tcf_results TO anon, authenticated, service_role;
GRANT ALL ON TABLE public.tcf_evaluations TO anon, authenticated, service_role;
GRANT ALL ON TABLE public.app_settings TO anon, authenticated, service_role;
GRANT ALL ON TABLE public.access_codes TO anon, authenticated, service_role;

-- 7. Politiques RLS
DROP POLICY IF EXISTS "Allow public insert to tcf_results" ON public.tcf_results;
CREATE POLICY "Allow public insert to tcf_results" ON public.tcf_results FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "Allow public select from tcf_results" ON public.tcf_results;
CREATE POLICY "Allow public select from tcf_results" ON public.tcf_results FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow public delete from tcf_results" ON public.tcf_results;
CREATE POLICY "Allow public delete from tcf_results" ON public.tcf_results FOR DELETE USING (true);

DROP POLICY IF EXISTS "Allow public insert to tcf_evaluations" ON public.tcf_evaluations;
CREATE POLICY "Allow public insert to tcf_evaluations" ON public.tcf_evaluations FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "Allow public select from tcf_evaluations" ON public.tcf_evaluations;
CREATE POLICY "Allow public select from tcf_evaluations" ON public.tcf_evaluations FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow public delete from tcf_evaluations" ON public.tcf_evaluations;
CREATE POLICY "Allow public delete from tcf_evaluations" ON public.tcf_evaluations FOR DELETE USING (true);

DROP POLICY IF EXISTS "Allow select app_settings" ON public.app_settings;
CREATE POLICY "Allow select app_settings" ON public.app_settings FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow insert app_settings" ON public.app_settings;
CREATE POLICY "Allow insert app_settings" ON public.app_settings FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "Allow update app_settings" ON public.app_settings;
CREATE POLICY "Allow update app_settings" ON public.app_settings FOR UPDATE USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Allow anon read active codes" ON public.access_codes;
CREATE POLICY "Allow anon read active codes" ON public.access_codes FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow insert access_codes" ON public.access_codes;
CREATE POLICY "Allow insert access_codes" ON public.access_codes FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "Allow update access_codes" ON public.access_codes;
CREATE POLICY "Allow update access_codes" ON public.access_codes FOR UPDATE USING (true) WITH CHECK (true);

-- 8. Recharger le cache PostgREST (supprime PGRST205)
NOTIFY pgrst, 'reload schema';
`;
}
