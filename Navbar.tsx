import React, { useState } from "react";
import { ModuleType } from "../types";
import { NetworkStatusIndicator } from "./NetworkStatusIndicator";
import {
  Headphones,
  BookOpen,
  PenTool,
  Mic,
  Archive,
  BarChart2,
  Award,
  Sparkles,
  Clock,
  SlidersHorizontal,
  Lock,
  ShieldCheck,
  Database,
  Menu,
  X,
  LogOut,
  LogIn,
  User,
  TrendingUp,
} from "lucide-react";

interface NavbarProps {
  activeModule: ModuleType;
  setActiveModule: (module: ModuleType) => void;
  examMode: boolean;
  setExamMode: (mode: boolean) => void;
  globalTimeRemaining: number;
  onOpenDifficultyModal?: () => void;
  onOpenAccessControl?: () => void;
  onOpenSupabaseModal?: () => void;
  isAppProtected?: boolean;
  isAppLocked?: boolean;
  isSupabaseConnected?: boolean;
  isPremium?: boolean;
  userRole?: string;
  onOpenPremiumModal?: () => void;
  currentUser?: { label: string; username?: string; role: string; isPremium?: boolean } | null;
  onLogout?: () => void;
  onOpenLogin?: () => void;
  pendingPaymentsCount?: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeModule,
  setActiveModule,
  examMode,
  setExamMode,
  globalTimeRemaining,
  onOpenDifficultyModal,
  onOpenAccessControl,
  onOpenSupabaseModal,
  isAppProtected,
  isAppLocked,
  isSupabaseConnected,
  isPremium,
  userRole,
  onOpenPremiumModal,
  currentUser,
  onLogout,
  onOpenLogin,
  pendingPaymentsCount = 0,
}) => {

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleSelectModule = (mod: ModuleType) => {
    setActiveModule(mod);
    setMobileMenuOpen(false);
  };

  return (
    <header className="bg-[#1E3A8A] text-white shadow-md sticky top-0 z-50">
      {/* Top Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Official Title */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => handleSelectModule("CO")}>
            <div className="bg-white p-1 rounded shadow-sm">
              <div className="w-8 h-8 bg-[#1E3A8A] flex items-center justify-center font-bold text-xs text-white rounded">
                TCF
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-base sm:text-lg tracking-tight text-white">TCF CANADA - SIMULATEUR</span>
                <span className="bg-blue-500/20 text-blue-100 text-[10px] sm:text-[11px] px-2 py-0.5 rounded border border-blue-400/30 font-medium">
                  IRCC 2026
                </span>
              </div>
              <p className="text-[10px] sm:text-xs text-blue-200/80 uppercase tracking-widest font-medium">Session d'entraînement intensive & Annales</p>
            </div>
          </div>

          {/* Mode Switcher, User Auth & Action Buttons */}
          <div className="flex items-center space-x-2">
            {/* Network Status Indicator */}
            <div className="hidden sm:block">
              <NetworkStatusIndicator />
            </div>

            {/* Admin-only Dashboard & Inscrits Button (HIDDEN FROM REGULAR CANDIDATES) */}
            {userRole === "admin" && (
              <button
                onClick={() => handleSelectModule("ADMIN")}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-black transition shadow-sm border ${
                  activeModule === "ADMIN"
                    ? "bg-amber-400 text-blue-950 border-amber-300 ring-2 ring-amber-300 shadow-md"
                    : "bg-amber-500/25 text-amber-200 border-amber-400/50 hover:bg-amber-500/40"
                }`}
                title="Accéder au Tableau de Bord Administrateur (Gestion des Inscrits)"
              >
                <ShieldCheck className="w-4 h-4 text-amber-300 shrink-0" />
                <span className="inline font-extrabold">Tableau de Bord Admin</span>
                {pendingPaymentsCount > 0 && (
                  <span className="ml-1 px-1.5 py-0.5 bg-red-600 text-white text-[10px] font-black rounded-full animate-pulse">
                    {pendingPaymentsCount}
                  </span>
                )}
              </button>
            )}

            {/* Admin-only Supabase Database Sync Button (HIDDEN FROM REGULAR CANDIDATES) */}
            {userRole === "admin" && onOpenSupabaseModal && (
              <button
                onClick={onOpenSupabaseModal}
                className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold transition shadow-2xs border ${
                  isSupabaseConnected
                    ? "bg-emerald-500/20 text-emerald-200 border-emerald-400/40 hover:bg-emerald-500/30"
                    : "bg-teal-900/40 text-teal-200 border-teal-400/30 hover:bg-teal-900/60"
                }`}
                title="Gérer la synchronisation avec la base de données Supabase (Administrateur)"
              >
                <Database className="w-3.5 h-3.5 text-emerald-400" />
                <span className="hidden lg:inline">Supabase</span>
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isSupabaseConnected ? "bg-emerald-400 animate-pulse" : "bg-gray-400"
                  }`}
                />
              </button>
            )}

            {onOpenDifficultyModal && (
              <button
                onClick={onOpenDifficultyModal}
                className="hidden sm:flex items-center space-x-1.5 px-2.5 py-1.5 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-200 rounded-lg text-xs font-bold transition shadow-2xs"
                title="Ajuster la difficulté adaptative par section"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden xl:inline">Difficulté IA</span>
              </button>
            )}

            <button
              onClick={() => handleSelectModule("SCORES")}
              className={`hidden sm:flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold transition shadow-2xs border ${
                activeModule === "SCORES"
                  ? "bg-emerald-500 text-white border-emerald-400 shadow-sm"
                  : "bg-emerald-500/20 text-emerald-200 border-emerald-400/40 hover:bg-emerald-500/30"
              }`}
              title="Consulter vos scores et votre courbe de progression"
            >
              <TrendingUp className="w-3.5 h-3.5 text-emerald-300" />
              <span className="hidden xl:inline">Courbe de Progression</span>
            </button>

            <div className="hidden md:flex items-center bg-blue-950/60 rounded-lg p-1 border border-blue-400/30">
              <button
                onClick={() => setExamMode(false)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                  !examMode
                    ? "bg-white text-[#1E3A8A] shadow-sm font-bold"
                    : "text-blue-100 hover:text-white"
                }`}
              >
                Entraînement
              </button>
              <button
                onClick={() => {
                  if (examMode) {
                    setExamMode(false);
                  } else if (userRole === "admin" || isPremium) {
                    setActiveModule("CO");
                    setExamMode(true);
                  } else {
                    onOpenPremiumModal?.();
                  }
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all flex items-center space-x-1.5 ${
                  examMode
                    ? "bg-red-600 text-white shadow animate-pulse font-bold"
                    : "text-blue-100 hover:text-white hover:bg-white/10"
                }`}
                title={userRole === "admin" || isPremium ? "Mode Examen Réel Chronométré" : "Option Payante / Premium"}
              >
                <span>Examen Réel</span>
                {!isPremium && userRole !== "admin" ? (
                  <span className="text-[9px] bg-amber-400 text-blue-950 font-black px-1.5 py-0.2 rounded-full uppercase shadow-2xs">
                    Payant
                  </span>
                ) : (
                  <span className="text-[9px] bg-emerald-400 text-emerald-950 font-black px-1.5 py-0.2 rounded-full uppercase">
                    Pro
                  </span>
                )}
              </button>
            </div>

            {/* User Session & Logout / Login Button */}
            {currentUser ? (
              <div className="hidden sm:flex items-center space-x-2 bg-blue-950/70 pl-2.5 pr-1 py-1 rounded-lg border border-blue-400/30">
                <div className="flex items-center space-x-1.5 text-xs text-white">
                  <User className="w-3.5 h-3.5 text-blue-300" />
                  <span className="font-bold max-w-[100px] truncate" title={currentUser.label}>
                    {currentUser.label}
                  </span>
                  {currentUser.isPremium || userRole === "admin" ? (
                    <span className="text-[9px] bg-amber-400 text-blue-950 font-black px-1.5 py-0.2 rounded-full uppercase">
                      Pro
                    </span>
                  ) : null}
                </div>
                {onLogout && (
                  <button
                    onClick={onLogout}
                    className="px-2.5 py-1 text-red-100 hover:text-white bg-red-600/70 hover:bg-red-600 rounded-md transition ml-1 flex items-center space-x-1 font-semibold text-xs shadow-xs"
                    title="Se déconnecter de la session"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Déconnexion</span>
                  </button>
                )}
              </div>
            ) : (
              onOpenLogin && (
                <button
                  onClick={onOpenLogin}
                  className="hidden sm:flex items-center space-x-1 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold transition shadow-xs"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Connexion</span>
                </button>
              )
            )}

            {examMode && (
              <div className="bg-[#111827] px-3 py-1.5 rounded border border-blue-400/30 flex items-center space-x-2 text-white font-mono shadow-md text-sm">
                <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                <span className="font-bold tracking-widest">{formatTime(globalTimeRemaining)}</span>
              </div>
            )}

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-blue-900/60 hover:bg-blue-800 text-white border border-blue-400/30 transition"
              aria-label="Menu de navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-amber-300" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Dropdown Menu (Accessible on mobile/small screens) */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0F2356] border-t border-blue-700/60 p-4 space-y-3 animate-in slide-in-from-top-2 duration-150 shadow-2xl">
          <div className="text-xs font-bold text-blue-200 uppercase tracking-wider pb-1 border-b border-blue-800/80">
            Toutes les épreuves TCF Canada
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleSelectModule("CO")}
              className={`p-2.5 rounded-lg text-xs font-bold flex items-center space-x-2 border text-left ${
                activeModule === "CO"
                  ? "bg-white text-blue-950 border-white shadow-sm"
                  : "bg-blue-900/40 text-blue-100 border-blue-700/50 hover:bg-blue-900/80"
              }`}
            >
              <Headphones className="w-4 h-4 text-blue-400 shrink-0" />
              <span>Compréhension Orale</span>
            </button>

            <button
              onClick={() => handleSelectModule("CE")}
              className={`p-2.5 rounded-lg text-xs font-bold flex items-center space-x-2 border text-left ${
                activeModule === "CE"
                  ? "bg-white text-blue-950 border-white shadow-sm"
                  : "bg-blue-900/40 text-blue-100 border-blue-700/50 hover:bg-blue-900/80"
              }`}
            >
              <BookOpen className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Compréhension Écrite</span>
            </button>

            <button
              onClick={() => handleSelectModule("EE")}
              className={`p-2.5 rounded-lg text-xs font-bold flex items-center space-x-2 border text-left ${
                activeModule === "EE"
                  ? "bg-white text-blue-950 border-white shadow-sm"
                  : "bg-blue-900/40 text-blue-100 border-blue-700/50 hover:bg-blue-900/80"
              }`}
            >
              <PenTool className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Expression Écrite</span>
            </button>

            <button
              onClick={() => handleSelectModule("EO")}
              className={`p-2.5 rounded-lg text-xs font-bold flex items-center space-x-2 border text-left ${
                activeModule === "EO"
                  ? "bg-white text-blue-950 border-white shadow-sm"
                  : "bg-blue-900/40 text-blue-100 border-blue-700/50 hover:bg-blue-900/80"
              }`}
            >
              <Mic className="w-4 h-4 text-rose-400 shrink-0" />
              <span>Expression Orale</span>
            </button>

            <button
              onClick={() => handleSelectModule("ANNALES")}
              className={`p-2.5 rounded-lg text-xs font-bold flex items-center space-x-2 border text-left ${
                activeModule === "ANNALES"
                  ? "bg-amber-500 text-gray-950 border-amber-400 shadow-sm"
                  : "bg-blue-900/40 text-amber-200 border-blue-700/50 hover:bg-blue-900/80"
              }`}
            >
              <Archive className="w-4 h-4 text-amber-300 shrink-0" />
              <span>Annales 2018-2026</span>
            </button>

            <button
              onClick={() => handleSelectModule("BARÈME")}
              className={`p-2.5 rounded-lg text-xs font-bold flex items-center space-x-2 border text-left ${
                activeModule === "BARÈME"
                  ? "bg-white text-blue-950 border-white shadow-sm"
                  : "bg-blue-900/40 text-blue-100 border-blue-700/50 hover:bg-blue-900/80"
              }`}
            >
              <BarChart2 className="w-4 h-4 text-cyan-300 shrink-0" />
              <span>Grille NCLC</span>
            </button>
          </div>

          <div className="pt-2 border-t border-blue-800/80 space-y-2">
            <div className="text-xs font-bold text-blue-200 uppercase tracking-wider">
              Mode & Réglages
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (examMode) {
                    setExamMode(false);
                  } else if (userRole === "admin" || isPremium) {
                    setActiveModule("CO");
                    setExamMode(true);
                  } else {
                    onOpenPremiumModal?.();
                  }
                }}
                className={`px-3 py-2 rounded-lg text-xs font-bold border flex items-center space-x-1.5 ${
                  examMode ? "bg-red-600 text-white border-red-500" : "bg-blue-900/50 text-blue-100 border-blue-700"
                }`}
              >
                <span>{examMode ? "Quitter Mode Examen" : "Mode Examen Réel"}</span>
                {!isPremium && userRole !== "admin" && (
                  <span className="text-[9px] bg-amber-400 text-blue-950 font-black px-1.5 py-0.2 rounded-full uppercase">
                    Payant
                  </span>
                )}
              </button>

              {onOpenDifficultyModal && (
                <button
                  onClick={() => {
                    onOpenDifficultyModal();
                    setMobileMenuOpen(false);
                  }}
                  className="px-3 py-2 bg-amber-500/20 border border-amber-400/40 text-amber-200 rounded-lg text-xs font-bold flex items-center space-x-1.5"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-amber-400" />
                  <span>Difficulté IA</span>
                </button>
              )}

              {userRole === "admin" && onOpenSupabaseModal && (
                <button
                  onClick={() => {
                    onOpenSupabaseModal();
                    setMobileMenuOpen(false);
                  }}
                  className="px-3 py-2 bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 rounded-lg text-xs font-bold flex items-center space-x-1.5"
                >
                  <Database className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Supabase</span>
                </button>
              )}
            </div>

            {/* Mobile User Profile & Logout / Login */}
            <div className="pt-2 border-t border-blue-800/80 flex items-center justify-between">
              {currentUser ? (
                <>
                  <div className="flex items-center space-x-2 text-xs text-white">
                    <User className="w-4 h-4 text-blue-300" />
                    <span className="font-bold truncate max-w-[150px]">{currentUser.label}</span>
                    {currentUser.isPremium || userRole === "admin" ? (
                      <span className="text-[9px] bg-amber-400 text-blue-950 font-black px-1.5 py-0.2 rounded-full uppercase">
                        Pro
                      </span>
                    ) : null}
                  </div>
                  {onLogout && (
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onLogout();
                      }}
                      className="px-3 py-1.5 bg-red-600/30 hover:bg-red-600 text-red-100 hover:text-white rounded-lg text-xs font-bold transition flex items-center space-x-1 border border-red-500/40"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Déconnexion</span>
                    </button>
                  )}
                </>
              ) : (
                onOpenLogin && (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenLogin();
                    }}
                    className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold transition flex items-center justify-center space-x-1.5"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    <span>Se connecter / S'identifier</span>
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="bg-[#152B68] border-t border-blue-800/80 overflow-x-auto no-scrollbar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex space-x-1 sm:space-x-2 py-2">
          <button
            onClick={() => setActiveModule("CO")}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeModule === "CO"
                ? "bg-white text-[#1E3A8A] shadow-sm font-bold"
                : "text-blue-100 hover:bg-blue-900/60 hover:text-white"
            }`}
          >
            <Headphones className="w-4 h-4 text-blue-400" />
            <span>Compréhension Orale</span>
          </button>

          <button
            onClick={() => setActiveModule("CE")}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeModule === "CE"
                ? "bg-white text-[#1E3A8A] shadow-sm font-bold"
                : "text-blue-100 hover:bg-blue-900/60 hover:text-white"
            }`}
          >
            <BookOpen className="w-4 h-4 text-emerald-400" />
            <span>Compréhension Écrite</span>
          </button>

          <button
            onClick={() => setActiveModule("EE")}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeModule === "EE"
                ? "bg-white text-[#1E3A8A] shadow-sm font-bold"
                : "text-blue-100 hover:bg-blue-900/60 hover:text-white"
            }`}
          >
            <PenTool className="w-4 h-4 text-amber-400" />
            <span>Expression Écrite (IA)</span>
          </button>

          <button
            onClick={() => setActiveModule("EO")}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeModule === "EO"
                ? "bg-white text-[#1E3A8A] shadow-sm font-bold"
                : "text-blue-100 hover:bg-blue-900/60 hover:text-white"
            }`}
          >
            <Mic className="w-4 h-4 text-rose-400" />
            <span>Expression Orale (IA)</span>
          </button>

          <button
            onClick={() => setActiveModule("ANNALES")}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeModule === "ANNALES"
                ? "bg-amber-500 text-gray-950 shadow-sm font-bold"
                : "text-blue-100 hover:bg-blue-900/60 hover:text-white"
            }`}
          >
            <Archive className="w-4 h-4 text-amber-300" />
            <span>Annales 2018-2026</span>
            <span className="bg-amber-400/20 text-amber-200 text-[10px] px-1.5 py-0.2 rounded font-bold">
              8 ans
            </span>
          </button>

          <button
            onClick={() => setActiveModule("BARÈME")}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeModule === "BARÈME"
                ? "bg-white text-[#1E3A8A] shadow-sm font-bold"
                : "text-blue-100 hover:bg-blue-900/60 hover:text-white"
            }`}
          >
            <BarChart2 className="w-4 h-4 text-cyan-300" />
            <span>Grille NCLC & Score</span>
          </button>

          <button
            onClick={() => setActiveModule("SCORES")}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeModule === "SCORES"
                ? "bg-white text-[#1E3A8A] shadow-sm font-bold"
                : "text-blue-100 hover:bg-blue-900/60 hover:text-white"
            }`}
          >
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <span>Suivi & Courbe de Progression</span>
            <span className="bg-emerald-500/30 text-emerald-200 text-[10px] px-1.5 py-0.5 rounded font-bold">
              En ligne
            </span>
          </button>

          {userRole === "admin" && (
            <button
              onClick={() => setActiveModule("ADMIN")}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-md text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                activeModule === "ADMIN"
                  ? "bg-amber-400 text-blue-950 shadow-md ring-2 ring-amber-300 font-black"
                  : "bg-amber-500/20 text-amber-200 hover:bg-amber-400/30 hover:text-white border border-amber-400/30"
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>👑 Tableau de Bord Admin</span>
              {pendingPaymentsCount > 0 ? (
                <span className="bg-red-600 text-white text-[10px] px-1.5 py-0.5 rounded-full font-black animate-pulse">
                  {pendingPaymentsCount} paiement{pendingPaymentsCount > 1 ? "s" : ""}
                </span>
              ) : (
                <span className="bg-amber-400 text-blue-950 text-[10px] px-1.5 py-0.2 rounded font-black uppercase">
                  Inscrits
                </span>
              )}
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
