import express from "express";
import path from "path";
import fs from "fs";
import os from "os";
import crypto from "crypto";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Modality, Type } from "@google/genai";
import { createClient, SupabaseClient } from "@supabase/supabase-js";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import {
  parseDialogueScript,
  splitDocumentAndQuestionFromFullText,
  sanitizeGeminiVoiceName,
  ParsedDialogueScript,
} from "./src/utils/dialogueScript";

dotenv.config();

const app = express();
app.disable("x-powered-by");
app.set("trust proxy", 1);
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), geolocation=(), microphone=(self)");
  if (req.path && req.path.toLowerCase().endsWith(".zip")) {
    return res.status(403).json({ error: "Accès refusé." });
  }
  const origin = req.headers.origin;
  if (origin) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  } else {
    res.setHeader("Access-Control-Allow-Origin", "*");
  }
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Requested-With, X-Admin-Pin, Pragma, Cache-Control");
  res.setHeader("Access-Control-Allow-Credentials", "true");
  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }
  if (req.url && req.url.startsWith("/api/") && req.url.length > 5) {
    const qIdx = req.url.indexOf("?");
    const pathname = qIdx === -1 ? req.url : req.url.slice(0, qIdx);
    const search = qIdx === -1 ? "" : req.url.slice(qIdx);
    if (pathname.endsWith("/")) {
      req.url = pathname.replace(/\/+$/, "") + search;
    }
  }
  next();
});
app.use(
  express.json({
    limit: "10mb",
    verify: (req: any, _res, buf) => {
      if (req.originalUrl && req.originalUrl.startsWith("/api/payments/saspay/webhook")) {
        req.rawBody = buf.toString("utf8");
      }
    },
  })
);

const CONFIG_FILE_PATH = path.join(process.cwd(), "access-config.json");
const TMP_CONFIG_FILE_PATH = path.join(os.tmpdir(), "tcf-access-config.json");
const SUPABASE_RUNTIME_FILE_PATH = path.join(process.cwd(), "supabase-runtime.json");
const TMP_SUPABASE_RUNTIME_FILE_PATH = path.join(os.tmpdir(), "tcf-supabase-runtime.json");
let memoryConfigCache: any = null;
const candidatePresenceMap = new Map<
  string,
  { lastSeenAt: number; lastUsedAt: string; lastUsedDeviceId?: string; lastUsedDeviceName?: string }
>();
let supabaseClientCache: { sig: string; client: SupabaseClient } | null = null;
let lastSupabaseHydrationAt = 0;
let supabaseSyncLoopPromise: Promise<void> | null = null;
let latestPendingSyncCfg: any = null;
const TTS_CACHE_DIR = path.join(process.cwd(), ".tts-cache");
if (!fs.existsSync(TTS_CACHE_DIR)) {
  try {
    fs.mkdirSync(TTS_CACHE_DIR, { recursive: true });
  } catch (err) {
    // ignore
  }
}

const DEFAULT_SERVER_ACCESS_CONFIG = {
  isEnabled: true,
  isLocked: true,
  masterPin: "1234",
  candidatePasscode: "TCF2026",
  allowGeneralPasscode: true,
  settingsUpdatedAt: 0,
  allowedTimeWindow: {
    enabled: false,
    startTime: "08:00",
    endTime: "20:00",
  },
  autoLockMinutes: 0,
  realExamPassCodes: [] as any[],
  deletedPassCodeIds: [] as string[],
  deletedCandidateIds: [] as string[],
  candidateAccessKeys: [
    { id: "key-1", username: "candidat1", password: "password123", code: "7890", label: "Candidat Élève 1", active: true, isPremium: true },
    { id: "key-2", username: "canada", password: "password123", code: "CANADA", label: "Session Examen 2026", active: true, isPremium: false },
    { id: "user-key-1786226749678", username: "karim", password: "password123", label: "Karim", code: "3456", active: true, isPremium: true, createdAt: "08/08/2026" },
    { id: "user-key-1786528753978", username: "juli", password: "password123", label: "Juli", code: "9186", active: true, isPremium: false, createdAt: "12/08/2026" },
  ],
};

const DEFAULT_PUBLIC_SUPABASE_URL = "https://trllkkunohdvyegfagxa.supabase.co";
const DEFAULT_PUBLIC_SUPABASE_ANON_KEY = "sb_publishable_4Hiwg73vF2_YJagSZEDHtg_m1aImFS4";

const invalidServiceRoleKeys = new Set<string>();
const invalidAnonKeys = new Set<string>();

function cleanCredentialString(val: string): string {
  return String(val || "")
    .trim()
    .replace(/^["']+|["']+$/g, "")
    .trim();
}

function normalizeSupabaseUrl(rawUrl: string): string {
  let clean = cleanCredentialString(rawUrl);
  if (!clean) return "";
  const dashboardMatch = clean.match(/supabase\.com\/dashboard\/project\/([a-z0-9]+)/i);
  if (dashboardMatch && dashboardMatch[1]) {
    clean = `https://${dashboardMatch[1]}.supabase.co`;
  } else if (!/^https?:\/\//i.test(clean) && clean.includes(".")) {
    clean = `https://${clean}`;
  }
  return clean.replace(/\/+$/, "");
}

function isPlaceholderCredential(val: string): boolean {
  const s = cleanCredentialString(val).toLowerCase();
  return (
    !s ||
    s.includes("your-project-id") ||
    s.includes("your-anon-public-key") ||
    s.includes("your-service-role-key") ||
    s === "my_app_url"
  );
}

function isValidSupabaseKeyFormat(val: string): boolean {
  const clean = cleanCredentialString(val);
  if (!clean || isPlaceholderCredential(clean)) return false;
  if (clean.startsWith("sb_publishable_") || clean.startsWith("sb_secret_")) {
    return clean.length >= 24;
  }
  if (clean.startsWith("eyJ") && clean.split(".").length === 3 && clean.length >= 80) {
    return true;
  }
  return false;
}

function isInvalidApiKeyError(err: any): boolean {
  const msg = String(err?.message || err?.error || err || "").toLowerCase();
  return msg.includes("invalid api key") || msg.includes("invalid jwt") || msg.includes("no api key found");
}

function readRuntimeSupabaseFile(): {
  url?: string;
  anonKey?: string;
  serviceRoleKey?: string;
  candidateLabel?: string;
  autoSync?: boolean;
  disconnected?: boolean;
} {
  try {
    let primary: any = null;
    let tmp: any = null;
    let pTime = 0;
    let tTime = 0;
    if (fs.existsSync(SUPABASE_RUNTIME_FILE_PATH)) {
      pTime = fs.statSync(SUPABASE_RUNTIME_FILE_PATH).mtimeMs;
      primary = JSON.parse(fs.readFileSync(SUPABASE_RUNTIME_FILE_PATH, "utf-8"));
    }
    if (fs.existsSync(TMP_SUPABASE_RUNTIME_FILE_PATH)) {
      tTime = fs.statSync(TMP_SUPABASE_RUNTIME_FILE_PATH).mtimeMs;
      tmp = JSON.parse(fs.readFileSync(TMP_SUPABASE_RUNTIME_FILE_PATH, "utf-8"));
    }
    const chosen = tmp && tTime > pTime ? tmp : primary;
    if (chosen && typeof chosen === "object") return chosen;
  } catch {
    // ignore
  }
  return {};
}

function writeRuntimeSupabaseFile(data: Record<string, any>) {
  const serialized = JSON.stringify(data, null, 2);
  try {
    fs.writeFileSync(SUPABASE_RUNTIME_FILE_PATH, serialized, "utf-8");
  } catch {
    // ignore primary error on read-only FS
  }
  try {
    fs.writeFileSync(TMP_SUPABASE_RUNTIME_FILE_PATH, serialized, "utf-8");
  } catch {
    // ignore
  }
  supabaseClientCache = null;
}

function resolveServerSupabaseCredentials(): {
  url: string;
  anonKey: string;
  serviceRoleKey: string;
  source: "env" | "runtime" | "fallback" | "none";
  candidateLabel?: string;
  autoSync: boolean;
} {
  const runtime = readRuntimeSupabaseFile();
  const envUrlRaw = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || "";
  const envAnonRaw = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY || "";
  const envServiceRaw = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

  const envUrl = isPlaceholderCredential(envUrlRaw) ? "" : normalizeSupabaseUrl(envUrlRaw);
  const envAnonCandidate = cleanCredentialString(envAnonRaw);
  const envAnon =
    isValidSupabaseKeyFormat(envAnonCandidate) && !invalidAnonKeys.has(envAnonCandidate)
      ? envAnonCandidate
      : "";
  const envServiceCandidate = cleanCredentialString(envServiceRaw);
  const envService =
    isValidSupabaseKeyFormat(envServiceCandidate) && !invalidServiceRoleKeys.has(envServiceCandidate)
      ? envServiceCandidate
      : "";

  const rtUrl = isPlaceholderCredential(runtime.url || "") ? "" : normalizeSupabaseUrl(runtime.url || "");
  const rtAnonCandidate = cleanCredentialString(runtime.anonKey || "");
  const rtAnon =
    isValidSupabaseKeyFormat(rtAnonCandidate) && !invalidAnonKeys.has(rtAnonCandidate)
      ? rtAnonCandidate
      : "";
  const rtServiceCandidate = cleanCredentialString(runtime.serviceRoleKey || "");
  const rtService =
    isValidSupabaseKeyFormat(rtServiceCandidate) && !invalidServiceRoleKeys.has(rtServiceCandidate)
      ? rtServiceCandidate
      : "";

  if (rtUrl && rtAnon && !runtime.disconnected) {
    return {
      url: rtUrl,
      anonKey: rtAnon,
      serviceRoleKey: rtService || (rtUrl === envUrl ? envService : ""),
      source: "runtime",
      candidateLabel: runtime.candidateLabel || "",
      autoSync: runtime.autoSync !== false,
    };
  }

  if (runtime.disconnected) {
    return {
      url: "",
      anonKey: "",
      serviceRoleKey: "",
      source: "none",
      autoSync: true,
    };
  }

  if (envUrl && (envAnon || envService)) {
    return {
      url: envUrl,
      anonKey: envAnon || (envUrl === DEFAULT_PUBLIC_SUPABASE_URL ? DEFAULT_PUBLIC_SUPABASE_ANON_KEY : ""),
      serviceRoleKey: envService,
      source: "env",
      candidateLabel: runtime.candidateLabel || "",
      autoSync: runtime.autoSync !== false,
    };
  }

  // Automatic fallback to verified public publishable key when env vars are empty or malformed (e.g. project ref in SUPABASE_ANON_KEY)
  if (!envUrl || envUrl === DEFAULT_PUBLIC_SUPABASE_URL) {
    return {
      url: envUrl || DEFAULT_PUBLIC_SUPABASE_URL,
      anonKey: DEFAULT_PUBLIC_SUPABASE_ANON_KEY,
      serviceRoleKey: envService,
      source: "fallback",
      candidateLabel: runtime.candidateLabel || "",
      autoSync: runtime.autoSync !== false,
    };
  }

  return {
    url: "",
    anonKey: "",
    serviceRoleKey: "",
    source: "none",
    autoSync: true,
  };
}

function getServerSupabaseClient(
  overrideCreds?: { url: string; key: string },
  preferServiceRole = true
): SupabaseClient | null {
  if (overrideCreds) {
    const cleanUrl = normalizeSupabaseUrl(overrideCreds.url);
    const cleanKey = cleanCredentialString(overrideCreds.key || "");
    if (!cleanUrl.startsWith("http") || !cleanKey) return null;
    try {
      return createClient(cleanUrl, cleanKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      });
    } catch {
      return null;
    }
  }

  const creds = resolveServerSupabaseCredentials();
  const validServiceRole =
    creds.serviceRoleKey && !invalidServiceRoleKeys.has(creds.serviceRoleKey)
      ? creds.serviceRoleKey
      : "";
  const key = preferServiceRole ? validServiceRole || creds.anonKey : creds.anonKey || validServiceRole;
  if (!creds.url || !creds.url.startsWith("http") || !key) {
    return null;
  }

  const sig = `${creds.url}:::${key}`;
  if (supabaseClientCache && supabaseClientCache.sig === sig) {
    return supabaseClientCache.client;
  }

  try {
    const client = createClient(creds.url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    supabaseClientCache = { sig, client };
    return client;
  } catch (err) {
    console.warn("Erreur d'initialisation du client Supabase serveur:", (err as any)?.message || err);
    return null;
  }
}

async function runSupabaseOpWithFallback<T = any>(
  op: (client: SupabaseClient) => PromiseLike<{ data?: T; error?: any }>
): Promise<{ data?: T; error?: any }> {
  const creds = resolveServerSupabaseCredentials();
  const primaryClient = getServerSupabaseClient(undefined, true);
  if (!primaryClient) {
    return { error: { message: "Supabase non configuré sur le serveur." } };
  }

  let res = await op(primaryClient);
  if (
    res?.error &&
    isInvalidApiKeyError(res.error) &&
    creds.serviceRoleKey &&
    !invalidServiceRoleKeys.has(creds.serviceRoleKey) &&
    creds.anonKey &&
    creds.anonKey !== creds.serviceRoleKey
  ) {
    invalidServiceRoleKeys.add(creds.serviceRoleKey);
    supabaseClientCache = null;
    const anonClient = getServerSupabaseClient(undefined, false);
    if (anonClient) {
      res = await op(anonClient);
    }
  }

  if (
    res?.error &&
    isInvalidApiKeyError(res.error) &&
    creds.anonKey &&
    creds.url === DEFAULT_PUBLIC_SUPABASE_URL &&
    creds.anonKey !== DEFAULT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    invalidAnonKeys.add(creds.anonKey);
    supabaseClientCache = null;
    const fallbackClient = getServerSupabaseClient(
      { url: DEFAULT_PUBLIC_SUPABASE_URL, key: DEFAULT_PUBLIC_SUPABASE_ANON_KEY },
      false
    );
    if (fallbackClient) {
      res = await op(fallbackClient);
    }
  }
  return res;
}

async function testSupabaseTablesOnClient(client: SupabaseClient) {
  const checkTable = async (table: string, selectCol: string) => {
    try {
      const { error } = await client.from(table).select(selectCol).limit(1);
      if (!error) return { ok: true, missing: false, rlsBlocked: false };
      const msg = String(error.message || "");
      const code = String(error.code || "");
      const missing =
        code === "PGRST205" ||
        code === "PGRST116" ||
        code === "42P01" ||
        msg.includes("schema cache") ||
        msg.includes("does not exist");
      const rlsBlocked =
        code === "42501" ||
        msg.toLowerCase().includes("permission denied") ||
        msg.toLowerCase().includes("row-level security");
      return { ok: false, missing, rlsBlocked, code, error: msg };
    } catch (err: any) {
      return { ok: false, missing: false, rlsBlocked: false, networkError: true, error: err?.message || String(err) };
    }
  };

  const [tcf_results, tcf_evaluations, app_settings, access_codes] = await Promise.all([
    checkTable("tcf_results", "id"),
    checkTable("tcf_evaluations", "id"),
    checkTable("app_settings", "key"),
    checkTable("access_codes", "id"),
  ]);

  return { tcf_results, tcf_evaluations, app_settings, access_codes };
}

async function testServerSupabaseWithFallback(explicitOverride?: { url: string; key: string }) {
  if (explicitOverride) {
    const client = getServerSupabaseClient(explicitOverride, false);
    if (!client) return null;
    const tables = await testSupabaseTablesOnClient(client);
    return { tables, serviceRoleInvalid: false };
  }

  const creds = resolveServerSupabaseCredentials();
  const client = getServerSupabaseClient(undefined, true);
  if (!client) return null;

  let tables = await testSupabaseTablesOnClient(client);
  let serviceRoleInvalid = Boolean(creds.serviceRoleKey && invalidServiceRoleKeys.has(creds.serviceRoleKey));

  if (
    isInvalidApiKeyError((tables.tcf_results as any).error) &&
    creds.serviceRoleKey &&
    !invalidServiceRoleKeys.has(creds.serviceRoleKey) &&
    creds.anonKey &&
    creds.anonKey !== creds.serviceRoleKey
  ) {
    invalidServiceRoleKeys.add(creds.serviceRoleKey);
    supabaseClientCache = null;
    serviceRoleInvalid = true;
    const anonClient = getServerSupabaseClient(undefined, false);
    if (anonClient) {
      tables = await testSupabaseTablesOnClient(anonClient);
    }
  }

  if (
    isInvalidApiKeyError((tables.tcf_results as any).error) &&
    creds.anonKey &&
    creds.url === DEFAULT_PUBLIC_SUPABASE_URL &&
    creds.anonKey !== DEFAULT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    invalidAnonKeys.add(creds.anonKey);
    supabaseClientCache = null;
    const fallbackClient = getServerSupabaseClient(
      { url: DEFAULT_PUBLIC_SUPABASE_URL, key: DEFAULT_PUBLIC_SUPABASE_ANON_KEY },
      false
    );
    if (fallbackClient) {
      tables = await testSupabaseTablesOnClient(fallbackClient);
    }
  }

  return { tables, serviceRoleInvalid };
}

function parseFrenchOrIsoDate(raw: any): string {
  if (!raw || typeof raw !== "string") return new Date().toISOString();
  const s = raw.trim();
  const frMatch = s.match(/^(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2}))?/);
  if (frMatch) {
    const [, dd, mm, yyyy, hh = "00", min = "00"] = frMatch;
    const d = new Date(`${yyyy}-${mm}-${dd}T${hh}:${min}:00.000Z`);
    if (!Number.isNaN(d.getTime())) return d.toISOString();
  }
  const parsed = new Date(s);
  return Number.isNaN(parsed.getTime()) ? new Date().toISOString() : parsed.toISOString();
}

function normalizePassHyphen(val: string): string {
  return String(val || "")
    .trim()
    .toUpperCase()
    .replace(/[\s\-–—_]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizePassAlphaNum(val: string): string {
  return String(val || "")
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "");
}

function isCandidatePremiumActive(k: any): boolean {
  if (!k || !k.isPremium) return false;
  if (k.premiumValidUntil) {
    const expiresAt = new Date(k.premiumValidUntil).getTime();
    if (!Number.isNaN(expiresAt) && expiresAt > 0 && Date.now() > expiresAt) {
      return false;
    }
  }
  return true;
}

function mergeTwoPassCodes(cur: any, incoming: any): any {
  const curUpdated = Number(cur?.updatedAt || 0);
  const incUpdated = Number(incoming?.updatedAt || 0);
  const newer = incUpdated > curUpdated ? incoming : cur;
  const curUsed = Number(cur?.usedCount || 0);
  const incUsed = Number(incoming?.usedCount || 0);
  const usedBySet = new Set<string>([
    ...(Array.isArray(cur?.usedBy) ? cur.usedBy.map((u: any) => String(u)) : []),
    ...(Array.isArray(incoming?.usedBy) ? incoming.usedBy.map((u: any) => String(u)) : []),
  ]);
  return {
    ...cur,
    ...newer,
    id: cur?.id || incoming?.id,
    code: normalizePassHyphen(String(newer?.code || cur?.code || incoming?.code)),
    usedCount: Math.max(curUsed, incUsed),
    usedBy: Array.from(usedBySet),
    lastUsedAt: incUsed > curUsed ? (incoming?.lastUsedAt || cur?.lastUsedAt) : (cur?.lastUsedAt || incoming?.lastUsedAt),
    updatedAt: Math.max(curUpdated, incUpdated),
  };
}

function mergePassCodeLists(lists: any[][], deletedIds: Set<string>): any[] {
  const byAlpha = new Map<string, any>();
  for (const list of lists) {
    if (!Array.isArray(list)) continue;
    for (const raw of list) {
      if (!raw || !raw.code) continue;
      const canonical = normalizePassHyphen(String(raw.code));
      const alpha = normalizePassAlphaNum(canonical);
      if (!alpha) continue;
      if (
        (raw.id && deletedIds.has(String(raw.id))) ||
        deletedIds.has(canonical) ||
        deletedIds.has(alpha)
      ) {
        continue;
      }
      const existing = byAlpha.get(alpha);
      if (!existing) {
        byAlpha.set(alpha, {
          ...raw,
          code: canonical,
          updatedAt: Number(raw.updatedAt || 0),
        });
      } else {
        byAlpha.set(alpha, mergeTwoPassCodes(existing, raw));
      }
    }
  }
  return Array.from(byAlpha.values());
}

function getCandidateIdentityKey(k: any): string {
  if (!k) return "";
  if (k.username && String(k.username).trim()) {
    return "u:" + String(k.username).trim().toLowerCase();
  }
  if (k.id && String(k.id).trim()) {
    return "id:" + String(k.id).trim();
  }
  if (k.code && String(k.code).trim()) {
    return "c:" + String(k.code).trim().toUpperCase();
  }
  return "";
}

function mergeTwoCandidates(cur: any, incoming: any): any {
  const curActiveTs = Number(cur?.activeUpdatedAt || cur?.statusUpdatedAt || 0);
  const incActiveTs = Number(incoming?.activeUpdatedAt || incoming?.statusUpdatedAt || 0);
  const activeWinner = incActiveTs > curActiveTs ? incoming : cur;

  const curPremTs = Number(cur?.premiumUpdatedAt || cur?.statusUpdatedAt || 0);
  const incPremTs = Number(incoming?.premiumUpdatedAt || incoming?.statusUpdatedAt || 0);
  const premWinner = incPremTs > curPremTs ? incoming : cur;

  const curUnbindTs = Number(cur?.deviceUpdatedAt || 0);
  const incUnbindTs = Number(incoming?.deviceUpdatedAt || 0);
  const devWinner = incUnbindTs > curUnbindTs ? incoming : cur;

  const redeemedSet = new Set<string>([
    ...(Array.isArray(cur?.redeemedPassCodes) ? cur.redeemedPassCodes : []),
    ...(Array.isArray(incoming?.redeemedPassCodes) ? incoming.redeemedPassCodes : []),
  ]);

  const result: any = {
    ...incoming,
    ...cur,
    id: cur?.id || incoming?.id,
    active: activeWinner?.active !== false,
    activeUpdatedAt: Math.max(curActiveTs, incActiveTs),
    isPremium: Boolean(premWinner?.isPremium),
    premiumUpdatedAt: Math.max(curPremTs, incPremTs),
    statusUpdatedAt: Math.max(
      Number(cur?.statusUpdatedAt || 0),
      Number(incoming?.statusUpdatedAt || 0),
      curActiveTs,
      incActiveTs,
      curPremTs,
      incPremTs
    ),
    lastSeenAt: Math.max(Number(cur?.lastSeenAt || 0), Number(incoming?.lastSeenAt || 0)) || undefined,
    redeemedPassCodes: Array.from(redeemedSet),
  };

  if (premWinner?.isPremium) {
    result.premiumValidUntil = premWinner.premiumValidUntil;
    result.premiumValidUntilLabel = premWinner.premiumValidUntilLabel;
    result.premiumActivatedAt = premWinner.premiumActivatedAt;
    result.lastPaymentMethod = premWinner.lastPaymentMethod;
    result.lastPaymentReference = premWinner.lastPaymentReference;
  } else {
    delete result.premiumValidUntil;
    delete result.premiumValidUntilLabel;
    delete result.premiumActivatedAt;
    delete result.lastPaymentMethod;
    delete result.lastPaymentReference;
  }

  if (curUnbindTs > 0 || incUnbindTs > 0) {
    result.deviceUpdatedAt = Math.max(curUnbindTs, incUnbindTs);
    if (devWinner.boundDeviceId) {
      result.boundDeviceId = devWinner.boundDeviceId;
      result.boundDeviceName = devWinner.boundDeviceName;
      result.boundAt = devWinner.boundAt;
    } else {
      delete result.boundDeviceId;
      delete result.boundDeviceName;
      delete result.boundAt;
    }
  } else {
    result.boundDeviceId = cur?.boundDeviceId || incoming?.boundDeviceId;
    result.boundDeviceName = cur?.boundDeviceName || incoming?.boundDeviceName;
    result.boundAt = cur?.boundAt || incoming?.boundAt;
  }

  return result;
}

function mergeCandidateLists(
  primaryLists: any[][],
  legacyFallbackList: any[],
  deletedIds: Set<string>
): any[] {
  const byKey = new Map<string, any>();
  const idToKey = new Map<string, string>();

  const isDeleted = (k: any) => {
    if (!k) return true;
    const id = k.id ? String(k.id) : "";
    const uname = k.username ? String(k.username).trim().toLowerCase() : "";
    return (id && deletedIds.has(id)) || (uname && deletedIds.has(`u:${uname}`));
  };

  const upsert = (k: any, allowOverwriteIfNoTimestamp: boolean) => {
    if (isDeleted(k)) return;
    const id = k.id ? String(k.id) : "";
    const existingMapKey =
      (id && idToKey.get(id)) ||
      getCandidateIdentityKey(k);
    if (!existingMapKey) return;
    if (id) idToKey.set(id, existingMapKey);

    const existing = byKey.get(existingMapKey);
    if (!existing) {
      byKey.set(existingMapKey, { ...k });
      return;
    }
    if (!allowOverwriteIfNoTimestamp) {
      const incTs = Number(k.statusUpdatedAt || k.activeUpdatedAt || k.premiumUpdatedAt || 0);
      if (incTs === 0) {
        // Legacy snapshot has no mutation timestamps: do NOT let it overwrite authoritative state
        return;
      }
    }
    byKey.set(existingMapKey, mergeTwoCandidates(existing, k));
  };

  for (const list of primaryLists) {
    if (!Array.isArray(list)) continue;
    for (const k of list) {
      upsert(k, true);
    }
  }
  if (Array.isArray(legacyFallbackList)) {
    for (const k of legacyFallbackList) {
      upsert(k, false);
    }
  }
  return Array.from(byKey.values());
}

async function syncAccessConfigToSupabase(cfg: any) {
  if (!cfg) return;
  latestPendingSyncCfg = cfg;

  if (supabaseSyncLoopPromise) {
    await supabaseSyncLoopPromise;
    return;
  }

  const runLoop = async () => {
    while (latestPendingSyncCfg) {
      const snapshot = latestPendingSyncCfg;
      latestPendingSyncCfg = null;
      const nowIso = new Date().toISOString();
      const nowTs = Date.now();
      const passCodes = Array.isArray(snapshot.realExamPassCodes) ? snapshot.realExamPassCodes : [];
      const deletedPassIds = Array.isArray(snapshot.deletedPassCodeIds) ? snapshot.deletedPassCodeIds : [];
      const keys = Array.isArray(snapshot.candidateAccessKeys) ? snapshot.candidateAccessKeys : [];
      const deletedCandidateIds = Array.isArray(snapshot.deletedCandidateIds) ? snapshot.deletedCandidateIds : [];

      try {
        await Promise.all([
          // 1. Dedicated Pass Codes store (immune to legacy/stale access_control_config overwrites)
          runSupabaseOpWithFallback((client) =>
            client.from("app_settings").upsert(
              {
                key: "real_exam_pass_codes",
                value: {
                  realExamPassCodes: passCodes,
                  deletedPassCodeIds: deletedPassIds,
                  updatedAt: nowTs,
                },
                updated_at: nowIso,
              },
              { onConflict: "key" }
            )
          ),
          // 2. Dedicated Candidate Accounts store (immune to legacy/stale access_control_config overwrites)
          runSupabaseOpWithFallback((client) =>
            client.from("app_settings").upsert(
              {
                key: "candidate_accounts_registry",
                value: {
                  candidateAccessKeys: keys,
                  deletedCandidateIds,
                  updatedAt: nowTs,
                },
                updated_at: nowIso,
              },
              { onConflict: "key" }
            )
          ),
          // 3. Dedicated Security Settings store
          runSupabaseOpWithFallback((client) =>
            client.from("app_settings").upsert(
              {
                key: "security_settings_config",
                value: {
                  isEnabled: snapshot.isEnabled !== false,
                  isLocked: snapshot.isLocked !== false,
                  masterPin: snapshot.masterPin || "1234",
                  candidatePasscode: snapshot.candidatePasscode || "TCF2026",
                  allowGeneralPasscode: snapshot.allowGeneralPasscode ?? true,
                  enforceSingleDevice: !!snapshot.enforceSingleDevice,
                  allowedTimeWindow: snapshot.allowedTimeWindow || DEFAULT_SERVER_ACCESS_CONFIG.allowedTimeWindow,
                  autoLockMinutes: Number(snapshot.autoLockMinutes || 0),
                  updatedAt: Number(snapshot.settingsUpdatedAt || nowTs),
                },
                updated_at: nowIso,
              },
              { onConflict: "key" }
            )
          ),
          // 4. Dedicated Payment Requests store
          runSupabaseOpWithFallback((client) =>
            client.from("app_settings").upsert(
              {
                key: "payment_requests_registry",
                value: {
                  paymentRequests: Array.isArray(snapshot.paymentRequests) ? snapshot.paymentRequests : [],
                  updatedAt: nowTs,
                },
                updated_at: nowIso,
              },
              { onConflict: "key" }
            )
          ),
          // 5. Combined access_control_config for backward compatibility
          runSupabaseOpWithFallback((client) =>
            client.from("app_settings").upsert(
              {
                key: "access_control_config",
                value: snapshot,
                updated_at: nowIso,
              },
              { onConflict: "key" }
            )
          ),
        ]);

        // Mirror all existing & new users + pass codes into public.access_codes for direct inspection in Supabase Table Editor
        const rows: any[] = [];
        const seenCodes = new Set<string>();

        for (const k of keys) {
          if (!k || !k.id) continue;
          const rawCode = String(k.code || k.username || k.id).trim().toUpperCase();
          const uniqueCode = seenCodes.has(rawCode) ? `${rawCode}-${String(k.id).slice(-4)}` : rawCode;
          seenCodes.add(uniqueCode);
          const pwHash = k.password
            ? crypto.createHash("sha256").update(String(k.password)).digest("hex")
            : null;
          const notesParts = [
            "Candidat",
            k.lastUsedAt ? `Dernière activité: ${k.lastUsedAt}` : "",
            k.boundDeviceName || k.lastUsedDeviceName ? `Appareil: ${k.boundDeviceName || k.lastUsedDeviceName}` : "",
            k.premiumValidUntilLabel ? `Premium jusqu'au ${k.premiumValidUntilLabel}` : "",
          ].filter(Boolean);

          rows.push({
            id: String(k.id),
            code: uniqueCode,
            username: k.username ? String(k.username).trim().toLowerCase() : null,
            password_hash: pwHash,
            label: String(k.label || k.username || "Candidat"),
            created_at: parseFrenchOrIsoDate(k.createdAt),
            expires_at: k.premiumValidUntil ? parseFrenchOrIsoDate(k.premiumValidUntil) : null,
            active: k.active !== false,
            bound_device_id: k.boundDeviceId || k.lastUsedDeviceId || null,
            is_premium: isCandidatePremiumActive(k),
            notes: notesParts.join(" | "),
          });
        }

        for (const p of passCodes) {
          if (!p || !p.code) continue;
          const canonical = normalizePassHyphen(String(p.code));
          if (!canonical || seenCodes.has(canonical)) continue;
          seenCodes.add(canonical);
          const passDays = Number(p.durationDays) > 0 ? Number(p.durationDays) : 30;
          const passCreatedIso = parseFrenchOrIsoDate(p.createdAt);
          const passExpiresIso = p.expiresAt
            ? p.expiresAt
            : new Date(new Date(passCreatedIso).getTime() + passDays * 24 * 60 * 60 * 1000).toISOString();
          rows.push({
            id: String(p.id || `pass-${canonical}`),
            code: canonical,
            username: null,
            password_hash: null,
            label: String(p.label || `Pass Examen ${canonical}`),
            created_at: passCreatedIso,
            expires_at: passExpiresIso,
            active: p.active !== false,
            bound_device_id: null,
            is_premium: true,
            simulations_used: Number(p.usedCount || 0),
            max_simulations: p.maxUses ? Number(p.maxUses) : null,
            notes: `Code Pass Examen Réel (valable ${passDays} jours)`,
          });
        }

        if (rows.length > 0) {
          await runSupabaseOpWithFallback((client) =>
            client.from("access_codes").upsert(rows, { onConflict: "id" })
          );
        }
      } catch {
        // Non-blocking: disk & memory remain authoritative if Supabase is offline
      }
    }
  };

  supabaseSyncLoopPromise = runLoop().finally(() => {
    supabaseSyncLoopPromise = null;
  });
  await supabaseSyncLoopPromise;
}

async function hydrateAccessConfigFromSupabase(force = false, maxAgeMs = 8000) {
  const now = Date.now();
  if (!force && now - lastSupabaseHydrationAt < maxAgeMs) return;
  lastSupabaseHydrationAt = now;

  try {
    const fetchPromise = runSupabaseOpWithFallback<any[]>((client) =>
      client
        .from("app_settings")
        .select("key, value")
        .in("key", [
          "access_control_config",
          "real_exam_pass_codes",
          "candidate_accounts_registry",
          "security_settings_config",
          "payment_requests_registry",
        ])
    );
    const timeoutPromise = new Promise<{ data: null; error: { message: string } }>((resolve) =>
      setTimeout(() => resolve({ data: null, error: { message: "timeout" } }), 2500)
    );
    const { data: rows, error } = await Promise.race([fetchPromise, timeoutPromise]);

    if (error || !Array.isArray(rows)) return;

    const byKey = new Map<string, any>();
    for (const r of rows) {
      if (r && r.key) byKey.set(String(r.key), r.value);
    }

    const remoteCfg = byKey.get("access_control_config");
    const remotePassRow = byKey.get("real_exam_pass_codes");
    const remoteCandRow = byKey.get("candidate_accounts_registry");
    const remoteSecRow = byKey.get("security_settings_config");
    const remotePayRow = byKey.get("payment_requests_registry");

    const localCfg = readServerAccessConfig();
    const localVer = Number(localCfg?.configVersion || 0);
    const remoteVer = Number(remoteCfg?.configVersion || 0);

    // Build deleted IDs sets
    const deletedPassSet = new Set<string>([
      ...(Array.isArray(localCfg?.deletedPassCodeIds) ? localCfg.deletedPassCodeIds.map(String) : []),
      ...(Array.isArray(remotePassRow?.deletedPassCodeIds) ? remotePassRow.deletedPassCodeIds.map(String) : []),
      ...(Array.isArray(remoteCfg?.deletedPassCodeIds) ? remoteCfg.deletedPassCodeIds.map(String) : []),
    ]);
    const deletedCandSet = new Set<string>([
      ...(Array.isArray(localCfg?.deletedCandidateIds) ? localCfg.deletedCandidateIds.map(String) : []),
      ...(Array.isArray(remoteCandRow?.deletedCandidateIds) ? remoteCandRow.deletedCandidateIds.map(String) : []),
      ...(Array.isArray(remoteCfg?.deletedCandidateIds) ? remoteCfg.deletedCandidateIds.map(String) : []),
    ]);

    // Determine authoritative pass codes (NEVER let legacy access_control_config wipe real_exam_pass_codes)
    const remotePassList = Array.isArray(remotePassRow?.realExamPassCodes) ? remotePassRow.realExamPassCodes : [];
    const localPassList = Array.isArray(localCfg?.realExamPassCodes) ? localCfg.realExamPassCodes : [];
    const legacyPassList = Array.isArray(remoteCfg?.realExamPassCodes) ? remoteCfg.realExamPassCodes : [];

    const preferRemotePass = Number(remotePassRow?.updatedAt || 0) >= localVer;
    const passMergeOrder = preferRemotePass
      ? [remotePassList, localPassList, legacyPassList]
      : [localPassList, remotePassList, legacyPassList];
    const mergedPassCodes = mergePassCodeLists(passMergeOrder, deletedPassSet);

    // Determine authoritative candidates (NEVER let legacy access_control_config revert active/isPremium/deletions)
    const hasAuthCandRow = remoteCandRow && Array.isArray(remoteCandRow.candidateAccessKeys);
    const remoteCandList = hasAuthCandRow ? remoteCandRow.candidateAccessKeys : [];
    const localCandList = Array.isArray(localCfg?.candidateAccessKeys) ? localCfg.candidateAccessKeys : [];
    const legacyCandList = Array.isArray(remoteCfg?.candidateAccessKeys) ? remoteCfg.candidateAccessKeys : [];

    const preferRemoteCand = Number(remoteCandRow?.updatedAt || 0) >= localVer;
    const primaryCandLists = hasAuthCandRow
      ? (preferRemoteCand ? [remoteCandList, localCandList] : [localCandList, remoteCandList])
      : (remoteVer > localVer ? [legacyCandList, localCandList] : [localCandList, legacyCandList]);
    const mergedCandidates = mergeCandidateLists(primaryCandLists, legacyCandList, deletedCandSet);

    // Determine authoritative security settings
    const localSettingsTs = Number(localCfg?.settingsUpdatedAt || 0);
    const remoteSecTs = Number(remoteSecRow?.updatedAt || 0);
    const secSource =
      remoteSecRow && remoteSecTs >= localSettingsTs
        ? remoteSecRow
        : remoteCfg && !remoteSecRow && remoteVer > localVer
        ? remoteCfg
        : localCfg;

    // Merge paymentRequests cleanly using statusUpdatedAt so newer rejections/approvals always win
    const payMap = new Map<string, any>();
    const paySources = [
      ...(Array.isArray(remotePayRow?.paymentRequests) ? remotePayRow.paymentRequests : []),
      ...(Array.isArray(remoteCfg?.paymentRequests) ? remoteCfg.paymentRequests : []),
      ...(Array.isArray(localCfg?.paymentRequests) ? localCfg.paymentRequests : []),
    ];
    for (const pr of paySources) {
      if (!pr || !pr.id) continue;
      const prev = payMap.get(pr.id);
      if (!prev) {
        payMap.set(pr.id, pr);
      } else {
        const prevTs = Number(prev.statusUpdatedAt || 0);
        const curTs = Number(pr.statusUpdatedAt || 0);
        if (curTs > prevTs) {
          payMap.set(pr.id, pr);
        } else if (curTs === prevTs) {
          const prevDone = prev.status === "approved" || prev.status === "rejected";
          const curDone = pr.status === "approved" || pr.status === "rejected";
          if (curDone && !prevDone) payMap.set(pr.id, pr);
        }
      }
    }
    const mergedPayments = Array.from(payMap.values()).slice(0, 100);

    const nextHydrated = {
      ...DEFAULT_SERVER_ACCESS_CONFIG,
      ...localCfg,
      ...(remoteCfg && typeof remoteCfg === "object" && remoteVer > localVer ? remoteCfg : {}),
      isEnabled: secSource?.isEnabled !== undefined ? !!secSource.isEnabled : localCfg.isEnabled,
      isLocked: secSource?.isLocked !== undefined ? !!secSource.isLocked : localCfg.isLocked,
      masterPin: secSource?.masterPin !== undefined ? String(secSource.masterPin) : localCfg.masterPin,
      candidatePasscode: secSource?.candidatePasscode !== undefined ? String(secSource.candidatePasscode) : localCfg.candidatePasscode,
      allowGeneralPasscode:
        secSource?.allowGeneralPasscode !== undefined ? !!secSource.allowGeneralPasscode : localCfg.allowGeneralPasscode,
      enforceSingleDevice:
        secSource?.enforceSingleDevice !== undefined ? !!secSource.enforceSingleDevice : !!localCfg.enforceSingleDevice,
      allowedTimeWindow: secSource?.allowedTimeWindow || localCfg.allowedTimeWindow,
      autoLockMinutes:
        secSource?.autoLockMinutes !== undefined ? Number(secSource.autoLockMinutes) : localCfg.autoLockMinutes,
      settingsUpdatedAt: Math.max(localSettingsTs, remoteSecTs),
      realExamPassCodes: mergedPassCodes,
      deletedPassCodeIds: Array.from(deletedPassSet).slice(-500),
      candidateAccessKeys: mergedCandidates,
      deletedCandidateIds: Array.from(deletedCandSet).slice(-500),
      paymentRequests: mergedPayments,
      configVersion: Math.max(
        localVer,
        Number(remotePassRow?.updatedAt || 0),
        Number(remoteCandRow?.updatedAt || 0),
        Number(remoteSecRow?.updatedAt || 0),
        Number(remotePayRow?.updatedAt || 0)
      ),
    };

    const changedPass =
      JSON.stringify(localCfg?.realExamPassCodes || []) !== JSON.stringify(nextHydrated.realExamPassCodes);
    const changedCand =
      JSON.stringify(localCfg?.candidateAccessKeys || []) !== JSON.stringify(nextHydrated.candidateAccessKeys);
    const changedPayments =
      JSON.stringify(localCfg?.paymentRequests || []) !== JSON.stringify(nextHydrated.paymentRequests);
    const changedSec =
      localCfg?.isEnabled !== nextHydrated.isEnabled ||
      localCfg?.isLocked !== nextHydrated.isLocked ||
      localCfg?.masterPin !== nextHydrated.masterPin ||
      localCfg?.candidatePasscode !== nextHydrated.candidatePasscode ||
      localCfg?.allowGeneralPasscode !== nextHydrated.allowGeneralPasscode ||
      Boolean(localCfg?.enforceSingleDevice) !== Boolean(nextHydrated.enforceSingleDevice);

    if (changedPass || changedCand || changedSec || changedPayments) {
      writeLocalConfigSnapshot(nextHydrated);
      broadcastAccessEvent("config:updated", sanitizeConfigWithOnlineStatus(nextHydrated));
    }

    // Seed dedicated Supabase stores if missing so future legacy writes can never pollute them
    if (!remotePassRow || !remoteCandRow || !remoteSecRow || !remotePayRow || !remoteCfg) {
      await syncAccessConfigToSupabase(nextHydrated);
    } else if (localCfg) {
      const { data: existingCodes } = await runSupabaseOpWithFallback<any[]>((client) =>
        client.from("access_codes").select("id").limit(1)
      );
      if (!existingCodes || existingCodes.length === 0) {
        await syncAccessConfigToSupabase(nextHydrated);
      }
    }
  } catch {
    // Silent fallback when offline or table missing
  }
}

const BACKUP_DIR = path.join(process.cwd(), ".backups");
const TMP_BACKUP_DIR = path.join(os.tmpdir(), "tcf-backups");
let lastAutoBackupAt = 0;

function ensureBackupDir(): string | null {
  for (const dir of [BACKUP_DIR, TMP_BACKUP_DIR]) {
    try {
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      return dir;
    } catch {
      // try fallback tmp dir
    }
  }
  return null;
}

function writeBackupSnapshot(cfg: any, reason: "auto" | "manual" | "pre-restore" = "auto"): {
  filename: string;
  createdAt: string;
  candidatesCount: number;
  passCodesCount: number;
  paymentsCount: number;
} | null {
  const now = Date.now();
  if (reason === "auto" && now - lastAutoBackupAt < 60000) {
    return null;
  }
  const dir = ensureBackupDir();
  if (!dir) return null;

  if (reason === "auto") lastAutoBackupAt = now;

  const stamp = new Date(now).toISOString().replace(/[:.]/g, "-");
  const filename = `backup-${reason}-${stamp}.json`;
  const payload = {
    meta: {
      reason,
      createdAt: new Date(now).toISOString(),
      configVersion: Number(cfg?.configVersion || 1),
      candidatesCount: Array.isArray(cfg?.candidateAccessKeys) ? cfg.candidateAccessKeys.length : 0,
      passCodesCount: Array.isArray(cfg?.realExamPassCodes) ? cfg.realExamPassCodes.length : 0,
      paymentsCount: Array.isArray(cfg?.paymentRequests) ? cfg.paymentRequests.length : 0,
    },
    accessControlConfig: cfg,
  };

  try {
    fs.writeFileSync(path.join(dir, filename), JSON.stringify(payload, null, 2), "utf-8");
    const files = fs
      .readdirSync(dir)
      .filter((f) => f.startsWith("backup-") && f.endsWith(".json"))
      .sort()
      .reverse();
    for (const stale of files.slice(12)) {
      try {
        fs.unlinkSync(path.join(dir, stale));
      } catch {
        // ignore cleanup failure
      }
    }
    return {
      filename,
      createdAt: payload.meta.createdAt,
      candidatesCount: payload.meta.candidatesCount,
      passCodesCount: payload.meta.passCodesCount,
      paymentsCount: payload.meta.paymentsCount,
    };
  } catch {
    return null;
  }
}

function listServerBackups(): Array<{
  filename: string;
  reason: string;
  createdAt: string;
  sizeBytes: number;
  candidatesCount: number;
  passCodesCount: number;
  paymentsCount: number;
}> {
  const seen = new Map<string, any>();
  for (const dir of [BACKUP_DIR, TMP_BACKUP_DIR]) {
    try {
      if (!fs.existsSync(dir)) continue;
      const files = fs
        .readdirSync(dir)
        .filter((f) => f.startsWith("backup-") && f.endsWith(".json"))
        .sort()
        .reverse()
        .slice(0, 12);
      for (const f of files) {
        if (seen.has(f)) continue;
        const full = path.join(dir, f);
        const stat = fs.statSync(full);
        const parsed = JSON.parse(fs.readFileSync(full, "utf-8"));
        seen.set(f, {
          filename: f,
          reason: parsed?.meta?.reason || "auto",
          createdAt: parsed?.meta?.createdAt || stat.mtime.toISOString(),
          sizeBytes: stat.size,
          candidatesCount: Number(parsed?.meta?.candidatesCount || 0),
          passCodesCount: Number(parsed?.meta?.passCodesCount || 0),
          paymentsCount: Number(parsed?.meta?.paymentsCount || 0),
        });
      }
    } catch {
      // ignore unreadable dir
    }
  }
  return Array.from(seen.values()).sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

function writeLocalConfigSnapshot(nextCfg: any) {
  memoryConfigCache = nextCfg;
  const serialized = JSON.stringify(nextCfg, null, 2);
  let wrotePrimary = false;
  try {
    fs.writeFileSync(CONFIG_FILE_PATH, serialized, "utf-8");
    wrotePrimary = true;
  } catch (err) {
    console.warn("Primary config write failed, using tmp fallback:", (err as any)?.message || err);
  }
  try {
    fs.writeFileSync(TMP_CONFIG_FILE_PATH, serialized, "utf-8");
  } catch (err) {
    if (!wrotePrimary) {
      console.warn("Tmp config write failed, retaining in-memory cache:", (err as any)?.message || err);
    }
  }
}

function persistServerAccessConfigRaw(cfg: any) {
  const prevVersion = Number(memoryConfigCache?.configVersion || cfg?.configVersion || 0);
  const nextCfg = {
    ...cfg,
    configVersion: Math.max(prevVersion + 1, Date.now()),
  };
  writeLocalConfigSnapshot(nextCfg);
  writeBackupSnapshot(nextCfg, "auto");
  void syncAccessConfigToSupabase(nextCfg);
  return nextCfg;
}

async function persistServerAccessConfigAsync(cfg: any) {
  const prevVersion = Number(memoryConfigCache?.configVersion || cfg?.configVersion || 0);
  const nextCfg = {
    ...cfg,
    configVersion: Math.max(prevVersion + 1, Date.now()),
  };
  writeLocalConfigSnapshot(nextCfg);
  writeBackupSnapshot(nextCfg, "auto");
  await Promise.race([
    syncAccessConfigToSupabase(nextCfg),
    new Promise<void>((resolve) => setTimeout(resolve, 4000)),
  ]);
  return nextCfg;
}

const LEGACY_PASS_CODES = [
  "PASS-TCF",
  "PREMIUM2026",
  "CANADA2026",
  "IRCC2026",
  "MEFIRE2026",
  "NOURDINE2026",
  "MOUSTAPHA2026",
  "SIMULATION2026",
  "TCFPRO",
];

function userHasRedeemedPassCode(userKey: any, canonicalCode: string): boolean {
  if (!userKey || !canonicalCode) return false;
  const targetAlpha = normalizePassAlphaNum(canonicalCode);
  if (!targetAlpha) return false;
  if (Array.isArray(userKey.redeemedPassCodes)) {
    if (userKey.redeemedPassCodes.some((c: string) => normalizePassAlphaNum(c) === targetAlpha)) {
      return true;
    }
  }
  if (userKey.lastPaymentMethod && String(userKey.lastPaymentMethod).startsWith("code_")) {
    const pmCode = String(userKey.lastPaymentMethod).slice(5);
    if (normalizePassAlphaNum(pmCode) === targetAlpha) return true;
  }
  if (userKey.code && normalizePassAlphaNum(userKey.code) === targetAlpha) {
    return true;
  }
  return false;
}

function resolvePassCodeEntry(config: any, rawCode: string, existingUserKey?: any) {
  const passCodes = Array.isArray(config?.realExamPassCodes) ? config.realExamPassCodes : [];
  const targetHyphen = normalizePassHyphen(rawCode);
  const targetAlpha = normalizePassAlphaNum(rawCode);
  if (!targetHyphen && !targetAlpha) {
    return { provided: false as const, valid: false as const };
  }

  const idx = passCodes.findIndex((p: any) => {
    if (!p || !p.code) return false;
    const pHyphen = normalizePassHyphen(p.code);
    const pAlpha = normalizePassAlphaNum(p.code);
    return (targetHyphen && pHyphen === targetHyphen) || (targetAlpha.length >= 4 && pAlpha === targetAlpha);
  });

  if (idx !== -1) {
    const pc = passCodes[idx];
    const canonicalCode = normalizePassHyphen(String(pc.code));
    if (pc.active === false) {
      return {
        provided: true as const,
        valid: false as const,
        reason: "deactivated" as const,
        canonicalCode,
        error: `Le code pass « ${canonicalCode} » a été désactivé par l'administrateur.`,
      };
    }

    const durationDays = Number(pc.durationDays) > 0 ? Number(pc.durationDays) : 30;
    let passExpiresAtMs = pc.expiresAt ? new Date(pc.expiresAt).getTime() : NaN;
    if (Number.isNaN(passExpiresAtMs) && pc.createdAt) {
      const createdMs = new Date(parseFrenchOrIsoDate(pc.createdAt)).getTime();
      if (!Number.isNaN(createdMs) && createdMs > 0) {
        passExpiresAtMs = createdMs + durationDays * 24 * 60 * 60 * 1000;
      }
    }
    if (!Number.isNaN(passExpiresAtMs) && passExpiresAtMs > 0 && Date.now() > passExpiresAtMs) {
      return {
        provided: true as const,
        valid: false as const,
        reason: "expired" as const,
        canonicalCode,
        error: `Le code pass « ${canonicalCode} » a expiré (validité de ${durationDays} jours dépassée). Demandez un nouveau code pass à l'administrateur.`,
      };
    }

    const alreadyRedeemedByUser = userHasRedeemedPassCode(existingUserKey, canonicalCode);
    const maxUses = Number(pc.maxUses || 0);
    const usedCount = Number(pc.usedCount || 0);

    if (!alreadyRedeemedByUser && maxUses > 0 && usedCount >= maxUses) {
      return {
        provided: true as const,
        valid: false as const,
        reason: "exhausted" as const,
        canonicalCode,
        idx,
        error: `Le code pass « ${canonicalCode} » a déjà atteint sa limite d'utilisations (${usedCount}/${maxUses}).`,
      };
    }

    return {
      provided: true as const,
      valid: true as const,
      idx,
      pc,
      canonicalCode,
      durationDays,
      alreadyRedeemedByUser,
      isLegacy: false,
    };
  }

  const matchedLegacy = LEGACY_PASS_CODES.find(
    (lc) => normalizePassHyphen(lc) === targetHyphen || (targetAlpha.length >= 4 && normalizePassAlphaNum(lc) === targetAlpha)
  );
  if (matchedLegacy) {
    return {
      provided: true as const,
      valid: true as const,
      idx: -1,
      pc: null,
      canonicalCode: matchedLegacy,
      durationDays: 30,
      alreadyRedeemedByUser: userHasRedeemedPassCode(existingUserKey, matchedLegacy),
      isLegacy: true,
    };
  }

  return {
    provided: true as const,
    valid: false as const,
    reason: "invalid" as const,
    error: `Le code pass « ${targetHyphen || rawCode} » est invalide ou inexistant. Vérifiez qu'il a bien été créé et activé par l'administrateur.`,
  };
}

function readServerAccessConfig() {
  if (memoryConfigCache) {
    return memoryConfigCache;
  }
  try {
    let primaryCfg: any = null;
    let tmpCfg: any = null;
    let primaryMtime = 0;
    let tmpMtime = 0;

    if (fs.existsSync(CONFIG_FILE_PATH)) {
      primaryMtime = fs.statSync(CONFIG_FILE_PATH).mtimeMs;
      primaryCfg = JSON.parse(fs.readFileSync(CONFIG_FILE_PATH, "utf-8"));
    }
    if (fs.existsSync(TMP_CONFIG_FILE_PATH)) {
      tmpMtime = fs.statSync(TMP_CONFIG_FILE_PATH).mtimeMs;
      tmpCfg = JSON.parse(fs.readFileSync(TMP_CONFIG_FILE_PATH, "utf-8"));
    }

    const chosen = tmpCfg && tmpMtime > primaryMtime ? tmpCfg : primaryCfg;
    if (chosen) {
      const hydrated = {
        ...DEFAULT_SERVER_ACCESS_CONFIG,
        ...chosen,
        realExamPassCodes: Array.isArray(chosen.realExamPassCodes) ? chosen.realExamPassCodes : [],
        candidateAccessKeys: Array.isArray(chosen.candidateAccessKeys) ? chosen.candidateAccessKeys : [],
        configVersion: Number(chosen.configVersion || Date.now()),
      };
      memoryConfigCache = hydrated;
      return hydrated;
    }

    // First boot: initialize file to prevent data loss
    return persistServerAccessConfigRaw(DEFAULT_SERVER_ACCESS_CONFIG);
  } catch (err) {
    console.error("Error reading server access config:", err);
  }
  return DEFAULT_SERVER_ACCESS_CONFIG;
}

async function writeServerAccessConfigAsync(
  config: any,
  options?: { deletedCandidateId?: string; settingsOnly?: boolean }
) {
  try {
    const existing = readServerAccessConfig();

    // When saving general security settings from AccessControlModal, NEVER overwrite live candidates or pass codes
    if (options?.settingsOnly) {
      const settingsUpdated = {
        ...existing,
        isEnabled: config.isEnabled !== undefined ? !!config.isEnabled : existing.isEnabled,
        isLocked: config.isLocked !== undefined ? !!config.isLocked : existing.isLocked,
        masterPin: config.masterPin !== undefined ? String(config.masterPin).trim() : existing.masterPin,
        candidatePasscode: config.candidatePasscode !== undefined ? String(config.candidatePasscode).trim() : existing.candidatePasscode,
        allowGeneralPasscode:
          config.allowGeneralPasscode !== undefined ? !!config.allowGeneralPasscode : existing.allowGeneralPasscode,
        enforceSingleDevice:
          config.enforceSingleDevice !== undefined ? !!config.enforceSingleDevice : existing.enforceSingleDevice,
        allowedTimeWindow:
          config.allowedTimeWindow !== undefined ? config.allowedTimeWindow : existing.allowedTimeWindow,
        autoLockMinutes:
          config.autoLockMinutes !== undefined ? Number(config.autoLockMinutes) || 0 : existing.autoLockMinutes,
        settingsUpdatedAt: Date.now(),
      };
      return await persistServerAccessConfigAsync(settingsUpdated);
    }

    const mergedConfig = {
      ...existing,
      ...config,
      candidateAccessKeys: Array.isArray(config.candidateAccessKeys)
        ? config.candidateAccessKeys
        : existing.candidateAccessKeys || [],
      realExamPassCodes: Array.isArray(config.realExamPassCodes)
        ? config.realExamPassCodes
        : existing.realExamPassCodes || [],
      paymentRequests:
        config.paymentRequests !== undefined ? config.paymentRequests : existing.paymentRequests || [],
      deletedCandidateIds: Array.isArray(existing.deletedCandidateIds)
        ? existing.deletedCandidateIds
        : config.deletedCandidateIds || [],
      deletedPassCodeIds: Array.isArray(existing.deletedPassCodeIds)
        ? existing.deletedPassCodeIds
        : config.deletedPassCodeIds || [],
    };

    return await persistServerAccessConfigAsync(mergedConfig);
  } catch (err) {
    console.error("Error writing server access config:", err);
    return readServerAccessConfig();
  }
}

// Real-Time Server-Sent Events (SSE) Hub for instant Admin -> Candidate & Candidate -> Admin sync
const sseClients = new Map<express.Response, { isAdmin: boolean }>();

function sanitizePublicConfig(cfg: any) {
  return {
    isPublicRedacted: true,
    isEnabled: cfg?.isEnabled !== false,
    isLocked: cfg?.isLocked !== false,
    allowGeneralPasscode: cfg?.allowGeneralPasscode ?? true,
    enforceSingleDevice: !!cfg?.enforceSingleDevice,
    allowedTimeWindow: cfg?.allowedTimeWindow || DEFAULT_SERVER_ACCESS_CONFIG.allowedTimeWindow,
    autoLockMinutes: Number(cfg?.autoLockMinutes || 0),
    settingsUpdatedAt: Number(cfg?.settingsUpdatedAt || 0),
    configVersion: Number(cfg?.configVersion || 1),
    masterPin: "",
    candidatePasscode: "",
    realExamPassCodes: [],
    candidateAccessKeys: [],
    paymentRequests: [],
    deletedCandidateIds: [],
    deletedPassCodeIds: [],
  };
}

function sanitizeCandidateSelf(c: any) {
  if (!c || typeof c !== "object") return c;
  const { password: _pwd, ...rest } = c;
  return rest;
}

function sanitizeConfigWithOnlineStatus(cfg: any) {
  const now = Date.now();
  const keys = (Array.isArray(cfg.candidateAccessKeys) ? cfg.candidateAccessKeys : []).map((k: any) => {
    const pById = k?.id ? candidatePresenceMap.get(String(k.id)) : undefined;
    const pByUser = k?.username ? candidatePresenceMap.get(String(k.username).trim().toLowerCase()) : undefined;
    const p = pById || pByUser;
    const lastSeen = Math.max(Number(k?.lastSeenAt || 0), Number(p?.lastSeenAt || 0));
    return {
      ...k,
      lastSeenAt: lastSeen || k?.lastSeenAt,
      lastUsedAt: p?.lastUsedAt || k?.lastUsedAt,
      lastUsedDeviceId: p?.lastUsedDeviceId || k?.lastUsedDeviceId,
      lastUsedDeviceName: p?.lastUsedDeviceName || k?.lastUsedDeviceName,
      active: k.active !== false,
      isPremium: isCandidatePremiumActive(k),
      isOnline: Boolean(lastSeen && now - lastSeen < 90000),
    };
  });
  return {
    ...cfg,
    isPublicRedacted: false,
    configVersion: Number(cfg.configVersion || 1),
    realExamPassCodes: Array.isArray(cfg.realExamPassCodes) ? cfg.realExamPassCodes : [],
    candidateAccessKeys: keys,
  };
}

const SERVER_BOOT_VERSION = Date.now().toString(36);
let cachedBuildVersion: { value: string; checkedAt: number } | null = null;

function getLatestSrcMtimeMs(dirPath: string): number {
  let latest = 0;
  try {
    const entries = fs.readdirSync(dirPath, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name === "node_modules" || entry.name === "dist" || entry.name.startsWith(".")) continue;
      const fullPath = path.join(dirPath, entry.name);
      if (entry.isDirectory()) {
        const subLatest = getLatestSrcMtimeMs(fullPath);
        if (subLatest > latest) latest = subLatest;
      } else if (entry.isFile()) {
        const stat = fs.statSync(fullPath);
        if (stat.mtimeMs > latest) latest = stat.mtimeMs;
      }
    }
  } catch {
    // ignore
  }
  return latest;
}

function getAppBuildVersion(): string {
  const now = Date.now();
  if (cachedBuildVersion && now - cachedBuildVersion.checkedAt < 3000) {
    return cachedBuildVersion.value;
  }

  let version = SERVER_BOOT_VERSION;
  const rev = String(process.env.K_REVISION || "").trim();

  if (process.env.NODE_ENV === "production") {
    const distIndexPath = path.join(process.cwd(), "dist", "index.html");
    try {
      const content = fs.readFileSync(distIndexPath, "utf8");
      const hash = crypto.createHash("sha256").update(content).digest("hex").slice(0, 12);
      version = rev ? `${rev}-${hash}` : `prod-${hash}`;
    } catch {
      version = rev ? `${rev}-${SERVER_BOOT_VERSION}` : `prod-${SERVER_BOOT_VERSION}`;
    }
  } else {
    const srcMtime = Math.floor(getLatestSrcMtimeMs(path.join(process.cwd(), "src")));
    let indexHtmlMtime = 0;
    try {
      indexHtmlMtime = Math.floor(fs.statSync(path.join(process.cwd(), "index.html")).mtimeMs);
    } catch {
      // ignore
    }
    version = `dev-${SERVER_BOOT_VERSION}-${Math.max(srcMtime, indexHtmlMtime)}`;
  }

  cachedBuildVersion = { value: version, checkedAt: now };
  return version;
}

function broadcastAccessEvent(eventName: string, data: any) {
  const fullPayload = `event: ${eventName}\ndata: ${JSON.stringify(data)}\n\n`;
  const publicPayload =
    eventName === "config:updated"
      ? `event: config:updated\ndata: ${JSON.stringify(sanitizePublicConfig(data))}\n\n`
      : fullPayload;

  for (const [client, meta] of sseClients.entries()) {
    try {
      if (eventName === "payment:submitted" && !meta.isAdmin) {
        continue;
      }
      client.write(meta.isAdmin ? fullPayload : publicPayload);
    } catch {
      sseClients.delete(client);
    }
  }
}

function getPaymentNotificationEmail(): string {
  const raw = cleanCredentialString(process.env.PAYMENT_NOTIFICATION_EMAIL || "");
  if (raw && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw)) return raw;
  return "mbohoufifen@gmail.com";
}

function getEmailTransportConfig() {
  const recipientEmail = getPaymentNotificationEmail();
  const smtpHost = cleanCredentialString(process.env.SMTP_HOST || "") || "smtp.gmail.com";
  const smtpPortRaw = Number(cleanCredentialString(process.env.SMTP_PORT || "") || "465");
  const smtpPort = Number.isFinite(smtpPortRaw) && smtpPortRaw > 0 ? smtpPortRaw : 465;
  const smtpPass = cleanCredentialString(process.env.SMTP_PASS || "");
  const smtpUser = cleanCredentialString(process.env.SMTP_USER || "") || (smtpPass ? recipientEmail : "");
  const smtpFrom = cleanCredentialString(process.env.SMTP_FROM || "") || (smtpUser ? `"PrepTCF Canada" <${smtpUser}>` : "");
  const resendApiKey = cleanCredentialString(process.env.RESEND_API_KEY || "");
  const resendFrom = cleanCredentialString(process.env.RESEND_FROM_EMAIL || "") || "PrepTCF Canada <onboarding@resend.dev>";

  const hasSmtp = Boolean(smtpUser && smtpPass && !isPlaceholderCredential(smtpPass));
  const hasResend = Boolean(resendApiKey && !isPlaceholderCredential(resendApiKey));

  return {
    recipientEmail,
    smtpHost,
    smtpPort,
    smtpSecure: smtpPort === 465,
    smtpUser,
    smtpPass,
    smtpFrom,
    resendApiKey,
    resendFrom,
    hasSmtp,
    hasResend,
    configured: hasSmtp || hasResend,
    provider: hasSmtp ? "smtp" : hasResend ? "resend" : "none",
  };
}

function verifyAdminPinSafe(providedPin: unknown): boolean {
  const cfg = readServerAccessConfig();
  const expected = String(cfg?.masterPin || "").trim();
  const supplied = String(providedPin || "").trim();
  if (!expected || !supplied) return false;
  const a = crypto.createHash("sha256").update(expected).digest();
  const b = crypto.createHash("sha256").update(supplied).digest();
  return crypto.timingSafeEqual(a, b);
}

function isAdminAuthorized(req: express.Request): boolean {
  const providedPin = req.headers["x-admin-pin"] || req.query?.adminPin || (req.body && req.body.adminPin);
  return verifyAdminPinSafe(providedPin);
}

async function requireAdminAuth(req: express.Request, res: express.Response, next: express.NextFunction) {
  await hydrateAccessConfigFromSupabase(false);
  if (!isAdminAuthorized(req)) {
    return res.status(403).json({
      error: "Authentification administrateur requise (PIN Maître).",
    });
  }
  return next();
}

function escapeHtmlEmail(val: unknown): string {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatPaymentMethodLabel(method: string): string {
  switch (method) {
    case "mtn_momo":
      return "MTN Mobile Money (MoMo)";
    case "orange_money":
      return "Orange Money";
    case "bank_transfer":
      return "Virement Afriland First Bank";
    case "interac":
      return "Virement Interac Canada";
    case "card":
      return "Carte Bancaire Visa / Mastercard";
    default:
      return method.startsWith("code_") ? `Code Pass (${method.replace(/^code_/, "")})` : method || "Paiement";
  }
}

async function sendPaymentNotificationEmail(params: {
  paymentId: string;
  paymentMethod: string;
  amount: string;
  candidateLabel: string;
  username: string;
  senderName: string;
  senderPhone?: string;
  transactionReference: string;
  createdAt: string;
  validUntilLabel?: string;
  deviceName?: string;
  appUrl?: string;
  isTest?: boolean;
}): Promise<{ sent: boolean; provider?: string; error?: string }> {
  const cfg = getEmailTransportConfig();
  if (!cfg.configured) {
    return {
      sent: false,
      error: "Configuration SMTP_PASS ou RESEND_API_KEY requise dans les Secrets du serveur.",
    };
  }

  const methodLabel = formatPaymentMethodLabel(params.paymentMethod);
  const subjectPrefix = params.isTest ? "[TEST PrepTCF Canada]" : "[PrepTCF Canada]";
  const subject = `${subjectPrefix} Nouveau paiement ${methodLabel} (${params.amount}) — ${params.senderName}`.replace(
    /[\r\n]+/g,
    " "
  );
  const adminUrl = `${(params.appUrl || "https://ais-pre-pzzk76o2khpsb4v6aglw5h-636491547892.europe-west2.run.app").replace(/\/+$/, "")}/?admin=1`;

  const textBody = [
    params.isTest ? "=== TEST DE NOTIFICATION PAIEMENT ===" : "=== NOUVEAU PAIEMENT REÇU SUR PREPTCF CANADA ===",
    "",
    `Référence interne : ${params.paymentId}`,
    `Moyen de paiement : ${methodLabel}`,
    `Montant : ${params.amount}`,
    `Candidat : ${params.candidateLabel} (@${params.username})`,
    `Nom de l'expéditeur : ${params.senderName}`,
    params.senderPhone ? `Téléphone expéditeur : ${params.senderPhone}` : null,
    `Référence / ID transaction : ${params.transactionReference}`,
    `Date : ${params.createdAt}`,
    params.validUntilLabel ? `Accès Examen Réel actif jusqu'au : ${params.validUntilLabel}` : null,
    params.deviceName ? `Appareil : ${params.deviceName}` : null,
    "",
    `Tableau de bord administrateur : ${adminUrl}`,
  ]
    .filter(Boolean)
    .join("\n");

  const htmlBody = `
    <div style="font-family: Arial, Helvetica, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; color: #0f172a;">
      <div style="background: #1e3a8a; color: #ffffff; padding: 20px 24px;">
        <h2 style="margin: 0; font-size: 18px;">
          ${params.isTest ? "Test de notification e-mail — PrepTCF Canada" : "Nouveau paiement déclaré — PrepTCF Canada"}
        </h2>
        <p style="margin: 6px 0 0; font-size: 13px; color: #bfdbfe;">
          Pass Examen Réel TCF Canada (${escapeHtmlEmail(methodLabel)})
        </p>
      </div>
      <div style="padding: 20px 24px; background: #ffffff; font-size: 14px; line-height: 1.5;">
        <p style="margin: 0 0 14px;">
          Un paiement de <strong style="color: #ea580c;">${escapeHtmlEmail(params.amount)}</strong> vient d'être enregistré :
        </p>
        <table style="width: 100%; border-collapse: collapse; font-size: 13px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px;">
          <tr><td style="padding: 8px 12px; color: #64748b; border-bottom: 1px solid #e2e8f0;">N° demande</td><td style="padding: 8px 12px; font-weight: bold; font-family: monospace; border-bottom: 1px solid #e2e8f0;">${escapeHtmlEmail(params.paymentId)}</td></tr>
          <tr><td style="padding: 8px 12px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Méthode</td><td style="padding: 8px 12px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">${escapeHtmlEmail(methodLabel)}</td></tr>
          <tr><td style="padding: 8px 12px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Montant</td><td style="padding: 8px 12px; font-weight: bold; color: #ea580c; border-bottom: 1px solid #e2e8f0;">${escapeHtmlEmail(params.amount)}</td></tr>
          <tr><td style="padding: 8px 12px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Candidat</td><td style="padding: 8px 12px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">${escapeHtmlEmail(params.candidateLabel)} (@${escapeHtmlEmail(params.username)})</td></tr>
          <tr><td style="padding: 8px 12px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Expéditeur</td><td style="padding: 8px 12px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">${escapeHtmlEmail(params.senderName)}</td></tr>
          ${params.senderPhone ? `<tr><td style="padding: 8px 12px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Téléphone</td><td style="padding: 8px 12px; font-family: monospace; font-weight: bold; border-bottom: 1px solid #e2e8f0;">${escapeHtmlEmail(params.senderPhone)}</td></tr>` : ""}
          <tr><td style="padding: 8px 12px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Référence transaction</td><td style="padding: 8px 12px; font-family: monospace; font-weight: bold; color: #1d4ed8; border-bottom: 1px solid #e2e8f0;">${escapeHtmlEmail(params.transactionReference)}</td></tr>
          <tr><td style="padding: 8px 12px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Date</td><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0;">${escapeHtmlEmail(params.createdAt)}</td></tr>
          ${params.validUntilLabel ? `<tr><td style="padding: 8px 12px; color: #64748b;">Validité Pass</td><td style="padding: 8px 12px; font-weight: bold; color: #059669;">Jusqu'au ${escapeHtmlEmail(params.validUntilLabel)}</td></tr>` : ""}
        </table>
        <div style="margin-top: 18px;">
          <a href="${escapeHtmlEmail(adminUrl)}" style="display: inline-block; background: #1e3a8a; color: #ffffff; text-decoration: none; font-weight: bold; font-size: 13px; padding: 10px 18px; border-radius: 8px;">
            Ouvrir le Tableau de Bord Admin
          </a>
        </div>
      </div>
    </div>
  `;

  const errors: string[] = [];

  if (cfg.hasSmtp) {
    try {
      const transporter = nodemailer.createTransport({
        host: cfg.smtpHost,
        port: cfg.smtpPort,
        secure: cfg.smtpSecure,
        auth: {
          user: cfg.smtpUser,
          pass: cfg.smtpPass,
        },
        connectionTimeout: 6000,
        greetingTimeout: 6000,
        socketTimeout: 8000,
      });
      await transporter.sendMail({
        from: cfg.smtpFrom,
        to: cfg.recipientEmail,
        subject,
        text: textBody,
        html: htmlBody,
      });
      return { sent: true, provider: "smtp" };
    } catch (smtpErr: any) {
      const msg = String(smtpErr?.message || smtpErr || "Erreur SMTP");
      console.error("SMTP payment notification error:", msg);
      errors.push(`SMTP: ${msg}`);
    }
  }

  if (cfg.hasResend) {
    try {
      const resp = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${cfg.resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: cfg.resendFrom,
          to: [cfg.recipientEmail],
          subject,
          text: textBody,
          html: htmlBody,
        }),
        signal: AbortSignal.timeout(6000),
      });
      if (resp.ok) {
        return { sent: true, provider: "resend" };
      }
      const errData = await resp.json().catch(() => ({}));
      const msg = String((errData as any)?.message || resp.statusText || `HTTP ${resp.status}`);
      console.error("Resend payment notification error:", msg);
      errors.push(`Resend: ${msg}`);
    } catch (resendErr: any) {
      const msg = String(resendErr?.message || resendErr || "Erreur Resend");
      console.error("Resend payment notification exception:", msg);
      errors.push(`Resend: ${msg}`);
    }
  }

  return {
    sent: false,
    error: errors.join(" | ") || "Échec d'envoi de l'e-mail.",
  };
}

app.get("/api/app-version", (_req, res) => {
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
  res.setHeader("Pragma", "no-cache");
  res.setHeader("Expires", "0");
  return res.json({ version: getAppBuildVersion() });
});

// SSE stream endpoint (role-aware: full config & payment alerts only for authenticated Admin)
app.get("/api/access-control/events", (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache, no-transform");
  res.setHeader("Connection", "keep-alive");
  res.setHeader("X-Accel-Buffering", "no");
  res.flushHeaders?.();

  const isAdmin = isAdminAuthorized(req);
  res.write("retry: 2000\n\n");
  let lastSentAppVersion = getAppBuildVersion();
  res.write(`event: app:version\ndata: ${JSON.stringify({ version: lastSentAppVersion })}\n\n`);
  const rawCfg = readServerAccessConfig();
  const initialCfg = isAdmin ? sanitizeConfigWithOnlineStatus(rawCfg) : sanitizePublicConfig(rawCfg);
  res.write(`event: config:updated\ndata: ${JSON.stringify(initialCfg)}\n\n`);

  sseClients.set(res, { isAdmin });

  const keepAlive = setInterval(() => {
    try {
      const currentVersion = getAppBuildVersion();
      if (currentVersion !== lastSentAppVersion) {
        lastSentAppVersion = currentVersion;
        res.write(`event: app:version\ndata: ${JSON.stringify({ version: currentVersion })}\n\n`);
      }
      res.write(": ping\n\n");
    } catch {
      clearInterval(keepAlive);
      sseClients.delete(res);
    }
  }, 5000);

  req.on("close", () => {
    clearInterval(keepAlive);
    sseClients.delete(res);
  });
});

// Access Control API Endpoints
app.get("/api/access-control/config", async (req, res) => {
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
  res.setHeader("Pragma", "no-cache");
  res.setHeader("Expires", "0");
  await hydrateAccessConfigFromSupabase(false);
  const cfg = readServerAccessConfig();
  if (isAdminAuthorized(req)) {
    return res.json(sanitizeConfigWithOnlineStatus(cfg));
  }
  return res.json(sanitizePublicConfig(cfg));
});

app.post("/api/access-control/config", requireAdminAuth, async (req, res) => {
  await hydrateAccessConfigFromSupabase(true);
  const { config, settingsOnly } = req.body || {};
  if (!config) {
    return res.status(400).json({ error: "Données de configuration manquantes." });
  }
  const updatedCfg = await writeServerAccessConfigAsync(config, { settingsOnly: settingsOnly !== false });
  const updated = sanitizeConfigWithOnlineStatus(updatedCfg);
  broadcastAccessEvent("config:updated", updated);
  return res.json({ success: true, config: updated });
});

app.post("/api/access-control/settings", requireAdminAuth, async (req, res) => {
  await hydrateAccessConfigFromSupabase(true);
  const payloadCfg = req.body?.config || req.body?.settings;
  if (!payloadCfg) {
    return res.status(400).json({ error: "Paramètres manquants." });
  }
  const updatedCfg = await writeServerAccessConfigAsync(payloadCfg, { settingsOnly: true });
  const updated = sanitizeConfigWithOnlineStatus(updatedCfg);
  broadcastAccessEvent("config:updated", updated);
  return res.json({ success: true, config: updated });
});

// Real-time Candidate Heartbeat: keeps user online status fresh in memory WITHOUT overwriting Supabase configVersion or passcodes
app.post("/api/access-control/heartbeat", async (req, res) => {
  try {
    await hydrateAccessConfigFromSupabase(false, 15000);
    const { keyId, username, deviceId, deviceName } = req.body || {};
    const config = readServerAccessConfig();
    const keys = Array.isArray(config.candidateAccessKeys) ? config.candidateAccessKeys : [];
    const cleanUser = String(username || "").trim().toLowerCase();
    const cleanId = String(keyId || "").trim();

    const now = Date.now();
    const nowStr = new Date().toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    let found = false;
    let isActive = true;
    let isPremium = false;

    for (const k of keys) {
      if (!k) continue;
      const kUser = String(k.username || "").toLowerCase();
      const kId = String(k.id || "");
      if ((cleanId && kId === cleanId) || (cleanUser && kUser === cleanUser)) {
        found = true;
        isActive = k.active !== false;
        isPremium = isCandidatePremiumActive(k);
        const presence = {
          lastSeenAt: now,
          lastUsedAt: nowStr,
          lastUsedDeviceId: deviceId || k.lastUsedDeviceId,
          lastUsedDeviceName: deviceName || k.lastUsedDeviceName,
        };
        if (kId) candidatePresenceMap.set(kId, presence);
        if (kUser) candidatePresenceMap.set(kUser, presence);
        break;
      }
    }

    if (!found && cleanId && cleanId !== "general" && cleanId !== "master") {
      const deletedIds = Array.isArray(config.deletedCandidateIds) ? config.deletedCandidateIds : [];
      if (deletedIds.includes(cleanId)) {
        isActive = false;
      }
    }

    return res.json({ ok: true, active: isActive, isPremium });
  } catch (err: any) {
    return res.json({ ok: false, error: err?.message });
  }
});

// Admin instant toggle candidate active status
app.post("/api/access-control/candidate/toggle-active", requireAdminAuth, async (req, res) => {
  try {
    await hydrateAccessConfigFromSupabase(true);
    const { id, active } = req.body || {};
    if (!id) {
      return res.status(400).json({ error: "Identifiant candidat manquant." });
    }
    const config = readServerAccessConfig();
    const keys = Array.isArray(config.candidateAccessKeys) ? config.candidateAccessKeys : [];
    const nowTs = Date.now();
    let targetCandidate: any = null;
    const updatedKeys = keys.map((k: any) => {
      if (k && (k.id === id || (k.username && String(k.username).toLowerCase() === String(id).toLowerCase()))) {
        targetCandidate = {
          ...k,
          active: !!active,
          activeUpdatedAt: nowTs,
          statusUpdatedAt: nowTs,
        };
        return targetCandidate;
      }
      return k;
    });
    if (!targetCandidate) {
      return res.status(404).json({ error: "Candidat introuvable sur le serveur." });
    }
    const updatedConfig = await persistServerAccessConfigAsync({ ...config, candidateAccessKeys: updatedKeys });
    const sanitized = sanitizeConfigWithOnlineStatus(updatedConfig);
    broadcastAccessEvent("candidate:updated", {
      id: targetCandidate.id,
      username: targetCandidate.username,
      code: targetCandidate.code,
      active: targetCandidate.active,
      isPremium: isCandidatePremiumActive(targetCandidate),
      premiumValidUntilLabel: targetCandidate.premiumValidUntilLabel,
    });
    broadcastAccessEvent("config:updated", sanitized);
    return res.json({ success: true, candidate: targetCandidate, config: sanitized });
  } catch (err: any) {
    return res.status(500).json({ error: "Erreur modification statut candidat." });
  }
});

// Admin instant create candidate (atomic, never overwrites passcodes or other candidates)
app.post("/api/access-control/candidate/create", requireAdminAuth, async (req, res) => {
  try {
    await hydrateAccessConfigFromSupabase(true);
    const { fullName, username, password, isPremium, durationDays } = req.body || {};
    const cleanName = String(fullName || "").trim();
    const rawUser = String(username || "").trim() || cleanName.toLowerCase().replace(/\s+/g, "");
    const cleanUser = rawUser.replace(/\s+/g, "").toLowerCase();
    const cleanPass = String(password || "").trim() || "password123";

    if (!cleanName || cleanUser.length < 2) {
      return res.status(400).json({ error: "Veuillez saisir un nom complet et un identifiant valide." });
    }
    if (cleanUser === "admin") {
      return res.status(400).json({ error: "L'identifiant 'admin' est réservé." });
    }

    const config = readServerAccessConfig();
    const keys = Array.isArray(config.candidateAccessKeys) ? config.candidateAccessKeys : [];
    const exists = keys.some(
      (k: any) =>
        k &&
        (String(k.username || "").trim().toLowerCase() === cleanUser ||
          (k.code && String(k.code || "").trim().toUpperCase() === cleanUser.toUpperCase()))
    );
    if (exists) {
      return res.status(400).json({ error: "Cet identifiant est déjà utilisé. Veuillez en choisir un autre." });
    }

    const nowTs = Date.now();
    const nowStr = new Date().toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    const days = Number(durationDays) > 0 ? Number(durationDays) : 30;
    const validUntilDate = new Date(Date.now() + days * 24 * 60 * 60 * 1000);
    const grantPremium = !!isPremium;

    const newCandidate: any = {
      id: "user-key-" + nowTs,
      label: cleanName,
      username: cleanUser,
      password: cleanPass,
      code: cleanUser.toUpperCase(),
      active: true,
      isPremium: grantPremium,
      createdAt: nowStr,
      lastUsedAt: nowStr,
      activeUpdatedAt: nowTs,
      premiumUpdatedAt: nowTs,
      statusUpdatedAt: nowTs,
    };

    if (grantPremium) {
      newCandidate.premiumValidUntil = validUntilDate.toISOString();
      newCandidate.premiumValidUntilLabel = validUntilDate.toLocaleDateString("fr-FR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
      newCandidate.premiumActivatedAt = new Date().toISOString();
      newCandidate.lastPaymentMethod = "admin_direct";
    }

    const prevDeleted = Array.isArray(config.deletedCandidateIds) ? config.deletedCandidateIds : [];
    const updatedConfig = await persistServerAccessConfigAsync({
      ...config,
      candidateAccessKeys: [...keys, newCandidate],
      deletedCandidateIds: prevDeleted.filter((did: string) => did !== newCandidate.id && did !== `u:${cleanUser}`),
    });
    const sanitized = sanitizeConfigWithOnlineStatus(updatedConfig);
    broadcastAccessEvent("config:updated", sanitized);
    return res.json({ success: true, candidate: newCandidate, config: sanitized });
  } catch (err: any) {
    return res.status(500).json({ error: "Erreur lors de la création du candidat." });
  }
});

// Admin instant toggle candidate premium status (Real Exam access)
app.post("/api/access-control/candidate/toggle-premium", requireAdminAuth, async (req, res) => {
  try {
    await hydrateAccessConfigFromSupabase(true);
    const { id, isPremium, durationDays } = req.body || {};
    if (!id) {
      return res.status(400).json({ error: "Identifiant candidat manquant." });
    }
    const config = readServerAccessConfig();
    const keys = Array.isArray(config.candidateAccessKeys) ? config.candidateAccessKeys : [];
    const nowTs = Date.now();
    const days = Number(durationDays) > 0 ? Number(durationDays) : 30;
    const validUntilDate = new Date(Date.now() + days * 24 * 60 * 60 * 1000);
    const validUntilIso = validUntilDate.toISOString();
    const validUntilFr = validUntilDate.toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

    let targetCandidate: any = null;
    const updatedKeys = keys.map((k: any) => {
      if (k && (k.id === id || (k.username && String(k.username).toLowerCase() === String(id).toLowerCase()))) {
        if (isPremium) {
          targetCandidate = {
            ...k,
            isPremium: true,
            premiumValidUntil: validUntilIso,
            premiumValidUntilLabel: validUntilFr,
            premiumActivatedAt: new Date().toISOString(),
            lastPaymentMethod: "admin_direct",
            premiumUpdatedAt: nowTs,
            statusUpdatedAt: nowTs,
          };
        } else {
          const copy = {
            ...k,
            isPremium: false,
            premiumUpdatedAt: nowTs,
            statusUpdatedAt: nowTs,
          };
          delete copy.premiumValidUntil;
          delete copy.premiumValidUntilLabel;
          delete copy.premiumActivatedAt;
          delete copy.lastPaymentMethod;
          delete copy.lastPaymentReference;
          targetCandidate = copy;
        }
        return targetCandidate;
      }
      return k;
    });
    if (!targetCandidate) {
      return res.status(404).json({ error: "Candidat introuvable sur le serveur." });
    }
    const updatedConfig = await persistServerAccessConfigAsync({ ...config, candidateAccessKeys: updatedKeys });
    const sanitized = sanitizeConfigWithOnlineStatus(updatedConfig);
    broadcastAccessEvent("candidate:updated", {
      id: targetCandidate.id,
      username: targetCandidate.username,
      code: targetCandidate.code,
      active: targetCandidate.active !== false,
      isPremium: isCandidatePremiumActive(targetCandidate),
      premiumValidUntilLabel: targetCandidate.premiumValidUntilLabel,
    });
    broadcastAccessEvent("config:updated", sanitized);
    return res.json({ success: true, candidate: targetCandidate, config: sanitized });
  } catch (err: any) {
    return res.status(500).json({ error: "Erreur modification accès examen réel." });
  }
});

// Admin permanent delete candidate
app.post("/api/access-control/candidate/delete", requireAdminAuth, async (req, res) => {
  try {
    await hydrateAccessConfigFromSupabase(true);
    const { id } = req.body || {};
    const targetId = String(id || "").trim();
    if (!targetId) {
      return res.status(400).json({ error: "Identifiant candidat manquant." });
    }
    const targetLower = targetId.toLowerCase();
    const targetUpper = targetId.toUpperCase();

    const config = readServerAccessConfig();
    const keys = Array.isArray(config.candidateAccessKeys) ? config.candidateAccessKeys : [];
    const deleted = keys.find(
      (k: any) =>
        k &&
        (k.id === targetId ||
          (k.username && String(k.username).trim().toLowerCase() === targetLower) ||
          String(k.code || "").trim().toUpperCase() === targetUpper)
    );
    const updatedKeys = keys.filter(
      (k: any) =>
        k &&
        k.id !== targetId &&
        (!k.username || String(k.username).trim().toLowerCase() !== targetLower) &&
        String(k.code || "").trim().toUpperCase() !== targetUpper
    );

    const prevDeleted = Array.isArray(config.deletedCandidateIds) ? config.deletedCandidateIds : [];
    const newDeletedSet = new Set<string>(prevDeleted);
    newDeletedSet.add(targetId);
    if (deleted?.id) newDeletedSet.add(String(deleted.id));
    if (deleted?.username) newDeletedSet.add(`u:${String(deleted.username).trim().toLowerCase()}`);

    const deletedUsernameLower = String(deleted?.username || "").trim().toLowerCase();
    const deletedCodeUpper = String(deleted?.code || "").trim().toUpperCase();
    const prevPayments = Array.isArray(config.paymentRequests) ? config.paymentRequests : [];
    const updatedPayments = prevPayments.filter((pr: any) => {
      if (!pr || pr.status !== "pending") return true;
      const prUserLower = String(pr.username || "").trim().toLowerCase();
      const prId = String(pr.candidateId || "").trim();
      const matchesDeleted =
        (deleted?.id && prId === String(deleted.id)) ||
        (deletedUsernameLower && prUserLower === deletedUsernameLower) ||
        (deletedCodeUpper && prUserLower === deletedCodeUpper.toLowerCase()) ||
        prUserLower === targetLower;
      return !matchesDeleted;
    });

    const updatedConfig = await persistServerAccessConfigAsync({
      ...config,
      candidateAccessKeys: updatedKeys,
      paymentRequests: updatedPayments,
      deletedCandidateIds: Array.from(newDeletedSet).slice(-500),
    });

    // Also remove the deleted candidate row from public.access_codes in Supabase
    const idsToDelete = Array.from(new Set([targetId, String(deleted?.id || "")].filter(Boolean)));
    if (idsToDelete.length > 0) {
      await Promise.race([
        runSupabaseOpWithFallback((client) =>
          client.from("access_codes").delete().in("id", idsToDelete)
        ),
        new Promise((resolve) => setTimeout(resolve, 2000)),
      ]).catch(() => {});
    }

    const sanitized = sanitizeConfigWithOnlineStatus(updatedConfig);
    if (deleted) {
      broadcastAccessEvent("candidate:updated", {
        id: deleted.id,
        username: deleted.username,
        code: deleted.code,
        active: false,
        isPremium: false,
        deleted: true,
      });
    }
    broadcastAccessEvent("config:updated", sanitized);
    return res.json({ success: true, config: sanitized });
  } catch (err: any) {
    return res.status(500).json({ error: "Erreur suppression candidat." });
  }
});

// Admin Real Exam Pass Codes Management (CRUD)
app.post("/api/access-control/passcodes/create", requireAdminAuth, async (req, res) => {
  try {
    await hydrateAccessConfigFromSupabase(true);
    const { code, label, durationDays, maxUses } = req.body || {};
    const config = readServerAccessConfig();
    const existingCodes = Array.isArray(config.realExamPassCodes) ? config.realExamPassCodes : [];

    const randomChunk = () => crypto.randomBytes(2).toString("hex").toUpperCase();
    const normalizedCode = normalizePassHyphen(String(code || "").trim() || `TCF-${randomChunk()}-${randomChunk()}`);
    const alphaCode = normalizePassAlphaNum(normalizedCode);

    if (alphaCode.length < 4) {
      return res.status(400).json({ error: "Le code pass doit contenir au moins 4 caractères alphanumériques." });
    }

    const duplicate = existingCodes.find((p: any) => {
      if (!p || !p.code) return false;
      const pNorm = normalizePassHyphen(String(p.code));
      const pAlpha = normalizePassAlphaNum(pNorm);
      return pNorm === normalizedCode || (alphaCode.length >= 4 && pAlpha === alphaCode);
    });
    if (duplicate) {
      return res.status(400).json({ error: `Le code pass « ${duplicate.code} » existe déjà.` });
    }

    const nowTs = Date.now();
    const nowStr = new Date().toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    const validDays = 30;
    const expiresDate = new Date(nowTs + validDays * 24 * 60 * 60 * 1000);
    const expiresAtIso = expiresDate.toISOString();
    const expiresAtLabel = expiresDate.toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

    const newPassCode = {
      id: "pass-" + nowTs + "-" + crypto.randomBytes(2).toString("hex"),
      code: normalizedCode,
      label: String(label || "Pass Examen Réel").trim(),
      active: true,
      durationDays: validDays,
      maxUses: Number(maxUses) >= 0 ? Number(maxUses) : 1,
      usedCount: 0,
      usedBy: [],
      createdAt: nowStr,
      expiresAt: expiresAtIso,
      expiresAtLabel,
      updatedAt: nowTs,
    };

    const prevDeletedPass = Array.isArray(config.deletedPassCodeIds) ? config.deletedPassCodeIds : [];
    const cleanedDeletedPass = prevDeletedPass.filter(
      (did: string) => did !== normalizedCode && did !== alphaCode && did !== newPassCode.id
    );

    const updatedConfig = await persistServerAccessConfigAsync({
      ...config,
      realExamPassCodes: [newPassCode, ...existingCodes],
      deletedPassCodeIds: cleanedDeletedPass,
    });
    const sanitized = sanitizeConfigWithOnlineStatus(updatedConfig);
    broadcastAccessEvent("config:updated", sanitized);

    return res.json({ success: true, passCode: newPassCode, config: sanitized });
  } catch (err: any) {
    console.error("Error creating real exam pass code:", err);
    return res.status(500).json({ error: "Erreur lors de la création du code pass." });
  }
});

app.post("/api/access-control/passcodes/toggle", requireAdminAuth, async (req, res) => {
  try {
    await hydrateAccessConfigFromSupabase(true);
    const { id, active } = req.body || {};
    const config = readServerAccessConfig();
    const existingCodes = Array.isArray(config.realExamPassCodes) ? config.realExamPassCodes : [];
    const nowTs = Date.now();
    let found = false;
    const updatedCodes = existingCodes.map((p: any) => {
      if (p && p.id === id) {
        found = true;
        return { ...p, active: !!active, updatedAt: nowTs };
      }
      return p;
    });
    if (!found) {
      return res.status(404).json({ error: "Code pass introuvable." });
    }
    const updatedConfig = await persistServerAccessConfigAsync({ ...config, realExamPassCodes: updatedCodes });
    const sanitized = sanitizeConfigWithOnlineStatus(updatedConfig);
    broadcastAccessEvent("config:updated", sanitized);
    return res.json({ success: true, config: sanitized });
  } catch (err: any) {
    return res.status(500).json({ error: "Erreur lors de la modification du code pass." });
  }
});

app.post("/api/access-control/passcodes/delete", requireAdminAuth, async (req, res) => {
  try {
    await hydrateAccessConfigFromSupabase(true);
    const { id } = req.body || {};
    const config = readServerAccessConfig();
    const existingCodes = Array.isArray(config.realExamPassCodes) ? config.realExamPassCodes : [];
    const target = existingCodes.find((p: any) => p && p.id === id);
    const updatedCodes = existingCodes.filter((p: any) => p && p.id !== id);
    if (updatedCodes.length === existingCodes.length) {
      return res.status(404).json({ error: "Code pass introuvable." });
    }
    const prevDeletedPass = Array.isArray(config.deletedPassCodeIds) ? config.deletedPassCodeIds : [];
    const delSet = new Set<string>(prevDeletedPass);
    if (id) delSet.add(String(id));
    if (target?.code) {
      delSet.add(normalizePassHyphen(String(target.code)));
      delSet.add(normalizePassAlphaNum(String(target.code)));
    }
    const updatedConfig = await persistServerAccessConfigAsync({
      ...config,
      realExamPassCodes: updatedCodes,
      deletedPassCodeIds: Array.from(delSet).slice(-500),
    });
    const sanitized = sanitizeConfigWithOnlineStatus(updatedConfig);
    broadcastAccessEvent("config:updated", sanitized);
    return res.json({ success: true, config: sanitized });
  } catch (err: any) {
    return res.status(500).json({ error: "Erreur lors de la suppression du code pass." });
  }
});

// Auto-sync candidates from client cache into central server
app.post("/api/access-control/sync-candidates", requireAdminAuth, async (req, res) => {
  try {
    await hydrateAccessConfigFromSupabase(true);
    const { candidates } = req.body;
    if (!Array.isArray(candidates) || candidates.length === 0) {
      return res.json({ success: true, count: 0, config: sanitizeConfigWithOnlineStatus(readServerAccessConfig()) });
    }

    const currentConfig = readServerAccessConfig();
    const existingKeys = Array.isArray(currentConfig.candidateAccessKeys) ? currentConfig.candidateAccessKeys : [];
    const deletedSet = new Set<string>(
      Array.isArray(currentConfig.deletedCandidateIds) ? currentConfig.deletedCandidateIds.map(String) : []
    );
    const map = new Map<string, any>();

    for (const ek of existingKeys) {
      if (ek) {
        const u = String(ek.username || ek.code || ek.id).toLowerCase();
        map.set(u, ek);
      }
    }

    let addedCount = 0;
    for (const c of candidates) {
      if (!c) continue;
      const u = String(c.username || c.code || c.id).toLowerCase();
      if ((c.id && deletedSet.has(String(c.id))) || deletedSet.has(`u:${u}`)) continue;
      if (!map.has(u)) {
        map.set(u, {
          ...c,
          id: c.id || ("user-" + Date.now() + Math.random().toString(36).substring(2, 6)),
          active: c.active !== false,
          createdAt: c.createdAt || new Date().toLocaleDateString("fr-FR"),
        });
        addedCount++;
      }
    }

    if (addedCount > 0) {
      const updatedConfig = await persistServerAccessConfigAsync({
        ...currentConfig,
        candidateAccessKeys: Array.from(map.values()),
      });
      const sanitized = sanitizeConfigWithOnlineStatus(updatedConfig);
      broadcastAccessEvent("config:updated", sanitized);
      return res.json({ success: true, count: addedCount, config: sanitized });
    }

    return res.json({ success: true, count: 0, config: sanitizeConfigWithOnlineStatus(currentConfig) });
  } catch (err: any) {
    console.error("Error in sync-candidates:", err);
    return res.status(500).json({ error: "Erreur synchronisation candidats." });
  }
});

// Endpoint to unbind a specific key from its locked device (Admin action)
app.post("/api/access-control/unbind", requireAdminAuth, async (req, res) => {
  try {
    await hydrateAccessConfigFromSupabase(true);
    const { keyId } = req.body;
    const config = readServerAccessConfig();
    const keys = Array.isArray(config.candidateAccessKeys) ? config.candidateAccessKeys : [];
    const nowTs = Date.now();
    const updatedKeys = keys.map((k: any) => {
      if (k && (k.id === keyId || String(k.code || "").toUpperCase() === String(keyId || "").toUpperCase())) {
        const copy = { ...k, deviceUpdatedAt: nowTs, statusUpdatedAt: nowTs };
        delete copy.boundDeviceId;
        delete copy.boundDeviceName;
        delete copy.boundAt;
        return copy;
      }
      return k;
    });

    const updatedConfig = await persistServerAccessConfigAsync({ ...config, candidateAccessKeys: updatedKeys });
    const sanitized = sanitizeConfigWithOnlineStatus(updatedConfig);
    broadcastAccessEvent("config:updated", sanitized);
    return res.json({ success: true, config: sanitized });
  } catch (err: any) {
    console.error("Error unbinding device on server:", err);
    return res.status(500).json({ error: "Erreur lors de la déliaison de l'appareil." });
  }
});

// Endpoint to unbind all keys from their devices (Admin action)
app.post("/api/access-control/unbind-all", requireAdminAuth, async (_req, res) => {
  try {
    await hydrateAccessConfigFromSupabase(true);
    const config = readServerAccessConfig();
    const keys = Array.isArray(config.candidateAccessKeys) ? config.candidateAccessKeys : [];
    const nowTs = Date.now();
    const updatedKeys = keys.map((k: any) => {
      const copy = { ...k, deviceUpdatedAt: nowTs, statusUpdatedAt: nowTs };
      delete copy.boundDeviceId;
      delete copy.boundDeviceName;
      delete copy.boundAt;
      return copy;
    });

    const updatedConfig = await persistServerAccessConfigAsync({ ...config, candidateAccessKeys: updatedKeys });
    const sanitized = sanitizeConfigWithOnlineStatus(updatedConfig);
    broadcastAccessEvent("config:updated", sanitized);
    return res.json({ success: true, config: sanitized });
  } catch (err: any) {
    console.error("Error unbinding all devices on server:", err);
    return res.status(500).json({ error: "Erreur lors de la déliaison générale des appareils." });
  }
});

const handleValidateRequest = async (req: express.Request, res: express.Response) => {
  try {
    await hydrateAccessConfigFromSupabase(true);
    const { username, password, inputCode, passCode, deviceId, deviceName } = req.body || {};
    const config = readServerAccessConfig();
    const keys = Array.isArray(config.candidateAccessKeys) ? [...config.candidateAccessKeys] : [];
    const passCodes = Array.isArray(config.realExamPassCodes) ? [...config.realExamPassCodes] : [];

    const cleanInput = String(inputCode || "").trim();
    const cleanUser = String(username || cleanInput || "").trim();
    const cleanPass = String(password || cleanInput || "").trim();
    const cleanPromo = normalizePassHyphen(String(passCode || ""));
    const currentDeviceId = String(deviceId || "").trim();
    const currentDeviceName = String(deviceName || "").trim() || "Appareil Utilisateur";

    // Detect if passCode was provided directly (either in passCode box or in input/user box)
    const resolvePromoCheck = (c: string, userObj?: any) => resolvePassCodeEntry(config, c, userObj);
    const directPassCandidate =
      cleanPromo ||
      (resolvePromoCheck(cleanInput).valid
        ? cleanInput
        : resolvePromoCheck(cleanPass).valid
        ? cleanPass
        : resolvePromoCheck(cleanUser).valid
        ? cleanUser
        : "");

    if (!cleanUser && !cleanInput && !cleanPromo) {
      return res.json({ valid: false, role: "none", errorReason: "Veuillez saisir votre identifiant et mot de passe, ou un Code Pass valide." });
    }

    // 1. Admin Master PIN / Admin Login
    const masterPin = String(config.masterPin || "").trim();
    const isAdminUser =
      cleanUser.toLowerCase() === "admin" ||
      cleanUser.toLowerCase() === "administrateur";
    const isPinOnlyLogin = !username && !password && !cleanPromo && cleanInput === masterPin;
    const isAdminPinPair = cleanUser === masterPin && cleanPass === masterPin;
    if ((isAdminUser && cleanPass === masterPin) || isPinOnlyLogin || isAdminPinPair) {
      return res.json({
        valid: true,
        role: "admin",
        label: "Administrateur",
        keyId: "master",
        keyCode: masterPin,
        username: "admin",
        isPremium: true,
        config: sanitizeConfigWithOnlineStatus(config),
      });
    }
    if (isAdminUser && cleanPass !== masterPin) {
      return res.json({
        valid: false,
        role: "none",
        errorReason: "Code PIN Maître Administrateur incorrect.",
      });
    }

    // 2. Candidate General Passcode (if allowed)
    const generalCode = String(config.candidatePasscode || "").trim().toUpperCase();
    if (
      (config.allowGeneralPasscode ?? true) &&
      generalCode &&
      ((cleanInput && cleanInput.toUpperCase() === generalCode) ||
        (cleanPass && cleanPass.toUpperCase() === generalCode))
    ) {
      if (cleanPromo) {
        const promoCheck = resolvePromoCheck(cleanPromo);
        if (promoCheck.provided && !promoCheck.valid) {
          return res.json({ valid: false, role: "none", errorReason: promoCheck.error });
        }
        if (promoCheck.provided && promoCheck.valid) {
          const canonical = promoCheck.canonicalCode;
          const validUntilDate = new Date(Date.now() + promoCheck.durationDays * 24 * 60 * 60 * 1000);
          const validUntilIso = validUntilDate.toISOString();
          const validUntilFr = validUntilDate.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" });
          const nowStr = new Date().toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
          const safeUser =
            cleanUser && cleanUser.toUpperCase() !== generalCode
              ? cleanUser.replace(/\s+/g, "").toLowerCase()
              : "candidat-" + Date.now().toString(36);
          const nowTs = Date.now();
          const newUser = {
            id: "user-" + nowTs,
            username: safeUser,
            password: cleanPass && cleanPass.toUpperCase() !== generalCode ? cleanPass : "password123",
            label: cleanUser && cleanUser.toUpperCase() !== generalCode ? cleanUser : `Candidat (${canonical})`,
            code: canonical,
            active: true,
            isPremium: true,
            premiumValidUntil: validUntilIso,
            premiumValidUntilLabel: validUntilFr,
            premiumActivatedAt: new Date().toISOString(),
            lastPaymentMethod: `code_${canonical}`,
            redeemedPassCodes: [canonical],
            createdAt: nowStr,
            boundDeviceId: currentDeviceId || undefined,
            boundDeviceName: currentDeviceId ? currentDeviceName : undefined,
            boundAt: currentDeviceId ? nowStr : undefined,
            lastUsedDeviceId: currentDeviceId || undefined,
            lastUsedDeviceName: currentDeviceId ? currentDeviceName : undefined,
            lastUsedAt: nowStr,
            lastSeenAt: nowTs,
            activeUpdatedAt: nowTs,
            premiumUpdatedAt: nowTs,
            statusUpdatedAt: nowTs,
          };
          keys.push(newUser);
          if (promoCheck.idx !== undefined && promoCheck.idx >= 0) {
            const pc = passCodes[promoCheck.idx];
            passCodes[promoCheck.idx] = {
              ...pc,
              usedCount: (pc.usedCount || 0) + 1,
              usedBy: [...(Array.isArray(pc.usedBy) ? pc.usedBy : []), newUser.username],
              lastUsedAt: nowStr,
              updatedAt: nowTs,
            };
          }
          const updatedConfig = await persistServerAccessConfigAsync({ ...config, candidateAccessKeys: keys, realExamPassCodes: passCodes });
          const sanitized = sanitizeConfigWithOnlineStatus(updatedConfig);
          broadcastAccessEvent("config:updated", sanitized);
          return res.json({
            valid: true,
            role: "candidate",
            label: newUser.label,
            keyId: newUser.id,
            keyCode: newUser.code,
            username: newUser.username,
            isPremium: true,
            config: sanitizePublicConfig(updatedConfig),
          });
        }
      }

      return res.json({
        valid: true,
        role: "candidate",
        label: "Code Candidat Général",
        keyId: "general",
        keyCode: String(config.candidatePasscode),
        username: "candidat_general",
        isPremium: false,
        config: sanitizePublicConfig(config),
      });
    }

    // 3. Find existing candidate account (by username, email, code, label, OR existing owner of an already-used passCode on pass-code-only login)
    const userClean = cleanUser.toLowerCase();
    const userPrefix = userClean.includes("@") ? userClean.split("@")[0].trim() : userClean;

    let foundIndex = -1;
    let matchedViaPassCodeOnly = false;

    if (cleanUser || cleanInput) {
      foundIndex = keys.findIndex((k: any) => {
        if (!k) return false;
        const kUser = String(k.username || "").trim().toLowerCase();
        const kCode = String(k.code || "").trim().toUpperCase();
        const kLabel = String(k.label || "").trim().toLowerCase();
        const kEmail = String(k.email || "").trim().toLowerCase();

        const matchUser = kUser && userClean && (kUser === userClean || kUser === userPrefix);
        const matchEmail = kEmail && userClean.length >= 2 && (kEmail === userClean || kEmail.startsWith(userClean));
        const matchCode = kCode && cleanUser && normalizePassAlphaNum(kCode) === normalizePassAlphaNum(cleanUser);
        const matchInputAsCode = kCode && cleanInput && normalizePassAlphaNum(kCode) === normalizePassAlphaNum(cleanInput);
        const matchLabel =
          kLabel &&
          userClean.length >= 2 &&
          (kLabel === userClean || kLabel.replace(/\s+/g, "") === userClean.replace(/\s+/g, ""));

        return Boolean(matchUser || matchEmail || matchCode || matchInputAsCode || matchLabel);
      });
    }

    // Check if user is logging in using ONLY a Pass Code (either in passCode field or identifiant field)
    const typedPassCandidate = cleanPromo || cleanUser || cleanInput;
    const typedMatchesPassRegistry = passCodes.some((p: any) => {
      if (!p || !p.code) return false;
      const pHyphen = normalizePassHyphen(p.code);
      const pAlpha = normalizePassAlphaNum(p.code);
      const tHyphen = normalizePassHyphen(typedPassCandidate);
      const tAlpha = normalizePassAlphaNum(typedPassCandidate);
      return (tHyphen && pHyphen === tHyphen) || (tAlpha.length >= 4 && pAlpha === tAlpha);
    });
    const passCodeQuery = cleanPromo || (foundIndex === -1 || typedMatchesPassRegistry ? (cleanUser || cleanInput) : "");
    const passAlphaQuery = normalizePassAlphaNum(passCodeQuery);

    if (foundIndex === -1 && passAlphaQuery.length >= 4) {
      // Find a candidate created with or already owning this pass code (respecting boundDeviceId only when enforceSingleDevice is enabled)
      const enforceSingle = (config as any).enforceSingleDevice === true;
      const deviceMatchedOwnerIdx = keys.findIndex(
        (k: any) =>
          k &&
          userHasRedeemedPassCode(k, passCodeQuery) &&
          (!enforceSingle || !k.boundDeviceId || !currentDeviceId || k.boundDeviceId === currentDeviceId)
      );
      if (deviceMatchedOwnerIdx !== -1) {
        foundIndex = deviceMatchedOwnerIdx;
        matchedViaPassCodeOnly = true;
      }
    }

    // If user typed pass code in identifiant matching k.code directly without password
    if (
      foundIndex !== -1 &&
      !password &&
      (cleanPromo || (cleanUser && normalizePassAlphaNum(keys[foundIndex].code || "") === normalizePassAlphaNum(cleanUser)))
    ) {
      matchedViaPassCodeOnly = true;
    }

    if (foundIndex === -1) {
      // First-time direct login with an active, available Real Exam Pass Code
      const directCodeCandidate = directPassCandidate || cleanPromo || cleanUser || cleanInput;
      const directCheck = resolvePromoCheck(directCodeCandidate);
      if (directCheck.provided && directCheck.valid) {
        const canonical = directCheck.canonicalCode;
        const validUntilDate = new Date(Date.now() + directCheck.durationDays * 24 * 60 * 60 * 1000);
        const validUntilIso = validUntilDate.toISOString();
        const validUntilFr = validUntilDate.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" });
        const nowTs = Date.now();
        const nowStr = new Date().toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
        const isUserFieldSameAsCode =
          !cleanUser ||
          normalizePassAlphaNum(cleanUser) === normalizePassAlphaNum(canonical);
        const safeUser = isUserFieldSameAsCode
          ? "candidat-" + nowTs.toString(36)
          : cleanUser.replace(/\s+/g, "").toLowerCase();
        const safeLabel = isUserFieldSameAsCode ? `Candidat (${canonical})` : cleanUser;
        const newUser = {
          id: "user-" + nowTs,
          username: safeUser,
          password: cleanPass && normalizePassAlphaNum(cleanPass) !== normalizePassAlphaNum(directCodeCandidate) ? cleanPass : "password123",
          label: safeLabel,
          code: canonical,
          active: true,
          isPremium: true,
          premiumValidUntil: validUntilIso,
          premiumValidUntilLabel: validUntilFr,
          premiumActivatedAt: new Date().toISOString(),
          lastPaymentMethod: `code_${canonical}`,
          redeemedPassCodes: [canonical],
          createdAt: nowStr,
          boundDeviceId: currentDeviceId || undefined,
          boundDeviceName: currentDeviceId ? currentDeviceName : undefined,
          boundAt: currentDeviceId ? nowStr : undefined,
          lastUsedDeviceId: currentDeviceId || undefined,
          lastUsedDeviceName: currentDeviceId ? currentDeviceName : undefined,
          lastUsedAt: nowStr,
          lastSeenAt: nowTs,
          isOnline: true,
          activeUpdatedAt: nowTs,
          premiumUpdatedAt: nowTs,
          statusUpdatedAt: nowTs,
        };
        keys.push(newUser);
        if (directCheck.idx !== undefined && directCheck.idx >= 0) {
          const pc = passCodes[directCheck.idx];
          passCodes[directCheck.idx] = {
            ...pc,
            usedCount: (pc.usedCount || 0) + 1,
            usedBy: [...(Array.isArray(pc.usedBy) ? pc.usedBy : []), newUser.username],
            lastUsedAt: nowStr,
            updatedAt: nowTs,
          };
        }
        const updatedConfig = await persistServerAccessConfigAsync({ ...config, candidateAccessKeys: keys, realExamPassCodes: passCodes });
        const sanitized = sanitizeConfigWithOnlineStatus(updatedConfig);
        broadcastAccessEvent("config:updated", sanitized);
        return res.json({
          valid: true,
          role: "candidate",
          label: newUser.label,
          keyId: newUser.id,
          keyCode: newUser.code,
          username: newUser.username,
          isPremium: true,
          usedPassCode: true,
          isNewlyBound: !!currentDeviceId,
          boundDeviceName: currentDeviceName,
          config: sanitizePublicConfig(updatedConfig),
        });
      }

      if (directCheck.provided && !directCheck.valid && directCheck.error && (cleanPromo || passCodes.some((p: any) => p?.code && normalizePassAlphaNum(p.code) === passAlphaQuery))) {
        return res.json({ valid: false, role: "none", errorReason: directCheck.error });
      }

      return res.json({
        valid: false,
        role: "none",
        errorReason: "Identifiant ou compte introuvable. Veuillez vérifier votre saisie ou créer un compte.",
      });
    }

    const key = keys[foundIndex];

    // CRITICAL: Strictly reject deactivated accounts
    if (key.active === false) {
      return res.json({
        valid: false,
        role: "none",
        isDeactivated: true,
        errorReason: "Votre compte a été désactivé par l'administrateur. L'accès à l'application est révoqué.",
      });
    }

    // Verify password (required for normal username login unless authentic pass-code-only login)
    const userPass = String(key.password || key.code || "password123").trim();
    if (!matchedViaPassCodeOnly) {
      if (!password && !cleanPromo) {
        return res.json({
          valid: false,
          role: "none",
          errorReason: "Veuillez saisir votre mot de passe.",
        });
      }
      if (password && cleanPass !== userPass) {
        return res.json({
          valid: false,
          role: "none",
          errorReason: "Mot de passe incorrect.",
        });
      }
    }

    // Validate optional Pass Code if entered during login (or re-login via Pass Code)
    let grantedPremiumFromCode = false;
    let validUntilIso = key.premiumValidUntil;
    let validUntilFr = key.premiumValidUntilLabel;
    let lastPaymentMethod = key.lastPaymentMethod;
    let redeemedPassCodes = Array.isArray(key.redeemedPassCodes) ? [...key.redeemedPassCodes] : [];
    const nowTs = Date.now();
    const nowStr = new Date().toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    const promoToCheck = cleanPromo || ((matchedViaPassCodeOnly || typedMatchesPassRegistry) ? passCodeQuery : "");
    if (promoToCheck) {
      const promoCheck = resolvePromoCheck(promoToCheck, key);
      if (promoCheck.provided && !promoCheck.valid) {
        return res.json({ valid: false, role: "none", errorReason: promoCheck.error });
      }
      if (promoCheck.provided && promoCheck.valid) {
        const canonical = promoCheck.canonicalCode;
        const alreadyRedeemed = promoCheck.alreadyRedeemedByUser;
        if (!alreadyRedeemed) {
          const validUntilDate = new Date(Date.now() + promoCheck.durationDays * 24 * 60 * 60 * 1000);
          validUntilIso = validUntilDate.toISOString();
          validUntilFr = validUntilDate.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" });
          lastPaymentMethod = `code_${canonical}`;
          if (!redeemedPassCodes.includes(canonical)) redeemedPassCodes.push(canonical);
          grantedPremiumFromCode = true;
          if (promoCheck.idx !== undefined && promoCheck.idx >= 0) {
            const pc = passCodes[promoCheck.idx];
            passCodes[promoCheck.idx] = {
              ...pc,
              usedCount: (pc.usedCount || 0) + 1,
              usedBy: [...(Array.isArray(pc.usedBy) ? pc.usedBy : []), key.username || key.label || "Candidat"],
              lastUsedAt: nowStr,
              updatedAt: nowTs,
            };
          }
        }
      }
    }

    // Single-device exclusivity check (ONLY if explicitly strictly enforced by admin)
    if ((config as any).enforceSingleDevice === true && key.boundDeviceId && currentDeviceId && key.boundDeviceId !== currentDeviceId) {
      return res.json({
        valid: false,
        role: "none",
        isBlockedByOtherDevice: true,
        boundDeviceName: key.boundDeviceName || "un autre appareil",
        errorReason: `Ce compte est déjà verrouillé sur un autre appareil (${key.boundDeviceName || "Appareil déjà lié"}). Contactez l'administrateur pour délier votre appareil.`,
      });
    }

    const isNewlyBound = !key.boundDeviceId;
    const boundDeviceId = key.boundDeviceId || currentDeviceId || "dev-standard";
    const boundDeviceName = key.boundDeviceName || currentDeviceName;
    const boundAt = key.boundAt || nowStr;
    const finalIsPremium = grantedPremiumFromCode ? true : isCandidatePremiumActive(key);

    keys[foundIndex] = {
      ...key,
      active: true,
      isPremium: finalIsPremium,
      premiumValidUntil: finalIsPremium ? validUntilIso : undefined,
      premiumValidUntilLabel: finalIsPremium ? validUntilFr : undefined,
      lastPaymentMethod,
      redeemedPassCodes,
      boundDeviceId,
      boundDeviceName,
      boundAt,
      lastUsedDeviceId: currentDeviceId || boundDeviceId,
      lastUsedDeviceName: currentDeviceName,
      lastUsedAt: nowStr,
      lastSeenAt: nowTs,
      ...(grantedPremiumFromCode ? { premiumUpdatedAt: nowTs, statusUpdatedAt: nowTs } : {}),
    };

    const updatedConfig = await persistServerAccessConfigAsync({ ...config, candidateAccessKeys: keys, realExamPassCodes: passCodes });
    const sanitized = sanitizeConfigWithOnlineStatus(updatedConfig);
    if (grantedPremiumFromCode) {
      broadcastAccessEvent("config:updated", sanitized);
    }

    return res.json({
      valid: true,
      role: "candidate",
      label: key.label || key.username || "Candidat",
      keyId: key.id || `key-${key.code}`,
      keyCode: String(key.code || key.username),
      username: key.username || key.label,
      isPremium: finalIsPremium,
      usedPassCode: Boolean(grantedPremiumFromCode || matchedViaPassCodeOnly || promoToCheck),
      isNewlyBound,
      boundDeviceName,
      config: sanitizePublicConfig(updatedConfig),
    });
  } catch (err: any) {
    console.error("Error validating credentials on server:", err);
    return res.status(500).json({ error: "Erreur serveur lors de la validation." });
  }
};

app.post("/api/access-control/validate", handleValidateRequest);
app.post("/api/access-control/login", handleValidateRequest);

// Register new Candidate User
const handleRegisterRequest = async (req: express.Request, res: express.Response) => {
  try {
    await hydrateAccessConfigFromSupabase(true);
    const { username, password, fullName, deviceId, deviceName, passCode } = req.body || {};
    const rawUser = String(username || "").trim();
    const cleanUser = rawUser.replace(/\s+/g, "").toLowerCase();
    const cleanPass = String(password || "").trim();
    const cleanName = String(fullName || rawUser).trim() || cleanUser;

    if (!cleanUser || cleanUser.length < 3) {
      return res.status(400).json({ error: "L'identifiant doit comporter au moins 3 caractères." });
    }
    if (cleanUser === "admin" || cleanUser === "administrateur") {
      return res.status(400).json({ error: "L'identifiant 'admin' est réservé. Veuillez choisir un autre nom d'utilisateur." });
    }
    if (!cleanPass || cleanPass.length < 4) {
      return res.status(400).json({ error: "Le mot de passe doit comporter au moins 4 caractères." });
    }

    const config = readServerAccessConfig();
    const keys = Array.isArray(config.candidateAccessKeys) ? [...config.candidateAccessKeys] : [];

    const existing = keys.find(
      (k: any) =>
        k &&
        (String(k.username || "").trim().toLowerCase() === cleanUser ||
          (k.code && String(k.code || "").trim().toUpperCase() === cleanUser.toUpperCase()))
    );

    if (existing) {
      return res.status(400).json({ error: "Cet identifiant est déjà utilisé. Veuillez en choisir un autre ou vous connecter." });
    }

    const nowTs = Date.now();
    const nowStr = new Date().toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    let grantedPremium = false;
    let validUntilIso: string | undefined = undefined;
    let validUntilFr: string | undefined = undefined;
    let cleanCanonicalPromo: string | undefined = undefined;
    const updatedPassCodes = Array.isArray(config.realExamPassCodes) ? [...config.realExamPassCodes] : [];

    if (passCode && String(passCode).trim()) {
      const check = resolvePassCodeEntry({ ...config, realExamPassCodes: updatedPassCodes }, String(passCode));
      if (!check.valid) {
        return res.status(400).json({ error: check.error || "Code pass invalide." });
      }
      cleanCanonicalPromo = check.canonicalCode;
      const validUntilDate = new Date(Date.now() + check.durationDays * 24 * 60 * 60 * 1000);
      validUntilIso = validUntilDate.toISOString();
      validUntilFr = validUntilDate.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" });
      grantedPremium = true;
      if (check.idx !== undefined && check.idx >= 0) {
        const pc = updatedPassCodes[check.idx];
        updatedPassCodes[check.idx] = {
          ...pc,
          usedCount: (pc.usedCount || 0) + 1,
          usedBy: [...(Array.isArray(pc.usedBy) ? pc.usedBy : []), cleanUser],
          lastUsedAt: nowStr,
          updatedAt: nowTs,
        };
      }
    }

    const currentDeviceId = String(deviceId || "").trim();
    const currentDeviceName = String(deviceName || "").trim() || "Appareil Utilisateur";

    const newUser = {
      id: "user-" + nowTs,
      username: cleanUser,
      password: cleanPass,
      code: cleanUser.toUpperCase(),
      label: cleanName,
      active: true,
      isPremium: grantedPremium,
      premiumValidUntil: validUntilIso,
      premiumValidUntilLabel: validUntilFr,
      premiumActivatedAt: grantedPremium ? new Date().toISOString() : undefined,
      lastPaymentMethod: grantedPremium ? `code_${cleanCanonicalPromo}` : undefined,
      redeemedPassCodes: cleanCanonicalPromo ? [cleanCanonicalPromo] : [],
      createdAt: nowStr,
      boundDeviceId: currentDeviceId || undefined,
      boundDeviceName: currentDeviceId ? currentDeviceName : undefined,
      boundAt: currentDeviceId ? nowStr : undefined,
      lastUsedDeviceId: currentDeviceId || undefined,
      lastUsedDeviceName: currentDeviceId ? currentDeviceName : undefined,
      lastUsedAt: nowStr,
      lastSeenAt: nowTs,
      isOnline: true,
      activeUpdatedAt: nowTs,
      premiumUpdatedAt: nowTs,
      statusUpdatedAt: nowTs,
    };

    const updatedKeys = [...keys, newUser];
    const prevDeleted = Array.isArray(config.deletedCandidateIds) ? config.deletedCandidateIds : [];
    const updatedConfig = await persistServerAccessConfigAsync({
      ...config,
      candidateAccessKeys: updatedKeys,
      realExamPassCodes: updatedPassCodes,
      deletedCandidateIds: prevDeleted.filter((did: string) => did !== newUser.id && did !== `u:${cleanUser}`),
    });
    const sanitized = sanitizeConfigWithOnlineStatus(updatedConfig);
    broadcastAccessEvent("config:updated", sanitized);

    return res.json({
      success: true,
      user: sanitizeCandidateSelf(newUser),
      config: sanitizePublicConfig(updatedConfig),
    });
  } catch (err: any) {
    console.error("Error registering user:", err);
    return res.status(500).json({ error: "Erreur lors de la création du compte." });
  }
};

app.post("/api/access-control/register", handleRegisterRequest);
app.post("/api/access-control/signup", handleRegisterRequest);
app.post("/api/access-control/register-candidate", handleRegisterRequest);

// Real-time Session Verification (Checks if user has been deactivated or premium toggled)
app.post("/api/access-control/verify-session", async (req, res) => {
  try {
    await hydrateAccessConfigFromSupabase(false, 2000);
    const body = req.body || {};
    const sess = body.session || {};
    const keyId = body.keyId || sess.keyId;
    const keyCode = body.keyCode || sess.keyCode;
    const username = body.username || sess.username;
    const label = body.label || sess.label;
    const role = body.role || sess.role;
    const userData = body.userData || sess.userData || sess;

    const config = readServerAccessConfig();

    if (role === "admin") {
      const isValidAdmin =
        String(keyCode || "").trim() === String(config.masterPin || "").trim() &&
        (String(keyId || "").trim() === "master" || String(username || "").trim().toLowerCase() === "admin");
      if (!isValidAdmin) {
        return res.json({
          valid: false,
          active: false,
          isDeactivated: true,
          errorReason: "Session administrateur invalide. Veuillez vous reconnecter avec le Code PIN Maître.",
        });
      }
      return res.json({ valid: true, active: true, isPremium: true, configVersion: config.configVersion });
    }

    const keys = Array.isArray(config.candidateAccessKeys) ? [...config.candidateAccessKeys] : [];
    const deletedIds = Array.isArray(config.deletedCandidateIds) ? config.deletedCandidateIds : [];

    if (keyId === "general") {
      const isAllowed = config.allowGeneralPasscode ?? true;
      return res.json({ valid: isAllowed, active: isAllowed, isPremium: false, configVersion: config.configVersion });
    }

    const cleanUser = String(username || "").trim().toLowerCase();
    const cleanKeyId = String(keyId || "").trim();
    const cleanCode = String(keyCode || "").trim().toUpperCase();
    const cleanLabel = String(label || "").trim().toLowerCase();

    if ((cleanKeyId && deletedIds.includes(cleanKeyId)) || (cleanUser && deletedIds.includes(`u:${cleanUser}`))) {
      return res.json({
        valid: false,
        active: false,
        isDeactivated: true,
        errorReason: "Votre compte a été supprimé par l'administrateur.",
      });
    }

    let user = keys.find((k: any) => {
      if (!k) return false;
      const kUser = String(k.username || "").trim().toLowerCase();
      const kCode = String(k.code || "").trim().toUpperCase();
      const kId = String(k.id || "").trim();
      const kLabel = String(k.label || "").trim().toLowerCase();

      if (cleanKeyId && kId === cleanKeyId) return true;
      if (cleanUser && kUser === cleanUser) return true;
      if (cleanCode && kCode === cleanCode) return true;
      if (cleanUser && kCode === cleanUser.toUpperCase()) return true;
      if (cleanKeyId && kCode === cleanKeyId.toUpperCase()) return true;
      if (cleanLabel && kLabel === cleanLabel) return true;
      if (cleanUser && kLabel === cleanUser) return true;
      return false;
    });

    if (!user && cleanKeyId.startsWith("user-") && !cleanKeyId.startsWith("user-key-") && cleanUser && cleanUser !== "candidat_general") {
      const nowTs = Date.now();
      const nowStr = new Date().toLocaleDateString("fr-FR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
      const restoredUser = {
        id: cleanKeyId,
        username: cleanUser,
        code: cleanCode || cleanUser.toUpperCase(),
        label: String(label || username || cleanUser).trim(),
        password: String(userData?.password || "password123"),
        active: true,
        isPremium: false,
        createdAt: nowStr,
        lastUsedAt: nowStr,
        lastSeenAt: nowTs,
        activeUpdatedAt: nowTs,
        premiumUpdatedAt: nowTs,
        statusUpdatedAt: nowTs,
      };
      const updatedConfig = await persistServerAccessConfigAsync({ ...config, candidateAccessKeys: [...keys, restoredUser] });
      broadcastAccessEvent("config:updated", sanitizeConfigWithOnlineStatus(updatedConfig));
      user = restoredUser;
    }

    if (!user) {
      return res.json({
        valid: false,
        active: false,
        isDeactivated: true,
        errorReason: "Votre compte a été supprimé ou révoqué par l'administrateur.",
      });
    }

    if (user.active === false) {
      return res.json({
        valid: false,
        active: false,
        isDeactivated: true,
        errorReason: "Votre compte a été désactivé par l'administrateur. L'accès à l'application a été révoqué.",
      });
    }

    const activePremium = isCandidatePremiumActive(user);
    return res.json({
      valid: true,
      active: true,
      isPremium: activePremium,
      premiumValidUntilLabel: activePremium ? user.premiumValidUntilLabel : undefined,
      label: user.label || user.username,
      username: user.username,
      keyId: user.id,
      keyCode: user.code,
      configVersion: config.configVersion,
    });
  } catch (err: any) {
    return res.status(500).json({ error: "Erreur de vérification de session." });
  }
});

// Payment Declaration Submission: grants immediate 30-day Real Exam access & creates/updates candidate record
// Admin retains full control to deactivate or reactivate access or reject the declaration later.
app.post("/api/access-control/payment/submit", async (req, res) => {
  try {
    await hydrateAccessConfigFromSupabase(true);
    const {
      candidateId,
      username,
      paymentMethod,
      senderName,
      senderPhone,
      transactionReference,
      deviceId,
      deviceName,
    } = req.body || {};

    const cleanUser = String(username || "").trim().toLowerCase();
    const cleanMethod = String(paymentMethod || "orange_money").trim();
    const cleanSenderName = String(senderName || "").trim();
    const cleanPhone = String(senderPhone || "").replace(/\s+/g, "").trim();
    const cleanRef = String(transactionReference || "").trim();

    if (!cleanSenderName || cleanSenderName.length < 3) {
      return res.status(400).json({
        error: "Veuillez renseigner un nom complet valide pour l'expéditeur (au moins 3 lettres).",
      });
    }

    if (cleanMethod === "orange_money" || cleanMethod === "mtn_momo") {
      const mobileMethodLabel = cleanMethod === "mtn_momo" ? "MTN Mobile Money" : "Orange Money";
      const examplePhone = cleanMethod === "mtn_momo" ? "673 72 81 55" : "694 37 41 87";
      const cameroonPhoneRegex = /^(?:(?:\+|00)?237)?6[2-9][0-9]{7}$/;
      const digitsOnly = cleanPhone.replace(/[^0-9]/g, "");
      const isCameroonPhone =
        cameroonPhoneRegex.test(cleanPhone) ||
        (digitsOnly.length === 9 && digitsOnly.startsWith("6")) ||
        (digitsOnly.length === 12 && digitsOnly.startsWith("2376"));

      if (!cleanPhone || !isCameroonPhone) {
        return res.status(400).json({
          error: `Numéro ${mobileMethodLabel} invalide. Veuillez saisir un numéro de téléphone mobile camerounais valide (ex: ${examplePhone} ou +237 6XXXXXXXX).`,
        });
      }

      if (!cleanRef || cleanRef.length < 5) {
        return res.status(400).json({
          error:
            cleanMethod === "mtn_momo"
              ? "Veuillez saisir l'ID ou la référence officielle de transaction MTN Mobile Money reçue par SMS."
              : "Veuillez saisir l'ID ou la référence officielle de transaction Orange Money reçue par SMS (ex: MP2602..., CI2602...).",
        });
      }
    } else if (cleanMethod === "bank_transfer") {
      if (!cleanRef || cleanRef.length < 4) {
        return res.status(400).json({
          error: "Veuillez saisir la référence de votre ordre de virement Afriland First Bank.",
        });
      }
    }

    const config = readServerAccessConfig();
    const keys = Array.isArray(config.candidateAccessKeys) ? [...config.candidateAccessKeys] : [];
    const cleanCandId = String(candidateId || "").trim();

    let candidateIndex =
      !cleanCandId || cleanCandId === "general" || cleanCandId === "master"
        ? -1
        : keys.findIndex(
            (k: any) =>
              k &&
              (k.id === cleanCandId ||
                (cleanUser && cleanUser !== "candidat_general" && String(k.username || "").toLowerCase() === cleanUser) ||
                (cleanUser && cleanUser !== "candidat_general" && String(k.code || "").toUpperCase() === cleanUser.toUpperCase()))
          );

    if (candidateIndex === -1 && cleanUser && cleanUser !== "candidat_general") {
      candidateIndex = keys.findIndex(
        (k: any) =>
          k &&
          (String(k.username || "").toLowerCase() === cleanUser ||
            String(k.code || "").toUpperCase() === cleanUser.toUpperCase())
      );
    }

    if (candidateIndex !== -1 && keys[candidateIndex].active === false) {
      return res.status(403).json({
        error: "Votre compte utilisateur a été désactivé par l'administrateur.",
      });
    }

    const nowTs = Date.now();
    const nowIso = new Date(nowTs).toISOString();
    const nowStr = new Date().toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    const validUntilDate = new Date(nowTs + 30 * 24 * 60 * 60 * 1000);
    const validUntilIso = validUntilDate.toISOString();
    const validUntilFr = validUntilDate.toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

    const currentDeviceId = String(deviceId || "").trim();
    const currentDeviceName = String(deviceName || "").trim() || "Appareil Utilisateur";

    let targetCandidate: any;
    if (candidateIndex !== -1) {
      const prev = keys[candidateIndex];
      targetCandidate = {
        ...prev,
        active: true,
        isPremium: true,
        premiumValidUntil: validUntilIso,
        premiumValidUntilLabel: validUntilFr,
        premiumActivatedAt: nowIso,
        lastPaymentMethod: cleanMethod,
        lastPaymentReference: cleanRef,
        lastUsedDeviceId: currentDeviceId || prev.lastUsedDeviceId,
        lastUsedDeviceName: currentDeviceName || prev.lastUsedDeviceName,
        lastUsedAt: nowStr,
        lastSeenAt: nowTs,
        premiumUpdatedAt: nowTs,
        statusUpdatedAt: nowTs,
      };
      keys[candidateIndex] = targetCandidate;
    } else {
      const slugBase = cleanSenderName.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 14) || "candidat";
      const safeUsername =
        cleanUser && cleanUser !== "candidat_general" ? cleanUser : `${slugBase}-${nowTs.toString(36).slice(-4)}`;
      targetCandidate = {
        id: cleanCandId && cleanCandId !== "general" && cleanCandId !== "master" ? cleanCandId : "user-" + nowTs,
        username: safeUsername,
        password: "password123",
        label: cleanSenderName || safeUsername,
        code: safeUsername.toUpperCase(),
        active: true,
        isPremium: true,
        premiumValidUntil: validUntilIso,
        premiumValidUntilLabel: validUntilFr,
        premiumActivatedAt: nowIso,
        lastPaymentMethod: cleanMethod,
        lastPaymentReference: cleanRef,
        createdAt: nowStr,
        boundDeviceId: currentDeviceId || undefined,
        boundDeviceName: currentDeviceId ? currentDeviceName : undefined,
        boundAt: currentDeviceId ? nowStr : undefined,
        lastUsedDeviceId: currentDeviceId || undefined,
        lastUsedDeviceName: currentDeviceId ? currentDeviceName : undefined,
        lastUsedAt: nowStr,
        lastSeenAt: nowTs,
        isOnline: true,
        activeUpdatedAt: nowTs,
        premiumUpdatedAt: nowTs,
        statusUpdatedAt: nowTs,
      };
      keys.push(targetCandidate);
    }

    const idPrefix = cleanMethod === "mtn_momo" ? "MOMO-" : "OM-";
    const newPaymentRequest = {
      id: idPrefix + Date.now().toString(36).toUpperCase() + "-" + Math.floor(100 + Math.random() * 900),
      candidateId: targetCandidate.id,
      username: targetCandidate.username,
      candidateLabel: targetCandidate.label || cleanSenderName,
      paymentMethod: cleanMethod as any,
      senderName: cleanSenderName,
      senderPhone: cleanPhone,
      transactionReference: cleanRef,
      amount: cleanMethod === "interac" ? "29.99 CAD" : cleanMethod === "card" ? "19.99 €" : "14 500 FCFA",
      status: "pending" as const,
      createdAt: nowStr,
      statusUpdatedAt: nowTs,
    };

    const existingRequests = Array.isArray(config.paymentRequests) ? config.paymentRequests : [];
    const updatedRequests = [
      newPaymentRequest,
      ...existingRequests.filter((r: any) => r && r.id !== newPaymentRequest.id),
    ].slice(0, 100);

    const updatedConfig = await persistServerAccessConfigAsync({
      ...config,
      candidateAccessKeys: keys,
      paymentRequests: updatedRequests,
    });

    // Send real-time email notification to admin (mbohoufifen@gmail.com)
    const emailResult = await Promise.race([
      sendPaymentNotificationEmail({
        paymentId: newPaymentRequest.id,
        paymentMethod: newPaymentRequest.paymentMethod,
        amount: newPaymentRequest.amount,
        candidateLabel: newPaymentRequest.candidateLabel,
        username: newPaymentRequest.username,
        senderName: newPaymentRequest.senderName,
        senderPhone: newPaymentRequest.senderPhone,
        transactionReference: newPaymentRequest.transactionReference,
        createdAt: newPaymentRequest.createdAt,
        validUntilLabel: validUntilFr,
        deviceName: currentDeviceName,
        appUrl: getSeoBaseUrl(req),
      }),
      new Promise<{ sent: boolean; error: string }>((resolve) =>
        setTimeout(() => resolve({ sent: false, error: "Délai d'envoi e-mail dépassé." }), 5500)
      ),
    ]);

    const notifiedAt = emailResult.sent
      ? new Date().toLocaleDateString("fr-FR", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })
      : undefined;

    const finalPaymentRequest = {
      ...newPaymentRequest,
      emailNotified: emailResult.sent,
      emailNotifiedAt: notifiedAt,
      emailError: emailResult.sent ? undefined : emailResult.error,
    };

    const latestCfg = readServerAccessConfig();
    const latestRequests = Array.isArray(latestCfg.paymentRequests) ? latestCfg.paymentRequests : [];
    const finalRequests = [
      finalPaymentRequest,
      ...latestRequests.filter((r: any) => r && r.id !== finalPaymentRequest.id),
    ].slice(0, 100);

    const finalConfig = await persistServerAccessConfigAsync({
      ...latestCfg,
      paymentRequests: finalRequests,
    });
    const sanitized = sanitizeConfigWithOnlineStatus(finalConfig);
    broadcastAccessEvent("candidate:updated", {
      id: targetCandidate.id,
      username: targetCandidate.username,
      code: targetCandidate.code,
      active: true,
      isPremium: true,
      premiumValidUntilLabel: validUntilFr,
    });
    broadcastAccessEvent("payment:submitted", finalPaymentRequest);
    broadcastAccessEvent("config:updated", sanitized);

    return res.json({
      success: true,
      isPremium: true,
      validUntil: validUntilIso,
      validUntilLabel: validUntilFr,
      user: sanitizeCandidateSelf(targetCandidate),
      paymentRequest: finalPaymentRequest,
      emailNotified: emailResult.sent,
      config: sanitizePublicConfig(finalConfig),
      message: `Déclaration enregistrée ! Votre accès au Mode Examen Réel est activé immédiatement (jusqu'au ${validUntilFr}).`,
    });
  } catch (err: any) {
    console.error("Error submitting payment declaration:", err);
    return res.status(500).json({ error: "Erreur lors de l'enregistrement de la déclaration de paiement." });
  }
});

// Admin approves a payment request and grants 30 days premium access
app.post("/api/access-control/payment/approve", requireAdminAuth, async (req, res) => {
  try {
    await hydrateAccessConfigFromSupabase(true);
    const { requestId } = req.body;
    if (!requestId) {
      return res.status(400).json({ error: "Identifiant de demande manquant." });
    }

    const config = readServerAccessConfig();
    const requests = Array.isArray(config.paymentRequests) ? [...config.paymentRequests] : [];
    const keys = Array.isArray(config.candidateAccessKeys) ? config.candidateAccessKeys : [];

    const reqIndex = requests.findIndex((r: any) => r && r.id === requestId);
    if (reqIndex === -1) {
      return res.status(404).json({ error: "Demande de paiement introuvable." });
    }

    const pReq = requests[reqIndex];
    const nowTs = Date.now();
    const nowStr = new Date().toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    // 1-month duration
    const oneMonthMs = 30 * 24 * 60 * 60 * 1000;
    const validUntilDate = new Date(nowTs + oneMonthMs);
    const validUntilIso = validUntilDate.toISOString();
    const validUntilFr = validUntilDate.toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

    // Update candidate account
    let updatedCandidate: any = null;
    const updatedKeys = keys.map((k: any) => {
      if (
        k &&
        (k.id === pReq.candidateId ||
          (pReq.username && String(k.username || "").toLowerCase() === String(pReq.username).toLowerCase()) ||
          (pReq.transactionReference && k.lastPaymentReference === pReq.transactionReference))
      ) {
        updatedCandidate = {
          ...k,
          isPremium: true,
          premiumValidUntil: validUntilIso,
          premiumValidUntilLabel: validUntilFr,
          premiumActivatedAt: new Date().toISOString(),
          lastPaymentMethod: pReq.paymentMethod,
          lastPaymentReference: pReq.transactionReference,
          premiumUpdatedAt: nowTs,
          statusUpdatedAt: nowTs,
        };
        return updatedCandidate;
      }
      return k;
    });

    // Mark request as approved
    requests[reqIndex] = {
      ...pReq,
      status: "approved",
      processedAt: nowStr,
      statusUpdatedAt: nowTs,
    };

    const updatedConfig = await persistServerAccessConfigAsync({
      ...config,
      candidateAccessKeys: updatedKeys,
      paymentRequests: requests,
    });
    const sanitized = sanitizeConfigWithOnlineStatus(updatedConfig);
    if (updatedCandidate) {
      broadcastAccessEvent("candidate:updated", {
        id: updatedCandidate.id,
        username: updatedCandidate.username,
        code: updatedCandidate.code,
        active: updatedCandidate.active !== false,
        isPremium: true,
        premiumValidUntilLabel: updatedCandidate.premiumValidUntilLabel,
      });
    }
    broadcastAccessEvent("config:updated", sanitized);

    return res.json({
      success: true,
      paymentRequest: requests[reqIndex],
      candidate: updatedCandidate,
      config: sanitized,
      message: `Paiement validé avec succès. L'accès Mode Examen Réel (1 mois jusqu'au ${validUntilFr}) a été accordé à ${pReq.candidateLabel || pReq.username}.`,
    });
  } catch (err: any) {
    console.error("Error approving payment:", err);
    return res.status(500).json({ error: "Erreur lors de l'approbation du paiement." });
  }
});

// Admin rejects a payment request (and immediately revokes Real Exam access on the candidate account)
app.post("/api/access-control/payment/reject", requireAdminAuth, async (req, res) => {
  try {
    await hydrateAccessConfigFromSupabase(true);
    const { requestId, reason } = req.body;
    if (!requestId) {
      return res.status(400).json({ error: "Identifiant de demande manquant." });
    }

    const config = readServerAccessConfig();
    const requests = Array.isArray(config.paymentRequests) ? [...config.paymentRequests] : [];
    const keys = Array.isArray(config.candidateAccessKeys) ? [...config.candidateAccessKeys] : [];

    const reqIndex = requests.findIndex((r: any) => r && r.id === requestId);
    if (reqIndex === -1) {
      return res.status(404).json({ error: "Demande de paiement introuvable." });
    }

    const pReq = requests[reqIndex];
    const nowTs = Date.now();
    const nowStr = new Date().toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    const finalReason =
      String(reason || "").trim() ||
      "Paiement non reçu ou référence invalide. Votre accès au Mode Examen Réel a été coupé par l'administrateur.";

    let updatedCandidate: any = null;
    const updatedKeys = keys.map((k: any) => {
      if (
        k &&
        (k.id === pReq.candidateId ||
          (pReq.username && String(k.username || "").toLowerCase() === String(pReq.username).toLowerCase()) ||
          (pReq.transactionReference && k.lastPaymentReference === pReq.transactionReference))
      ) {
        const copy = {
          ...k,
          isPremium: false,
          premiumUpdatedAt: nowTs,
          statusUpdatedAt: nowTs,
        };
        delete copy.premiumValidUntil;
        delete copy.premiumValidUntilLabel;
        delete copy.premiumActivatedAt;
        delete copy.lastPaymentMethod;
        delete copy.lastPaymentReference;
        updatedCandidate = copy;
        return copy;
      }
      return k;
    });

    requests[reqIndex] = {
      ...pReq,
      status: "rejected",
      processedAt: nowStr,
      rejectionReason: finalReason,
      statusUpdatedAt: nowTs,
    };

    const updatedConfig = await persistServerAccessConfigAsync({
      ...config,
      candidateAccessKeys: updatedKeys,
      paymentRequests: requests,
    });
    const sanitized = sanitizeConfigWithOnlineStatus(updatedConfig);
    if (updatedCandidate) {
      broadcastAccessEvent("candidate:updated", {
        id: updatedCandidate.id,
        username: updatedCandidate.username,
        code: updatedCandidate.code,
        active: updatedCandidate.active !== false,
        isPremium: false,
        paymentRejected: true,
        rejectionReason: finalReason,
      });
    }
    broadcastAccessEvent("config:updated", sanitized);

    return res.json({
      success: true,
      paymentRequest: requests[reqIndex],
      candidate: updatedCandidate,
      config: sanitized,
      message: `Paiement rejeté et accès Examen Réel immédiatement coupé pour ${pReq.candidateLabel || pReq.username}.`,
    });
  } catch (err: any) {
    console.error("Error rejecting payment:", err);
    return res.status(500).json({ error: "Erreur lors du rejet du paiement." });
  }
});

// Check payment & premium status in real-time (for Candidate polling)
app.get("/api/access-control/payment/status", (req, res) => {
  try {
    const { candidateId, username, requestId } = req.query;
    const config = readServerAccessConfig();
    const keys = Array.isArray(config.candidateAccessKeys) ? config.candidateAccessKeys : [];
    const requests = Array.isArray(config.paymentRequests) ? config.paymentRequests : [];

    const cleanUser = String(username || "").trim().toLowerCase();
    const cleanCandId = String(candidateId || "").trim();

    const candidate = keys.find(
      (k: any) =>
        k &&
        ((cleanCandId && k.id === cleanCandId) ||
          (cleanUser && String(k.username || "").toLowerCase() === cleanUser))
    );

    let specificRequest: any = null;
    if (requestId) {
      specificRequest = requests.find((r: any) => r && r.id === requestId);
    } else if (candidate) {
      specificRequest = requests.find(
        (r: any) =>
          r && (r.candidateId === candidate.id || (candidate.username && r.username === candidate.username))
      );
    }

    return res.json({
      isPremium: Boolean(candidate?.isPremium),
      validUntilLabel: candidate?.premiumValidUntilLabel,
      requestStatus: specificRequest?.status || (candidate?.isPremium ? "approved" : "none"),
      paymentRequest: specificRequest || null,
    });
  } catch (err: any) {
    return res.status(500).json({ error: "Erreur vérification statut paiement." });
  }
});

// ==================== SASPAY AUTOMATIC PAYMENT INTEGRATION ====================
const SASPAY_ALLOWED_HOSTS = new Set(["api.saspay.me", "sandbox-api.saspay.me"]);
const SASPAY_PRICE_XAF = 14500;
const saspayFulfillmentInFlight = new Map<string, Promise<any>>();

function resolveSasPayConfig() {
  const rawSecret = cleanCredentialString(process.env.SASPAY_SECRET_KEY || "");
  const secretKey = rawSecret
    .replace(/^authorization\s*:\s*/i, "")
    .replace(/^bearer\s+/i, "")
    .trim();
  const webhookSecret = cleanCredentialString(process.env.SASPAY_WEBHOOK_SECRET || "");
  if (!secretKey) {
    return {
      configured: false,
      mode: "none" as const,
      secretKey: "",
      webhookSecret,
      baseUrl: "https://sandbox-api.saspay.me/api/v1",
    };
  }
  const isSandbox = secretKey.startsWith("sk_test_");
  const defaultBaseUrl = isSandbox
    ? "https://sandbox-api.saspay.me/api/v1"
    : "https://api.saspay.me/api/v1";

  let baseUrl = defaultBaseUrl;
  const customBase = cleanCredentialString(process.env.SASPAY_API_BASE_URL || "");
  if (customBase) {
    try {
      const parsed = new URL(customBase);
      if (parsed.protocol === "https:" && SASPAY_ALLOWED_HOSTS.has(parsed.hostname.toLowerCase())) {
        baseUrl = customBase.replace(/\/+$/, "");
      }
    } catch {
      // ignore invalid custom base URL
    }
  }

  return {
    configured: true,
    mode: isSandbox ? ("sandbox" as const) : ("live" as const),
    secretKey,
    webhookSecret,
    baseUrl,
  };
}

function sanitizeSasPayCheckoutUrl(rawUrl: unknown): string {
  if (typeof rawUrl !== "string" || !rawUrl.trim()) return "";
  try {
    const parsed = new URL(rawUrl.trim());
    const host = parsed.hostname.toLowerCase();
    if (parsed.protocol === "https:" && (host === "saspay.me" || host.endsWith(".saspay.me"))) {
      return parsed.toString();
    }
  } catch {
    // invalid URL
  }
  return "";
}

function normalizeCameroonPhoneE164(rawPhone: string): string | null {
  const clean = String(rawPhone || "").replace(/\s+/g, "").trim();
  const digits = clean.replace(/[^0-9]/g, "");
  if (digits.length === 9 && /^6[2-9][0-9]{7}$/.test(digits)) {
    return `+237${digits}`;
  }
  if (digits.length === 12 && /^2376[2-9][0-9]{7}$/.test(digits)) {
    return `+${digits}`;
  }
  return null;
}

function splitFirstAndLastName(fullName: string): { firstName: string; lastName: string } {
  const parts = String(fullName || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return { firstName: "Candidat", lastName: "TCF" };
  if (parts.length === 1) return { firstName: parts[0], lastName: "TCF" };
  return {
    firstName: parts[0],
    lastName: parts.slice(1).join(" "),
  };
}

function normalizeSasPayStatus(rawStatus: unknown): "SUCCESS" | "FAILED" | "PENDING" {
  const s = String(rawStatus || "").trim().toUpperCase();
  if (["SUCCESS", "SUCCEEDED", "PAID", "COMPLETED", "APPROVED"].includes(s)) {
    return "SUCCESS";
  }
  if (["FAILED", "FAIL", "CANCELLED", "CANCELED", "EXPIRED", "REJECTED", "DECLINED"].includes(s)) {
    return "FAILED";
  }
  return "PENDING";
}

async function saspayApiRequest(
  method: "GET" | "POST",
  endpointPath: string,
  body?: Record<string, any>,
  idempotencyKey?: string
): Promise<{ ok: boolean; status: number; json: any; errorMessage?: string }> {
  const cfg = resolveSasPayConfig();
  if (!cfg.configured) {
    return {
      ok: false,
      status: 503,
      json: null,
      errorMessage: "SasPay n'est pas encore configuré (SASPAY_SECRET_KEY manquant dans les Secrets).",
    };
  }

  const cleanPath = endpointPath.startsWith("/") ? endpointPath : `/${endpointPath}`;
  const targetUrl = new URL(`${cfg.baseUrl}${cleanPath}`);
  if (targetUrl.protocol !== "https:" || !SASPAY_ALLOWED_HOSTS.has(targetUrl.hostname.toLowerCase())) {
    return { ok: false, status: 400, json: null, errorMessage: "Hôte SasPay non autorisé." };
  }

  const headers: Record<string, string> = {
    Authorization: `Bearer ${cfg.secretKey}`,
    "Content-Type": "application/json",
    Accept: "application/json",
  };
  if (idempotencyKey) {
    headers["Idempotency-Key"] = idempotencyKey;
  }

  try {
    const resp = await fetch(targetUrl.toString(), {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(15000),
    });
    const json = await resp.json().catch(() => null);
    const errMsg =
      (json &&
        (json.message ||
          json.detail ||
          json?.error?.detail ||
          json?.error?.message ||
          (typeof json.error === "string" ? json.error : undefined) ||
          json?.data?.message ||
          json?.data?.detail)) ||
      (!resp.ok ? `Erreur SasPay (${resp.status})` : undefined);
    return { ok: resp.ok, status: resp.status, json, errorMessage: errMsg ? String(errMsg) : undefined };
  } catch (err: any) {
    return {
      ok: false,
      status: 502,
      json: null,
      errorMessage: err?.name === "TimeoutError" ? "Délai de réponse SasPay dépassé." : "Impossible de joindre l'API SasPay.",
    };
  }
}

async function querySasPayTransactionStatus(saspayId: string, saspayType?: string): Promise<{
  normalizedStatus: "SUCCESS" | "FAILED" | "PENDING";
  rawStatus: string;
  amountNumber?: number;
  currency?: string;
  checkoutUrl?: string;
  data?: any;
  error?: string;
}> {
  const cleanId = String(saspayId || "").trim();
  if (!cleanId) {
    return { normalizedStatus: "PENDING", rawStatus: "UNKNOWN" };
  }

  const paths =
    saspayType === "checkout"
      ? [
          `/checkout-sessions/${encodeURIComponent(cleanId)}/status/`,
          `/checkout-sessions/${encodeURIComponent(cleanId)}/`,
          `/payments/${encodeURIComponent(cleanId)}/verify/`,
        ]
      : [
          `/payments/${encodeURIComponent(cleanId)}/verify/`,
          `/checkout-sessions/${encodeURIComponent(cleanId)}/status/`,
          `/checkout-sessions/${encodeURIComponent(cleanId)}/`,
        ];

  let lastError: string | undefined;
  for (const p of paths) {
    const res = await saspayApiRequest("GET", p);
    if (res.ok && res.json) {
      const payload = res.json.data && typeof res.json.data === "object" ? res.json.data : res.json;
      const rawStatus = String(payload?.status || payload?.transaction?.status || "PENDING").trim();
      const amountVal = payload?.amount ?? payload?.transaction?.amount;
      const amountNumber = amountVal !== undefined && amountVal !== null ? Number(amountVal) : undefined;
      const currency = payload?.currency ? String(payload.currency).toUpperCase() : undefined;
      const checkoutUrl = sanitizeSasPayCheckoutUrl(payload?.checkout_url);
      return {
        normalizedStatus: normalizeSasPayStatus(rawStatus),
        rawStatus,
        amountNumber: Number.isFinite(amountNumber) ? amountNumber : undefined,
        currency,
        checkoutUrl: checkoutUrl || undefined,
        data: payload,
      };
    }
    lastError = res.errorMessage;
  }

  return { normalizedStatus: "PENDING", rawStatus: "PENDING", error: lastError };
}

async function fulfillSasPayTransaction(params: {
  requestId?: string;
  saspayId?: string;
  verifiedAmount?: number;
  verifiedCurrency?: string;
  rawStatus?: string;
  appUrl?: string;
}): Promise<{
  fulfilled: boolean;
  isPremium: boolean;
  validUntilLabel?: string;
  paymentRequest?: any;
  candidate?: any;
  config?: any;
  error?: string;
}> {
  const lockKey = String(params.requestId || params.saspayId || "");
  if (lockKey && saspayFulfillmentInFlight.has(lockKey)) {
    return saspayFulfillmentInFlight.get(lockKey)!;
  }

  const runner = (async () => {
    await hydrateAccessConfigFromSupabase(true);
    const config = readServerAccessConfig();
    const requests = Array.isArray(config.paymentRequests) ? [...config.paymentRequests] : [];
    const keys = Array.isArray(config.candidateAccessKeys) ? [...config.candidateAccessKeys] : [];

    const reqIndex = requests.findIndex(
      (r: any) =>
        r &&
        ((params.requestId && r.id === params.requestId) ||
          (params.saspayId && (r.saspayId === params.saspayId || r.transactionReference === params.saspayId)))
    );

    if (reqIndex === -1) {
      return { fulfilled: false, isPremium: false, error: "Transaction introuvable." };
    }

    const pReq = requests[reqIndex];
    if (pReq.provider !== "saspay" || !pReq.saspayId) {
      return { fulfilled: false, isPremium: false, error: "Transaction non SasPay." };
    }

    // Verify amount & currency when returned by SasPay
    if (
      typeof params.verifiedAmount === "number" &&
      Number.isFinite(params.verifiedAmount) &&
      params.verifiedAmount > 0 &&
      params.verifiedAmount < SASPAY_PRICE_XAF
    ) {
      return {
        fulfilled: false,
        isPremium: false,
        paymentRequest: pReq,
        error: `Montant payé insuffisant (${params.verifiedAmount} au lieu de ${SASPAY_PRICE_XAF} FCFA).`,
      };
    }
    if (params.verifiedCurrency && params.verifiedCurrency !== "XAF") {
      return {
        fulfilled: false,
        isPremium: false,
        paymentRequest: pReq,
        error: `Devise inattendue (${params.verifiedCurrency}).`,
      };
    }

    // Idempotent check if already approved
    if (pReq.status === "approved") {
      const existingCand = keys.find(
        (k: any) =>
          k &&
          (k.id === pReq.candidateId ||
            (pReq.username && String(k.username || "").toLowerCase() === String(pReq.username).toLowerCase()))
      );
      if (existingCand && isCandidatePremiumActive(existingCand)) {
        return {
          fulfilled: true,
          isPremium: true,
          validUntilLabel: existingCand.premiumValidUntilLabel,
          paymentRequest: pReq,
          candidate: sanitizeCandidateSelf(existingCand),
          config: sanitizePublicConfig(config),
        };
      }
    }

    const nowTs = Date.now();
    const nowIso = new Date(nowTs).toISOString();
    const nowStr = new Date().toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    const validUntilDate = new Date(nowTs + 30 * 24 * 60 * 60 * 1000);
    const validUntilIso = validUntilDate.toISOString();
    const validUntilFr = validUntilDate.toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

    const candIndex = keys.findIndex(
      (k: any) =>
        k &&
        (k.id === pReq.candidateId ||
          (pReq.username && String(k.username || "").toLowerCase() === String(pReq.username).toLowerCase()))
    );

    let updatedCandidate: any = null;
    if (candIndex !== -1) {
      updatedCandidate = {
        ...keys[candIndex],
        active: true,
        isPremium: true,
        premiumValidUntil: validUntilIso,
        premiumValidUntilLabel: validUntilFr,
        premiumActivatedAt: nowIso,
        lastPaymentMethod: pReq.paymentMethod,
        lastPaymentReference: pReq.saspayId || pReq.transactionReference,
        lastUsedAt: nowStr,
        lastSeenAt: nowTs,
        premiumUpdatedAt: nowTs,
        statusUpdatedAt: nowTs,
      };
      keys[candIndex] = updatedCandidate;
    } else {
      updatedCandidate = {
        id: pReq.candidateId || `user-${nowTs}`,
        username: pReq.username || `candidat-${nowTs.toString(36).slice(-4)}`,
        password: "password123",
        label: pReq.candidateLabel || pReq.senderName || "Candidat",
        code: String(pReq.username || "TCF").toUpperCase(),
        active: true,
        isPremium: true,
        premiumValidUntil: validUntilIso,
        premiumValidUntilLabel: validUntilFr,
        premiumActivatedAt: nowIso,
        lastPaymentMethod: pReq.paymentMethod,
        lastPaymentReference: pReq.saspayId || pReq.transactionReference,
        createdAt: nowStr,
        lastUsedAt: nowStr,
        lastSeenAt: nowTs,
        isOnline: true,
        activeUpdatedAt: nowTs,
        premiumUpdatedAt: nowTs,
        statusUpdatedAt: nowTs,
      };
      keys.push(updatedCandidate);
    }

    let approvedReq: any = {
      ...pReq,
      status: "approved" as const,
      saspayStatus: params.rawStatus || "SUCCESS",
      processedAt: nowStr,
      statusUpdatedAt: nowTs,
    };
    requests[reqIndex] = approvedReq;

    let savedCfg = await persistServerAccessConfigAsync({
      ...config,
      candidateAccessKeys: keys,
      paymentRequests: requests,
    });

    if (!approvedReq.emailNotified) {
      const emailRes = await Promise.race([
        sendPaymentNotificationEmail({
          paymentId: approvedReq.id,
          paymentMethod: `${approvedReq.paymentMethod} (SasPay Automatique)`,
          amount: approvedReq.amount,
          candidateLabel: approvedReq.candidateLabel,
          username: approvedReq.username,
          senderName: approvedReq.senderName,
          senderPhone: approvedReq.senderPhone,
          transactionReference: approvedReq.saspayId || approvedReq.transactionReference,
          createdAt: approvedReq.createdAt,
          validUntilLabel: validUntilFr,
          appUrl: params.appUrl,
        }),
        new Promise<{ sent: boolean; error: string }>((resolve) =>
          setTimeout(() => resolve({ sent: false, error: "Délai d'envoi e-mail dépassé." }), 5500)
        ),
      ]);

      approvedReq = {
        ...approvedReq,
        emailNotified: emailRes.sent,
        emailNotifiedAt: emailRes.sent ? nowStr : undefined,
        emailError: emailRes.sent ? undefined : emailRes.error,
      };
      const latest = readServerAccessConfig();
      const latestReqs = Array.isArray(latest.paymentRequests) ? latest.paymentRequests : [];
      savedCfg = await persistServerAccessConfigAsync({
        ...latest,
        paymentRequests: latestReqs.map((r: any) => (r && r.id === approvedReq.id ? approvedReq : r)),
      });
    }

    const sanitized = sanitizeConfigWithOnlineStatus(savedCfg);
    broadcastAccessEvent("candidate:updated", {
      id: updatedCandidate.id,
      username: updatedCandidate.username,
      code: updatedCandidate.code,
      active: true,
      isPremium: true,
      premiumValidUntilLabel: validUntilFr,
    });
    broadcastAccessEvent("payment:submitted", approvedReq);
    broadcastAccessEvent("config:updated", sanitized);

    return {
      fulfilled: true,
      isPremium: true,
      validUntilLabel: validUntilFr,
      paymentRequest: approvedReq,
      candidate: sanitizeCandidateSelf(updatedCandidate),
      config: sanitizePublicConfig(savedCfg),
    };
  })();

  if (lockKey) {
    saspayFulfillmentInFlight.set(lockKey, runner);
  }
  try {
    return await runner;
  } finally {
    if (lockKey) {
      saspayFulfillmentInFlight.delete(lockKey);
    }
  }
}

async function markSasPayTransactionRejected(params: {
  requestId?: string;
  saspayId?: string;
  reason?: string;
  rawStatus?: string;
}) {
  await hydrateAccessConfigFromSupabase(true);
  const config = readServerAccessConfig();
  const requests = Array.isArray(config.paymentRequests) ? [...config.paymentRequests] : [];
  const reqIndex = requests.findIndex(
    (r: any) =>
      r &&
      ((params.requestId && r.id === params.requestId) ||
        (params.saspayId && (r.saspayId === params.saspayId || r.transactionReference === params.saspayId)))
  );
  if (reqIndex === -1) return null;
  if (requests[reqIndex].status === "approved") return requests[reqIndex];

  const nowTs = Date.now();
  const nowStr = new Date().toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
  const updatedReq = {
    ...requests[reqIndex],
    status: "rejected" as const,
    saspayStatus: params.rawStatus || "FAILED",
    rejectionReason: params.reason || "Paiement annulé, expiré ou refusé par l'opérateur.",
    processedAt: nowStr,
    statusUpdatedAt: nowTs,
  };
  requests[reqIndex] = updatedReq;
  const savedCfg = await persistServerAccessConfigAsync({ ...config, paymentRequests: requests });
  broadcastAccessEvent("config:updated", sanitizeConfigWithOnlineStatus(savedCfg));
  return updatedReq;
}

app.get("/api/payments/saspay/config", (_req, res) => {
  const cfg = resolveSasPayConfig();
  res.setHeader("Cache-Control", "no-store");
  return res.json({
    configured: cfg.configured,
    mode: cfg.mode,
    hasWebhookSecret: Boolean(cfg.webhookSecret),
    amountXaf: SASPAY_PRICE_XAF,
  });
});

app.get("/api/payments/saspay/health", requireAdminAuth, async (_req, res) => {
  res.setHeader("Cache-Control", "no-store");
  const cfg = resolveSasPayConfig();
  if (!cfg.configured) {
    return res.json({
      configured: false,
      mode: "none",
      hasWebhookSecret: false,
      amountXaf: SASPAY_PRICE_XAF,
      reachable: false,
      authenticated: false,
      message: "Clé SASPAY_SECRET_KEY absente des Secrets du serveur.",
    });
  }

  const keyFormatValid = cfg.secretKey.startsWith("sk_live_") || cfg.secretKey.startsWith("sk_test_");
  const looksLikePublicKey = cfg.secretKey.startsWith("pk_live_") || cfg.secretKey.startsWith("pk_test_");
  const hasWhitespace = /\s/.test(cfg.secretKey);
  const containsSkToken = cfg.secretKey.includes("sk_live_") || cfg.secretKey.includes("sk_test_");
  const hasEnvAssignment = /^[A-Z0-9_]+\s*=/.test(cfg.secretKey);
  let detectedCategory: string = keyFormatValid ? "valid_sk" : "unknown";
  if (looksLikePublicKey) detectedCategory = "public_key";
  else if (cfg.secretKey.startsWith("whsec_")) detectedCategory = "webhook_secret";
  else if (cfg.secretKey.startsWith("sp_") || cfg.secretKey.startsWith("rk_") || cfg.secretKey.startsWith("live_") || cfg.secretKey.startsWith("test_")) detectedCategory = "wrong_saspay_prefix";
  else if (cfg.secretKey.startsWith("sb_") || cfg.secretKey.startsWith("re_") || cfg.secretKey.startsWith("eyJ") || cfg.secretKey.startsWith("AIza") || cfg.secretKey.startsWith("http")) detectedCategory = "other_service_token";

  // Probe live/sandbox SasPay API auth with GET /checkout-sessions/ (never creates a charge)
  const probe = await saspayApiRequest("GET", "/checkout-sessions/?page=1&page_size=1");
  const isReachable = probe.status !== 502 && probe.status !== 503;
  const isAuthenticated = isReachable && probe.status !== 401 && probe.status !== 403;
  const modeLabel = cfg.mode === "live" ? "Production (LIVE)" : "Sandbox (TEST)";
  const upstreamDetail = probe.errorMessage ? ` — ${probe.errorMessage}` : "";

  let message = "";
  if (!isReachable) {
    message = probe.errorMessage || "Serveur SasPay temporairement injoignable.";
  } else if (looksLikePublicKey) {
    message = `Clé publique détectée (${probe.status}) : utilisez votre clé SECRÈTE (sk_live_... ou sk_test_...), pas une clé publique (pk_...).`;
  } else if (!keyFormatValid || hasWhitespace) {
    message = `Format de SASPAY_SECRET_KEY invalide (${probe.status})${upstreamDetail} : la clé doit commencer par sk_live_ (Production) ou sk_test_ (Sandbox), sans espace.`;
  } else if (!isAuthenticated) {
    message = `Clé SasPay refusée (${probe.status}) en ${modeLabel}${upstreamDetail}. Vérifiez qu'elle est active dans SasPay (Développeur → Clés API) et sans restriction IP bloquante.`;
  } else {
    message = `Connexion API SasPay ${modeLabel} authentifiée et opérationnelle (HTTP ${probe.status}).`;
  }

  return res.json({
    configured: true,
    mode: cfg.mode,
    keyFormatValid,
    looksLikePublicKey,
    hasWhitespace,
    containsSkToken,
    hasEnvAssignment,
    detectedCategory,
    keyLength: cfg.secretKey.length,
    baseUrl: cfg.baseUrl,
    hasWebhookSecret: Boolean(cfg.webhookSecret),
    amountXaf: SASPAY_PRICE_XAF,
    reachable: isReachable,
    authenticated: isAuthenticated,
    httpStatus: probe.status,
    upstreamDetail: probe.errorMessage || null,
    message,
  });
});

app.post("/api/payments/saspay/init", async (req, res) => {
  try {
    const spCfg = resolveSasPayConfig();
    if (!spCfg.configured) {
      return res.status(503).json({
        error: "SasPay n'est pas encore configuré. Ajoutez SASPAY_SECRET_KEY dans les Secrets du serveur.",
      });
    }

    await hydrateAccessConfigFromSupabase(true);
    const {
      candidateId,
      username,
      paymentMethod,
      senderName,
      senderPhone,
      customerEmail,
      deviceId,
      deviceName,
    } = req.body || {};

    const cleanMethod = String(paymentMethod || "orange_money").trim();
    if (!["orange_money", "mtn_momo", "card"].includes(cleanMethod)) {
      return res.status(400).json({ error: "Moyen de paiement SasPay non pris en charge." });
    }

    const cleanName = String(senderName || username || "").trim();
    if (!cleanName || cleanName.length < 2) {
      return res.status(400).json({ error: "Veuillez saisir votre nom complet (au moins 2 caractères)." });
    }

    let phoneE164 = "";
    if (cleanMethod === "orange_money" || cleanMethod === "mtn_momo") {
      const normalized = normalizeCameroonPhoneE164(String(senderPhone || ""));
      if (!normalized) {
        const label = cleanMethod === "mtn_momo" ? "MTN Mobile Money" : "Orange Money";
        return res.status(400).json({
          error: `Numéro ${label} camerounais invalide (ex: 694374187 ou +237 6XXXXXXXX).`,
        });
      }
      phoneE164 = normalized;
    } else if (senderPhone) {
      phoneE164 = normalizeCameroonPhoneE164(String(senderPhone)) || "";
    }

    const rawEmail = String(customerEmail || "").trim().toLowerCase();
    const safeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawEmail)
      ? rawEmail
      : `${String(username || "candidat").replace(/[^a-z0-9]/gi, "").toLowerCase() || "candidat"}@preptcf-canada.app`;

    const config = readServerAccessConfig();
    const keys = Array.isArray(config.candidateAccessKeys) ? [...config.candidateAccessKeys] : [];
    const cleanCandId = String(candidateId || "").trim();
    const cleanUser = String(username || "").trim().toLowerCase();

    let candidateIndex =
      !cleanCandId || cleanCandId === "general" || cleanCandId === "master"
        ? -1
        : keys.findIndex(
            (k: any) =>
              k &&
              (k.id === cleanCandId ||
                (cleanUser && cleanUser !== "candidat_general" && String(k.username || "").toLowerCase() === cleanUser))
          );
    if (candidateIndex === -1 && cleanUser && cleanUser !== "candidat_general") {
      candidateIndex = keys.findIndex(
        (k: any) =>
          k &&
          (String(k.username || "").toLowerCase() === cleanUser ||
            String(k.code || "").toUpperCase() === cleanUser.toUpperCase())
      );
    }

    if (candidateIndex !== -1 && keys[candidateIndex].active === false) {
      return res.status(403).json({ error: "Votre compte utilisateur a été désactivé par l'administrateur." });
    }

    const nowTs = Date.now();
    const nowStr = new Date().toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    const currentDeviceId = String(deviceId || "").trim();
    const currentDeviceName = String(deviceName || "").trim() || "Appareil Utilisateur";

    let targetCandidate: any;
    if (candidateIndex !== -1) {
      targetCandidate = keys[candidateIndex];
    } else {
      const slugBase = cleanName.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 14) || "candidat";
      const safeUsername =
        cleanUser && cleanUser !== "candidat_general" ? cleanUser : `${slugBase}-${nowTs.toString(36).slice(-4)}`;
      targetCandidate = {
        id: cleanCandId && cleanCandId !== "general" && cleanCandId !== "master" ? cleanCandId : "user-" + nowTs,
        username: safeUsername,
        password: "password123",
        label: cleanName || safeUsername,
        code: safeUsername.toUpperCase(),
        active: true,
        isPremium: false,
        createdAt: nowStr,
        boundDeviceId: currentDeviceId || undefined,
        boundDeviceName: currentDeviceId ? currentDeviceName : undefined,
        boundAt: currentDeviceId ? nowStr : undefined,
        lastUsedDeviceId: currentDeviceId || undefined,
        lastUsedDeviceName: currentDeviceId ? currentDeviceName : undefined,
        lastUsedAt: nowStr,
        lastSeenAt: nowTs,
        isOnline: true,
        activeUpdatedAt: nowTs,
        statusUpdatedAt: nowTs,
      };
      keys.push(targetCandidate);
    }

    const requestId = `SP-${Date.now().toString(36).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;
    const appBaseUrl = getSeoBaseUrl(req).replace(/\/+$/, "");
    const safeReturnUrl = `${appBaseUrl}/?payment_ref=${encodeURIComponent(requestId)}`;
    const { firstName, lastName } = splitFirstAndLastName(cleanName);

    let saspayType: "softpay" | "checkout" = cleanMethod === "card" ? "checkout" : "softpay";
    let saspayId = "";
    let checkoutUrl = "";
    let instructions = "";
    let requiresOtp = false;
    let initialRawStatus = "PENDING";

    if (cleanMethod === "orange_money" || cleanMethod === "mtn_momo") {
      const networkCode = cleanMethod === "mtn_momo" ? "mtn_cm" : "orange_cm";
      const softRes = await saspayApiRequest(
        "POST",
        "/payments/softpay/",
        {
          amount: `${SASPAY_PRICE_XAF}.00`,
          currency: "XAF",
          country: "CM",
          network: networkCode,
          description: `Pass Examen Réel TCF Canada - ${targetCandidate.label}`,
          customer: {
            email: safeEmail,
            first_name: firstName,
            last_name: lastName,
            phone: phoneE164,
          },
          metadata: {
            internal_request_id: requestId,
            candidate_id: targetCandidate.id,
            username: targetCandidate.username,
          },
        },
        crypto.randomUUID()
      );

      if (softRes.ok && softRes.json) {
        const d = softRes.json.data && typeof softRes.json.data === "object" ? softRes.json.data : softRes.json;
        saspayId = String(d?.id || d?.payment_id || d?.transaction_id || "").trim();
        checkoutUrl = sanitizeSasPayCheckoutUrl(d?.checkout_url);
        instructions = String(d?.instructions || d?.message || "").trim();
        initialRawStatus = String(d?.status || "PENDING").trim();
        requiresOtp = Boolean(d?.requires_otp || initialRawStatus.toUpperCase() === "OTP_REQUIRED");
      } else if (softRes.status === 401 || softRes.status === 403) {
        return res.status(502).json({
          error:
            "Clé API SasPay refusée (401/403). Vérifiez que SASPAY_SECRET_KEY est valide et autorisée en Encaissement.",
        });
      } else {
        // Fallback smoothly to Hosted Checkout Session if Softpay isn't active for this channel/sandbox case
        saspayType = "checkout";
      }
    }

    if (saspayType === "checkout" && !saspayId) {
      const csRes = await saspayApiRequest("POST", "/checkout-sessions/", {
        amount: `${SASPAY_PRICE_XAF}.00`,
        currency: "XAF",
        description: `Pass Examen Réel TCF Canada (30 jours) - ${targetCandidate.label}`,
        customer_email: safeEmail,
        customer_name: cleanName,
        ...(phoneE164 ? { customer_phone: phoneE164 } : {}),
        return_url: safeReturnUrl,
        metadata: {
          internal_request_id: requestId,
          candidate_id: targetCandidate.id,
          username: targetCandidate.username,
          payment_method: cleanMethod,
        },
      });

      if (!csRes.ok || !csRes.json) {
        return res.status(502).json({
          error: csRes.errorMessage || "SasPay n'a pas pu initialiser la session de paiement. Réessayez.",
        });
      }

      const d = csRes.json.data && typeof csRes.json.data === "object" ? csRes.json.data : csRes.json;
      saspayId = String(d?.id || d?.session_id || "").trim();
      checkoutUrl = sanitizeSasPayCheckoutUrl(d?.checkout_url);
      initialRawStatus = String(d?.status || "PENDING").trim();
    }

    if (!saspayId) {
      return res.status(502).json({
        error: "Réponse inattendue de SasPay : identifiant de transaction manquant.",
      });
    }

    const newPaymentRequest = {
      id: requestId,
      candidateId: targetCandidate.id,
      username: targetCandidate.username,
      candidateLabel: targetCandidate.label || cleanName,
      paymentMethod: cleanMethod as "orange_money" | "mtn_momo" | "card",
      provider: "saspay" as const,
      saspayId,
      saspayType,
      saspayStatus: initialRawStatus,
      checkoutUrl: checkoutUrl || undefined,
      senderName: cleanName,
      senderPhone: phoneE164 || undefined,
      transactionReference: saspayId,
      amount: "14 500 FCFA",
      status: "pending" as const,
      createdAt: nowStr,
      statusUpdatedAt: nowTs,
    };

    const existingRequests = Array.isArray(config.paymentRequests) ? config.paymentRequests : [];
    const updatedConfig = await persistServerAccessConfigAsync({
      ...config,
      candidateAccessKeys: keys,
      paymentRequests: [newPaymentRequest, ...existingRequests.filter((r: any) => r && r.id !== requestId)].slice(0, 100),
    });
    broadcastAccessEvent("payment:submitted", newPaymentRequest);
    broadcastAccessEvent("config:updated", sanitizeConfigWithOnlineStatus(updatedConfig));

    // If SasPay sandbox/instant test already marked it SUCCESS immediately, fulfill now
    if (normalizeSasPayStatus(initialRawStatus) === "SUCCESS") {
      const fulfilled = await fulfillSasPayTransaction({
        requestId,
        saspayId,
        rawStatus: initialRawStatus,
        appUrl: appBaseUrl,
      });
      if (fulfilled.fulfilled) {
        return res.json({
          success: true,
          mode: spCfg.mode,
          requestId,
          saspayId,
          saspayType,
          requestStatus: "approved",
          isPremium: true,
          validUntilLabel: fulfilled.validUntilLabel,
          user: fulfilled.candidate,
          config: fulfilled.config,
          paymentRequest: fulfilled.paymentRequest,
        });
      }
    }

    return res.json({
      success: true,
      mode: spCfg.mode,
      requestId,
      saspayId,
      saspayType,
      requestStatus: "pending",
      isPremium: false,
      checkoutUrl: checkoutUrl || undefined,
      instructions: instructions || undefined,
      requiresOtp,
      user: sanitizeCandidateSelf(targetCandidate),
      paymentRequest: newPaymentRequest,
    });
  } catch (err: any) {
    console.error("SasPay init error:", err);
    return res.status(500).json({ error: "Erreur serveur lors de l'initialisation du paiement SasPay." });
  }
});

app.post("/api/payments/saspay/confirm-otp", async (req, res) => {
  try {
    const spCfg = resolveSasPayConfig();
    if (!spCfg.configured) {
      return res.status(503).json({ error: "SasPay n'est pas configuré." });
    }
    const { requestId, otp } = req.body || {};
    const cleanReqId = String(requestId || "").trim();
    const cleanOtp = String(otp || "").trim();
    if (!cleanReqId || !/^[a-zA-Z0-9]{4,10}$/.test(cleanOtp)) {
      return res.status(400).json({ error: "Veuillez saisir un code OTP valide." });
    }

    await hydrateAccessConfigFromSupabase(true);
    const config = readServerAccessConfig();
    const requests = Array.isArray(config.paymentRequests) ? config.paymentRequests : [];
    const reqRecord = requests.find((r: any) => r && r.id === cleanReqId);
    if (!reqRecord || !reqRecord.saspayId) {
      return res.status(404).json({ error: "Transaction SasPay introuvable." });
    }

    const otpRes = await saspayApiRequest(
      "POST",
      `/payments/${encodeURIComponent(reqRecord.saspayId)}/confirm-otp/`,
      { otp: cleanOtp }
    );
    if (!otpRes.ok) {
      return res.status(400).json({ error: otpRes.errorMessage || "Code OTP refusé par l'opérateur." });
    }

    const statusCheck = await querySasPayTransactionStatus(reqRecord.saspayId, reqRecord.saspayType);
    if (statusCheck.normalizedStatus === "SUCCESS") {
      const fulfilled = await fulfillSasPayTransaction({
        requestId: reqRecord.id,
        saspayId: reqRecord.saspayId,
        verifiedAmount: statusCheck.amountNumber,
        verifiedCurrency: statusCheck.currency,
        rawStatus: statusCheck.rawStatus,
        appUrl: getSeoBaseUrl(req),
      });
      if (fulfilled.fulfilled) {
        return res.json({
          success: true,
          isPremium: true,
          requestStatus: "approved",
          validUntilLabel: fulfilled.validUntilLabel,
          user: fulfilled.candidate,
          config: fulfilled.config,
          paymentRequest: fulfilled.paymentRequest,
        });
      }
    }

    return res.json({
      success: true,
      isPremium: false,
      requestStatus: "pending",
      message: "Code OTP transmis. Vérification du paiement en cours...",
    });
  } catch (err: any) {
    console.error("SasPay OTP error:", err);
    return res.status(500).json({ error: "Erreur lors de la confirmation OTP SasPay." });
  }
});

app.get("/api/payments/saspay/status", async (req, res) => {
  try {
    const requestId = String(req.query.requestId || "").trim();
    const candidateId = String(req.query.candidateId || "").trim();
    const username = String(req.query.username || "").trim().toLowerCase();

    await hydrateAccessConfigFromSupabase(true);
    const config = readServerAccessConfig();
    const requests = Array.isArray(config.paymentRequests) ? config.paymentRequests : [];
    const keys = Array.isArray(config.candidateAccessKeys) ? config.candidateAccessKeys : [];

    const reqRecord = requestId
      ? requests.find((r: any) => r && r.id === requestId)
      : requests.find(
          (r: any) =>
            r &&
            r.provider === "saspay" &&
            ((candidateId && r.candidateId === candidateId) || (username && r.username === username))
        );

    const candidate = keys.find(
      (k: any) =>
        k &&
        ((candidateId && k.id === candidateId) ||
          (username && String(k.username || "").toLowerCase() === username) ||
          (reqRecord && k.id === reqRecord.candidateId))
    );

    if (reqRecord?.status === "approved" || (candidate && isCandidatePremiumActive(candidate))) {
      return res.json({
        isPremium: true,
        requestStatus: "approved",
        validUntilLabel: candidate?.premiumValidUntilLabel,
        user: sanitizeCandidateSelf(candidate),
        paymentRequest: reqRecord || null,
        config: sanitizePublicConfig(config),
      });
    }

    if (reqRecord?.status === "rejected") {
      return res.json({
        isPremium: false,
        requestStatus: "rejected",
        rejectionReason: reqRecord.rejectionReason,
        paymentRequest: reqRecord,
      });
    }

    if (reqRecord?.saspayId && resolveSasPayConfig().configured) {
      const check = await querySasPayTransactionStatus(reqRecord.saspayId, reqRecord.saspayType);
      if (check.normalizedStatus === "SUCCESS") {
        const fulfilled = await fulfillSasPayTransaction({
          requestId: reqRecord.id,
          saspayId: reqRecord.saspayId,
          verifiedAmount: check.amountNumber,
          verifiedCurrency: check.currency,
          rawStatus: check.rawStatus,
          appUrl: getSeoBaseUrl(req),
        });
        if (fulfilled.fulfilled) {
          return res.json({
            isPremium: true,
            requestStatus: "approved",
            validUntilLabel: fulfilled.validUntilLabel,
            user: fulfilled.candidate,
            config: fulfilled.config,
            paymentRequest: fulfilled.paymentRequest,
          });
        }
        return res.json({
          isPremium: false,
          requestStatus: "rejected",
          rejectionReason: fulfilled.error || "Montant ou devise invalide.",
          paymentRequest: reqRecord,
        });
      }

      if (check.normalizedStatus === "FAILED") {
        const rejectedReq = await markSasPayTransactionRejected({
          requestId: reqRecord.id,
          saspayId: reqRecord.saspayId,
          rawStatus: check.rawStatus,
          reason: "Le paiement SasPay a échoué, expiré ou été annulé.",
        });
        return res.json({
          isPremium: false,
          requestStatus: "rejected",
          rejectionReason: rejectedReq?.rejectionReason || "Paiement non validé.",
          paymentRequest: rejectedReq || reqRecord,
        });
      }
    }

    return res.json({
      isPremium: false,
      requestStatus: reqRecord?.status || "none",
      paymentRequest: reqRecord || null,
    });
  } catch (err: any) {
    console.error("SasPay status check error:", err);
    return res.status(500).json({ error: "Erreur lors de la vérification du paiement SasPay." });
  }
});

// Public SasPay webhook verification & event handler (for when deployed publicly)
app.head("/api/payments/saspay/webhook", (_req, res) => res.status(200).end());
app.get("/api/payments/saspay/webhook", (_req, res) => {
  res.setHeader("Cache-Control", "no-store");
  return res.status(200).json({ ok: true, service: "PrepTCF Canada SasPay Webhook" });
});

app.post("/api/payments/saspay/webhook", async (req: any, res) => {
  try {
    const spCfg = resolveSasPayConfig();
    const sigHeader = String(req.headers["x-webhook-signature"] || "").trim().toLowerCase();
    const tsHeader = String(req.headers["x-webhook-timestamp"] || "").trim();

    if (spCfg.webhookSecret) {
      if (!sigHeader || !tsHeader) {
        return res.status(401).json({ error: "En-têtes de signature webhook manquants." });
      }
      const tsSeconds = parseInt(tsHeader, 10);
      const nowSeconds = Math.floor(Date.now() / 1000);
      if (Number.isNaN(tsSeconds) || Math.abs(nowSeconds - tsSeconds) > 300) {
        return res.status(400).json({ error: "Horodatage webhook expiré." });
      }

      const rawBody = typeof req.rawBody === "string" ? req.rawBody : JSON.stringify(req.body || {});
      const computed = crypto
        .createHmac("sha256", spCfg.webhookSecret)
        .update(`${tsHeader}.${rawBody}`)
        .digest("hex");

      const sigBuf = Buffer.from(sigHeader, "hex");
      const compBuf = Buffer.from(computed, "hex");
      if (sigBuf.length === 0 || sigBuf.length !== compBuf.length || !crypto.timingSafeEqual(sigBuf, compBuf)) {
        return res.status(401).json({ error: "Signature webhook invalide." });
      }
    }

    const body = req.body || {};
    const data = body.data && typeof body.data === "object" ? body.data : body;
    const eventName = String(req.headers["x-webhook-event"] || body.event || "").toLowerCase();
    const saspayId = String(
      data?.id || data?.payment_id || data?.transaction_id || data?.checkout_session_id || ""
    ).trim();
    const internalReqId = String(data?.metadata?.internal_request_id || "").trim();

    if (!saspayId && !internalReqId) {
      return res.status(200).json({ received: true });
    }

    // Without a configured webhook secret, require SASPAY_SECRET_KEY + a saspayId and trust ONLY SasPay's API status
    if (!spCfg.webhookSecret && (!spCfg.configured || !saspayId)) {
      return res.status(401).json({ error: "Webhook non vérifiable sans secret de signature." });
    }

    // Double-check against SasPay API directly whenever SASPAY_SECRET_KEY is configured
    let normalizedStatus: "SUCCESS" | "FAILED" | "PENDING" = spCfg.webhookSecret
      ? normalizeSasPayStatus(data?.status || (eventName.includes("success") ? "SUCCESS" : eventName.includes("fail") ? "FAILED" : "PENDING"))
      : "PENDING";
    let verifiedAmount = spCfg.webhookSecret && data?.amount !== undefined ? Number(data.amount) : undefined;
    let verifiedCurrency = spCfg.webhookSecret && data?.currency ? String(data.currency).toUpperCase() : undefined;
    let rawStatus = spCfg.webhookSecret ? String(data?.status || eventName || "PENDING") : "PENDING";

    if (spCfg.configured && saspayId) {
      const apiCheck = await querySasPayTransactionStatus(saspayId);
      normalizedStatus = apiCheck.normalizedStatus;
      rawStatus = apiCheck.rawStatus;
      if (apiCheck.amountNumber !== undefined) verifiedAmount = apiCheck.amountNumber;
      if (apiCheck.currency) verifiedCurrency = apiCheck.currency;
    }

    if (normalizedStatus === "SUCCESS") {
      await fulfillSasPayTransaction({
        requestId: internalReqId || undefined,
        saspayId: saspayId || undefined,
        verifiedAmount,
        verifiedCurrency,
        rawStatus,
        appUrl: getSeoBaseUrl(req),
      });
    } else if (normalizedStatus === "FAILED") {
      await markSasPayTransactionRejected({
        requestId: internalReqId || undefined,
        saspayId: saspayId || undefined,
        rawStatus,
        reason: "Transaction refusée ou annulée (notification SasPay).",
      });
    }

    return res.status(200).json({ received: true });
  } catch (err: any) {
    console.error("SasPay webhook error:", err);
    return res.status(500).json({ error: "Erreur traitement webhook SasPay." });
  }
});

// Upgrade user to Premium (Checks Admin-created Real Exam Pass Codes first, then verified legacy passes)
const handleUpgradePremiumRequest = async (req: express.Request, res: express.Response) => {
  try {
    await hydrateAccessConfigFromSupabase(true);
    const { keyId, username, promoCode, passCode, code, inputCode, deviceId, deviceName } = req.body || {};
    const effectiveCode = String(promoCode || passCode || code || inputCode || "").trim();
    const cleanPromoRaw = normalizePassHyphen(effectiveCode);
    if (!cleanPromoRaw && !normalizePassAlphaNum(effectiveCode)) {
      return res.status(400).json({ error: "Veuillez saisir un code pass valide." });
    }

    const config = readServerAccessConfig();
    const passCodes = Array.isArray(config.realExamPassCodes) ? [...config.realExamPassCodes] : [];
    const keys = Array.isArray(config.candidateAccessKeys) ? [...config.candidateAccessKeys] : [];
    const cleanUser = String(username || "").trim().toLowerCase();

    let userIndex =
      !keyId || keyId === "general"
        ? -1
        : keys.findIndex(
            (k: any) =>
              k &&
              (k.id === keyId ||
                (cleanUser && cleanUser !== "candidat_general" && String(k.username || "").toLowerCase() === cleanUser) ||
                (cleanUser && cleanUser !== "candidat_general" && String(k.code || "").toUpperCase() === cleanUser.toUpperCase()))
          );

    if (userIndex === -1 && cleanUser && cleanUser !== "candidat_general") {
      userIndex = keys.findIndex(
        (k: any) =>
          k &&
          (String(k.username || "").toLowerCase() === cleanUser ||
            String(k.code || "").toUpperCase() === cleanUser.toUpperCase())
      );
    }

    if (userIndex !== -1 && keys[userIndex].active === false) {
      return res.status(403).json({
        error: "Votre compte est actuellement désactivé par l'administrateur.",
      });
    }

    const existingUser = userIndex !== -1 ? keys[userIndex] : undefined;
    const check = resolvePassCodeEntry(
      config,
      effectiveCode,
      existingUser && isCandidatePremiumActive(existingUser) ? existingUser : undefined
    );
    if (!check.valid) {
      return res.status(400).json({ error: check.error || "Code pass invalide." });
    }

    const canonical = check.canonicalCode;
    const durationDays = check.durationDays;
    const nowTs = Date.now();
    const validUntilDate = new Date(nowTs + durationDays * 24 * 60 * 60 * 1000);
    const validUntilIso = validUntilDate.toISOString();
    const validUntilFr = validUntilDate.toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

    const nowStr = new Date().toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    const currentDeviceId = String(deviceId || "").trim();
    const currentDeviceName = String(deviceName || "").trim() || "Appareil Utilisateur";

    if (userIndex === -1) {
      const generatedSuffix = nowTs.toString(36);
      const safeUsername =
        cleanUser && cleanUser !== "candidat_general" ? cleanUser : `candidat-${generatedSuffix}`;
      const newUser = {
        id: keyId && keyId !== "general" && keyId !== "master" ? keyId : "user-" + nowTs,
        username: safeUsername,
        password: "password123",
        label: username && username !== "candidat_general" ? username : `Candidat (${canonical})`,
        code: safeUsername.toUpperCase(),
        active: true,
        isPremium: true,
        premiumValidUntil: validUntilIso,
        premiumValidUntilLabel: validUntilFr,
        premiumActivatedAt: new Date().toISOString(),
        lastPaymentMethod: `code_${canonical}`,
        redeemedPassCodes: [canonical],
        createdAt: nowStr,
        boundDeviceId: currentDeviceId || undefined,
        boundDeviceName: currentDeviceId ? currentDeviceName : undefined,
        boundAt: currentDeviceId ? nowStr : undefined,
        lastUsedDeviceId: currentDeviceId || undefined,
        lastUsedDeviceName: currentDeviceId ? currentDeviceName : undefined,
        lastUsedAt: nowStr,
        lastSeenAt: nowTs,
        isOnline: true,
        activeUpdatedAt: nowTs,
        premiumUpdatedAt: nowTs,
        statusUpdatedAt: nowTs,
      };
      keys.push(newUser);
      userIndex = keys.length - 1;
    } else {
      const prevRedeemed = Array.isArray(keys[userIndex].redeemedPassCodes)
        ? [...keys[userIndex].redeemedPassCodes]
        : [];
      if (!prevRedeemed.includes(canonical)) prevRedeemed.push(canonical);
      keys[userIndex] = {
        ...keys[userIndex],
        active: true,
        isPremium: true,
        premiumValidUntil: validUntilIso,
        premiumValidUntilLabel: validUntilFr,
        premiumActivatedAt: new Date().toISOString(),
        lastPaymentMethod: `code_${canonical}`,
        redeemedPassCodes: prevRedeemed,
        lastUsedAt: nowStr,
        lastSeenAt: nowTs,
        activeUpdatedAt: nowTs,
        premiumUpdatedAt: nowTs,
        statusUpdatedAt: nowTs,
      };
    }

    if (check.idx !== undefined && check.idx >= 0 && !check.alreadyRedeemedByUser) {
      const pc = passCodes[check.idx];
      const redeemer = keys[userIndex]?.username || keys[userIndex]?.label || "Candidat";
      const prevUsedBy = Array.isArray(pc.usedBy) ? pc.usedBy : [];
      passCodes[check.idx] = {
        ...pc,
        usedCount: (pc.usedCount || 0) + 1,
        usedBy: [...prevUsedBy, redeemer],
        lastUsedAt: nowStr,
        updatedAt: nowTs,
      };
    }

    const updatedConfig = await persistServerAccessConfigAsync({ ...config, candidateAccessKeys: keys, realExamPassCodes: passCodes });
    const sanitized = sanitizeConfigWithOnlineStatus(updatedConfig);
    const upgradedUser = keys[userIndex];
    const isFreshRedemption = Boolean(check.idx !== undefined && check.idx >= 0 && !check.alreadyRedeemedByUser);
    if (isFreshRedemption) {
      void sendPaymentNotificationEmail({
        paymentId: `PASS-${nowTs.toString(36).toUpperCase()}`,
        paymentMethod: `code_${canonical}`,
        amount: "Pass Examen Réel",
        candidateLabel: upgradedUser.label || upgradedUser.username || "Candidat",
        username: upgradedUser.username || upgradedUser.code || "candidat",
        senderName: upgradedUser.label || upgradedUser.username || "Candidat",
        transactionReference: canonical,
        createdAt: nowStr,
        validUntilLabel: validUntilFr,
        deviceName: currentDeviceName,
        appUrl: getSeoBaseUrl(req),
      }).catch(() => {});
    }

    broadcastAccessEvent("candidate:updated", {
      id: upgradedUser.id,
      username: upgradedUser.username,
      code: upgradedUser.code,
      active: upgradedUser.active !== false,
      isPremium: true,
      premiumValidUntilLabel: validUntilFr,
    });
    broadcastAccessEvent("config:updated", sanitized);

    return res.json({
      success: true,
      isPremium: true,
      validUntil: validUntilIso,
      validUntilLabel: validUntilFr,
      user: sanitizeCandidateSelf(upgradedUser),
      config: sanitizePublicConfig(updatedConfig),
      message: `Félicitations ! Votre Pass Examen Réel TCF Canada (valide ${durationDays} jours jusqu'au ${validUntilFr}) a été activé instantanément.`,
    });
  } catch (err: any) {
    console.error("Error upgrading user to premium:", err);
    return res.status(500).json({ error: "Erreur lors de l'activation du Pass Examen Réel." });
  }
};

app.get("/api/access-control/email-status", (req, res) => {
  const adminPin = req.headers["x-admin-pin"] || req.query.adminPin;
  if (!verifyAdminPinSafe(adminPin)) {
    return res.status(403).json({ error: "Authentification administrateur requise." });
  }
  const status = getEmailTransportConfig();
  return res.json({
    configured: status.configured,
    provider: status.provider,
    recipientEmail: status.recipientEmail,
    hasSmtp: status.hasSmtp,
    hasResend: status.hasResend,
  });
});

app.post("/api/access-control/email-test", async (req, res) => {
  const adminPin = req.headers["x-admin-pin"] || req.body?.adminPin;
  if (!verifyAdminPinSafe(adminPin)) {
    return res.status(403).json({ error: "Authentification administrateur requise." });
  }
  const status = getEmailTransportConfig();
  if (!status.configured) {
    return res.status(400).json({
      sent: false,
      recipientEmail: status.recipientEmail,
      error: "Service e-mail non configuré. Ajoutez SMTP_PASS (Mot de passe d'application Gmail) ou RESEND_API_KEY dans les Secrets AI Studio.",
    });
  }

  const nowStr = new Date().toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const result = await sendPaymentNotificationEmail({
    paymentId: `TEST-${Date.now().toString(36).toUpperCase()}`,
    paymentMethod: "mtn_momo",
    amount: "14 500 FCFA",
    candidateLabel: "Candidat Test",
    username: "test_notification",
    senderName: "Test Notification PrepTCF",
    senderPhone: "+237 6 73 72 81 55",
    transactionReference: "TEST-EMAIL-OK",
    createdAt: nowStr,
    appUrl: getSeoBaseUrl(req),
    isTest: true,
  });

  if (!result.sent) {
    return res.status(502).json({
      sent: false,
      recipientEmail: status.recipientEmail,
      error: result.error || "Échec de l'envoi du test e-mail.",
    });
  }

  return res.json({
    sent: true,
    provider: result.provider,
    recipientEmail: status.recipientEmail,
    message: `E-mail de test envoyé avec succès à ${status.recipientEmail} via ${result.provider?.toUpperCase()}.`,
  });
});

app.post("/api/access-control/upgrade-premium", handleUpgradePremiumRequest);
app.post("/api/access-control/passcodes/validate", handleUpgradePremiumRequest);
app.post("/api/access-control/validate-passcode", handleUpgradePremiumRequest);

// Admin Backup & Restore Endpoints (automatic snapshots + full JSON export/restore)
app.get("/api/access-control/backup/list", requireAdminAuth, (_req, res) => {
  res.setHeader("Cache-Control", "no-store");
  return res.json({ backups: listServerBackups() });
});

app.post("/api/access-control/backup/create", requireAdminAuth, async (_req, res) => {
  await hydrateAccessConfigFromSupabase(true);
  const cfg = readServerAccessConfig();
  const snap = writeBackupSnapshot(cfg, "manual");
  return res.json({
    success: Boolean(snap),
    backup: snap,
    backups: listServerBackups(),
  });
});

app.get("/api/access-control/backup/export", requireAdminAuth, async (_req, res) => {
  try {
    await hydrateAccessConfigFromSupabase(true);
    const cfg = readServerAccessConfig();
    let supabaseHistory: { results: any[]; evaluations: any[] } = { results: [], evaluations: [] };
    const creds = resolveServerSupabaseCredentials();
    if (creds.url && (creds.anonKey || creds.serviceRoleKey)) {
      const [resR, resE] = await Promise.all([
        runSupabaseOpWithFallback<any[]>((c) =>
          c.from("tcf_results").select("*").order("created_at", { ascending: false }).limit(500)
        ),
        runSupabaseOpWithFallback<any[]>((c) =>
          c.from("tcf_evaluations").select("*").order("created_at", { ascending: false }).limit(500)
        ),
      ]).catch(() => [{ data: [] }, { data: [] }] as any);
      supabaseHistory = {
        results: Array.isArray(resR?.data) ? resR.data : [],
        evaluations: Array.isArray(resE?.data) ? resE.data : [],
      };
    }

    const bundle = {
      meta: {
        app: "PrepTCF Canada",
        version: "1.0",
        exportedAt: new Date().toISOString(),
        counts: {
          candidates: Array.isArray(cfg.candidateAccessKeys) ? cfg.candidateAccessKeys.length : 0,
          passCodes: Array.isArray(cfg.realExamPassCodes) ? cfg.realExamPassCodes.length : 0,
          payments: Array.isArray(cfg.paymentRequests) ? cfg.paymentRequests.length : 0,
          quizResults: supabaseHistory.results.length,
          evaluations: supabaseHistory.evaluations.length,
        },
      },
      accessControlConfig: cfg,
      supabaseHistory,
    };

    const stamp = new Date().toISOString().slice(0, 10);
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("Content-Disposition", `attachment; filename="preptcf-backup-${stamp}.json"`);
    return res.json(bundle);
  } catch (err: any) {
    return res.status(500).json({ error: err?.message || "Erreur lors de l'export de la sauvegarde." });
  }
});

app.post("/api/access-control/backup/restore", requireAdminAuth, async (req, res) => {
  try {
    const incoming = req.body?.accessControlConfig || req.body?.config || req.body;
    if (
      !incoming ||
      typeof incoming !== "object" ||
      typeof incoming.masterPin !== "string" ||
      !incoming.masterPin.trim() ||
      !Array.isArray(incoming.candidateAccessKeys)
    ) {
      return res.status(400).json({
        error: "Fichier de sauvegarde invalide (masterPin et candidateAccessKeys requis).",
      });
    }

    await hydrateAccessConfigFromSupabase(true);
    const current = readServerAccessConfig();
    writeBackupSnapshot(current, "pre-restore");

    const restored = await writeServerAccessConfigAsync(incoming, { settingsOnly: false });
    const sanitized = sanitizeConfigWithOnlineStatus(restored);
    broadcastAccessEvent("config:updated", sanitized);

    return res.json({
      success: true,
      config: sanitized,
      backups: listServerBackups(),
      message: `Sauvegarde restaurée avec succès (${sanitized.candidateAccessKeys.length} candidats, ${sanitized.realExamPassCodes.length} codes pass).`,
    });
  } catch (err: any) {
    return res.status(500).json({ error: err?.message || "Erreur lors de la restauration." });
  }
});

// Initialize Gemini Client lazily or gracefully
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is not configured.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Healthcheck endpoint (Cloud Run + Supabase status)
app.get("/api/health", (_req, res) => {
  const sbCreds = resolveServerSupabaseCredentials();
  res.setHeader("Cache-Control", "no-store");
  res.json({
    status: "ok",
    message: "PrepTCF Canada API Operational",
    runtime: process.env.K_SERVICE ? "cloud-run" : "node",
    service: process.env.K_SERVICE || null,
    appUrl: process.env.APP_URL || null,
    supabaseConfigured: Boolean(sbCreds.url && (sbCreds.anonKey || sbCreds.serviceRoleKey)),
    supabaseSource: sbCreds.source,
    timestamp: Date.now(),
  });
});

// Supabase Runtime Configuration & Cloud Run Bridge Endpoints
app.get("/api/supabase/config", (_req, res) => {
  const creds = resolveServerSupabaseCredentials();
  res.setHeader("Cache-Control", "no-store");
  return res.json({
    configured: Boolean(creds.url && creds.anonKey),
    url: creds.url,
    anonKey: creds.anonKey,
    candidateLabel: creds.candidateLabel || "",
    autoSync: creds.autoSync,
    source: creds.source,
    hasServiceRole: Boolean(creds.serviceRoleKey),
  });
});

app.post("/api/supabase/test", async (req, res) => {
  try {
    const rawUrl = req.body?.url;
    const rawKey = req.body?.anonKey;
    const creds = resolveServerSupabaseCredentials();
    const hasExplicitOverride = Boolean(rawUrl && rawKey);
    const targetUrl = rawUrl ? normalizeSupabaseUrl(rawUrl) : creds.url;
    const validServiceRole =
      creds.serviceRoleKey && !invalidServiceRoleKeys.has(creds.serviceRoleKey)
        ? creds.serviceRoleKey
        : "";
    const targetKey = rawKey ? cleanCredentialString(rawKey) : validServiceRole || creds.anonKey;

    if (!targetUrl || !targetKey || !targetUrl.startsWith("http")) {
      return res.json({
        ok: false,
        reachable: false,
        message: "Supabase n'est pas encore configuré sur le serveur Cloud Run (URL ou clé manquante).",
      });
    }

    const result = await testServerSupabaseWithFallback(
      hasExplicitOverride ? { url: targetUrl, key: targetKey } : undefined
    );
    if (!result) {
      return res.json({
        ok: false,
        reachable: false,
        message: "URL ou clé Supabase invalide.",
      });
    }

    const { tables, serviceRoleInvalid } = result;
    const hasNetworkErr = Boolean((tables.tcf_results as any).networkError);
    if (hasNetworkErr) {
      return res.json({
        ok: false,
        reachable: false,
        tables,
        message: `Cloud Run ne parvient pas à joindre Supabase (${(tables.tcf_results as any).error || "erreur réseau"}). Vérifiez l'URL ou que le projet Supabase n'est pas en pause.`,
      });
    }

    if (tables.tcf_results.missing) {
      return res.json({
        ok: true,
        reachable: true,
        tableMissing: true,
        tables,
        message:
          "Connexion Cloud Run ↔ Supabase établie, mais la table 'tcf_results' n'existe pas encore. Exécutez le script SQL dans Supabase SQL Editor.",
      });
    }

    if (!tables.tcf_results.ok) {
      return res.json({
        ok: false,
        reachable: true,
        tables,
        message: `Connexion établie mais accès refusé (${tables.tcf_results.error}). Exécutez le script SQL mis à jour (politiques RLS + GRANT).`,
      });
    }

    const multiInstanceReady = Boolean(tables.app_settings.ok);
    return res.json({
      ok: true,
      reachable: true,
      tableMissing: false,
      multiInstanceReady,
      serviceRoleInvalid,
      tables,
      message: multiInstanceReady
        ? "Communication Cloud Run ↔ Supabase 100% opérationnelle (scores + persistance multi-instances)."
        : "Connexion Supabase active pour les scores. Pensez à exécuter le script SQL complet pour activer aussi la table 'app_settings' multi-instances.",
    });
  } catch (err: any) {
    return res.status(500).json({
      ok: false,
      reachable: false,
      message: `Erreur serveur lors du test Supabase : ${err?.message || String(err)}`,
    });
  }
});

app.get("/api/supabase/health", async (_req, res) => {
  const creds = resolveServerSupabaseCredentials();
  if (!creds.url || !(creds.anonKey || creds.serviceRoleKey)) {
    return res.json({ configured: false, ok: false, message: "Supabase non configuré." });
  }
  const result = await testServerSupabaseWithFallback();
  if (!result) {
    return res.json({ configured: false, ok: false, message: "Client Supabase invalide." });
  }
  const { tables, serviceRoleInvalid } = result;
  return res.json({
    configured: true,
    ok: Boolean(tables.tcf_results.ok && tables.tcf_evaluations.ok),
    multiInstanceReady: Boolean(tables.app_settings.ok),
    serviceRoleInvalid,
    url: creds.url,
    source: creds.source,
    tables,
  });
});

app.post("/api/supabase/config", requireAdminAuth, async (req, res) => {
  try {
    const cleanUrl = normalizeSupabaseUrl(req.body?.url || "");
    const cleanAnon = cleanCredentialString(req.body?.anonKey || "");
    const cleanService = cleanCredentialString(req.body?.serviceRoleKey || "");
    const candidateLabel = String(req.body?.candidateLabel || "").trim();
    const autoSync = req.body?.autoSync !== false;

    if (
      !cleanUrl ||
      !cleanAnon ||
      !cleanUrl.startsWith("http") ||
      isPlaceholderCredential(cleanUrl) ||
      !isValidSupabaseKeyFormat(cleanAnon)
    ) {
      return res.status(400).json({
        success: false,
        error:
          "Clé Supabase invalide : veillez à copier la clé publique (sb_publishable_... ou eyJ...), et non l'identifiant du projet.",
      });
    }

    writeRuntimeSupabaseFile({
      url: cleanUrl,
      anonKey: cleanAnon,
      ...(cleanService ? { serviceRoleKey: cleanService } : {}),
      candidateLabel,
      autoSync,
      disconnected: false,
      updatedAt: new Date().toISOString(),
    });

    const testRes = await testServerSupabaseWithFallback();
    const tables = testRes?.tables || null;

    if (tables?.app_settings?.ok) {
      await hydrateAccessConfigFromSupabase(true);
    }

    return res.json({
      success: true,
      configured: true,
      url: cleanUrl,
      anonKey: cleanAnon,
      tables,
      multiInstanceReady: Boolean(tables?.app_settings?.ok),
    });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err?.message || "Erreur serveur Supabase." });
  }
});

app.post("/api/supabase/disconnect", requireAdminAuth, (_req, res) => {
  writeRuntimeSupabaseFile({ disconnected: true, updatedAt: new Date().toISOString() });
  return res.json({ success: true });
});

app.post("/api/supabase/results", async (req, res) => {
  try {
    const record = req.body || {};
    const payload = {
      candidate_code: String(record.candidate_code || "CANDIDAT").trim().toUpperCase(),
      candidate_label: String(record.candidate_label || "Session TCF").trim(),
      module: record.module,
      series_id: record.series_id || null,
      score: Number(record.score || 0),
      total: Number(record.total || 39),
      percentage: Number(record.percentage || 0),
      nclc_estimated: record.nclc_estimated ? Number(record.nclc_estimated) : null,
      created_at: new Date().toISOString(),
    };
    const { data, error } = await runSupabaseOpWithFallback((client) =>
      client.from("tcf_results").insert([payload]).select("*").maybeSingle()
    );
    if (error) return res.status(400).json({ success: false, error: error.message });
    return res.json({ success: true, data });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err?.message || String(err) });
  }
});

app.post("/api/supabase/evaluations", async (req, res) => {
  try {
    const record = req.body || {};
    const payload = {
      candidate_code: String(record.candidate_code || "CANDIDAT").trim().toUpperCase(),
      candidate_label: String(record.candidate_label || "Session TCF").trim(),
      module: record.module,
      task_number: Number(record.task_number || 1),
      task_prompt: String(record.task_prompt || ""),
      user_submission: String(record.user_submission || ""),
      score_out_of_20: Number(record.score_out_of_20 || 0),
      estimated_nclc: Number(record.estimated_nclc || 3),
      evaluation_json: record.evaluation_json || null,
      created_at: new Date().toISOString(),
    };
    const { data, error } = await runSupabaseOpWithFallback((client) =>
      client.from("tcf_evaluations").insert([payload]).select("*").maybeSingle()
    );
    if (error) return res.status(400).json({ success: false, error: error.message });
    return res.json({ success: true, data });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err?.message || String(err) });
  }
});

app.get("/api/supabase/history", async (req, res) => {
  try {
    const candidateCode = String(req.query.candidateCode || "").trim();
    const [resResults, resEvals] = await Promise.all([
      runSupabaseOpWithFallback<any[]>((client) => {
        let q = client.from("tcf_results").select("*").order("created_at", { ascending: false }).limit(50);
        if (candidateCode) q = q.ilike("candidate_code", candidateCode);
        return q;
      }),
      runSupabaseOpWithFallback<any[]>((client) => {
        let q = client.from("tcf_evaluations").select("*").order("created_at", { ascending: false }).limit(50);
        if (candidateCode) q = q.ilike("candidate_code", candidateCode);
        return q;
      }),
    ]);
    return res.json({
      results: resResults.data || [],
      evaluations: resEvals.data || [],
    });
  } catch {
    return res.json({ results: [], evaluations: [] });
  }
});

app.delete("/api/supabase/results/:id", async (req, res) => {
  try {
    const { error } = await runSupabaseOpWithFallback((client) =>
      client.from("tcf_results").delete().eq("id", req.params.id)
    );
    return res.json({ success: !error });
  } catch {
    return res.json({ success: false });
  }
});

app.delete("/api/supabase/evaluations/:id", async (req, res) => {
  try {
    const { error } = await runSupabaseOpWithFallback((client) =>
      client.from("tcf_evaluations").delete().eq("id", req.params.id)
    );
    return res.json({ success: !error });
  } catch {
    return res.json({ success: false });
  }
});

// Helper to sanitize voice names for Gemini TTS
const VALID_GEMINI_VOICES = ["Kore", "Puck", "Zephyr", "Fenrir", "Charon"];
function sanitizeGeminiVoice(inputVoice: any, fallback = "Kore"): string {
  if (typeof inputVoice === "string" && VALID_GEMINI_VOICES.includes(inputVoice)) {
    return inputVoice;
  }
  return fallback;
}

// In-memory cache for generated TTS audio streams to eliminate redundant API calls & reduce rate limits
const ttsAudioCache = new Map<string, string>();

// Helper to retry Gemini API calls on 503/429 transient errors with fallback models
async function callGeminiContentWithRetry(ai: any, params: any, maxRetries = 3) {
  let attempt = 0;
  let lastError: any = null;
  const isMultiSpeaker = Boolean(params?.config?.speechConfig?.multiSpeakerVoiceConfig);
  const isAudioModal = params?.config?.responseModalities?.includes(Modality.AUDIO);
  const modelsToTry = isMultiSpeaker
    ? ["gemini-3.8-flash-tts"]
    : isAudioModal
    ? [params.model, "gemini-3.8-flash-lite-tts", "gemini-3.8-flash-tts"].filter(
        (m, idx, arr) => m && arr.indexOf(m) === idx
      )
    : [params.model, "gemini-4-hydrogen"].filter(
        (m, idx, arr) => m && arr.indexOf(m) === idx
      );

  for (const modelCandidate of modelsToTry) {
    attempt = 0;
    while (attempt < maxRetries) {
      try {
        const adjustedParams = { ...params, model: modelCandidate };
        return await ai.models.generateContent(adjustedParams);
      } catch (err: any) {
        attempt++;
        lastError = err;
        const isTransient =
          err?.status === 503 ||
          err?.code === 503 ||
          err?.message?.includes("503") ||
          err?.message?.includes("UNAVAILABLE") ||
          err?.message?.includes("high demand") ||
          err?.message?.includes("Spikes in demand") ||
          err?.message?.includes("overloaded");

        const isQuota429 =
          err?.status === 429 ||
          err?.code === 429 ||
          err?.message?.includes("429") ||
          err?.message?.includes("RESOURCE_EXHAUSTED") ||
          err?.message?.includes("Quota");

        if (isQuota429) {
          // Immediately propagate quota 429 without pointless retries so fallback to Web Speech is instant
          throw err;
        }

        if (isTransient && attempt < maxRetries) {
          const delayMs = attempt * 500;
          console.warn(
            `Gemini API transient spike on ${modelCandidate} (attempt ${attempt}/${maxRetries}), retrying in ${delayMs}ms...`
          );
          await new Promise((resolve) => setTimeout(resolve, delayMs));
        } else {
          break; // Try next model candidate
        }
      }
    }
  }
  throw lastError;
}

function parseWavPcm(wavBuffer: Buffer): {
  pcm: Buffer;
  sampleRate: number;
  numChannels: number;
  bitsPerSample: number;
} {
  if (
    wavBuffer.length >= 44 &&
    wavBuffer.toString("ascii", 0, 4) === "RIFF" &&
    wavBuffer.toString("ascii", 8, 12) === "WAVE"
  ) {
    let sampleRate = 24000;
    let numChannels = 1;
    let bitsPerSample = 16;
    let offset = 12;

    while (offset + 8 <= wavBuffer.length) {
      const chunkId = wavBuffer.toString("ascii", offset, offset + 4);
      const chunkSize = wavBuffer.readUInt32LE(offset + 4);
      const chunkStart = offset + 8;

      if (chunkId === "fmt " && chunkStart + 16 <= wavBuffer.length) {
        numChannels = wavBuffer.readUInt16LE(chunkStart + 2) || 1;
        sampleRate = wavBuffer.readUInt32LE(chunkStart + 4) || 24000;
        bitsPerSample = wavBuffer.readUInt16LE(chunkStart + 14) || 16;
      } else if (chunkId === "data") {
        const end = Math.min(wavBuffer.length, chunkStart + chunkSize);
        return {
          pcm: wavBuffer.subarray(chunkStart, end),
          sampleRate,
          numChannels,
          bitsPerSample,
        };
      }

      offset = chunkStart + chunkSize + (chunkSize % 2);
    }

    return {
      pcm: wavBuffer.subarray(44),
      sampleRate,
      numChannels,
      bitsPerSample,
    };
  }

  return {
    pcm: wavBuffer,
    sampleRate: 24000,
    numChannels: 1,
    bitsPerSample: 16,
  };
}

function concatWavBuffersWithPauses(clips: { buffer: Buffer; pauseAfterMs?: number }[]): Buffer {
  if (clips.length === 1) return clips[0].buffer;

  const parsedClips = clips.map((c) => ({
    ...parseWavPcm(c.buffer),
    pauseAfterMs: c.pauseAfterMs || 0,
  }));

  const ref = parsedClips[0];
  const blockAlign = Math.max(1, ref.numChannels * Math.floor(ref.bitsPerSample / 8));
  const byteRate = ref.sampleRate * blockAlign;
  const parts: Buffer[] = [];

  for (let i = 0; i < parsedClips.length; i++) {
    const clip = parsedClips[i];
    parts.push(clip.pcm);
    if (i < parsedClips.length - 1 && clip.pauseAfterMs > 0) {
      const silenceSamples = Math.round((ref.sampleRate * clip.pauseAfterMs) / 1000);
      parts.push(Buffer.alloc(silenceSamples * blockAlign));
    }
  }

  const totalPcm = Buffer.concat(parts);
  const header = Buffer.alloc(44);
  header.write("RIFF", 0, 4, "ascii");
  header.writeUInt32LE(36 + totalPcm.length, 4);
  header.write("WAVE", 8, 4, "ascii");
  header.write("fmt ", 12, 4, "ascii");
  header.writeUInt32LE(16, 16); // PCM fmt chunk size
  header.writeUInt16LE(1, 20); // Linear PCM
  header.writeUInt16LE(ref.numChannels, 22);
  header.writeUInt32LE(ref.sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(ref.bitsPerSample, 34);
  header.write("data", 36, 4, "ascii");
  header.writeUInt32LE(totalPcm.length, 40);

  return Buffer.concat([header, totalPcm]);
}

async function synthesizeSingleSpeakerWav(
  ai: any,
  speechText: string,
  voiceName: string,
  style?: string
): Promise<Buffer> {
  const response = await callGeminiContentWithRetry(ai, {
    model: "gemini-3.8-flash-lite-tts",
    contents: [
      {
        role: "user",
        parts: [
          {
            text: speechText,
            speechMetadata: {
              style:
                style ||
                "Voix officielle professionnelle d'examinateur du TCF Canada, articulation française claire, naturelle, posée et soignée de studio d'enregistrement",
            },
          },
        ],
      },
    ],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: sanitizeGeminiVoiceName(voiceName, "Kore") },
        },
      },
    },
  });

  const base64Audio = response?.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (!base64Audio) {
    throw new Error("Audio vide retourné par Gemini TTS.");
  }
  return Buffer.from(base64Audio, "base64");
}

async function synthesizeCachedTurnWav(
  ai: any,
  turn: ParsedDialogueScript["turns"][number]
): Promise<{ buffer: Buffer; fromCache: boolean }> {
  const sig = JSON.stringify({
    v: 1,
    voice: turn.voice,
    text: turn.text,
    style: turn.style || "",
  });
  const memKey = `clip::${sig}`;
  if (ttsAudioCache.has(memKey)) {
    try {
      const b64 = ttsAudioCache.get(memKey)!;
      if (b64) return { buffer: Buffer.from(b64, "base64"), fromCache: true };
    } catch {
      // fallback to synthesis
    }
  }
  const clipHash = crypto.createHash("md5").update(sig).digest("hex");
  const clipFile = path.join(TTS_CACHE_DIR, `clip_${clipHash}.json`);
  if (fs.existsSync(clipFile)) {
    try {
      const parsedClip = JSON.parse(fs.readFileSync(clipFile, "utf-8"));
      if (parsedClip?.audio) {
        ttsAudioCache.set(memKey, parsedClip.audio);
        return { buffer: Buffer.from(parsedClip.audio, "base64"), fromCache: true };
      }
    } catch {
      // continue to fresh synthesis
    }
  }

  const buf = await synthesizeSingleSpeakerWav(ai, turn.text, turn.voice, turn.style);
  const b64 = buf.toString("base64");
  ttsAudioCache.set(memKey, b64);
  try {
    fs.writeFileSync(clipFile, JSON.stringify({ audio: b64 }), "utf-8");
  } catch {
    // ignore read-only FS
  }
  return { buffer: buf, fromCache: false };
}

async function synthesizeDialogueTurnsByParts(
  ai: any,
  turns: ParsedDialogueScript["turns"]
): Promise<Buffer> {
  const results: Buffer[] = [];
  let uncachedCount = 0;
  for (let i = 0; i < turns.length; i++) {
    const t = turns[i];
    const { buffer, fromCache } = await synthesizeCachedTurnWav(ai, t);
    if (!fromCache) {
      uncachedCount++;
      if (uncachedCount > 0 && i < turns.length - 1) {
        await new Promise((r) => setTimeout(r, 180));
      }
    }
    results.push(buffer);
  }
  return concatWavBuffersWithPauses(
    results.map((buffer, idx) => {
      const t = turns[idx];
      const isCue = Boolean(t.isExaminer && /^Proposition\s+[A-D]\.?$/i.test(t.text));
      const pauseAfterMs =
        idx < results.length - 1
          ? isCue
            ? 140
            : t.isExaminer
            ? 360
            : 380
          : 0;
      return { buffer, pauseAfterMs };
    })
  );
}

let multiSpeakerCooldownUntil = 0;

async function synthesizeTwoSpeakerDialogueWav(
  ai: any,
  parsed: ParsedDialogueScript
): Promise<Buffer> {
  if (Date.now() >= multiSpeakerCooldownUntil) {
    try {
      const speakerVoiceConfigs = parsed.speakers.slice(0, 2).map((sp) => ({
        speaker: sp.name,
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: sp.voice },
        },
      }));

      const parts = parsed.turns.map((turn) => ({
        text: `${turn.speaker}: ${turn.text}`,
        speechMetadata: {
          speaker: turn.speaker,
          style: turn.style,
        },
      }));

      const response = await callGeminiContentWithRetry(ai, {
        model: "gemini-3.8-flash-tts",
        contents: [
          {
            role: "user",
            parts,
          },
        ],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            multiSpeakerVoiceConfig: {
              speakerVoiceConfigs,
            },
          },
        },
      });

      const base64Audio = response?.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        return Buffer.from(base64Audio, "base64");
      }
    } catch (multiErr: any) {
      const isQuota429 =
        multiErr?.status === 429 ||
        multiErr?.code === 429 ||
        multiErr?.message?.includes("429") ||
        multiErr?.message?.includes("RESOURCE_EXHAUSTED");
      if (isQuota429) {
        multiSpeakerCooldownUntil = Date.now() + 5 * 60 * 1000;
      }
      console.warn("multiSpeakerVoiceConfig fallback to per-turn gemini-3.8-flash-lite-tts:", multiErr?.message || multiErr);
    }
  }

  // Fallback: synthesize each turn with its assigned distinct speaker voice and stitch WAVs
  return synthesizeDialogueTurnsByParts(ai, parsed.turns);
}

/**
 * Endpoint for realistic French Audio Generation (TCF Compréhension Orale)
 * Supports single-speaker, 2-speaker multiSpeakerVoiceConfig dialogues/interviews,
 * 3+ speaker roundtable turn stitching, and distinct Examiner voice for questions/options.
 */
app.post("/api/tts", async (req, res) => {
  try {
    const {
      text,
      documentText,
      questionNumber,
      questionText,
      options,
      voice = "Kore",
      accent,
      backgroundAtmosphere,
      contextNote,
      audioType,
      speakers,
      isImageQuestion,
    } = req.body;

    if (!text && !documentText) {
      return res.status(400).json({ error: "Le texte est requis pour générer l'audio." });
    }

    const splitFallback = !documentText ? splitDocumentAndQuestionFromFullText(String(text || "")) : null;
    const rawDoc = String(documentText || splitFallback?.documentText || "").trim();
    const examinerOverride =
      documentText !== undefined
        ? undefined
        : splitFallback?.examinerText || "";

    const parsed = parseDialogueScript({
      documentText: rawDoc,
      questionNumber: typeof questionNumber === "number" ? questionNumber : undefined,
      questionText: typeof questionText === "string" ? questionText : undefined,
      options: Array.isArray(options) ? options : undefined,
      examinerTextOverride: examinerOverride,
      speakers: Array.isArray(speakers) ? speakers : undefined,
      preferredVoice: sanitizeGeminiVoice(voice, "Kore"),
      contextNote: typeof contextNote === "string" ? contextNote : undefined,
      audioType: typeof audioType === "string" ? audioType : undefined,
      isImageQuestion: Boolean(isImageQuestion),
    });

    // Build deterministic cache key reflecting every role, voice, and spoken line
    const cacheSignature = JSON.stringify({
      v: 2,
      isDialogue: parsed.isDialogue,
      turns: parsed.turns.map((t) => ({ s: t.speaker, v: t.voice, t: t.text })),
      examinerText: parsed.examinerText,
      examinerVoice: parsed.examinerVoice,
      accent: accent || "",
    });

    // 1. Check in-memory cache
    if (ttsAudioCache.has(cacheSignature)) {
      try {
        const cachedObj = JSON.parse(ttsAudioCache.get(cacheSignature)!);
        return res.json({
          audio: cachedObj.audio,
          mimeType: cachedObj.mimeType || "audio/wav",
          isDialogue: parsed.isDialogue,
          speakerCount: parsed.speakerCount,
          speakers: parsed.speakers.map((s) => ({ name: s.name, voice: s.voice })),
          cached: true,
        });
      } catch {
        const cachedAudio = ttsAudioCache.get(cacheSignature)!;
        return res.json({ audio: cachedAudio, cached: true });
      }
    }

    // 2. Check persistent disk cache
    const textHash = crypto.createHash("md5").update(cacheSignature).digest("hex");
    const diskCacheFile = path.join(TTS_CACHE_DIR, `v2_${textHash}.json`);
    if (fs.existsSync(diskCacheFile)) {
      try {
        const cachedRaw = fs.readFileSync(diskCacheFile, "utf-8");
        const cachedObj = JSON.parse(cachedRaw);
        if (cachedObj.audio) {
          ttsAudioCache.set(cacheSignature, cachedRaw);
          return res.json({
            audio: cachedObj.audio,
            mimeType: cachedObj.mimeType || "audio/wav",
            isDialogue: parsed.isDialogue,
            speakerCount: parsed.speakerCount,
            speakers: parsed.speakers.map((s) => ({ name: s.name, voice: s.voice })),
            cached: true,
          });
        }
      } catch {
        // Continue to fresh generation
      }
    }

    const ai = getGeminiClient();
    let finalWavBuffer: Buffer;

    if (parsed.isImageActorSequence && parsed.turns.length >= 2) {
      // Interleaved Examiner cues + distinct male/female scene actors (individually cached per clip)
      finalWavBuffer = await synthesizeDialogueTurnsByParts(ai, parsed.turns);
    } else if (parsed.isDialogue && parsed.turns.length >= 2) {
      // Multi-speaker dialogue or interview: synthesize dialogue turns then distinct Examiner voice
      const dialogueBuf =
        parsed.speakerCount === 2
          ? await synthesizeTwoSpeakerDialogueWav(ai, parsed)
          : await synthesizeDialogueTurnsByParts(ai, parsed.turns);

      const examinerBuf = parsed.examinerText
        ? await synthesizeSingleSpeakerWav(
            ai,
            parsed.examinerText,
            parsed.examinerVoice,
            "Voix officielle posée d'examinateur du TCF Canada, articulation française claire et neutre"
          )
        : null;

      finalWavBuffer = examinerBuf
        ? concatWavBuffersWithPauses([
            { buffer: dialogueBuf, pauseAfterMs: 450 },
            { buffer: examinerBuf },
          ])
        : dialogueBuf;
    } else {
      // Single-speaker document (or direct single-speaker TTS prompt)
      const singleVoice = parsed.speakers[0]?.voice || sanitizeGeminiVoice(voice, "Kore");
      const combinedSingleText = [parsed.turns[0]?.text || rawDoc, parsed.examinerText]
        .filter(Boolean)
        .join("\n\n");
      finalWavBuffer = await synthesizeSingleSpeakerWav(
        ai,
        combinedSingleText,
        singleVoice,
        parsed.speakers[0]?.style
      );
    }

    const base64Audio = finalWavBuffer.toString("base64");
    const mimeType = "audio/wav";

    // Save to memory cache AND persistent disk cache for instant playback forever
    const cachePayload = JSON.stringify({ audio: base64Audio, mimeType });
    ttsAudioCache.set(cacheSignature, cachePayload);
    try {
      fs.writeFileSync(diskCacheFile, cachePayload, "utf-8");
    } catch {
      // ignore disk cache write failure on read-only FS
    }

    return res.json({
      audio: base64Audio,
      mimeType,
      isDialogue: parsed.isDialogue,
      speakerCount: parsed.speakerCount,
      speakers: parsed.speakers.map((s) => ({ name: s.name, voice: s.voice })),
    });
  } catch (error: any) {
    const isQuotaError =
      error?.status === 429 ||
      error?.code === 429 ||
      error?.message?.includes("429") ||
      error?.message?.includes("RESOURCE_EXHAUSTED") ||
      error?.message?.includes("Quota");

    const isUnavailableError =
      error?.status === 503 ||
      error?.code === 503 ||
      error?.message?.includes("503") ||
      error?.message?.includes("UNAVAILABLE") ||
      error?.message?.includes("high demand") ||
      error?.message?.includes("Spikes in demand");

    if (isQuotaError) {
      const quotaMsg = error?.message ? String(error.message).slice(0, 220) : "";
      console.warn("Gemini TTS Quota exceeded:", quotaMsg || error);
      return res.status(429).json({
        error: "Quota quotidien de synthèse vocale atteint. Veuillez réessayer dans quelques minutes.",
        detail: quotaMsg || undefined,
      });
    }

    if (isUnavailableError) {
      console.warn("Gemini TTS model temporarily unavailable (503 high demand).");
      return res.status(503).json({
        error: "Le serveur vocal est très sollicité en ce moment. Réessayez dans quelques secondes.",
      });
    }

    console.error("Erreur TTS Gemini:", error?.message || error);
    return res.status(500).json({
      error: "Erreur lors de la génération vocale.",
      details: error?.message || String(error),
    });
  }
});

/**
 * AI Evaluation endpoint for Expression Écrite (EE)
 * Grades essays according to official TCF Canada / NCLC rubric
 */

/**
 * Thematic relevance & off-topic ("Hors-sujet") analyzer for EE & EO
 * Detects completely off-topic submissions, partial off-topic, and copy-pasted prompts.
 */
function analyzeTopicRelevance(
  candidateText: string,
  taskPrompt: string
): { status: "IN_TOPIC" | "PARTIAL_OFF_TOPIC" | "OFF_TOPIC" | "COPIED_PROMPT"; overlapCount: number; promptThemeCount: number; themeMatches: number } {
  const normalize = (s: string) =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/['’\-]/g, " ")
      .replace(/[^a-z0-9\s]/g, " ");

  const STOPWORDS = new Set([
    "dans", "pour", "avec", "sans", "sous", "entre", "vous", "votre", "nous", "notre",
    "elle", "elles", "mais", "donc", "alors", "aussi", "ainsi", "comme", "cette",
    "ceci", "cela", "sont", "etre", "avoir", "faire", "fait", "plus", "moins", "tres",
    "bien", "tout", "tous", "toute", "toutes", "quelle", "quel", "quels", "quelles", "quand",
    "comment", "pourquoi", "tache", "mots", "environ", "minimum", "maximum", "consigne",
    "consignes", "redigez", "ecrivez", "expliquez", "presentez", "donnez", "sujet",
    "avis", "opinion", "point", "exemple", "exemples", "raisons", "texte", "lettre",
    "courriel", "message", "article", "blog", "entretien", "minutes", "minute",
    "respectez", "imperativement", "doit", "devez", "pouvez", "allez", "venez",
    "leurs", "leur", "autre", "autres", "quelque", "chaque", "pendant", "apres", "avant",
    "canada", "francais", "francophone", "quebec", "quebecois", "pensez", "pense",
    "selon", "faut", "peut", "devrait", "devraient", "grand", "grande", "grandes",
    "petit", "petite", "petits", "bonjour", "merci", "salut", "bonne", "sera", "sont"
  ]);

  const normPrompt = normalize(taskPrompt || "");
  const normCandidate = normalize(candidateText || "");

  // Check if audio placeholder without transcription
  if (normCandidate.includes("enregistrement audio")) {
    return { status: "IN_TOPIC", overlapCount: 3, promptThemeCount: 1, themeMatches: 1 };
  }

  const promptWords = normPrompt
    .split(/\s+/)
    .filter((w) => w.length >= 4 && !STOPWORDS.has(w));
  const candidateWords = normCandidate.split(/\s+/).filter(Boolean);
  const contentCandidateWords = candidateWords.filter((cw) => cw.length >= 4 && !STOPWORDS.has(cw));

  // Check prompt copying
  const uniquePromptStems = Array.from(new Set(promptWords.map((w) => w.slice(0, 5))));
  if (candidateWords.length >= 12 && normPrompt.length > 40) {
    const promptChunks = normPrompt.split(/\s+/).filter(Boolean);
    let copiedChunks = 0;
    for (let i = 0; i <= promptChunks.length - 5; i += 2) {
      const phrase = promptChunks.slice(i, i + 5).join(" ");
      if (normCandidate.includes(phrase)) copiedChunks++;
    }
    if (copiedChunks >= 3 && candidateWords.length <= promptChunks.length + 25) {
      return { status: "COPIED_PROMPT", overlapCount: 0, promptThemeCount: 1, themeMatches: 0 };
    }
  }

  let overlapCount = 0;
  for (const stem of uniquePromptStems) {
    if (
      contentCandidateWords.some(
        (cw) =>
          (stem.length >= 4 && cw.startsWith(stem)) ||
          (cw.length >= 5 && stem.length >= 5 && cw.slice(0, 5) === stem.slice(0, 5))
      )
    ) {
      overlapCount++;
    }
  }

  const THEME_CLUSTERS: Record<string, string[]> = {
    logement: ["logement", "appartement", "maison", "studio", "loyer", "bail", "chambre", "cuisine", "salon", "quartier", "demenag", "colocat", "propriet", "meuble", "cremaillere", "chauffage", "immeuble", "voisin"],
    travail: ["travail", "emploi", "metier", "profession", "teletravail", "bureau", "entreprise", "salaire", "collegue", "patron", "recrut", "carriere", "poste", "stage", "competence", "chomage", "horaire", "commerce"],
    education: ["ecole", "universit", "etude", "cours", "formation", "diplome", "professeur", "etudiant", "eleve", "apprentiss", "classe", "examen", "bourse", "campus", "enseign", "pedagog", "subvention", "inscription"],
    sante: ["sante", "medecin", "hopital", "clinique", "maladie", "sport", "natation", "piscine", "nutrition", "sommeil", "medicament", "symptome", "alimentation", "entrainement"],
    environnement: ["environnement", "ecolog", "climat", "nature", "arbre", "recyclage", "dechet", "pollution", "energie", "renouvelable", "transport", "velo", "voiture", "automobil", "planete", "faune", "rebois", "nettoy"],
    technologie: ["technolog", "numerique", "ordinateur", "internet", "telephone", "ecran", "intelligence", "artificielle", "reseau", "application", "logiciel", "donnee", "algorithme", "robot"],
    voyage_loisirs: ["voyage", "vacances", "tourisme", "hotel", "billet", "train", "avion", "musee", "festival", "cinema", "spectacle", "livre", "loisir", "weekend", "excursion", "bibliotheque", "lecture", "atelier", "recette"],
    benevolat_societe: ["benevol", "associat", "solidarite", "communaut", "entraide", "citoyen", "charite", "alimentaire", "aider", "engagement", "societe", "corvee"],
    immigration_projet: ["immigr", "integrat", "province", "resident", "bilingu", "culture", "adaptat", "parcours", "motiv", "projet", "demarche", "etranger"],
    invitation_fete: ["invit", "fete", "anniversaire", "soiree", "samedi", "dimanche", "diner", "repas", "venir", "rendez", "adresse", "heure", "plaisir", "accompagner", "participer", "apporter"],
    service_conso: ["magasin", "achat", "produit", "client", "rembours", "facture", "livraison", "commande", "prix", "tarif", "abonnement", "banque", "compte", "contrat", "service"],
  };

  const hasTermToken = (wordsList: string[], term: string) =>
    wordsList.some((w) => w === term || (term.length >= 5 && w.startsWith(term)));

  const promptThemes: string[] = [];
  let themeMatches = 0;
  for (const [themeName, terms] of Object.entries(THEME_CLUSTERS)) {
    const inPrompt = terms.some((t) => hasTermToken(promptWords, t));
    if (inPrompt) {
      promptThemes.push(themeName);
      const inCand = terms.some((t) => hasTermToken(contentCandidateWords, t));
      if (inCand) themeMatches++;
    }
  }

  // If task prompt is very general (like EO Task 1 personal presentation), check basic biographical/motivation cues
  const isBioPrompt =
    normPrompt.includes("parlez moi de vous") ||
    normPrompt.includes("parcours") ||
    normPrompt.includes("presenter") ||
    normPrompt.includes("quotidien");

  if (isBioPrompt) {
    const bioCues = ["m appelle", "je suis", "j habite", "travaille", "etudie", "annee", "ans", "experience", "projet", "passion", "famille", "pays", "ville", "profession", "diplome"];
    const bioHits = bioCues.filter((c) => normCandidate.includes(c)).length;
    if (bioHits >= 2 || overlapCount >= 2 || themeMatches >= 1) {
      return { status: "IN_TOPIC", overlapCount: overlapCount + bioHits, promptThemeCount: promptThemes.length, themeMatches: Math.max(1, themeMatches) };
    }
  }

  // Evaluate off-topic vs partial vs in-topic
  if (candidateWords.length >= 12) {
    if (overlapCount === 0 && themeMatches === 0) {
      return { status: "OFF_TOPIC", overlapCount, promptThemeCount: promptThemes.length, themeMatches };
    }
    if (overlapCount <= 1 && promptThemes.length > 0 && themeMatches === 0) {
      return { status: "PARTIAL_OFF_TOPIC", overlapCount, promptThemeCount: promptThemes.length, themeMatches };
    }
  }

  return { status: "IN_TOPIC", overlapCount, promptThemeCount: promptThemes.length, themeMatches };
}

function scoreToOfficialCEFR(scoreOutOf20: number): "A1" | "A2" | "B1" | "B2" | "C1" | "C2" {
  if (scoreOutOf20 >= 16) return "C2";
  if (scoreOutOf20 >= 14) return "C1";
  if (scoreOutOf20 >= 10) return "B2";
  if (scoreOutOf20 >= 6) return "B1";
  if (scoreOutOf20 >= 4) return "A2";
  return "A1";
}

function scoreToOfficialNCLC(scoreOutOf20: number): number {
  if (scoreOutOf20 >= 16) return 10;
  if (scoreOutOf20 >= 14) return 9;
  if (scoreOutOf20 >= 12) return 8;
  if (scoreOutOf20 >= 10) return 7;
  if (scoreOutOf20 >= 8) return 6;
  if (scoreOutOf20 >= 6) return 5;
  if (scoreOutOf20 >= 4) return 4;
  return 3;
}

function enforceStrictEEAssessment(
  rawEval: any,
  wordCount: number,
  taskNumber: number,
  minWords: number,
  maxWords: number,
  examMode: boolean,
  options?: { fromDeterministic?: boolean; userEssay?: string }
) {
  const safeScore = Number.isFinite(Number(rawEval?.scoreOutOf20))
    ? Math.max(0, Math.min(20, Math.round(Number(rawEval.scoreOutOf20) * 10) / 10))
    : 0;

  let respectConsigne = Number.isFinite(Number(rawEval?.respectConsigneScore))
    ? Math.max(0, Math.min(5, Math.round(Number(rawEval.respectConsigneScore) * 10) / 10))
    : 2.5;
  const coherenceScore = Number.isFinite(Number(rawEval?.coherenceScore))
    ? Math.max(0, Math.min(5, Math.round(Number(rawEval.coherenceScore) * 10) / 10))
    : 2.5;
  const vocabulaireScore = Number.isFinite(Number(rawEval?.vocabulaireScore))
    ? Math.max(0, Math.min(5, Math.round(Number(rawEval.vocabulaireScore) * 10) / 10))
    : 2.5;
  let grammaireScore = Number.isFinite(Number(rawEval?.grammaireScore))
    ? Math.max(0, Math.min(5, Math.round(Number(rawEval.grammaireScore) * 10) / 10))
    : 2.5;

  let finalScore = safeScore;
  const corrections: { faute: string; correction: string; explication: string }[] = Array.isArray(
    rawEval?.correctionsGrammaticales
  )
    ? rawEval.correctionsGrammaticales.filter(
        (c: any) => c && typeof c.faute === "string" && typeof c.correction === "string"
      )
    : [];

  // Supplement Gemini's list with deterministic spelling/grammar catches if obvious faults were missed
  if (!options?.fromDeterministic && options?.userEssay) {
    const detErrors = detectFrenchEssayErrors(options.userEssay);
    for (const det of detErrors) {
      const normFaute = det.faute.toLowerCase();
      const alreadyMentioned = corrections.some(
        (c) =>
          c.faute.toLowerCase().includes(normFaute) ||
          normFaute.includes(c.faute.toLowerCase()) ||
          c.correction.toLowerCase() === det.correction.toLowerCase()
      );
      if (!alreadyMentioned && corrections.length < 14) {
        corrections.push(det);
      }
    }
  }

  // In Gemini mode (not deterministic which already penalized errors), strictly cap generous scores when faults accumulate
  if (!options?.fromDeterministic && corrections.length >= 3) {
    const threshold = examMode ? 2 : 3;
    const step = examMode ? 0.8 : 0.55;
    if (corrections.length > threshold) {
      const extraPenalty = Math.min(examMode ? 5.0 : 3.5, (corrections.length - threshold) * step);
      finalScore = Math.max(1, Math.round((finalScore - extraPenalty) * 10) / 10);
    }
    const maxGrammar = Math.max(0.5, Math.round((5 - corrections.length * (examMode ? 0.55 : 0.42)) * 10) / 10);
    grammaireScore = Math.min(grammaireScore, maxGrammar);
    if (corrections.length >= 15) {
      finalScore = Math.min(finalScore, examMode ? 3.5 : 4.5);
    } else if (corrections.length >= 10) {
      finalScore = Math.min(finalScore, examMode ? 5.0 : 5.8);
    } else if (examMode && corrections.length >= 6) {
      finalScore = Math.min(finalScore, 8.8);
    }
  }

  // Enforce strict word-count ceiling: ANY essay strictly below minWords OR above maxWords MUST yield A1 (NCLC < 4)
  const isTooShort = wordCount < minWords;
  const isTooLong = wordCount > maxWords;
  const wordCountViolation = isTooShort || isTooLong;

  const pointsForts: string[] = Array.isArray(rawEval?.pointsForts) ? [...rawEval.pointsForts] : [];
  const axesAmelioration: string[] = Array.isArray(rawEval?.axesAmelioration) ? [...rawEval.axesAmelioration] : [];
  let commentaireGlobal = String(rawEval?.commentaireGlobal || "").trim();

  if (wordCountViolation) {
    const violationMsg = isTooShort
      ? `⛔ RÈGLE STRICTE DU NOMBRE DE MOTS NON RESPECTÉE (${wordCount} mots rédigés pour un minimum exigé de ${minWords} mots sur la Tâche ${taskNumber}). Conformément à la règle stricte d'évaluation, un texte en dessous du seuil minimal donne obligatoirement lieu à une note de niveau A1.`
      : `⛔ RÈGLE STRICTE DU NOMBRE DE MOTS NON RESPECTÉE (${wordCount} mots rédigés pour un maximum autorisé de ${maxWords} mots sur la Tâche ${taskNumber}). Conformément à la règle stricte d'évaluation, le dépassement du plafond maximal donne obligatoirement lieu à une note de niveau A1.`;

    respectConsigne = Math.min(respectConsigne, wordCount < 10 ? 0 : 1.0);
    finalScore = wordCount < 10 ? 0 : Math.min(finalScore, 3.0);

    if (!axesAmelioration.some((a) => a.includes("NOMBRE DE MOTS") || a.includes("A1"))) {
      axesAmelioration.unshift(violationMsg);
    }
    if (!commentaireGlobal.includes("A1")) {
      commentaireGlobal = `${violationMsg} ${commentaireGlobal}`.trim();
    }
  }

  const cecrLevel = wordCountViolation ? "A1" : scoreToOfficialCEFR(finalScore);
  const estimatedNCLC = wordCountViolation ? 3 : scoreToOfficialNCLC(finalScore);

  return {
    estimatedNCLC,
    cecrLevel,
    wordCountViolation,
    scoreOutOf20: Math.round(finalScore * 10) / 10,
    wordCount,
    respectConsigneScore: respectConsigne,
    coherenceScore,
    vocabulaireScore,
    grammaireScore,
    pointsForts:
      wordCountViolation && pointsForts.length === 0
        ? ["Tentative de rédaction enregistrée, mais seuil de mots non respecté."]
        : pointsForts,
    axesAmelioration,
    correctionsGrammaticales: corrections,
    commentaireGlobal:
      commentaireGlobal ||
      `Tâche ${taskNumber} évaluée selon le barème strict TCF Canada : ${finalScore}/20 (${cecrLevel} • ${
        estimatedNCLC < 4 ? "NCLC < 4" : `NCLC ${estimatedNCLC}`
      }).`,
    propositionAmelioree:
      String(rawEval?.propositionAmelioree || "").trim() ||
      `Pour la Tâche ${taskNumber}, veillez à respecter strictement la plage de ${minWords} à ${maxWords} mots, à répondre à chaque point de la consigne et à relire chaque accord grammatical.`,
  };
}

function detectFrenchEssayErrors(userEssay: string): { faute: string; correction: string; explication: string }[] {
  const trimmed = userEssay.trim();
  const words = trimmed.split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  const errorRules: { regex: RegExp; faute: string; correction: string; explication: string }[] = [
    { regex: /\b(j'ai|jai|tu as|il a|elle a|on a|nous avons|vous avez|ils ont|elles ont)\s+(manger|aller|parler|acheter|trouver|donner|demander|envoyer|appeler|chercher|payer|visiter|preparer|préparer|organiser|decider|décider|commencer|terminer|travailler|habiter|reserver|réserver|annuler|aider|ecrire|écrire|lire|voir|faire|prendre|mettre|dire|louer)\b/i, faute: "auxiliaire avoir + infinitif (-er)", correction: "participe passé (-é / pris / fait / écrit...)", explication: "Après l'auxiliaire 'avoir', le verbe se met au participe passé (ex. j'ai loué, j'ai trouvé)." },
    { regex: /\b(je suis|tu es|il est|elle est|on est|nous sommes|vous êtes|ils sont|elles sont)\s+(aller|arriver|entrer|retourner|tomber|monter|passer|partir|venir|sortir|rester)\b/i, faute: "auxiliaire être + infinitif", correction: "participe passé accordé (-é / -ée / -és / -ées)", explication: "Avec l'auxiliaire 'être', on emploie le participe passé accordé en genre et en nombre avec le sujet." },
    { regex: /\bjai\b/i, faute: "jai", correction: "j'ai", explication: "Élision obligatoire avec apostrophe entre 'je' et 'ai' : j'ai." },
    { regex: /\bcest\b/i, faute: "cest", correction: "c'est", explication: "Élision obligatoire avec apostrophe : c'est." },
    { regex: /\bquil\b|\bquils\b|\bquelle\s+est\s+ce\b|\bquon\b/i, faute: "quil / quon", correction: "qu'il / qu'on", explication: "Élision obligatoire avec apostrophe devant une voyelle." },
    { regex: /\bil\s+ya\b|\bilya\b/i, faute: "il ya / ilya", correction: "il y a", explication: "La locution présentative s'écrit en trois mots séparés : 'il y a'." },
    { regex: /\bje\s+te\s+(ecris|écris|envoie|invite|attends|attend|explique)\b/i, faute: "je te + voyelle (sans élision)", correction: "je t'écris / je t'envoie / je t'invite...", explication: "Le pronom 'te' s'élide obligatoirement en 't'' devant une voyelle ou un 'h' muet." },
    { regex: /\bje\s+me\s+(appelle|excuse|ennuie|occupe|installe)\b/i, faute: "je me + voyelle (sans élision)", correction: "je m'appelle / je m'excuse / je m'installe...", explication: "Le pronom 'me' s'élide obligatoirement en 'm'' devant une voyelle ou un 'h' muet." },
    { regex: /\bje\s+(ai|habite|arrive|espere|espère|ecris|écris|aime|etudie|étudie)\b/i, faute: "je + voyelle (sans élision)", correction: "j'ai / j'habite / j'espère / j'écris...", explication: "Le pronom 'je' s'élide obligatoirement en 'j'' devant une voyelle ou un 'h' muet." },
    { regex: /\btous\s+le\s+monde\b/i, faute: "tous le monde", correction: "tout le monde", explication: "'Tout' reste au singulier devant 'le monde'." },
    { regex: /\bparce-que\b/i, faute: "parce-que", correction: "parce que", explication: "'Parce que' s'écrit en deux mots sans trait d'union." },
    { regex: /\bmalgrés?\s+que\b|\bmalgrés\b/i, faute: "malgrés / malgré que", correction: "malgré (suivi d'un nom) ou bien que (+ subjonctif)", explication: "'Malgré' est invariable et ne prend jamais de 's', ni 'que'." },
    { regex: /\bcomme\s+m[êe]me\b/i, faute: "comme même", correction: "quand même", explication: "La locution correcte est 'quand même'." },
    { regex: /\bau\s+jour\s+d'hui\b|\baujourdhui\b/i, faute: "au jour d'hui / aujourdhui", correction: "aujourd'hui", explication: "'Aujourd'hui' s'écrit en un seul mot avec une apostrophe." },
    { regex: /\bdes\s+fois\b/i, faute: "des fois", correction: "parfois", explication: "Préférez 'parfois' dans un registre écrit standard ou soutenu." },
    { regex: /\b(je\s+sais\s+pas|c'est\s+pas|j'ai\s+pas|il\s+faut\s+pas|on\s+peut\s+pas|je\s+veux\s+pas|j'aime\s+pas|il\s+y\s+a\s+pas)\b/i, faute: "omission de la négation 'ne'", correction: "ne/n' ... pas", explication: "À l'écrit, la double négation 'ne/n' ... pas' est obligatoire." },
    { regex: /\btres\b|\btrés\b/i, faute: "tres / trés", correction: "très", explication: "L'adverbe 'très' prend toujours un accent grave." },
    { regex: /\bapres\b/i, faute: "apres", correction: "après", explication: "La préposition 'après' prend un accent grave." },
    { regex: /\bmeme\b/i, faute: "meme", correction: "même", explication: "'Même' prend un accent circonflexe." },
    { regex: /\betre\b/i, faute: "etre", correction: "être", explication: "Le verbe 'être' prend un accent circonflexe sur le 'ê'." },
    { regex: /\bprobleme\b|\bproblemes\b/i, faute: "probleme(s)", correction: "problème(s)", explication: "'Problème' prend un accent grave sur le premier 'e'." },
    { regex: /\bsysteme\b/i, faute: "systeme", correction: "système", explication: "'Système' prend un accent grave sur le 'è'." },
    { regex: /\bsociete\b/i, faute: "societe", correction: "société", explication: "'Société' prend deux accents aigus." },
    { regex: /\buniversite\b/i, faute: "universite", correction: "université", explication: "'Université' prend un accent aigu sur le '-é' final." },
    { regex: /\bexperience\b/i, faute: "experience", correction: "expérience", explication: "'Expérience' prend un accent aigu sur le premier 'é'." },
    { regex: /\binteret\b/i, faute: "interet", correction: "intérêt", explication: "'Intérêt' prend un accent aigu et un accent circonflexe." },
    { regex: /\betait\b|\betaient\b/i, faute: "etait / etaient", correction: "était / étaient", explication: "L'imparfait de 'être' commence par 'é-'." },
    { regex: /\bdeja\b/i, faute: "deja", correction: "déjà", explication: "'Déjà' prend un accent aigu et un accent grave." },
    { regex: /\bvoila\b/i, faute: "voila", correction: "voilà", explication: "'Voilà' prend un accent grave sur le 'à'." },
    { regex: /\becris\b|\becrire\b/i, faute: "ecris / ecrire", correction: "écris / écrire", explication: "Le verbe 'écrire' commence par un 'é' avec accent aigu." },
    { regex: /\bpresenter\b/i, faute: "presenter", correction: "présenter", explication: "'Présenter' prend un accent aigu sur le premier 'é'." },
    { regex: /\bfete\b/i, faute: "fete", correction: "fête", explication: "'Fête' prend un accent circonflexe sur le 'ê'." },
    { regex: /\bbientot\b/i, faute: "bientot", correction: "bientôt", explication: "'Bientôt' prend un accent circonflexe sur le 'ô'." },
    { regex: /\bchere\b/i, faute: "chere", correction: "chère", explication: "'Chère' prend un accent grave sur le 'è'." },
    { regex: /\bpremiere\b|\bderniere\b/i, faute: "premiere / derniere", correction: "première / dernière", explication: "Au féminin, ces adjectifs prennent un accent grave sur le 'è'." },
    { regex: /\bcentre\s+ville\b/i, faute: "centre ville", correction: "centre-ville", explication: "'Centre-ville' s'écrit avec un trait d'union." },
    { regex: /\bca\s+(va|serait|est|peut|doit|fait|ferais|ferait|fera)\b/i, faute: "ca", correction: "ça / cela", explication: "Le pronom 'ça' prend une cédille ('ç') ; privilégiez 'cela' à l'écrit." },
    { regex: /\b(ça|cela)\s+(ferais|serais|aurais|irais|pourrais)\b/i, faute: "terminaison verbale après ça/cela (-s au lieu de -t)", correction: "ferait / serait / aurait / irait / pourrait", explication: "Avec un sujet à la 3e personne du singulier ('ça' / 'cela'), le conditionnel se termine par '-t'." },
    { regex: /\b(gr[aâ]ce\s+a|face\s+a|jusqu'a|quant\s+a|par\s+rapport\s+a|suite\s+a|a\s+cause\s+de|a\s+l'heure|a\s+mon\s+avis|a\s+bient[oô]t|a\s+c[oô]t[eé]|a\s+samedi|a\s+dimanche)\b/i, faute: "préposition 'a' sans accent", correction: "à (avec accent grave)", explication: "Ne pas confondre la préposition 'à' et le verbe 'a' (avait)." },
    { regex: /\bun\s+esp[èe]ce\s+de\b/i, faute: "un espèce de", correction: "une espèce de", explication: "'Espèce' est toujours un nom féminin." },
    { regex: /\bplus\s+pire\b|\bplus\s+meilleur\b/i, faute: "plus pire / plus meilleur", correction: "pire / meilleur", explication: "Ne jamais doubler un comparatif synthétique." },
    { regex: /\bquelque\s+choses\b/i, faute: "quelque choses", correction: "quelque chose", explication: "'Quelque chose' est toujours au singulier." },
    { regex: /\bquelques\s+soit\b/i, faute: "quelques soit", correction: "quel(le) que soit", explication: "Accordez 'quel que' en deux mots devant 'être'." },
    { regex: /\bquel\s+heure\b/i, faute: "quel heure", correction: "quelle heure", explication: "'Heure' est féminin : accordez 'quelle' au féminin." },
    { regex: /\bmon\s+(nouvelle|grande|petite|belle|adresse|ecole|école|idee|idée|voiture|maison|chambre)\b/i, faute: "accord du déterminant possessif au féminin", correction: "ma (ou 'mon' uniquement devant voyelle/h muet : mon adresse)", explication: "Vérifiez le genre du nom et le choix entre 'mon' et 'ma'." },
    { regex: /\b(deux|trois|quatre|cinq|plusieurs|quelques)\s+(grande|petite|nouvelle|belle|bonne|chambre|piece|pièce|maison|ami|personne|jour|heure|minute|annee|année)\b/i, faute: "absence de marque du pluriel après un numéral/pluriel", correction: "accorder l'adjectif et le nom au pluriel (-s)", explication: "Après deux, trois, plusieurs..., le nom et l'adjectif prennent la marque du pluriel (-s)." },
    { regex: /\blanguage\b/i, faute: "language", correction: "langage", explication: "En français, 'langage' s'écrit sans 'u'." },
    { regex: /\bdeveloppement\b|\bdévelopement\b/i, faute: "developpement / dévelopement", correction: "développement", explication: "'Développement' prend un 'é' et deux 'p'." },
    { regex: /\benvironement\b/i, faute: "environement", correction: "environnement", explication: "'Environnement' s'écrit avec deux 'n'." },
    { regex: /\bapartement\b|\bappartemment\b/i, faute: "apartement", correction: "appartement", explication: "'Appartement' prend deux 'p' et un seul 'm'." },
    { regex: /\b(ils|elles)\s+(est|a|va|peut|doit|veut|fait)\b/i, faute: "accord sujet-verbe au pluriel", correction: "sont / ont / vont / peuvent / doivent / veulent / font", explication: "Avec un sujet au pluriel ('ils'/'elles'), le verbe s'accorde obligatoirement au pluriel." },
    { regex: /\btu\s+(est|pense|peut|veut|fait|va|a|aime|habite|travaille)\b/i, faute: "conjugaison erronée à la 2e personne ('tu')", correction: "tu es / tu penses / tu peux / tu veux / tu fais / tu vas / tu as...", explication: "Avec 'tu', les verbes du 1er groupe prennent '-es', 'pouvoir/vouloir' prennent '-x', 'être' s'écrit 'es' et 'avoir' s'écrit 'as'." },
    { regex: /\b(je|tu)\s+(sont|ont|font|vont)\b/i, faute: "erreur d'accord sujet-verbe", correction: "suis/es, ai/as, fais, vais/vas", explication: "Le verbe doit s'accorder avec le pronom sujet." },
    { regex: /\b(c'est\s+pour\s+ça\s+que)\b/i, faute: "c'est pour ça que", correction: "c'est la raison pour laquelle / ainsi", explication: "Registre plus soutenu recommandé à l'écrit." },
    { regex: /\b(les|des|ces|mes|tes|ses|nos|vos|leurs)\s+(ami|personne|problème|probleme|solution|avantage|inconvénient|enfant|étudiant|etudiant|habitant|service|activité|moyen|effort|raison|résultat|condition|question|argument|photo|chambre|voisin|meuble)\b/i, faute: "oubli de la marque du pluriel (-s)", correction: "nom au pluriel (-s)", explication: "Après un déterminant pluriel ('les, des, ces, mes, nos, leurs...'), le nom doit porter un '-s'." },
    { regex: /\b([a-zà-ÿ]{2,})\s+\1\b/i, faute: "répétition involontaire d'un mot identique", correction: "supprimer le doublon", explication: "Évitez de répéter deux fois de suite le même mot." },
  ];

  const detectedErrors: { faute: string; correction: string; explication: string }[] = [];
  for (const rule of errorRules) {
    const match = userEssay.match(rule.regex);
    if (match) {
      detectedErrors.push({
        faute: match[0],
        correction: rule.correction,
        explication: rule.explication,
      });
    }
  }

  // Capitalization and punctuation checks
  if (wordCount >= 10) {
    if (trimmed[0] && trimmed[0] === trimmed[0].toLowerCase() && /[a-zàâçéèêëîïôûùüÿñæœ]/.test(trimmed[0])) {
      detectedErrors.push({
        faute: `Début de texte sans majuscule (« ${trimmed.slice(0, 12)}... »)`,
        correction: trimmed[0].toUpperCase() + trimmed.slice(1, 12) + "...",
        explication: "Toute phrase en français commence obligatoirement par une majuscule.",
      });
    }
    if (!/[.!?»"]$/.test(trimmed)) {
      detectedErrors.push({
        faute: "Absence de ponctuation finale",
        correction: "Terminer la dernière phrase par un point (.)",
        explication: "Chaque phrase ou paragraphe doit se clôturer par un signe de ponctuation final.",
      });
    }
    const lowercaseAfterPeriod = trimmed.match(/[.!?]\s+[a-zàâçéèêëîïôûùüÿñæœ][a-zàâçéèêëîïôûùüÿñæœ]+/);
    if (lowercaseAfterPeriod) {
      detectedErrors.push({
        faute: lowercaseAfterPeriod[0],
        correction: lowercaseAfterPeriod[0].replace(
          /([.!?]\s+)([a-zàâçéèêëîïôûùüÿñæœ])/,
          (_m, p1, p2) => p1 + p2.toUpperCase()
        ),
        explication: "Une phrase après un point (.), (?) ou (!) doit commencer par une majuscule.",
      });
    }
  }

  return detectedErrors;
}

function evaluateEssayDeterministic(
  userEssay: string,
  taskPrompt: string,
  taskNumber: number,
  minWords: number,
  maxWords: number,
  examMode = false
) {
  const trimmed = userEssay.trim();
  const words = trimmed.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const detectedErrors = detectFrenchEssayErrors(userEssay);

  const lower = userEssay.toLowerCase();
  const connectors = [
    "en outre", "par ailleurs", "d'une part", "d'autre part", "toutefois",
    "néanmoins", "par conséquent", "en effet", "ainsi", "bien que",
    "de surcroît", "en conclusion", "pour conclure", "cependant", "premièrement",
    "deuxièmement", "de plus", "pourtant", "afin de", "grâce à", "tout d'abord", "enfin",
    "car", "donc", "ensuite", "puis", "parce que"
  ];
  let connectorCount = 0;
  for (const c of connectors) {
    if (lower.includes(c)) connectorCount++;
  }

  // Vocabulary richness & sentence count
  const normalizedTokens = words.map((w) => w.toLowerCase().replace(/[^a-zàâçéèêëîïôûùüÿñæœ]/gi, "")).filter(Boolean);
  const uniqueWords = new Set(normalizedTokens).size;
  const lexicalDiversity = normalizedTokens.length > 0 ? uniqueWords / normalizedTokens.length : 0;
  const longWords = normalizedTokens.filter((w) => w.length >= 7).length;
  const sentenceCount = Math.max(1, trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 4).length);

  const relevance = analyzeTopicRelevance(userEssay, taskPrompt);

  // Strict scoring calibration (stricter in examMode)
  const strictFactor = examMode ? 1.25 : 1.05;
  const errorPenalty = Math.min(4.5, detectedErrors.length * 0.65 * strictFactor);

  let respectConsigne = 4.6;
  if (taskNumber === 1 && !/(salut|bonjour|cher|chère|merci|à bientôt|amicalement|cordialement|bise)/i.test(lower)) {
    respectConsigne -= 0.7;
  }
  if (taskNumber === 2 && connectorCount < 2) {
    respectConsigne -= 0.6;
  }
  if (taskNumber === 3 && (connectorCount < 3 || sentenceCount < 4)) {
    respectConsigne -= 0.9;
  }
  respectConsigne = Math.max(1.0, Math.min(5, Math.round(respectConsigne * 10) / 10));

  const coherenceScore = Math.max(
    1.0,
    Math.min(
      5,
      Math.round(
        (1.8 +
          Math.min(2.2, connectorCount * 0.48) +
          (trimmed.includes("\n") ? 0.5 : 0) +
          (sentenceCount >= 4 ? 0.4 : 0) -
          Math.min(1.5, detectedErrors.length * 0.08)) *
          10
      ) / 10
    )
  );
  const vocabRaw =
    1.6 +
    (lexicalDiversity > 0.62 ? 1.4 : lexicalDiversity > 0.48 ? 0.8 : 0.2) +
    Math.min(1.6, longWords * 0.07) -
    Math.min(2.2, detectedErrors.length * 0.16);
  const vocabulaireScore = Math.max(0.5, Math.min(5, Math.round(vocabRaw * 10) / 10));
  const grammaireScore = Math.max(0.5, Math.min(5, Math.round((4.7 - errorPenalty) * 10) / 10));

  let rawScore = respectConsigne + coherenceScore + vocabulaireScore + grammaireScore - errorPenalty * 0.45;

  if (detectedErrors.length >= 15) {
    rawScore = Math.min(rawScore, examMode ? 3.5 : 4.5);
  } else if (detectedErrors.length >= 10) {
    rawScore = Math.min(rawScore, examMode ? 5.0 : 5.8);
  } else if (detectedErrors.length >= 6) {
    rawScore = Math.min(rawScore, examMode ? 8.5 : 9.5);
  }

  // Apply official TCF Canada Off-Topic ("Hors-sujet") & repetition penalties
  if (relevance.status === "COPIED_PROMPT") {
    respectConsigne = 0;
    rawScore = 1;
  } else if (relevance.status === "OFF_TOPIC") {
    respectConsigne = 0.5;
    rawScore = Math.min(3.0, Math.max(1, rawScore * 0.2));
  } else if (relevance.status === "PARTIAL_OFF_TOPIC") {
    respectConsigne = Math.min(respectConsigne, 1.5);
    rawScore = Math.min(8.0, Math.max(2, rawScore - 5.0));
  }

  if (lexicalDiversity < 0.35 && wordCount >= 30) {
    rawScore = Math.min(rawScore, 6.5);
  }

  rawScore = Math.max(0, Math.min(20, Math.round(rawScore * 10) / 10));

  const pointsForts: string[] = [
    `Volume rédigé : ${wordCount} mots (plage exigée pour la Tâche ${taskNumber} : ${minWords}–${maxWords} mots).`,
    relevance.status === "OFF_TOPIC" || relevance.status === "COPIED_PROMPT"
      ? "Production soumise, mais le sujet demandé n'a pas été respecté."
      : respectConsigne >= 4
      ? "Traitement pertinent du thème et format adapté à la tâche."
      : "Intention communicative repérée mais respect des consignes perfectible.",
    connectorCount >= 3
      ? `Bonne articulation du propos (${connectorCount} connecteurs logiques relevés).`
      : "Enchaînement des phrases perfectible : structurez davantage vos paragraphes.",
  ];

  const axesAmelioration: string[] = [];
  if (relevance.status === "COPIED_PROMPT") {
    axesAmelioration.push("⛔ Recopie de l'énoncé détectée : la simple recopie du sujet est sanctionnée par un zéro sur la consigne.");
  } else if (relevance.status === "OFF_TOPIC") {
    axesAmelioration.push("⛔ Hors-sujet détecté : votre texte ne répond pas aux exigences de la consigne. Lourde pénalité appliquée.");
  } else if (relevance.status === "PARTIAL_OFF_TOPIC") {
    axesAmelioration.push("⚠️ Hors-sujet partiel : certains éléments essentiels demandés dans la consigne sont absents.");
  }

  axesAmelioration.push(
    detectedErrors.length > 0
      ? `${detectedErrors.length} faute(s) d'orthographe, d'accentuation, de ponctuation ou de grammaire relevée(s) et strictement sanctionnée(s).`
      : "Relisez attentivement les accords complexes (participes passés, subjonctif, ponctuation) pour viser l'excellence.",
    connectorCount < 3
      ? "Intégrez des connecteurs logiques précis (en outre, toutefois, par conséquent, bien que) pour structurer votre texte."
      : "Affinez la précision lexicale et les nuances argumentatives pour sécuriser les niveaux B2/C1/C2."
  );

  const offTopicNote =
    relevance.status === "OFF_TOPIC"
      ? "Attention : production hors-sujet par rapport à la consigne demandée. "
      : relevance.status === "COPIED_PROMPT"
      ? "Attention : recopie de l'énoncé sans production personnelle. "
      : relevance.status === "PARTIAL_OFF_TOPIC"
      ? "Attention : consigne partiellement traitée. "
      : "";

  return enforceStrictEEAssessment(
    {
      scoreOutOf20: rawScore,
      respectConsigneScore: respectConsigne,
      coherenceScore,
      vocabulaireScore,
      grammaireScore,
      pointsForts,
      axesAmelioration,
      correctionsGrammaticales: detectedErrors,
      commentaireGlobal: `${offTopicNote}Évaluation stricte ${examMode ? "(Mode Examen Réel) " : ""}conforme à la grille TCF Canada / IRCC. ${
        detectedErrors.length > 0
          ? `${detectedErrors.length} faute(s) relevée(s) ont pénalisé la note.`
          : "Maîtrise linguistique globale satisfaisante."
      }`,
      propositionAmelioree: `Piste d'amélioration pour la Tâche ${taskNumber} :\n« Répondez de manière explicite à chaque sous-consigne du sujet dans la plage exacte de ${minWords} à ${maxWords} mots, vérifiez chaque terminaison verbale, chaque accord en genre/nombre et chaque accent, et structurez votre texte avec des connecteurs logiques précis. »`,
    },
    wordCount,
    taskNumber,
    minWords,
    maxWords,
    examMode,
    { fromDeterministic: true }
  );
}

function evaluateOralDeterministic(
  userTranscript: string,
  taskPrompt: string,
  taskNumber: number,
  examMode = false
) {
  const cleanTranscript = userTranscript.trim();
  const isUnverifiedAudioPlaceholder = cleanTranscript.includes("(Enregistrement audio");
  const words = cleanTranscript.split(/\s+/).filter(Boolean);

  // Extract only Candidate speech if dialogue format is provided (Task 2)
  const candidateOnly =
    taskNumber === 2 && cleanTranscript.includes("Candidat :")
      ? cleanTranscript
          .split("\n")
          .filter((l) => l.startsWith("Candidat :"))
          .map((l) => l.replace(/^Candidat\s*:\s*/i, ""))
          .join(" ")
      : cleanTranscript;

  const candidateLower = candidateOnly.toLowerCase();
  const candidateWords = isUnverifiedAudioPlaceholder ? 0 : candidateOnly.split(/\s+/).filter(Boolean).length;

  const questionMarks = (candidateOnly.match(/\?/g) || []).length;
  const interrogatives = [
    "quel", "quelle", "quels", "quelles", "combien", "comment",
    "pourquoi", "quand", "est-ce que", "pouvez-vous", "pourriez-vous",
    "avez-vous", "y a-t-il", "où", "puis-je", "faut-il", "acceptez-vous"
  ];
  const questionCueCount = Math.max(
    questionMarks,
    interrogatives.filter((q) => candidateLower.includes(q)).length
  );

  const politenessCues = [
    "bonjour", "bonsoir", "merci", "s'il vous plaît", "je vous remercie",
    "excusez-moi", "pardon", "je souhaiterais", "j'aimerais", "pourriez-vous"
  ];
  const politenessCount = politenessCues.filter((p) => candidateLower.includes(p)).length;

  const discourseConnectors = [
    "tout d'abord", "ensuite", "enfin", "par exemple", "cependant", "toutefois",
    "à mon avis", "en effet", "parce que", "donc", "premièrement", "deuxièmement",
    "en conclusion", "par ailleurs", "de plus", "néanmoins", "bien que"
  ];
  const connectorCount = discourseConnectors.filter((c) => candidateLower.includes(c)).length;

  const expectedMin =
    taskNumber === 1 ? (examMode ? 85 : 70) : taskNumber === 2 ? (examMode ? 90 : 75) : examMode ? 150 : 120;
  const volumeRatio = Math.min(1.15, candidateWords / expectedMin);
  const relevance = analyzeTopicRelevance(candidateOnly || cleanTranscript, taskPrompt);

  let rawScore = 3.0 + volumeRatio * 9.0 + Math.min(2.8, connectorCount * 0.65) + Math.min(1.4, politenessCount * 0.45);

  if (taskNumber === 2) {
    if (questionCueCount === 0) rawScore = Math.min(rawScore, 4.5);
    else if (questionCueCount < 3) rawScore = Math.min(rawScore, 7.5);
    else if (questionCueCount < 5) rawScore = Math.min(rawScore, 10.5);
    else rawScore += Math.min(2.5, (questionCueCount - 2) * 0.45);
  }

  if (taskNumber === 3 && connectorCount < 2) {
    rawScore = Math.min(rawScore, examMode ? 8.5 : 9.5);
  }

  if (isUnverifiedAudioPlaceholder) {
    rawScore = 5.0; // Un-transcribed audio fallback cannot be inflated without transcript/Gemini verification
  }

  // Check informal/grammatical slips in transcript
  const phrasesCorrigees: { original: string; suggere: string; raison: string }[] = [];
  if (/\b(je veux|donne-moi|c'est combien|tu peux|salut)\b/i.test(candidateOnly)) {
    phrasesCorrigees.push({
      original: "Formulation trop familière ou tutoiement à l'oral",
      suggere: "Bonjour Monsieur/Madame, pourriez-vous m'indiquer... / Je souhaiterais savoir...",
      raison: "Le vouvoiement et le conditionnel de politesse sont indispensables pour obtenir B1/B2/C1.",
    });
    rawScore = Math.max(1, rawScore - 1.5);
  }
  if (/\b(je\s+sais\s+pas|c'est\s+pas|j'ai\s+pas|y'a\s+pas|il\s+faut\s+pas)\b/i.test(candidateOnly)) {
    phrasesCorrigees.push({
      original: "Omission fréquente de 'ne' à la forme négative",
      suggere: "Je ne sais pas / Il n'y a pas / Ce n'est pas",
      raison: "En contexte d'évaluation officielle, la maîtrise du registre standard est rigoureusement contrôlée.",
    });
    rawScore = Math.max(1, rawScore - 0.8);
  }

  // Apply official TCF Canada Off-Topic penalties
  if (relevance.status === "COPIED_PROMPT") {
    rawScore = 1.0;
  } else if (relevance.status === "OFF_TOPIC") {
    rawScore = Math.min(3.5, Math.max(1, rawScore * 0.25));
  } else if (relevance.status === "PARTIAL_OFF_TOPIC") {
    rawScore = Math.min(8.0, Math.max(2, rawScore - 4.5));
  }

  if (examMode && !isUnverifiedAudioPlaceholder) {
    rawScore = Math.max(0, rawScore - 0.7);
  }

  const scoreOutOf20 = Math.max(0, Math.min(19.5, Math.round(rawScore * 10) / 10));
  const cecrLevel = scoreToOfficialCEFR(scoreOutOf20);
  const nclc = scoreToOfficialNCLC(scoreOutOf20);

  const pointsForts: string[] = [
    candidateWords >= 10
      ? `Prise de parole analysée (${candidateWords} mots produits par le candidat) sur la Tâche ${taskNumber}.`
      : "Enregistrement oral détecté.",
    politenessCount >= 1
      ? "Présence de formules de politesse et d'adresse adaptées à l'examinateur."
      : "Intentions communicatives identifiables.",
    relevance.status === "OFF_TOPIC"
      ? "Expression audible, mais le sujet imposé n'est pas respecté."
      : taskNumber === 2 && questionCueCount >= 4
      ? `Interaction dynamique (${questionCueCount} questions formulées).`
      : connectorCount >= 2
      ? "Utilisation pertinente de connecteurs pour structurer le discours."
      : "Développement oral à enrichir davantage.",
  ];

  const axesAmelioration: string[] = [];
  if (relevance.status === "OFF_TOPIC" || relevance.status === "COPIED_PROMPT") {
    axesAmelioration.push("⛔ Hors-sujet détecté : votre intervention ne répond pas à la consigne audio. Une lourde pénalité est appliquée.");
  } else if (relevance.status === "PARTIAL_OFF_TOPIC") {
    axesAmelioration.push("⚠️ Hors-sujet partiel : certains aspects essentiels de la consigne n'ont pas été traités.");
  }
  if (!isUnverifiedAudioPlaceholder && candidateWords < expectedMin) {
    axesAmelioration.push(
      `Prise de parole insuffisamment développée (${candidateWords} mots). Visez au moins ${expectedMin} mots sur la Tâche ${taskNumber} pour dépasser le niveau A2/B1.`
    );
  }
  if (taskNumber === 2 && questionCueCount < 5) {
    axesAmelioration.push(
      `Nombre de questions insuffisant (${questionCueCount} détectée(s)) : dans la Tâche 2 (Jeu de rôle), posez au moins 6 questions précises et variées (tarifs, horaires, conditions, inscription, annulation).`
    );
  }
  if (taskNumber === 3 && connectorCount < 3) {
    axesAmelioration.push("Dans la Tâche 3 (Exposé), annoncez clairement la problématique, avancez 2–3 arguments nuancés avec connecteurs (en revanche, toutefois, par conséquent) et concluez.");
  }
  if (politenessCount === 0) {
    phrasesCorrigees.push({
      original: "Absence de salutation ou formule d'adresse initiale",
      suggere: "Bonjour Madame/Monsieur, je me permettrais d'abord de...",
      raison: "L'ouverture polie avec vouvoiement est exigée par la grille TCF Canada.",
    });
  }
  if (axesAmelioration.length === 0) {
    axesAmelioration.push("Affinez encore le lexique abstrait et l'argumentation nuancée pour atteindre C1/C2.");
  }

  const offTopicAdvice =
    relevance.status === "OFF_TOPIC"
      ? "⛔ HORS-SUJET : Écoutez attentivement la consigne audio avant de répondre (un hors-sujet plafonne la note sous 4/20). "
      : relevance.status === "PARTIAL_OFF_TOPIC"
      ? "⚠️ Certains points de la consigne orale n'ont pas été couverts. "
      : "";

  return {
    transcription: cleanTranscript || "(Enregistrement oral analysé)",
    estimatedNCLC: nclc,
    cecrLevel,
    scoreOutOf20,
    pointsForts,
    axesAmelioration,
    phrasesCorrigees,
    conseilsExam:
      offTopicAdvice +
      (taskNumber === 1
        ? `Tâche 1 (${scoreOutOf20}/20 • ${cecrLevel}) : développez spontanément votre identité, parcours professionnel/académique, goûts et projets sans pause prolongée.`
        : taskNumber === 2
        ? `Tâche 2 (${scoreOutOf20}/20 • ${cecrLevel}) : menez activement l'entretien en posant 6 à 8 questions précises au vouvoiement et en rebondissant sur les réponses.`
        : `Tâche 3 (${scoreOutOf20}/20 • ${cecrLevel}) : structurez un exposé complet de 4 min 30 (problématique, arguments pour/contre, exemple concret, conclusion).`),
  };
}

function stripJsonCodeFences(raw: string): string {
  return raw
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/```\s*$/i, "")
    .trim();
}

function isValidGeminiEEPayload(parsed: any): boolean {
  if (!parsed || typeof parsed !== "object") return false;
  if (!Number.isFinite(Number(parsed.scoreOutOf20))) return false;
  if (!Number.isFinite(Number(parsed.respectConsigneScore))) return false;
  if (!Number.isFinite(Number(parsed.grammaireScore))) return false;
  if (typeof parsed.commentaireGlobal !== "string" || parsed.commentaireGlobal.trim().length < 15) {
    return false;
  }
  const hasFeedback =
    (Array.isArray(parsed.pointsForts) && parsed.pointsForts.length > 0) ||
    (Array.isArray(parsed.axesAmelioration) && parsed.axesAmelioration.length > 0);
  return hasFeedback;
}

function isValidGeminiEOPayload(parsed: any): boolean {
  if (!parsed || typeof parsed !== "object") return false;
  if (!Number.isFinite(Number(parsed.scoreOutOf20))) return false;
  if (typeof parsed.conseilsExam !== "string" || parsed.conseilsExam.trim().length < 10) {
    return false;
  }
  const hasFeedback =
    (Array.isArray(parsed.pointsForts) && parsed.pointsForts.length > 0) ||
    (Array.isArray(parsed.axesAmelioration) && parsed.axesAmelioration.length > 0);
  return hasFeedback;
}

app.post("/api/evaluate-ee", async (req, res) => {
  const { taskNumber, taskPrompt, userEssay, minWords, maxWords, examMode } = req.body;
  if (!userEssay || !taskPrompt) {
    return res.status(400).json({ error: "Le sujet et la rédaction sont requis." });
  }

  const parsedTaskNum = Number(taskNumber) || 1;
  const parsedMin = Number(minWords) || (parsedTaskNum === 1 ? 60 : 120);
  const parsedMax = Number(maxWords) || (parsedTaskNum === 1 ? 120 : parsedTaskNum === 2 ? 150 : 180);
  const isExamMode = Boolean(examMode);
  const wordCount = userEssay.trim().split(/\s+/).filter(Boolean).length;

  if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY") {
    try {
      const ai = getGeminiClient();
      const systemInstruction = `Tu es un examinateur officiel TRÈS STRICT et RIGOUREUX du TCF Canada (France Éducation International / IRCC) pour l'Expression Écrite.
Mode actuel : ${isExamMode ? "EXAMEN RÉEL OFFICIEL (RIGUEUR MAXIMALE, TOLÉRANCE ZÉRO)" : "ENTRAÎNEMENT OFFICIEL RIGOUREUX"}.

RÈGLES NON NÉGOCIABLES D'ÉVALUATION :
1. RÈGLE STRICTE DU NOMBRE DE MOTS (${parsedMin} à ${parsedMax} mots) :
   - Le texte soumis contient exactement ${wordCount} mots.
   - SI ${wordCount} < ${parsedMin} OU ${wordCount} > ${parsedMax} : la tâche DOIT OBLIGATOIREMENT recevoir le niveau **A1** (estimatedNCLC = 3, scoreOutOf20 <= 3.0, respectConsigneScore <= 1.0) ET tu dois signaler explicitement le non-respect du nombre de mots. Aucune exception.
2. RESPECT RIGOUREUX DE LA CONSIGNE & PERTINENCE :
   - Vérifie CHAQUE point, destinataire, type de texte (message, article, lettre, argumentation comparative pour T3) et sous-question de la consigne.
   - Hors-sujet total -> scoreOutOf20 <= 3.0 (A1, NCLC 3). Hors-sujet partiel ou point oublié -> lourde pénalité sur respectConsigneScore et scoreOutOf20.
3. GRAMMAIRE, ORTHOGRAPHE, CONJUGAISON, ACCENTS, PONCTUATION :
   - Relève CHAQUE faute (orthographe, accents oubliés/fautifs, apostrophes manquantes, homophones a/à, ou/où, et/est, ces/ses, son/sont, participes passés, accords en genre/nombre, conjugaisons, ponctuation, majuscules, anglicismes) dans "correctionsGrammaticales" avec faute exacte, correction et explication claire.
   - Ne surestime JAMAIS la note : un texte contenant plusieurs fautes élémentaires ne peut pas dépasser B1 (9.5/20). Un texte B2/C1/C2 exige une excellente maîtrise linguistique, de la nuance et des structures complexes.
4. NOTATION OFFICIELLE PAR TÂCHE TCF CANADA :
   - Barème : <4 = A1 (NCLC 3), 4-5.9 = A2 (NCLC 4), 6-9.9 = B1 (NCLC 5-6), 10-13.9 = B2 (NCLC 7-8), 14-15.9 = C1 (NCLC 9), 16-20 = C2 (NCLC 10+).
5. REMPLIS OBLIGATOIREMENT TOUS LES CHAMPS DU SCHÉMA JSON en français.`;

      const prompt = `--- TÂCHE ${parsedTaskNum} (Longueur exigée : ${parsedMin} à ${parsedMax} mots) ---
${taskPrompt}

--- PRODUCTION DU CANDIDAT (${wordCount} mots mesurés) ---
${userEssay}`;

      const responsePromise = callGeminiContentWithRetry(ai, {
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              estimatedNCLC: { type: Type.INTEGER, description: "Niveau NCLC estimé (3 à 10+)." },
              cecrLevel: { type: Type.STRING, description: "Niveau CECR (A1, A2, B1, B2, C1 ou C2)." },
              scoreOutOf20: { type: Type.NUMBER, description: "Note stricte sur 20." },
              wordCount: { type: Type.INTEGER, description: "Nombre de mots mesuré." },
              respectConsigneScore: { type: Type.NUMBER, description: "Note sur 5 pour le respect de la consigne." },
              coherenceScore: { type: Type.NUMBER, description: "Note sur 5 pour la cohérence et cohésion." },
              vocabulaireScore: { type: Type.NUMBER, description: "Note sur 5 pour le lexique et l'orthographe." },
              grammaireScore: { type: Type.NUMBER, description: "Note sur 5 pour la morphosyntaxe." },
              pointsForts: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Points forts précis de la copie.",
              },
              axesAmelioration: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Axes d'amélioration précis.",
              },
              correctionsGrammaticales: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    faute: { type: Type.STRING, description: "Extrait fautif exact." },
                    correction: { type: Type.STRING, description: "Forme corrigée exacte." },
                    explication: { type: Type.STRING, description: "Règle grammaticale ou orthographique." },
                  },
                  required: ["faute", "correction", "explication"],
                },
                description: "Liste complète des erreurs grammaticales, orthographiques et de ponctuation.",
              },
              commentaireGlobal: { type: Type.STRING, description: "Synthèse détaillée de l'examinateur." },
              propositionAmelioree: { type: Type.STRING, description: "Réécriture modèle ou piste d'amélioration." },
            },
            required: [
              "estimatedNCLC",
              "cecrLevel",
              "scoreOutOf20",
              "wordCount",
              "respectConsigneScore",
              "coherenceScore",
              "vocabulaireScore",
              "grammaireScore",
              "pointsForts",
              "axesAmelioration",
              "correctionsGrammaticales",
              "commentaireGlobal",
              "propositionAmelioree",
            ],
          },
        },
      });

      const response = (await Promise.race([
        responsePromise,
        new Promise((_, reject) => setTimeout(() => reject(new Error("Gemini API timeout 22000ms")), 22000)),
      ])) as any;

      const resultText = response?.text;
      if (resultText) {
        const cleaned = stripJsonCodeFences(resultText);
        const parsed = JSON.parse(cleaned);
        if (!isValidGeminiEEPayload(parsed)) {
          throw new Error(`Réponse JSON Gemini EE incomplète : ${cleaned.slice(0, 140)}`);
        }
        return res.json(
          enforceStrictEEAssessment(parsed, wordCount, parsedTaskNum, parsedMin, parsedMax, isExamMode, {
            fromDeterministic: false,
            userEssay,
          })
        );
      }
    } catch (error: any) {
      console.warn("Évaluation Gemini indisponible, passage au correcteur calibré officiel TCF:", error?.message || error);
    }
  }

  const fallback = evaluateEssayDeterministic(
    userEssay,
    taskPrompt,
    parsedTaskNum,
    parsedMin,
    parsedMax,
    isExamMode
  );
  return res.json(fallback);
});

/**
 * AI Audio Transcription endpoint
 */
app.post("/api/transcribe-audio", async (req, res) => {
  const { audioBase64, mimeType } = req.body;
  if (!audioBase64) {
    return res.status(400).json({ error: "Aucun fichier audio fourni." });
  }

  if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY") {
    try {
      const ai = getGeminiClient();
      const responsePromise = callGeminiContentWithRetry(ai, {
        model: "gemini-3.5-transcribe",
        contents: [
          {
            inlineData: {
              mimeType: mimeType || "audio/webm",
              data: audioBase64,
            },
          },
          "Transcris fidèlement et mot à mot en français le discours oral contenu dans cet enregistrement audio pour l'examen du TCF Canada. N'ajoute aucun commentaire ni correction silencieuse : transcris exactement ce qui est prononcé.",
        ],
      });

      const response = (await Promise.race([
        responsePromise,
        new Promise((_, reject) => setTimeout(() => reject(new Error("Timeout transcribe 15000ms")), 15000)),
      ])) as any;

      const transcription = response?.text ? response.text.trim() : "";
      if (transcription) {
        return res.json({ transcription });
      }
    } catch (error: any) {
      console.warn("Transcription Gemini indisponible, utilisation du flux Web Speech:", error?.message || error);
    }
  }

  return res.json({ transcription: "" });
});

/**
 * AI Evaluation endpoint for Expression Orale (EO)
 */
app.post("/api/evaluate-eo", async (req, res) => {
  const { taskNumber, taskPrompt, userTranscript, audioBase64, mimeType, examMode } = req.body;

  if (!userTranscript && !audioBase64) {
    return res.status(400).json({
      error: "Veuillez enregistrer votre voix ou écrire votre réponse avant d'évaluer.",
    });
  }

  const parsedTaskNum = Number(taskNumber) || 1;
  const isExamMode = Boolean(examMode);

  if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY") {
    try {
      const ai = getGeminiClient();
      const systemInstruction = `Tu es un examinateur officiel TRÈS STRICT et RIGOUREUX du TCF Canada pour l'Expression Orale (France Éducation International / IRCC).
Mode actuel : ${isExamMode ? "EXAMEN RÉEL OFFICIEL (RIGUEUR MAXIMALE, NOTATION SÉVÈRE)" : "ENTRAÎNEMENT OFFICIEL RIGOUREUX"}.

RÈGLES STRICTES D'ÉVALUATION ORALE :
1. CONSIGNE & HORS-SUJET :
   - Tâche 1 (Entretien dirigé) : doit être personnel, développé, fluide et répondre précisément aux questions implicites du thème. Une réponse trop courte (< 60 mots) ne peut pas dépasser A2/B1 (<= 7/20).
   - Tâche 2 (Jeu de rôle) : le candidat doit MENER l'entretien et poser au moins 5 à 8 questions variées et pertinentes au vouvoiement. Moins de 3 questions = note <= 7/20. Absence de vouvoiement/politesse = forte pénalité.
   - Tâche 3 (Point de vue argumenté) : doit présenter une problématique claire, 2 à 3 arguments étayés d'exemples, des nuances et une conclusion. Un avis superficiel sans structure ou court ne dépasse pas B1 (<= 9.5/20).
   - HORS-SUJET TOTAL -> plafonne scoreOutOf20 à maximum 3.5/20 (A1, NCLC 3). Hors-sujet partiel -> note <= 8/20.
2. GRAMMAIRE, SYNTAXE, LEXIQUE ET PRONONCIATION :
   - Relève précisément les erreurs de grammaire orale, fautes de temps, répétitions, anglicismes, registres inappropriés ou tournures maladroites dans "phrasesCorrigees" (original, suggere, raison).
   - Sois sévère : n'attribue B2 (>= 10/20) ou C1/C2 (>= 14/20) que si le discours est réellement riche, structuré, nuancé et largement exempt d'erreurs élémentaires.
3. REMPLIS OBLIGATOIREMENT TOUS LES CHAMPS DU SCHÉMA JSON en français.`;

      const contentsArr: any[] = [];
      if (audioBase64) {
        contentsArr.push({
          inlineData: {
            mimeType: mimeType || "audio/webm",
            data: audioBase64,
          },
        });
      }

      contentsArr.push(
        `--- SUJET DE TÂCHE ${parsedTaskNum} ---
${taskPrompt}

--- PRESTATION / TRANSCRIPTION DU CANDIDAT ---
${userTranscript ? userTranscript : "(Voir l'enregistrement audio ci-joint)"}`
      );

      const responsePromise = callGeminiContentWithRetry(ai, {
        model: "gemini-4-hydrogen",
        contents: contentsArr,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              transcription: { type: Type.STRING, description: "Transcription fidèle de la prestation." },
              estimatedNCLC: { type: Type.INTEGER, description: "Niveau NCLC estimé (3 à 10+)." },
              cecrLevel: { type: Type.STRING, description: "Niveau CECR (A1 à C2)." },
              scoreOutOf20: { type: Type.NUMBER, description: "Note stricte sur 20." },
              pointsForts: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Points forts précis de la prestation orale.",
              },
              axesAmelioration: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Points à corriger en priorité.",
              },
              phrasesCorrigees: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    original: { type: Type.STRING, description: "Formulation orale erronée ou maladroite." },
                    suggere: { type: Type.STRING, description: "Reformulation naturelle et soutenue." },
                    raison: { type: Type.STRING, description: "Explication grammaticale ou pragmatique." },
                  },
                  required: ["original", "suggere", "raison"],
                },
                description: "Reformulations de phrases erronées ou maladroites.",
              },
              conseilsExam: { type: Type.STRING, description: "Bilan global et conseil stratégique de l'examinateur." },
            },
            required: [
              "transcription",
              "estimatedNCLC",
              "cecrLevel",
              "scoreOutOf20",
              "pointsForts",
              "axesAmelioration",
              "phrasesCorrigees",
              "conseilsExam",
            ],
          },
        },
      });

      const response = (await Promise.race([
        responsePromise,
        new Promise((_, reject) => setTimeout(() => reject(new Error("Gemini API timeout 22000ms")), 22000)),
      ])) as any;

      const resultText = response?.text;
      if (resultText) {
        const cleaned = stripJsonCodeFences(resultText);
        const parsed = JSON.parse(cleaned);
        if (!isValidGeminiEOPayload(parsed)) {
          throw new Error(`Réponse JSON Gemini EO incomplète : ${cleaned.slice(0, 140)}`);
        }
        const normalizedScore = Math.max(0, Math.min(20, Math.round(Number(parsed.scoreOutOf20) * 10) / 10));
        return res.json({
          ...parsed,
          scoreOutOf20: normalizedScore,
          cecrLevel: scoreToOfficialCEFR(normalizedScore),
          estimatedNCLC: scoreToOfficialNCLC(normalizedScore),
        });
      }
    } catch (error: any) {
      console.warn("Évaluation vocale Gemini indisponible, passage au correcteur oral calibré TCF:", error?.message || error);
    }
  }

  const fallback = evaluateOralDeterministic(
    userTranscript || "(Enregistrement audio reçu et analysé)",
    taskPrompt,
    parsedTaskNum,
    isExamMode
  );
  return res.json(fallback);
});

// Endpoint for realistic interactive roleplay examiner responses (EO Task 2)
app.post("/api/eo-roleplay-respond", async (req, res) => {
  const { question, context, taskPrompt, history } = req.body;
  if (!question) {
    return res.status(400).json({ error: "Question requise pour le jeu de rôle." });
  }

  const historyLines = Array.isArray(history)
    ? history
        .slice(-6)
        .map((m: any) => `${m.role === "examiner" ? "Examinateur" : "Candidat"} : ${m.text}`)
        .join("\n")
    : "";

  if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY") {
    try {
      const ai = getGeminiClient();
      const systemInstruction = `Tu es l'examinateur officiel du TCF Canada dans le cadre de l'Épreuve d'Expression Orale (Tâche 2 : Exercice en interaction).
Consigne du sujet : ${taskPrompt || "Jeu de rôle d'information"}
Ton rôle exact : ${context || "Conseiller d'accueil ou interlocuteur officiel"}
Règles strictes :
- Réponds directement à la question du candidat dans ton rôle, en 1 à 3 phrases naturelles, polies et réalistes en français.
- Donne des précisions concrètes (horaires, tarifs, conditions, adresses, documents) cohérentes avec la situation.
- Termine parfois par une courte invite naturelle (« Avez-vous une autre question ? ») sans jamais donner de conseils pédagogiques ni sortir du rôle.`;

      const prompt = `${historyLines ? `Historique récent de l'échange :\n${historyLines}\n\n` : ""}Nouvelle question du candidat : "${question}"`;
      const responsePromise = callGeminiContentWithRetry(ai, {
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: { systemInstruction },
      });

      const response = (await Promise.race([
        responsePromise,
        new Promise((_, reject) => setTimeout(() => reject(new Error("Gemini roleplay timeout 12000ms")), 12000)),
      ])) as any;

      const answer = response?.text ? response.text.trim() : "";
      if (answer) {
        return res.json({ answer });
      }
    } catch (err: any) {
      console.warn("Roleplay Gemini unavailable, using contextual roleplay responder:", err?.message || err);
    }
  }

  // Scenario-aware deterministic fallback responder
  const qLower = String(question).toLowerCase();
  const ctxLower = `${context || ""} ${taskPrompt || ""}`.toLowerCase();
  const turnCount = Array.isArray(history) ? history.length : 0;

  let domain = "general";
  if (/appartement|logement|chambre|loyer|colocation|bail|studio|maison/.test(ctxLower)) domain = "logement";
  else if (/hôtel|séjour|voyage|vol|billet|tourisme|croisière|excursion/.test(ctxLower)) domain = "voyage";
  else if (/sport|piscine|gym|abonnement|fitness|club|yoga/.test(ctxLower)) domain = "sport";
  else if (/emploi|travail|stage|poste|recrutement|entreprise|entretien|salaire/.test(ctxLower)) domain = "emploi";
  else if (/clinique|médecin|santé|hôpital|rendez-vous|assurance|pharmacie/.test(ctxLower)) domain = "sante";
  else if (/cours|université|école|bibliothèque|formation|inscription|langue/.test(ctxLower)) domain = "education";
  else if (/banque|compte|carte|prêt|hypothèque/.test(ctxLower)) domain = "banque";

  let fallbackAnswer = "";

  if (/(bonjour|bonsoir|allô|salut|excusez|pardon)/.test(qLower) && qLower.split(/\s+/).length <= 8) {
    fallbackAnswer = "Bonjour ! Je vous écoute avec plaisir. Quelles informations souhaitez-vous obtenir aujourd'hui ?";
  } else if (/(prix|tarif|coût|coûte|combien|payer|paiement|loyer|salaire|frais|gratuit)/.test(qLower)) {
    if (domain === "logement") fallbackAnswer = "Le loyer mensuel est de 1 250 dollars, chauffage et eau chaude inclus ; l'électricité et Internet restent à votre charge.";
    else if (domain === "voyage") fallbackAnswer = "Le forfait complet s'élève à 680 dollars par personne, incluant le transport, trois nuits d'hébergement et les petits-déjeuners.";
    else if (domain === "emploi") fallbackAnswer = "La rémunération proposée se situe entre 52 000 et 58 000 dollars par an selon votre expérience, avec une assurance collective incluse.";
    else if (domain === "sante") fallbackAnswer = "La consultation de base est couverte avec votre carte d'assurance maladie ; sans couverture, les frais s'élèvent à 85 dollars.";
    else if (domain === "education") fallbackAnswer = "Les frais d'inscription sont de 240 dollars par session, matériel pédagogique inclus, payables par virement ou carte bancaire.";
    else fallbackAnswer = "Le tarif standard est de 45 dollars par mois, avec une réduction de 15 % pour tout engagement annuel.";
  } else if (/(horaire|heure|quand|jour|ouvert|ferme|disponible|date|durée|combien de temps)/.test(qLower)) {
    if (domain === "logement") fallbackAnswer = "Le logement est disponible dès le 1er du mois prochain, et nous organisons des visites tous les après-midi entre 14h00 et 18h30.";
    else if (domain === "emploi") fallbackAnswer = "Les horaires de travail sont du lundi au vendredi de 8h30 à 17h00, avec deux jours de télétravail possibles par semaine.";
    else if (domain === "voyage") fallbackAnswer = "Les départs ont lieu chaque vendredi matin à 8h15 et le retour est prévu le dimanche soir vers 20h00.";
    else fallbackAnswer = "Nous sommes ouverts du lundi au vendredi de 8h30 à 20h00, ainsi que le samedi de 9h00 à 17h00.";
  } else if (/(où|adresse|quartier|transport|métro|bus|stationnement|parking|lieu|situe)/.test(qLower)) {
    if (domain === "logement") fallbackAnswer = "L'immeuble se trouve à cinq minutes à pied de la station de métro, près des épiceries, et une place de stationnement intérieure est disponible.";
    else fallbackAnswer = "Nos locaux sont situés au 450 avenue Centrale, juste en face de la station de métro, avec un stationnement gratuit pour les visiteurs.";
  } else if (/(document|pièce|dossier|condition|exigence|faut-il|obligatoire|inscription|inscrire|réserver|contrat)/.test(qLower)) {
    if (domain === "logement") fallbackAnswer = "Pour déposer votre dossier, nous demandons une pièce d'identité, une preuve de revenus ou une lettre d'emploi et une référence d'ancien propriétaire.";
    else if (domain === "emploi") fallbackAnswer = "Si le poste vous intéresse, vous pouvez m'envoyer votre curriculum vitae et une lettre de présentation ; des entrevues auront lieu dès la semaine prochaine.";
    else fallbackAnswer = "Pour finaliser votre demande, il suffit d'apporter une pièce d'identité officielle avec photo et un justificatif de domicile récent.";
  } else if (/(annuler|annulation|rembours|modifier|changement|résilier|préavis)/.test(qLower)) {
    fallbackAnswer = "Vous pouvez modifier ou annuler sans aucuns frais jusqu'à 7 jours avant la date prévue ; passé ce délai, des frais administratifs de 10 % s'appliquent.";
  } else if (/(avantage|inclus|service|activité|équipement|meublé|animaux|repas|niveau|groupe)/.test(qLower)) {
    if (domain === "logement") fallbackAnswer = "L'appartement est semi-meublé avec réfrigérateur, cuisinière, laveuse et sécheuse ; les petits animaux calmes sont acceptés sur entente.";
    else if (domain === "sport") fallbackAnswer = "L'accès comprend la salle de musculation, la piscine olympique ainsi qu'une douzaine de cours collectifs chaque semaine.";
    else fallbackAnswer = "Oui, tout le matériel de base ainsi que l'accompagnement par notre équipe sont entièrement inclus dans la formule présentée.";
  } else if (/(merci|au revoir|parfait|c'est tout|bonne journée)/.test(qLower)) {
    fallbackAnswer = "Je vous en prie, ce fut un plaisir de vous renseigner ! N'hésitez pas si vous avez besoin d'autres précisions. Bonne journée !";
  } else {
    const genericVariants = [
      "Oui, tout à fait. Cet aspect fait justement partie de nos priorités et peut être adapté selon vos besoins précis. Avez-vous d'autres questions à ce sujet ?",
      "C'est une excellente question. Dans ce cas précis, nous prévoyons une formule souple avec un suivi personnalisé dès votre arrivée. Souhaitez-vous connaître les modalités pratiques ?",
      "Bien sûr, cela est tout à fait possible sur simple demande au moment de la confirmation. Y a-t-il un autre point que vous aimeriez vérifier ?",
    ];
    fallbackAnswer = genericVariants[turnCount % genericVariants.length];
  }

  return res.json({ answer: fallbackAnswer });
});

function getSeoBaseUrl(req: express.Request): string {
  const fallback = "https://ais-pre-pzzk76o2khpsb4v6aglw5h-636491547892.europe-west2.run.app";
  const host = String(req.get("host") || "").trim();
  const isLocalHost = /^(localhost|127\.0\.0\.1|0\.0\.0\.0)(:\d+)?$/i.test(host);
  if (host && !isLocalHost) {
    const proto = req.headers["x-forwarded-proto"]
      ? String(req.headers["x-forwarded-proto"]).split(",")[0].trim()
      : req.protocol || "https";
    return `${proto}://${host}`.replace(/\/+$/, "");
  }
  const envUrl = cleanCredentialString(process.env.APP_URL || "");
  if (envUrl && !isPlaceholderCredential(envUrl) && /^https?:\/\//i.test(envUrl)) {
    return envUrl.replace(/\/+$/, "");
  }
  return fallback;
}

function transformSeoHtml(rawHtml: string, req: express.Request): string {
  const baseUrl = getSeoBaseUrl(req);
  const reqPath = String(req.path || "/").toLowerCase();
  const pageUrl =
    reqPath === "/politique-de-confidentialite" || reqPath === "/confidentialite" || reqPath === "/privacy"
      ? `${baseUrl}/politique-de-confidentialite`
      : `${baseUrl}/`;
  let html = rawHtml.replace(
    /https:\/\/ais-pre-pzzk76o2khpsb4v6aglw5h-636491547892\.europe-west2\.run\.app\//g,
    pageUrl
  );
  html = html.replace(
    /https:\/\/ais-pre-pzzk76o2khpsb4v6aglw5h-636491547892\.europe-west2\.run\.app/g,
    baseUrl
  );
  const verificationToken = cleanCredentialString(process.env.GOOGLE_SITE_VERIFICATION || "");
  if (verificationToken) {
    html = html.replace(
      "</head>",
      `  <meta name="google-site-verification" content="${verificationToken.replace(/"/g, "&quot;")}" />\n  </head>`
    );
  }
  return html;
}

app.get("/robots.txt", (req, res) => {
  const baseUrl = getSeoBaseUrl(req);
  res.type("text/plain; charset=utf-8");
  return res.send(
    `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /*.zip$\n\nSitemap: ${baseUrl}/sitemap.xml\n`
  );
});

app.get("/sitemap.xml", (req, res) => {
  const baseUrl = getSeoBaseUrl(req);
  const lastMod = new Date().toISOString().slice(0, 10);
  res.type("application/xml; charset=utf-8");
  return res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${baseUrl}/politique-de-confidentialite</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>
</urlset>`);
});

// Google Search Console HTML file verification (when GOOGLE_SITE_VERIFICATION_FILE=googleXXXX.html is configured)
app.get("/google:token([a-zA-Z0-9_-]+).html", (req, res, next) => {
  const expectedFile = cleanCredentialString(process.env.GOOGLE_SITE_VERIFICATION_FILE || "");
  const requestedFile = `google${req.params.token}.html`;
  if (expectedFile && expectedFile.toLowerCase() === requestedFile.toLowerCase()) {
    res.type("text/html; charset=utf-8");
    return res.send(`google-site-verification: ${expectedFile}`);
  }
  return next();
});

// Ensure unmatched API routes always return JSON 404 (never SPA HTML fallback)
app.all("/api/*", (_req, res) => {
  res.status(404).json({ error: "Endpoint API introuvable." });
});

async function startServer() {
  const PORT =
    process.env.NODE_ENV === "production"
      ? Number(process.env.PORT) || Number(process.env.DEFAULT_APP_PORT) || 3000
      : Number(process.env.DEFAULT_APP_PORT) || 3000;

  // Hydrate access control config from Supabase (if configured) before serving requests
  await hydrateAccessConfigFromSupabase(true).catch(() => {});

  app.get(["/download-presentation-video", "/preptcf-presentation-5min.mp4"], (req, res, next) => {
    const exportPath = path.join(process.cwd(), "exports", "PrepTCF-Canada-Presentation-5min.mp4");
    if (!fs.existsSync(exportPath)) return next();
    res.setHeader("Content-Type", "video/mp4");
    return res.download(exportPath, "PrepTCF-Canada-Presentation-5min.mp4");
  });

  app.get("/extrait-audio-co.mp3", (_req, res, next) => {
    const mp3Path = path.join(process.cwd(), "exports", "extrait-co-interview-multi-voix.mp3");
    if (!fs.existsSync(mp3Path)) return next();
    res.setHeader("Content-Type", "audio/mpeg");
    res.setHeader("Cache-Control", "no-store");
    return res.sendFile(mp3Path);
  });

  app.get("/extrait-audio-co.wav", (_req, res, next) => {
    const wavPath = path.join(process.cwd(), "exports", "extrait-co-interview-multi-voix.wav");
    if (!fs.existsSync(wavPath)) return next();
    res.setHeader("Content-Type", "audio/wav");
    res.setHeader("Cache-Control", "no-store");
    return res.sendFile(wavPath);
  });

  app.get("/extrait-audio-co", (_req, res) => {
    const mp3Path = path.join(process.cwd(), "exports", "extrait-co-interview-multi-voix.mp3");
    const wavPath = path.join(process.cwd(), "exports", "extrait-co-interview-multi-voix.wav");
    const staticSrc = fs.existsSync(mp3Path)
      ? "/extrait-audio-co.mp3"
      : fs.existsSync(wavPath)
      ? "/extrait-audio-co.wav"
      : "";
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    return res.send(`<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Extrait Audio Multi-Voix — PrepTCF Canada</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; background: #f8fafc; color: #0f172a; margin: 0; padding: 32px 16px; display: flex; justify-content: center; }
    .card { max-width: 660px; width: 100%; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 28px; box-shadow: 0 10px 25px rgba(15,23,42,0.06); }
    .badge { display: inline-block; background: #dbeafe; color: #1e3a8a; font-size: 12px; font-weight: 700; padding: 4px 10px; border-radius: 6px; margin-bottom: 12px; }
    h1 { font-size: 20px; margin: 0 0 8px; color: #1e3a8a; }
    p { font-size: 14px; color: #475569; margin: 0 0 16px; line-height: 1.5; }
    .tabs { display: flex; gap: 8px; margin-bottom: 16px; flex-wrap: wrap; }
    .tab { padding: 8px 14px; border-radius: 8px; border: 1px solid #cbd5e1; background: #f8fafc; color: #334155; font-size: 13px; font-weight: 600; cursor: pointer; }
    .tab.active { background: #1e3a8a; color: #fff; border-color: #1e3a8a; }
    .controls { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; margin: 14px 0; }
    .btn { padding: 11px 20px; border: 0; border-radius: 10px; background: #1e3a8a; color: #fff; font-size: 14px; font-weight: 700; cursor: pointer; }
    .btn:disabled { opacity: 0.6; cursor: wait; }
    .btn-sec { padding: 11px 16px; border: 1px solid #cbd5e1; border-radius: 10px; background: #fff; color: #0f172a; font-size: 13px; font-weight: 600; cursor: pointer; text-decoration: none; }
    .status { font-size: 13px; padding: 10px 12px; border-radius: 8px; margin-bottom: 14px; display: none; }
    .status.info { display: block; background: #eff6ff; color: #1e40af; border: 1px solid #bfdbfe; }
    .status.warn { display: block; background: #fffbeb; color: #92400e; border: 1px solid #fde68a; }
    audio { width: 100%; margin: 8px 0 14px; display: none; }
    .script { background: #f1f5f9; border-radius: 10px; padding: 14px; font-size: 13px; line-height: 1.6; color: #1e293b; }
    .line { margin-bottom: 8px; }
    .line:last-child { margin-bottom: 0; }
    .role { font-weight: 700; color: #1e40af; }
    .role2 { font-weight: 700; color: #0f766e; }
    .role3 { font-weight: 700; color: #6d28d9; }
    .voices-box { margin-top: 14px; border: 1px solid #e2e8f0; border-radius: 10px; padding: 14px; background: #f8fafc; font-size: 13px; }
    .voices-title { font-weight: 700; color: #0f172a; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; }
    .voice-row { display: grid; grid-template-columns: 165px 1fr; gap: 8px; align-items: center; margin-top: 8px; }
    .voice-row label { font-weight: 600; font-size: 12px; color: #334155; }
    .voice-row select { width: 100%; padding: 6px 8px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 12px; background: #fff; color: #0f172a; }
    .voice-note { margin-top: 10px; font-size: 12px; color: #92400e; background: #fffbeb; border: 1px solid #fde68a; border-radius: 8px; padding: 10px; line-height: 1.45; display: none; }
  </style>
</head>
<body>
  <div class="card">
    <span class="badge" id="badgeText">Compréhension Orale • Série Principale (Question 21 — B2)</span>
    <h1 id="titleText">Interview : Journaliste &amp; Professeur Gagnon (3 voix distinctes)</h1>
    <p id="descText">Chaque rôle dispose de sa propre voix : Journaliste, Professeur Gagnon et Examinateur TCF.</p>

    <div class="tabs">
      <button class="tab active" onclick="selectSample(0)" id="tab0">Extrait 1 : Interview B2 (Q21)</button>
      <button class="tab" onclick="selectSample(1)" id="tab1">Extrait 2 : « Bonjour monsieur » (Q1)</button>
      <button class="tab" onclick="selectSample(2)" id="tab2">Extrait 3 : « Excusez-moi madame » (Q2)</button>
    </div>

    <div class="controls">
      <button class="btn" id="playBtn" onclick="playSample()">Écouter l'extrait multi-voix</button>
      <button class="btn-sec" id="stopBtn" onclick="stopAll()">Arrêter</button>
      <a class="btn-sec" id="dlLink" style="display:none;" download="extrait-preptcf.wav">Télécharger (.wav)</a>
    </div>

    <div id="statusBox" class="status"></div>
    <audio id="audioEl" controls></audio>
    <div id="scriptBox" class="script"></div>

    <div class="voices-box" id="voicesBox">
      <div class="voices-title">
        <span>Attribution des voix par rôle (repli navigateur)</span>
        <span id="voiceCountBadge" style="font-size:12px; font-weight:600; color:#475569;">Analyse des voix...</span>
      </div>
      <div id="voiceSelectors"></div>
      <div id="voiceWarnNote" class="voice-note"></div>
    </div>
  </div>

  <script>
    const STATIC_SRC = ${JSON.stringify(staticSrc)};
    const SAMPLES = [
      {
        badge: "Compréhension Orale • Série Principale (Question 21 — Niveau B2)",
        title: "Interview : Journaliste & Professeur Gagnon (3 voix distinctes)",
        desc: "Voix attribuées automatiquement par rôle : Journaliste (femme), Professeur Gagnon (homme) et Examinateur TCF.",
        payload: {
          documentText: "Journaliste : Professeur Gagnon, quel est l\u2019impact réel de l\u2019intelligence artificielle sur l\u2019emploi qualifié au Québec ?\\nProfesseur : Nous assistons moins à une destruction massive d\u2019emplois qu\u2019à une restructuration profonde des tâches. L\u2019enjeu majeur réside dans la capacité des entreprises à investir dans la formation continue pour éviter un décrochage des compétences.",
          questionNumber: 21,
          questionText: "Selon le Professeur Gagnon, quel est le principal défi lié à l\u2019intelligence artificielle ?",
          options: [
            { id: "A", text: "La baisse généralisée des salaires dans le secteur des technologies." },
            { id: "B", text: "L\u2019obligation d\u2019investir dans la formation continue des employés." },
            { id: "C", text: "La fermeture définitive des universités traditionnelles." },
            { id: "D", text: "La fuite des cerveaux vers le marché européen." }
          ],
          speakers: [
            { name: "Journaliste", voice: "Kore" },
            { name: "Professeur Gagnon", voice: "Fenrir" }
          ],
          audioType: "interview_expert",
          contextNote: "Interview de recherche économique sur les tendances du marché du travail canadien."
        },
        turns: [
          { role: "Journaliste", cls: "role", pitch: 1.24, rate: 1.00, wantFemale: true, text: "Professeur Gagnon, quel est l\u2019impact réel de l\u2019intelligence artificielle sur l\u2019emploi qualifié au Québec ?" },
          { role: "Professeur Gagnon", cls: "role2", pitch: 0.65, rate: 0.90, wantFemale: false, text: "Nous assistons moins à une destruction massive d\u2019emplois qu\u2019à une restructuration profonde des tâches. L\u2019enjeu majeur réside dans la capacité des entreprises à investir dans la formation continue pour éviter un décrochage des compétences." },
          { role: "Examinateur TCF", cls: "role3", pitch: 0.94, rate: 0.94, wantFemale: false, text: "Question numéro 21. Selon le Professeur Gagnon, quel est le principal défi lié à l\u2019intelligence artificielle ? Option A : La baisse généralisée des salaires dans le secteur des technologies. Option B : L\u2019obligation d\u2019investir dans la formation continue des employés. Option C : La fermeture définitive des universités traditionnelles. Option D : La fuite des cerveaux vers le marché européen. Choisissez la bonne réponse." }
        ]
      },
      {
        badge: "Compréhension Orale • Série Examen Réel (Question 1 — Niveau A1)",
        title: "Dialogue : « Bonjour monsieur » → Un homme répond",
        desc: "La serveuse (femme) dit « Bonjour monsieur », le client qui répond reçoit donc automatiquement une voix d'homme.",
        payload: {
          documentText: "— Bonjour monsieur, qu'est-ce que je vous sers aujourd'hui ?\\n— Bonjour ! Un grand café au lait avec un croissant aux amandes, s'il vous plaît.\\n— Très bien, ça fera six dollars cinquante. Sur place ou à emporter ?\\n— À emporter, merci !",
          questionNumber: 1,
          questionText: "Que commande le client ?",
          options: [
            { id: "A", text: "Un thé glacé et un gâteau" },
            { id: "B", text: "Un café au lait et un croissant" },
            { id: "C", text: "Un jus d'orange et un muffin" },
            { id: "D", text: "Un chocolat chaud et un sandwich" }
          ],
          audioType: "dialogue_quotidien",
          contextNote: "Dans un café du centre-ville de Montréal"
        },
        turns: [
          { role: "Interlocuteur 1 (Femme)", cls: "role", pitch: 1.24, rate: 1.01, wantFemale: true, text: "Bonjour monsieur, qu'est-ce que je vous sers aujourd'hui ?" },
          { role: "Interlocuteur 2 (Homme — Monsieur)", cls: "role2", pitch: 0.65, rate: 0.90, wantFemale: false, text: "Bonjour ! Un grand café au lait avec un croissant aux amandes, s'il vous plaît." },
          { role: "Interlocuteur 1 (Femme)", cls: "role", pitch: 1.24, rate: 1.01, wantFemale: true, text: "Très bien, ça fera six dollars cinquante. Sur place ou à emporter ?" },
          { role: "Interlocuteur 2 (Homme — Monsieur)", cls: "role2", pitch: 0.65, rate: 0.90, wantFemale: false, text: "À emporter, merci !" },
          { role: "Examinateur TCF", cls: "role3", pitch: 0.94, rate: 0.94, wantFemale: false, text: "Question numéro 1. Que commande le client ? Option A : Un thé glacé et un gâteau. Option B : Un café au lait et un croissant. Option C : Un jus d'orange et un muffin. Option D : Un chocolat chaud et un sandwich. Choisissez la bonne réponse." }
        ]
      },
      {
        badge: "Compréhension Orale • Série Examen Réel (Question 2 — Niveau A1)",
        title: "Dialogue : « Excusez-moi madame » → Une femme répond",
        desc: "Le client (homme) dit « Excusez-moi madame », la vendeuse qui répond reçoit donc automatiquement une voix de femme.",
        payload: {
          documentText: "— Excusez-moi madame, avez-vous ce manteau d'hiver en taille quarante et en bleu foncé ?\\n— Laissez-moi vérifier en réserve... Ah, il ne nous reste que la taille quarante-deux en bleu, mais nous l'avons en taille quarante en couleur noire.\\n— D'accord, je vais essayer le noir dans la cabine alors.",
          questionNumber: 2,
          questionText: "Quel manteau le client décide-t-il d'essayer ?",
          options: [
            { id: "A", text: "Le manteau bleu en taille 42" },
            { id: "B", text: "Le manteau noir en taille 40" },
            { id: "C", text: "Un manteau gris en taille 38" },
            { id: "D", text: "Aucun manteau disponible" }
          ],
          audioType: "dialogue_quotidien",
          contextNote: "Dans une boutique de vêtements d'hiver à Québec"
        },
        turns: [
          { role: "Interlocuteur 1 (Homme)", cls: "role2", pitch: 0.65, rate: 0.90, wantFemale: false, text: "Excusez-moi madame, avez-vous ce manteau d'hiver en taille quarante et en bleu foncé ?" },
          { role: "Interlocuteur 2 (Femme — Madame)", cls: "role", pitch: 1.24, rate: 1.00, wantFemale: true, text: "Laissez-moi vérifier en réserve... Ah, il ne nous reste que la taille quarante-deux en bleu, mais nous l'avons en taille quarante en couleur noire." },
          { role: "Interlocuteur 1 (Homme)", cls: "role2", pitch: 0.65, rate: 0.90, wantFemale: false, text: "D'accord, je vais essayer le noir dans la cabine alors." },
          { role: "Examinateur TCF", cls: "role3", pitch: 0.94, rate: 0.94, wantFemale: false, text: "Question numéro 2. Quel manteau le client décide-t-il d'essayer ? Option A : Le manteau bleu en taille quarante-deux. Option B : Le manteau noir en taille quarante. Option C : Un manteau gris en taille trente-huit. Option D : Aucun manteau disponible. Choisissez la bonne réponse." }
        ]
      }
    ];

    const FEM_RE = /(amélie|amelie|audrey|aurélie|aurelie|hortense|denise|vivienne|éloïse|eloise|charline|brigitte|coralie|joséphine|josephine|ariane|nathalie|caroline|sylvie|chantal|julie|celine|céline|claire|virginie|marie|flo|sandy|shelley|grandma|female)/i;
    const MALE_RE = /(thomas|paul|daniel|henri|remy|rémy|nicolas|alain|claude|bernard|pierre|jean|gérard|gerard|fabrice|jerome|jérôme|maurice|guillaume|antoine|eddy|jacques|reed|rocko|grandpa|male)/i;

    let currentIdx = 0;
    let cancelled = false;
    let manualRoleVoices = {};

    function getRankedFrenchVoices() {
      if (!("speechSynthesis" in window)) return [];
      const fr = window.speechSynthesis.getVoices().filter(v => v.lang.toLowerCase().startsWith("fr"));
      return [...fr].sort((a, b) => {
        const score = (v) =>
          (v.name.includes("Natural") || v.name.includes("Online") ? 10 : 0) +
          (v.localService ? 5 : 0) +
          (/google/i.test(v.name) ? -4 : 0) +
          (FEM_RE.test(v.name) || MALE_RE.test(v.name) ? 2 : 0);
        return score(b) - score(a);
      });
    }

    function computeRoleVoiceMap(sample) {
      const voices = getRankedFrenchVoices();
      const used = new Set();
      const roleVoiceMap = {};
      const uniqueRoles = [];
      for (const turn of sample.turns) {
        if (!uniqueRoles.some(r => r.role === turn.role)) {
          uniqueRoles.push(turn);
        }
      }

      for (const r of uniqueRoles) {
        const manualName = manualRoleVoices[currentIdx + ":" + r.role];
        if (manualName) {
          const foundManual = voices.find(v => v.name === manualName);
          if (foundManual) {
            roleVoiceMap[r.role] = foundManual;
            used.add(foundManual.name);
            continue;
          }
        }
        const unused = voices.filter(v => !used.has(v.name));
        const pool = unused.length > 0 ? unused : voices;

        // 1. Exact gender match in unused voices
        let chosen = pool.find(v => r.wantFemale ? FEM_RE.test(v.name) : MALE_RE.test(v.name));
        // 2. Exact gender match in all voices (keep male voice for male speakers even if shared)
        if (!chosen) {
          chosen = voices.find(v => r.wantFemale ? FEM_RE.test(v.name) : MALE_RE.test(v.name));
        }
        // 3. Neutral/unclassified unused voice (avoid assigning known opposite gender)
        if (!chosen) {
          chosen = pool.find(v => r.wantFemale ? !MALE_RE.test(v.name) : !FEM_RE.test(v.name));
        }
        // 4. For male speaker when no male voice exists on device, prefer local pitchable voice over pitch-deaf Google voice
        if (!chosen && !r.wantFemale) {
          chosen = voices.find(v => v.localService);
        }
        if (!chosen) chosen = pool[0] || null;
        if (chosen) {
          roleVoiceMap[r.role] = chosen;
          used.add(chosen.name);
        }
      }
      return { voices, uniqueRoles, roleVoiceMap };
    }

    function renderVoiceControls() {
      const s = SAMPLES[currentIdx];
      const { voices, uniqueRoles, roleVoiceMap } = computeRoleVoiceMap(s);
      const badge = document.getElementById("voiceCountBadge");
      const container = document.getElementById("voiceSelectors");
      const warnNote = document.getElementById("voiceWarnNote");

      badge.textContent = voices.length + (voices.length > 1 ? " voix françaises disponibles" : " voix française détectée");
      if (voices.length === 0) {
        container.innerHTML = "<div style='font-size:12px;color:#64748b;'>Aucune voix française exposée par ce navigateur pour le moment.</div>";
        warnNote.style.display = "none";
        return;
      }

      container.innerHTML = uniqueRoles.map((r) => {
        const assigned = roleVoiceMap[r.role];
        const opts = voices.map(v => {
          const sel = assigned && assigned.name === v.name ? " selected" : "";
          const tag = v.localService ? "locale" : "réseau";
          return '<option value="' + v.name.replace(/"/g, "&quot;") + '"' + sel + '>' + v.name + ' (' + v.lang + ', ' + tag + ')</option>';
        }).join("");
        return '<div class="voice-row"><label>' + r.role + ' :</label><select data-role="' + r.role.replace(/"/g, "&quot;") + '" onchange="onRoleVoiceChange(this)">' + opts + '</select></div>';
      }).join("");

      const hasAnyMaleVoice = voices.some(v => MALE_RE.test(v.name));
      const allGoogleOnly = voices.length === 1 && /google/i.test(voices[0].name);
      if (voices.length === 1 || !hasAnyMaleVoice) {
        warnNote.style.display = "block";
        warnNote.textContent = allGoogleOnly
          ? "Remarque : votre navigateur n'expose actuellement qu'une seule voix française (« " + voices[0].name + " »), qui ignore les réglages de hauteur (grave/aigu). Pour entendre des voix homme/femme bien distinctes : ajoutez une clé API Gemini avec facturation activée dans Settings > Secrets (voix studio), ou ouvrez ce lien dans Microsoft Edge qui intègre des voix françaises homme/femme naturelles (Henri, Denise, Rémy, Vivienne)."
          : "Remarque : aucune voix masculine native n'a été détectée parmi les voix françaises de ce navigateur (« " + voices.map(v => v.name).join(", ") + " »). Une voix locale est abaissée en tonalité grave pour les rôles masculins ; l'audio studio Gemini (Settings > Secrets) ou Microsoft Edge offre de vraies voix masculines/féminines distinctes.";
      } else {
        warnNote.style.display = "none";
      }
    }

    function onRoleVoiceChange(sel) {
      const role = sel.getAttribute("data-role");
      manualRoleVoices[currentIdx + ":" + role] = sel.value;
    }

    function renderSample() {
      const s = SAMPLES[currentIdx];
      document.getElementById("badgeText").textContent = s.badge;
      document.getElementById("titleText").textContent = s.title;
      document.getElementById("descText").textContent = s.desc;
      document.getElementById("tab0").classList.toggle("active", currentIdx === 0);
      document.getElementById("tab1").classList.toggle("active", currentIdx === 1);
      document.getElementById("tab2").classList.toggle("active", currentIdx === 2);
      const box = document.getElementById("scriptBox");
      box.innerHTML = s.turns.map(t =>
        '<div class="line"><span class="' + t.cls + '">' + t.role + ' :</span> ' + t.text.replace(/</g, "&lt;") + '</div>'
      ).join("");
      renderVoiceControls();
    }

    function setStatus(msg, type) {
      const el = document.getElementById("statusBox");
      if (!msg) { el.className = "status"; el.textContent = ""; return; }
      el.className = "status " + (type || "info");
      el.textContent = msg;
    }

    function stopAll() {
      cancelled = true;
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      const audioEl = document.getElementById("audioEl");
      audioEl.pause();
      audioEl.currentTime = 0;
    }

    function selectSample(idx) {
      stopAll();
      currentIdx = idx;
      document.getElementById("audioEl").style.display = "none";
      document.getElementById("dlLink").style.display = "none";
      setStatus("", "");
      renderSample();
    }

    async function ensureVoicesReady() {
      if (!("speechSynthesis" in window)) return;
      if (window.speechSynthesis.getVoices().length > 0) return;
      await new Promise(resolve => {
        let done = false;
        const finish = () => { if (!done) { done = true; resolve(); } };
        window.speechSynthesis.addEventListener("voiceschanged", finish, { once: true });
        setTimeout(finish, 450);
      });
    }

    async function playBrowserMultiVoice(sample) {
      if (!("speechSynthesis" in window)) {
        setStatus("Votre navigateur ne supporte pas la synthèse vocale.", "warn");
        return;
      }
      await ensureVoicesReady();
      renderVoiceControls();
      cancelled = false;
      window.speechSynthesis.cancel();
      const { roleVoiceMap } = computeRoleVoiceMap(sample);

      let i = 0;
      function nextTurn() {
        if (cancelled || i >= sample.turns.length) {
          if (!cancelled) setStatus("Lecture multi-voix terminée.", "info");
          return;
        }
        const t = sample.turns[i++];
        const u = new SpeechSynthesisUtterance(t.text);
        const chosen = roleVoiceMap[t.role];
        if (chosen) u.voice = chosen;
        u.lang = (u.voice && u.voice.lang) || "fr-FR";
        u.pitch = t.pitch;
        u.rate = t.rate;
        setStatus("Lecture en cours — Rôle actif : " + t.role + (chosen ? " (" + chosen.name + ")" : ""), "info");
        u.onend = () => { if (!cancelled) setTimeout(nextTurn, 300); };
        u.onerror = () => { if (!cancelled) setTimeout(nextTurn, 100); };
        window.speechSynthesis.speak(u);
      }
      nextTurn();
    }

    async function playSample() {
      stopAll();
      cancelled = false;
      const s = SAMPLES[currentIdx];
      const btn = document.getElementById("playBtn");
      const audioEl = document.getElementById("audioEl");
      const dlLink = document.getElementById("dlLink");

      if (currentIdx === 0 && STATIC_SRC) {
        audioEl.src = STATIC_SRC;
        audioEl.style.display = "block";
        dlLink.href = STATIC_SRC;
        dlLink.style.display = "inline-block";
        setStatus("Lecture de l'extrait audio studio multi-voix...", "info");
        audioEl.play().catch(() => {});
        return;
      }

      btn.disabled = true;
      setStatus("Génération de l'extrait studio multi-voix...", "info");
      try {
        const res = await fetch("/api/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(s.payload)
        });
        const data = await res.json().catch(() => ({}));
        btn.disabled = false;
        if (res.ok && data.audio) {
          const url = "data:" + (data.mimeType || "audio/wav") + ";base64," + data.audio;
          audioEl.src = url;
          audioEl.style.display = "block";
          dlLink.href = url;
          dlLink.style.display = "inline-block";
          setStatus("Audio studio généré (" + (data.speakerCount || 2) + " voix d'intervenants + Examinateur).", "info");
          audioEl.play().catch(() => {});
          return;
        }
        setStatus("Quota voix studio Gemini atteint (429) — écoute via les voix distinctes du navigateur :", "warn");
        playBrowserMultiVoice(s);
      } catch {
        btn.disabled = false;
        setStatus("Basculé sur les voix distinctes du navigateur :", "warn");
        playBrowserMultiVoice(s);
      }
    }

    if ("speechSynthesis" in window) {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.addEventListener("voiceschanged", renderVoiceControls);
    }
    renderSample();
  </script>
</body>
</html>`);
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(async (req, res, next) => {
      if (
        req.method === "GET" &&
        !req.path.startsWith("/api/") &&
        !req.path.startsWith("/@") &&
        !req.path.includes(".")
      ) {
        res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
        res.setHeader("Pragma", "no-cache");
        res.setHeader("Expires", "0");
        const accept = String(req.headers.accept || "");
        if (accept.includes("text/html") || accept.includes("*/*")) {
          try {
            const rawHtml = fs.readFileSync(path.join(process.cwd(), "index.html"), "utf8");
            const transformed = await vite.transformIndexHtml(req.originalUrl, transformSeoHtml(rawHtml, req));
            return res.status(200).type("html").send(transformed);
          } catch {
            // fallback to vite.middlewares
          }
        }
      }
      return next();
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath, { index: false }));
    app.get("*", (req, res) => {
      res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
      res.setHeader("Pragma", "no-cache");
      res.setHeader("Expires", "0");
      const indexPath = path.join(distPath, "index.html");
      try {
        const rawHtml = fs.readFileSync(indexPath, "utf8");
        return res.type("html").send(transformSeoHtml(rawHtml, req));
      } catch {
        return res.sendFile(indexPath);
      }
    });
  }

  const httpServer = app.listen(PORT, "0.0.0.0", () => {
    console.log(`PrepTCF Canada server active on http://0.0.0.0:${PORT}`);
  });
  // Align Keep-Alive timeouts above Google Cloud Run load balancer timeout (avoid 502 race)
  httpServer.keepAliveTimeout = 65000;
  httpServer.headersTimeout = 66000;
}

startServer();
