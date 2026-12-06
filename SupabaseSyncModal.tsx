import React, { useState, useEffect } from "react";
import {
  getSupabaseConfig,
  hydrateSupabaseConfigFromServer,
  saveSupabaseConfigToServer,
  clearSupabaseConfigOnServer,
  testSupabaseConnection,
  getSupabaseSchemaSql,
  fetchRemoteStudentHistory,
  syncQuizResultToSupabase,
  deleteRemoteQuizRecord,
  deleteRemoteEvaluationRecord,
  RemoteQuizRecord,
  RemoteEvaluationRecord,
} from "../lib/supabase";
import { loadPerformanceHistory } from "../utils/difficultyEngine";
import { getUnlockedSession } from "../utils/accessControlHelper";
import {
  Database,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  RefreshCw,
  ExternalLink,
  Trash2,
  Save,
  ShieldCheck,
  Layers,
  Sparkles,
  X,
  Radio,
} from "lucide-react";

interface SupabaseSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfigChanged?: () => void;
}

export const SupabaseSyncModal: React.FC<SupabaseSyncModalProps> = ({
  isOpen,
  onClose,
  onConfigChanged,
}) => {
  const [activeTab, setActiveTab] = useState<"config" | "sql" | "data">("config");
  const [url, setUrl] = useState("");
  const [anonKey, setAnonKey] = useState("");
  const [candidateLabel, setCandidateLabel] = useState("");
  const [autoSync, setAutoSync] = useState(true);

  // Status state
  const [testingStatus, setTestingStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isTableMissing, setIsTableMissing] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);

  // Synced remote records
  const [remoteResults, setRemoteResults] = useState<RemoteQuizRecord[]>([]);
  const [remoteEvals, setRemoteEvals] = useState<RemoteEvaluationRecord[]>([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const [syncingAllLocal, setSyncingAllLocal] = useState(false);

  const [connectionMeta, setConnectionMeta] = useState<{
    browserOk?: boolean;
    serverOk?: boolean;
    multiInstanceReady?: boolean;
  } | null>(null);

  useEffect(() => {
    if (isOpen) {
      let cancelled = false;
      (async () => {
        await hydrateSupabaseConfigFromServer();
        if (cancelled) return;
        const cfg = getSupabaseConfig();
        setUrl(cfg.url);
        setAnonKey(cfg.anonKey);
        setCandidateLabel(cfg.candidateLabel || "");
        setAutoSync(cfg.autoSync);
        setTestingStatus("idle");
        setStatusMessage(null);
        setIsTableMissing(false);
        setConnectionMeta(null);

        if (cfg.url && cfg.anonKey) {
          handleLoadRemoteHistory();
        }
      })();
      return () => {
        cancelled = true;
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSave = async () => {
    if (!url.trim() || !anonKey.trim()) {
      setStatusMessage("Veuillez renseigner l'URL et la clé Anon de Supabase.");
      setTestingStatus("error");
      return;
    }

    setTestingStatus("loading");
    setStatusMessage("Enregistrement sur votre navigateur et sur le serveur Cloud Run...");
    const saved = await saveSupabaseConfigToServer(url, anonKey, candidateLabel, autoSync);
    if (onConfigChanged) onConfigChanged();
    if (!saved.success && saved.error) {
      setStatusMessage(saved.error);
    }
    await handleTestConnection(true);
  };

  const handleClear = async () => {
    await clearSupabaseConfigOnServer();
    setUrl("");
    setAnonKey("");
    setCandidateLabel("");
    setTestingStatus("idle");
    setIsTableMissing(false);
    setConnectionMeta(null);
    setStatusMessage("Configuration réinitialisée. L'application utilise maintenant le stockage local.");
    setRemoteResults([]);
    setRemoteEvals([]);
    if (onConfigChanged) onConfigChanged();
  };

  const handleTestConnection = async (alreadySaved = false) => {
    if (!url.trim() || !anonKey.trim()) {
      setStatusMessage("Veuillez renseigner l'URL et la clé Anon de Supabase.");
      setTestingStatus("error");
      return;
    }

    if (!alreadySaved) {
      await saveSupabaseConfigToServer(url, anonKey, candidateLabel, autoSync);
      if (onConfigChanged) onConfigChanged();
    }

    setTestingStatus("loading");
    setStatusMessage("Test de communication Navigateur ↔ Cloud Run ↔ Supabase en cours...");
    setIsTableMissing(false);

    const result = await testSupabaseConnection();
    const tableMissing = Boolean(result.details?.tableMissing);
    setIsTableMissing(tableMissing);
    setConnectionMeta({
      browserOk: result.details?.browserOk,
      serverOk: result.details?.serverOk,
      multiInstanceReady: result.details?.multiInstanceReady,
    });

    if (result.ok) {
      setTestingStatus("success");
      setStatusMessage(result.message);
      if (!tableMissing) {
        handleLoadRemoteHistory();
      }
    } else {
      setTestingStatus("error");
      setStatusMessage(result.message);
    }
  };

  const handleCopySql = () => {
    navigator.clipboard.writeText(getSupabaseSchemaSql());
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2500);
  };

  const handleLoadRemoteHistory = async () => {
    setIsLoadingHistory(true);
    const sess = getUnlockedSession();
    const filterCode =
      sess && sess.role !== "admin"
        ? (sess.username || sess.keyCode || candidateLabel || "").trim() || undefined
        : undefined;
    const data = await fetchRemoteStudentHistory(filterCode);
    setRemoteResults(data.results);
    setRemoteEvals(data.evaluations);
    setIsLoadingHistory(false);
  };

  const handleSyncAllLocalHistory = async () => {
    setSyncingAllLocal(true);
    const local = loadPerformanceHistory();
    const sess = getUnlockedSession();
    const activeCode = (sess?.username || sess?.keyCode || candidateLabel || "LOCAL").trim().toUpperCase();
    const activeLabel = (sess?.label || candidateLabel || "Candidat Local").trim();
    let syncedCount = 0;

    for (const attempt of local) {
      if (attempt.module === "CO" || attempt.module === "CE") {
        const res = await syncQuizResultToSupabase({
          module: attempt.module,
          score: attempt.score,
          total: attempt.total,
          percentage: attempt.percentage,
          candidate_label: activeLabel,
          candidate_code: activeCode,
        });
        if (res.success) syncedCount++;
      }
    }

    setSyncingAllLocal(false);
    setStatusMessage(`${syncedCount} tentative(s) locale(s) synchronisée(s) vers Supabase avec succès.`);
    setTestingStatus("success");
    handleLoadRemoteHistory();
  };

  const handleDeleteResult = async (id?: string) => {
    if (!id) return;
    const ok = await deleteRemoteQuizRecord(id);
    if (ok) {
      setRemoteResults((prev) => prev.filter((r) => r.id !== id));
    }
  };

  const handleDeleteEvaluation = async (id?: string) => {
    if (!id) return;
    const ok = await deleteRemoteEvaluationRecord(id);
    if (ok) {
      setRemoteEvals((prev) => prev.filter((e) => e.id !== id));
    }
  };

  const isConfigured = Boolean(url && anonKey);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full border border-gray-200 shadow-2xl overflow-hidden flex flex-col text-gray-900 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-gray-300 hover:text-white p-1 rounded-lg hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center shadow-inner">
              <Database className="w-6 h-6 text-emerald-300" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-xl font-bold tracking-tight text-white">Intégration Supabase</h3>
                <span
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                    isConfigured
                      ? "bg-emerald-500/20 text-emerald-200 border-emerald-400/40"
                      : "bg-amber-500/20 text-amber-200 border-amber-400/40"
                  }`}
                >
                  {isConfigured ? "Connecté à Supabase" : "Mode Local (Prêt)"}
                </span>
              </div>
              <p className="text-xs text-emerald-200/80 mt-0.5">
                Sauvegarde permanente des scores d'examen, copies rédigées et évaluations NCLC.
              </p>
            </div>
          </div>

          {/* Navigation tabs */}
          <div className="flex space-x-1 mt-6 border-b border-emerald-700/50 -mb-6 pb-2">
            <button
              onClick={() => setActiveTab("config")}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition flex items-center space-x-1.5 ${
                activeTab === "config"
                  ? "bg-white text-emerald-950 shadow-sm"
                  : "text-emerald-200 hover:text-white hover:bg-white/10"
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>Paramètres Connexion</span>
            </button>

            <button
              onClick={() => setActiveTab("sql")}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition flex items-center space-x-1.5 ${
                activeTab === "sql"
                  ? "bg-white text-emerald-950 shadow-sm"
                  : "text-emerald-200 hover:text-white hover:bg-white/10"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Script SQL Tables</span>
            </button>

            <button
              onClick={() => setActiveTab("data")}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition flex items-center space-x-1.5 ${
                activeTab === "data"
                  ? "bg-white text-emerald-950 shadow-sm"
                  : "text-emerald-200 hover:text-white hover:bg-white/10"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Données ({remoteResults.length + remoteEvals.length})</span>
            </button>
          </div>
        </div>

        {/* Body content */}
        <div className="p-6 overflow-y-auto max-h-[70vh] space-y-4">
          {/* Status notification banner if any */}
          {statusMessage && (
            <div
              className={`p-3.5 rounded-xl border text-xs flex items-start space-x-2.5 transition ${
                testingStatus === "loading"
                  ? "bg-blue-50 text-blue-900 border-blue-200"
                  : testingStatus === "success"
                  ? "bg-emerald-50 text-emerald-900 border-emerald-200"
                  : "bg-red-50 text-red-900 border-red-200"
              }`}
            >
              {testingStatus === "loading" && <RefreshCw className="w-4 h-4 text-blue-600 animate-spin shrink-0 mt-0.5" />}
              {testingStatus === "success" && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />}
              {testingStatus === "error" && <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />}
              <div className="flex-1">
                <span className="font-medium leading-relaxed block">{statusMessage}</span>
                {connectionMeta && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                        connectionMeta.browserOk
                          ? "bg-emerald-100 text-emerald-800 border-emerald-300"
                          : "bg-amber-100 text-amber-800 border-amber-300"
                      }`}
                    >
                      Navigateur → Supabase : {connectionMeta.browserOk ? "OK" : "Relais"}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                        connectionMeta.serverOk
                          ? "bg-emerald-100 text-emerald-800 border-emerald-300"
                          : "bg-red-100 text-red-800 border-red-300"
                      }`}
                    >
                      Cloud Run → Supabase : {connectionMeta.serverOk ? "OK" : "Erreur"}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                        connectionMeta.multiInstanceReady
                          ? "bg-emerald-100 text-emerald-800 border-emerald-300"
                          : "bg-slate-100 text-slate-700 border-slate-300"
                      }`}
                    >
                      Persistance Cloud Run : {connectionMeta.multiInstanceReady ? "Active" : "SQL requis"}
                    </span>
                  </div>
                )}
                {isTableMissing && (
                  <button
                    onClick={() => setActiveTab("sql")}
                    className="mt-2.5 inline-flex items-center space-x-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition shadow-xs active:scale-95"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Créer les tables (Copier le code SQL)</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* TAB 1: Config */}
          {activeTab === "config" && (
            <div className="space-y-4">
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-xs text-slate-700">
                <span className="font-bold text-slate-900 block mb-1">Comment trouver vos clés Supabase ?</span>
                Ouvrez votre console{" "}
                <a
                  href="https://supabase.com/dashboard"
                  target="_blank"
                  rel="noreferrer"
                  className="text-emerald-700 underline font-bold inline-flex items-center space-x-0.5"
                >
                  <span>Supabase Dashboard</span>
                  <ExternalLink className="w-3 h-3 ml-0.5 inline" />
                </a>
                , sélectionnez votre projet, puis rendez-vous dans <b>Project Settings &gt; API</b>. Copiez l'URL du projet et la clé <b>anon public</b>.
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  URL du Projet Supabase (Project URL)
                </label>
                <input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://xyzabcdefg.supabase.co"
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-xs sm:text-sm font-mono focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Clé Publique Anon (Project API anon key)
                </label>
                <input
                  type="password"
                  value={anonKey}
                  onChange={(e) => setAnonKey(e.target.value)}
                  placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-xs sm:text-sm font-mono focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Identifiant Candidat / Session (Optionnel)
                </label>
                <input
                  type="text"
                  value={candidateLabel}
                  onChange={(e) => setCandidateLabel(e.target.value)}
                  placeholder="Ex: Alexandre D. / Prépa Mars 2026"
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-200">
                <div>
                  <span className="text-xs font-bold text-gray-900 block">Synchronisation Automatique</span>
                  <span className="text-[11px] text-gray-500">
                    Transmettre automatiquement chaque test ou rédaction évaluée à la base de données.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={autoSync}
                  onChange={(e) => setAutoSync(e.target.checked)}
                  className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
                />
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={handleClear}
                  className="px-3.5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition"
                >
                  <Trash2 className="w-3.5 h-3.5 text-gray-500" />
                  <span>Réinitialiser</span>
                </button>

                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => handleTestConnection(false)}
                    disabled={testingStatus === "loading"}
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow-sm transition active:scale-95 disabled:opacity-50"
                  >
                    <Radio className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Tester la connexion</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSave}
                    disabled={testingStatus === "loading"}
                    className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow-sm transition active:scale-95 disabled:opacity-50"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Enregistrer</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: SQL Tables */}
          {activeTab === "sql" && (
            <div className="space-y-4">
              <div className="bg-emerald-50/80 border border-emerald-200 p-4 rounded-xl text-xs text-emerald-950 flex items-start justify-between gap-3">
                <div>
                  <span className="font-bold block mb-1">Configuration des tables PostgreSQL dans Supabase</span>
                  Copiez le code SQL ci-dessous et collez-le dans l'onglet <b>SQL Editor</b> de votre console Supabase, puis cliquez sur <b>Run</b>. Ce script crée automatiquement les tables <code className="bg-emerald-100 px-1 py-0.5 rounded font-mono">tcf_results</code> et <code className="bg-emerald-100 px-1 py-0.5 rounded font-mono">tcf_evaluations</code> avec sécurité RLS.
                </div>
                <button
                  onClick={handleCopySql}
                  className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1 transition shadow-sm ${
                    copiedSql
                      ? "bg-emerald-700 text-white"
                      : "bg-emerald-600 hover:bg-emerald-700 text-white"
                  }`}
                >
                  {copiedSql ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedSql ? "Copié !" : "Copier le SQL"}</span>
                </button>
              </div>

              <div className="relative">
                <pre className="p-4 bg-slate-950 text-slate-100 rounded-xl text-[11px] font-mono leading-relaxed overflow-x-auto max-h-80 border border-slate-800">
                  {getSupabaseSchemaSql()}
                </pre>
              </div>
            </div>
          )}

          {/* TAB 3: Data */}
          {activeTab === "data" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-bold text-xs text-gray-900 block">Historique synchronisé dans Supabase</span>
                  <span className="text-[11px] text-gray-500">
                    {remoteResults.length} test(s) QCM, {remoteEvals.length} rédaction(s)/oraux évalués
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleSyncAllLocalHistory}
                    disabled={syncingAllLocal}
                    className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg flex items-center space-x-1 shadow-sm transition disabled:opacity-50"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${syncingAllLocal ? "animate-spin" : ""}`} />
                    <span>Synchroniser mes tests locaux</span>
                  </button>

                  <button
                    onClick={handleLoadRemoteHistory}
                    disabled={isLoadingHistory}
                    className="p-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-xs transition"
                    title="Rafraîchir"
                  >
                    <RefreshCw className={`w-4 h-4 ${isLoadingHistory ? "animate-spin" : ""}`} />
                  </button>
                </div>
              </div>

              {remoteResults.length === 0 && remoteEvals.length === 0 ? (
                <div className="p-8 text-center bg-gray-50 rounded-xl border border-dashed border-gray-300">
                  <Database className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-xs text-gray-600 font-medium">Aucun résultat encore enregistré sur Supabase.</p>
                  <p className="text-[11px] text-gray-400 mt-1">
                    Complétez une épreuve ou cliquez sur "Synchroniser mes tests locaux" pour alimenter votre base de données.
                  </p>
                </div>
              ) : (
                <div className="space-y-2 max-h-72 overflow-y-auto">
                  {remoteResults.map((r, i) => (
                    <div
                      key={r.id || i}
                      className="p-3 bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center space-x-2.5">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            r.module === "CO" ? "bg-blue-100 text-blue-800" : "bg-purple-100 text-purple-800"
                          }`}
                        >
                          {r.module === "CO" ? "Compréhension Orale" : "Compréhension Écrite"}
                        </span>
                        <span className="font-semibold text-gray-900">
                          {r.score} / {r.total} ({r.percentage}%)
                        </span>
                        {r.nclc_estimated && (
                          <span className="bg-emerald-100 text-emerald-800 px-1.5 py-0.2 rounded font-bold text-[10px]">
                            NCLC {r.nclc_estimated}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-[11px] text-gray-400">
                          {r.created_at ? new Date(r.created_at).toLocaleDateString("fr-FR") : "Récent"}
                        </span>
                        {r.id && (
                          <button
                            onClick={() => handleDeleteResult(r.id)}
                            className="p-1 text-gray-400 hover:text-red-600 rounded transition"
                            title="Supprimer ce résultat de Supabase"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}

                  {remoteEvals.map((e, i) => (
                    <div
                      key={e.id || i}
                      className="p-3 bg-emerald-50/50 border border-emerald-200 rounded-xl flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center space-x-2.5">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            e.module === "EE" ? "bg-amber-100 text-amber-800" : "bg-teal-100 text-teal-800"
                          }`}
                        >
                          {e.module === "EE" ? "Expression Écrite" : "Expression Orale"} Tâche {e.task_number}
                        </span>
                        <span className="font-semibold text-gray-900">
                          {e.score_out_of_20} / 20
                        </span>
                        <span className="bg-emerald-100 text-emerald-800 px-1.5 py-0.2 rounded font-bold text-[10px]">
                          NCLC {e.estimated_nclc}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-[11px] text-gray-400">
                          {e.created_at ? new Date(e.created_at).toLocaleDateString("fr-FR") : "Récent"}
                        </span>
                        {e.id && (
                          <button
                            onClick={() => handleDeleteEvaluation(e.id)}
                            className="p-1 text-gray-400 hover:text-red-600 rounded transition"
                            title="Supprimer cette évaluation de Supabase"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center space-x-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Sécurité : Connexion chiffrée SSL / TLS vers Supabase</span>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold rounded-lg transition"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};
