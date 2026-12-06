import React, { useState, useEffect, useRef } from "react";
import {
  Wifi,
  WifiOff,
  Database,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  HardDrive,
  X,
} from "lucide-react";
import { loadPerformanceHistory } from "../utils/difficultyEngine";

export const NetworkStatusIndicator: React.FC = () => {
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== "undefined" ? navigator.onLine : true
  );
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isChecking, setIsChecking] = useState<boolean>(false);
  const [lastSyncTime, setLastSyncTime] = useState<string>(() =>
    new Date().toLocaleTimeString("fr-CA", { hour: "2-digit", minute: "2-digit", second: "2-digit" })
  );

  const popoverRef = useRef<HTMLDivElement>(null);

  // Stats from local storage + Cloud Run / Supabase health
  const [savedAttemptsCount, setSavedAttemptsCount] = useState<number>(0);
  const [backendReachable, setBackendReachable] = useState<boolean>(true);
  const [supabaseSynced, setSupabaseSynced] = useState<boolean | null>(null);

  const updateStats = () => {
    try {
      const history = loadPerformanceHistory();
      const total =
        (history.CO?.length || 0) +
        (history.CE?.length || 0) +
        (history.EE?.length || 0) +
        (history.EO?.length || 0);
      setSavedAttemptsCount(total);
    } catch (e) {
      setSavedAttemptsCount(0);
    }
  };

  useEffect(() => {
    updateStats();
    checkConnection();

    const handleOnline = () => {
      setIsOnline(true);
      checkConnection();
    };

    const handleOffline = () => {
      setIsOnline(false);
      setBackendReachable(false);
      setLastSyncTime(
        new Date().toLocaleTimeString("fr-CA", { hour: "2-digit", minute: "2-digit", second: "2-digit" })
      );
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // Close popover when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const checkConnection = async () => {
    setIsChecking(true);
    try {
      const res = await fetch("/api/health", { method: "GET", cache: "no-store" });
      if (res.ok) {
        const health = await res.json().catch(() => null);
        setIsOnline(true);
        setBackendReachable(true);
        if (health && typeof health.supabaseConfigured === "boolean") {
          setSupabaseSynced(health.supabaseConfigured);
        }
      } else {
        setBackendReachable(false);
        setIsOnline(navigator.onLine);
      }
    } catch {
      setBackendReachable(false);
      setIsOnline(navigator.onLine);
    } finally {
      setIsChecking(false);
      setLastSyncTime(
        new Date().toLocaleTimeString("fr-CA", { hour: "2-digit", minute: "2-digit", second: "2-digit" })
      );
      updateStats();
    }
  };

  return (
    <div className="relative inline-block text-left" ref={popoverRef}>
      {/* Network Status Pill Button */}
      <button
        onClick={() => {
          updateStats();
          setIsOpen(!isOpen);
        }}
        className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition shadow-2xs ${
          isOnline
            ? "bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-200 border-emerald-400/30"
            : "bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border-amber-400/40"
        }`}
        title="Cliquez pour voir l'état du réseau et la synchronisation hors-ligne"
      >
        <span className="relative flex h-2 w-2">
          {isOnline ? (
            <>
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
            </>
          ) : (
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400"></span>
          )}
        </span>

        {isOnline ? (
          <Wifi className="w-3.5 h-3.5 text-emerald-400" />
        ) : (
          <WifiOff className="w-3.5 h-3.5 text-amber-400" />
        )}

        <span className="hidden lg:inline">
          {isOnline ? "En ligne" : "Mode Hors-ligne"}
        </span>
      </button>

      {/* Interactive Popover Modal */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white text-gray-900 rounded-2xl shadow-2xl border border-gray-200 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
          {/* Header */}
          <div
            className={`p-4 border-b flex items-center justify-between ${
              isOnline ? "bg-emerald-50 border-emerald-100" : "bg-amber-50 border-amber-100"
            }`}
          >
            <div className="flex items-center space-x-2.5">
              <div
                className={`p-2 rounded-xl ${
                  isOnline ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                }`}
              >
                {isOnline ? <Wifi className="w-5 h-5" /> : <WifiOff className="w-5 h-5" />}
              </div>
              <div>
                <h4 className="font-bold text-sm text-gray-900">
                  {isOnline ? "Connexion Réseau Active" : "Mode Hors-ligne Actif"}
                </h4>
                <p className="text-xs text-gray-600">
                  {isOnline
                    ? "Toutes les fonctionnalités TCF & IA sont opérationnelles"
                    : "Vos données de progression sont sécurisées localement"}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 space-y-4 max-h-[75vh] overflow-y-auto text-xs">
            {/* Sync Status Banner */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 flex items-start space-x-3">
              <HardDrive className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-blue-900">Synchronisation Locale</span>
                  <span className="text-[10px] font-medium bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded">
                    localStorage
                  </span>
                </div>
                <p className="text-blue-800 leading-relaxed">
                  {savedAttemptsCount > 0
                    ? `${savedAttemptsCount} résultat(s) d'épreuve et préférences de niveau sont sauvegardés sur votre appareil.`
                    : "Votre progression et vos scores de test sont automatiquement enregistrés hors-ligne."}
                </p>
                <div className="text-[11px] text-blue-700 pt-1 flex items-center justify-between border-t border-blue-200/60">
                  <span>Dernière vérification :</span>
                  <span className="font-mono font-semibold">{lastSyncTime}</span>
                </div>
              </div>
            </div>

            {/* Content Availability Overview */}
            <div className="space-y-2">
              <h5 className="font-bold text-gray-800 uppercase tracking-wider text-[10px] flex items-center space-x-1">
                <Database className="w-3.5 h-3.5 text-gray-500" />
                <span>Disponibilité des Contenus TCF</span>
              </h5>

              <div className="grid grid-cols-1 gap-2">
                {/* CO & CE */}
                <div className="p-2.5 bg-gray-50 rounded-xl border border-gray-200/80 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <div>
                      <div className="font-semibold text-gray-900">Annales, CO & CE (8 ans)</div>
                      <div className="text-[11px] text-gray-500">
                        Sujets, questions et corrigés explicatifs
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full shrink-0">
                    100% Hors-ligne
                  </span>
                </div>

                {/* NCLC Calculator */}
                <div className="p-2.5 bg-gray-50 rounded-xl border border-gray-200/80 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <div>
                      <div className="font-semibold text-gray-900">Calculateur NCLC & Barèmes IRCC</div>
                      <div className="text-[11px] text-gray-500">
                        Conversion de scores & équivalences
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full shrink-0">
                    100% Hors-ligne
                  </span>
                </div>

                {/* Audio TTS */}
                <div className="p-2.5 bg-gray-50 rounded-xl border border-gray-200/80 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <div>
                      <div className="font-semibold text-gray-900">Lecture Audio CO</div>
                      <div className="text-[11px] text-gray-500">
                        Synthèse vocale native & HD Gemini (Fallback)
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full shrink-0">
                    Hybride
                  </span>
                </div>

                {/* Cloud Run & Supabase Sync */}
                <div className="p-2.5 bg-gray-50 rounded-xl border border-gray-200/80 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    {backendReachable ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                    )}
                    <div>
                      <div className="font-semibold text-gray-900">Serveur Cloud Run &amp; Supabase</div>
                      <div className="text-[11px] text-gray-500">
                        {supabaseSynced
                          ? "Synchronisation multi-appareils active"
                          : "Serveur prêt (base Supabase optionnelle)"}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                      backendReachable
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {backendReachable ? (supabaseSynced ? "Synchronisé" : "Serveur OK") : "Hors ligne"}
                  </span>
                </div>

                {/* AI Correction */}
                <div className="p-2.5 bg-gray-50 rounded-xl border border-gray-200/80 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    {isOnline ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                    )}
                    <div>
                      <div className="font-semibold text-gray-900">Correction IA EE & EO</div>
                      <div className="text-[11px] text-gray-500">
                        Évaluation automatique par Gemini 2026
                      </div>
                    </div>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                      isOnline
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {isOnline ? "Disponible" : "Internet requis"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="p-3 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
            <button
              onClick={checkConnection}
              disabled={isChecking}
              className="flex items-center space-x-1.5 px-3 py-1.5 bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 rounded-lg text-xs font-semibold transition disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isChecking ? "animate-spin text-blue-600" : ""}`} />
              <span>{isChecking ? "Vérification..." : "Tester le réseau"}</span>
            </button>

            <button
              onClick={() => setIsOpen(false)}
              className="px-3 py-1.5 bg-[#1E3A8A] text-white hover:bg-blue-900 rounded-lg text-xs font-semibold transition"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
