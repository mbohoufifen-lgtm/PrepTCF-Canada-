import React, { useState } from "react";
import { AccessControlConfig } from "../types";
import {
  validatePasscodeServer,
  registerUserServer,
  isTimeWindowRestricted,
} from "../utils/accessControlHelper";
import {
  Lock,
  KeyRound,
  ShieldCheck,
  Clock,
  AlertTriangle,
  Eye,
  EyeOff,
  CheckCircle2,
  UserCheck,
  Loader2,
  UserPlus,
  LogIn,
  ShieldAlert,
  User,
  Sparkles,
  MessageCircle,
  Mail,
  FileText,
} from "lucide-react";
import { PrivacyPolicyModal } from "./PrivacyPolicyModal";

interface LockScreenOverlayProps {
  config: AccessControlConfig;
  onUnlockSuccess: (
    session: {
      role: "admin" | "candidate";
      keyId: string;
      keyCode: string;
      username?: string;
      label: string;
      isPremium?: boolean;
      enterRealExamDirectly?: boolean;
    },
    freshConfig?: AccessControlConfig
  ) => void;
  onOpenAdminModal?: () => void;
  revocationNotice?: string | null;
}

export const LockScreenOverlay: React.FC<LockScreenOverlayProps> = ({
  config,
  onUnlockSuccess,
  onOpenAdminModal,
  revocationNotice,
}) => {
  // Tabs: "login" (Connexion) | "register" (Inscription) — Admin mode is hidden from user UI
  const [activeTab, setActiveTab] = useState<"login" | "register" | "admin">(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("admin") === "1") return "admin";
    }
    return "login";
  });
  const [lockClickCount, setLockClickCount] = useState(0);

  // Login form state
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginPassCode, setLoginPassCode] = useState("");
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Discreet Admin form state
  const [adminPin, setAdminPin] = useState("");
  const [showAdminPin, setShowAdminPin] = useState(false);

  // Register form state
  const [regFullName, setRegFullName] = useState("");
  const [regUsername, setRegUsername] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirmPassword, setRegConfirmPassword] = useState("");
  const [regPassCode, setRegPassCode] = useState("");
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [showRegConfirmPassword, setShowRegConfirmPassword] = useState(false);

  // Common UI state
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

  const isTimeRestricted = isTimeWindowRestricted(config);

  // Handle Candidate / Admin Login
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    const cleanUser = loginUsername.trim();
    const cleanPass = loginPassword.trim();
    const cleanPassCode = loginPassCode.trim().toUpperCase().replace(/\s+/g, "");

    if (!cleanPassCode && !cleanUser) {
      setErrorMsg("Veuillez saisir votre identifiant et mot de passe, ou entrez un Code Pass Examen Réel.");
      return;
    }

    setIsLoading(true);
    const result = await validatePasscodeServer({
      username: cleanUser || undefined,
      password: cleanPass || undefined,
      passCode: cleanPassCode || undefined,
    }, config);
    setIsLoading(false);

    if (result.valid && result.role !== "none" && result.keyId) {
      const isNew = (result as any).isNewlyBound;
      const successText = isNew
        ? `Connexion réussie ! Cet appareil est désormais le seul appareil autorisé pour ce compte (${result.label}).`
        : `Bienvenue, ${result.label} ! Connexion réussie.`;

      setSuccessMsg(successText);
      const freshConfig = result.config || result.updatedConfig;
      const enterRealExamDirectly = Boolean(result.usedPassCode || cleanPassCode);
      setTimeout(() => {
        onUnlockSuccess(
          {
            role: result.role as "admin" | "candidate",
            keyId: result.keyId!,
            keyCode: result.keyCode || cleanUser,
            username: result.username || cleanUser,
            label: result.label || cleanUser,
            isPremium: !!result.isPremium,
            enterRealExamDirectly,
          },
          freshConfig
        );
      }, 150);
    } else if ((result as any).isDeactivated) {
      setErrorMsg("Ce compte utilisateur a été désactivé par l'administrateur. L'accès à l'application est révoqué.");
    } else if (result.isBlockedByOtherDevice) {
      setErrorMsg(
        result.errorReason ||
          "Ce compte est déjà lié et verrouillé sur un autre appareil. Chaque compte est strictement réservé à un seul appareil."
      );
    } else {
      setErrorMsg(result.errorReason || "Identifiant ou mot de passe incorrect.");
    }
  };

  // Handle Dedicated Admin PIN Login
  const handleAdminSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    const cleanPin = adminPin.trim();
    if (!cleanPin) {
      setErrorMsg("Veuillez saisir le Code PIN Maître Administrateur.");
      return;
    }

    setIsLoading(true);
    const result = await validatePasscodeServer(
      { username: "admin", password: cleanPin },
      config
    );
    setIsLoading(false);

    if (result.valid && result.role === "admin") {
      setSuccessMsg("Accès Administrateur validé. Ouverture de la plateforme...");
      const freshConfig = result.config || result.updatedConfig;
      setTimeout(() => {
        onUnlockSuccess(
          {
            role: "admin",
            keyId: result.keyId || "master",
            keyCode: result.keyCode || cleanPin,
            username: "admin",
            label: result.label || "Administrateur",
            isPremium: true,
          },
          freshConfig
        );
      }, 150);
    } else {
      setErrorMsg(result.errorReason || "Code PIN Maître Administrateur incorrect.");
    }
  };

  // Handle Candidate Registration
  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    const cleanName = regFullName.trim();
    const rawUser = regUsername.trim();
    const cleanUser = rawUser.replace(/\s+/g, "").toLowerCase();
    const cleanPass = regPassword.trim();
    const cleanConfirm = regConfirmPassword.trim();

    if (!cleanName) {
      setErrorMsg("Veuillez saisir votre nom et prénom.");
      return;
    }
    if (!cleanUser || cleanUser.length < 3) {
      setErrorMsg("L'identifiant doit comporter au moins 3 caractères (ex: email ou pseudo).");
      return;
    }
    if (cleanUser === "admin" || cleanUser === "administrateur") {
      setErrorMsg("Cet identifiant est réservé. Veuillez choisir un autre nom d'utilisateur.");
      return;
    }
    if (!cleanPass || cleanPass.length < 4) {
      setErrorMsg("Le mot de passe doit comporter au moins 4 caractères.");
      return;
    }
    if (cleanPass !== cleanConfirm) {
      setErrorMsg("Les deux mots de passe saisis ne sont pas identiques. Cliquez sur l'icône œil pour les vérifier.");
      return;
    }

    setIsLoading(true);
    const result = await registerUserServer({
      username: cleanUser,
      password: cleanPass,
      fullName: cleanName,
      passCode: regPassCode.trim() || undefined,
    });
    setIsLoading(false);

    if (result.success && result.user) {
      setSuccessMsg(`Compte créé avec succès ! Bienvenue ${cleanName}. Connexion automatique en cours...`);
      const enterRealExamDirectly = Boolean(regPassCode.trim() && result.user.isPremium);
      setTimeout(() => {
        onUnlockSuccess(
          {
            role: "candidate",
            keyId: result.user.id || `user-${cleanUser}`,
            keyCode: result.user.code || cleanUser,
            username: result.user.username || cleanUser,
            label: result.user.label || cleanName,
            isPremium: !!result.user.isPremium,
            enterRealExamDirectly,
          },
          result.config
        );
      }, 150);
    } else {
      setErrorMsg(result.error || "Impossible de créer le compte. Veuillez vérifier votre saisie ou réessayer.");
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-slate-900/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto selection:bg-blue-600 selection:text-white">
      <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-center my-auto">
        <section
          aria-label="Présentation du simulateur PrepTCF Canada"
          className="lg:col-span-6 order-2 lg:order-1 text-slate-100 space-y-4 px-2 py-2"
        >
          <div className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-amber-300">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>Annales TCF Canada 2018 – 2026</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
            PrepTCF Canada — Simulateur TCF Canada en ligne
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Préparez efficacement le <strong>TCF Canada</strong> pour votre projet d&apos;immigration (Entrée Express, résidence permanente) avec des sujets réels et une évaluation calibrée sur les niveaux <strong>NCLC et CECRL</strong>.
          </p>
          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-200">
            <li className="flex items-start space-x-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span><strong>Compréhension Orale &amp; Écrite :</strong> 26 séries d&apos;annales (2018-2026) avec lecture audio authentique et corrigés détaillés.</span>
            </li>
            <li className="flex items-start space-x-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span><strong>Expression Écrite &amp; Orale :</strong> épreuves interactives avec estimation immédiate de votre score NCLC.</span>
            </li>
            <li className="flex items-start space-x-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span><strong>Mode Entraînement &amp; Examen Réel :</strong> pratique libre à votre rythme ou simulation chronométrée CCI Paris avec tirage aléatoire des séries.</span>
            </li>
          </ul>
          <p className="text-[11px] text-slate-400 pt-1">
            Consultez également notre{" "}
            <a
              href="/politique-de-confidentialite"
              className="text-blue-300 hover:text-blue-200 underline font-medium"
            >
              politique de confidentialité
            </a>
            .
          </p>
        </section>

        <div className="lg:col-span-6 order-1 lg:order-2 bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-md w-full mx-auto overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-[#1E3A8A] text-white p-6 text-center relative">
          <div
            onClick={() => {
              const next = lockClickCount + 1;
              if (next >= 5) {
                setLockClickCount(0);
                setActiveTab((prev) => (prev === "admin" ? "login" : "admin"));
                setErrorMsg(null);
                setSuccessMsg(null);
              } else {
                setLockClickCount(next);
              }
            }}
            className="mx-auto w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center border border-white/20 mb-3 shadow-inner"
          >
            <Lock className="w-7 h-7 text-amber-300" />
          </div>
          <h2 className="text-xl font-bold tracking-tight">TCF CANADA - AUTHENTIFICATION</h2>
          <p className="text-xs text-blue-200/90 mt-1">
            Plateforme officielle de préparation et de simulation
          </p>

          {/* Navigation Tabs (Connexion / Inscription only — zero admin UI exposed to candidates) */}
          <div className="grid grid-cols-2 gap-1 mt-4 p-1 bg-blue-950/60 rounded-xl border border-blue-400/30 text-xs font-semibold">
            <button
              type="button"
              onClick={() => {
                setActiveTab("login");
                setErrorMsg(null);
                setSuccessMsg(null);
              }}
              className={`py-2 rounded-lg transition-all flex items-center justify-center space-x-1.5 ${
                activeTab === "login"
                  ? "bg-white text-blue-900 shadow-sm font-bold"
                  : "text-blue-100 hover:text-white hover:bg-white/10"
              }`}
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Connexion</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab("register");
                setErrorMsg(null);
                setSuccessMsg(null);
              }}
              className={`py-2 rounded-lg transition-all flex items-center justify-center space-x-1.5 ${
                activeTab === "register"
                  ? "bg-white text-blue-900 shadow-sm font-bold"
                  : "text-blue-100 hover:text-white hover:bg-white/10"
              }`}
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Inscription</span>
            </button>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-4">
          {/* Deactivation / Revocation Notice */}
          {revocationNotice && (
            <div className="p-3.5 bg-red-100 border border-red-300 rounded-xl text-red-900 text-xs font-semibold flex items-start space-x-2.5 animate-pulse">
              <ShieldAlert className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold block text-red-950">Accès Révoqué</span>
                <span>{revocationNotice}</span>
              </div>
            </div>
          )}

          {/* Time Window Restriction Notice */}
          {isTimeRestricted && (
            <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 text-xs flex items-start space-x-2.5">
              <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold block">Créneau d'utilisation restreint</span>
                <span>
                  Le simulateur est programmé pour être accessible entre{" "}
                  <strong className="font-bold">{config.allowedTimeWindow.startTime}</strong> et{" "}
                  <strong className="font-bold">{config.allowedTimeWindow.endTime}</strong>.
                </span>
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-800 text-xs font-semibold flex flex-col space-y-2 animate-in fade-in duration-200">
              <div className="flex items-start space-x-2">
                <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
              {(errorMsg.includes("déjà utilisé") || errorMsg.includes("déjà inscrit")) && (
                <button
                  type="button"
                  onClick={() => {
                    setLoginUsername(regUsername.trim());
                    if (regPassword) setLoginPassword(regPassword);
                    setActiveTab("login");
                    setErrorMsg(null);
                  }}
                  className="mt-1 text-left inline-flex items-center text-xs font-bold text-blue-700 hover:text-blue-900 underline"
                >
                  👉 Vous avez déjà un compte ? Cliquez ici pour vous connecter directement
                </button>
              )}
            </div>
          )}

          {successMsg && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* TAB 1: CANDIDATE LOGIN (Identifiant + Mot de passe) */}
          {activeTab === "login" && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                  Identifiant, Email ou Code Pass :
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={loginUsername}
                    onChange={(e) => {
                      setErrorMsg(null);
                      setLoginUsername(e.target.value);
                    }}
                    placeholder="ex: karim ou TCF-XXXX-XXXX..."
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition"
                    autoFocus
                  />
                  <User className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                  Mot de passe :
                </label>
                <div className="relative">
                  <input
                    type={showLoginPassword ? "text" : "password"}
                    value={loginPassword}
                    onChange={(e) => {
                      setErrorMsg(null);
                      setLoginPassword(e.target.value);
                    }}
                    placeholder="Votre mot de passe..."
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPassword(!showLoginPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
                  >
                    {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                  Code Pass Examen Réel (optionnel) :
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={loginPassCode}
                    onChange={(e) => {
                      setErrorMsg(null);
                      setLoginPassCode(e.target.value.toUpperCase());
                    }}
                    placeholder="ex: TCF-XXXX-XXXX (optionnel)"
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm font-mono font-semibold uppercase text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:bg-white transition"
                  />
                  <KeyRound className="w-4 h-4 text-purple-500 absolute right-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-sm shadow-md transition flex items-center justify-center space-x-2 disabled:opacity-60"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>CONNEXION EN COURS...</span>
                  </>
                ) : (
                  <>
                    <LogIn className="w-4 h-4" />
                    <span>SE CONNECTER</span>
                  </>
                )}
              </button>

              <div className="pt-2 text-center text-xs text-gray-500 space-y-1">
                <div>
                  <span>Pas encore de compte ? </span>
                  <button
                    type="button"
                    onClick={() => setActiveTab("register")}
                    className="text-blue-600 hover:underline font-bold"
                  >
                    Créer un compte
                  </button>
                </div>
                <p className="text-[11px] text-purple-700 font-medium">
                  Astuce : vous pouvez aussi saisir directement un Code Pass Examen Réel reçu de l'administrateur.
                </p>
              </div>
            </form>
          )}

          {/* TAB 2: CANDIDATE REGISTRATION (Création de compte) */}
          {activeTab === "register" && (
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Nom & Prénom :
                </label>
                <input
                  type="text"
                  value={regFullName}
                  onChange={(e) => {
                    setErrorMsg(null);
                    setRegFullName(e.target.value);
                  }}
                  placeholder="ex: Jean Tremblay"
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition"
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Identifiant de connexion :
                </label>
                <input
                  type="text"
                  value={regUsername}
                  onChange={(e) => {
                    setErrorMsg(null);
                    setRegUsername(e.target.value);
                  }}
                  placeholder="ex: jtremblay (sans espace)"
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Mot de passe :
                </label>
                <div className="relative">
                  <input
                    type={showRegPassword ? "text" : "password"}
                    value={regPassword}
                    onChange={(e) => {
                      setErrorMsg(null);
                      setRegPassword(e.target.value);
                    }}
                    placeholder="4 caractères minimum..."
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowRegPassword(!showRegPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
                  >
                    {showRegPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Confirmer le mot de passe :
                </label>
                <div className="relative">
                  <input
                    type={showRegConfirmPassword ? "text" : "password"}
                    value={regConfirmPassword}
                    onChange={(e) => {
                      setErrorMsg(null);
                      setRegConfirmPassword(e.target.value);
                    }}
                    placeholder="Répétez le mot de passe..."
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowRegConfirmPassword(!showRegConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
                  >
                    {showRegConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Code Pass Examen Réel (optionnel) :
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={regPassCode}
                    onChange={(e) => {
                      setErrorMsg(null);
                      setRegPassCode(e.target.value.toUpperCase());
                    }}
                    placeholder="ex: TCF-XXXX-XXXX (optionnel)"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-sm font-mono font-semibold uppercase text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition"
                  />
                  <KeyRound className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-sm shadow-md transition flex items-center justify-center space-x-2 disabled:opacity-60"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>ENREGISTREMENT...</span>
                  </>
                ) : (
                  <>
                    <UserPlus className="w-4 h-4" />
                    <span>CRÉER MON COMPTE CANDIDAT</span>
                  </>
                )}
              </button>

              <div className="text-center text-xs text-gray-500 pt-1">
                <span>Déjà inscrit ? </span>
                <button
                  type="button"
                  onClick={() => setActiveTab("login")}
                  className="text-blue-600 hover:underline font-bold"
                >
                  Se connecter
                </button>
              </div>
            </form>
          )}

          {/* TAB 3: ADMINISTRATOR LOGIN (Code PIN Maître) */}
          {activeTab === "admin" && (
            <form onSubmit={handleAdminSubmit} className="space-y-4">
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 text-xs flex items-start space-x-2">
                <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block">Accès Administrateur</span>
                  <span>
                    Entrez votre Code PIN Maître administrateur pour accéder au tableau de gestion, aux candidats et aux codes pass.
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                  Code PIN Maître :
                </label>
                <div className="relative">
                  <input
                    type={showAdminPin ? "text" : "password"}
                    value={adminPin}
                    onChange={(e) => {
                      setErrorMsg(null);
                      setAdminPin(e.target.value);
                    }}
                    placeholder="Saisissez le code PIN administrateur..."
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm font-mono font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white transition"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => setShowAdminPin(!showAdminPin)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
                  >
                    {showAdminPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-xl font-bold text-sm shadow-md transition flex items-center justify-center space-x-2 disabled:opacity-60"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>VÉRIFICATION EN COURS...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>ACCÉDER EN TANT QU'ADMINISTRATEUR</span>
                  </>
                )}
              </button>
            </form>
          )}

        </div>

        {/* Footer Support & Privacy Policy */}
        <div className="px-6 py-3.5 bg-gray-50 border-t border-gray-200 flex flex-col items-center gap-2 text-[11px] text-gray-600">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://wa.me/21627212656"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1 text-emerald-700 hover:text-emerald-900 font-bold"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp : +216 27 212 656</span>
            </a>
            <span className="text-gray-300">•</span>
            <a
              href="mailto:mbohoufifen@gmail.com"
              className="inline-flex items-center space-x-1 text-blue-700 hover:text-blue-900 font-bold"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>mbohoufifen@gmail.com</span>
            </a>
          </div>
          <button
            type="button"
            onClick={() => setIsPrivacyOpen(true)}
            className="inline-flex items-center space-x-1 text-gray-600 hover:text-blue-800 underline font-semibold"
          >
            <FileText className="w-3 h-3" />
            <span>Politique de confidentialité</span>
          </button>
        </div>
      </div>
      </div>

      <PrivacyPolicyModal isOpen={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)} />
    </div>
  );
};
