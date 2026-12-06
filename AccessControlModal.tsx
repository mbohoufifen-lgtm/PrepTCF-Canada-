import React, { useState, useEffect } from "react";
import { AccessControlConfig } from "../types";
import {
  saveAccessSettingsServer,
  fetchAccessConfigServer,
  validatePasscodeServer,
  setTransientAdminPin,
  getUnlockedSession,
  saveUnlockedSession,
  unbindDeviceServer,
  unbindAllDevicesServer,
  createCandidateServer,
  toggleCandidateActiveServer,
  toggleCandidatePremiumServer,
  deleteCandidateServer,
} from "../utils/accessControlHelper";
import {
  ShieldCheck,
  Lock,
  Unlock,
  Clock,
  KeyRound,
  Users,
  Plus,
  Trash2,
  X,
  Save,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Eye,
  EyeOff,
  Smartphone,
  RefreshCw,
  UserCheck,
} from "lucide-react";

interface AccessControlModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: AccessControlConfig;
  onUpdateConfig: (newConfig: AccessControlConfig) => void;
  onLockAppNow: () => void;
  isAdminAlreadyAuthenticated?: boolean;
}

export const AccessControlModal: React.FC<AccessControlModalProps> = ({
  isOpen,
  onClose,
  config,
  onUpdateConfig,
  onLockAppNow,
  isAdminAlreadyAuthenticated = false,
}) => {
  const [localConfig, setLocalConfig] = useState<AccessControlConfig>(config);
  const [adminAuthPIN, setAdminAuthPIN] = useState("");
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(isAdminAlreadyAuthenticated);
  const [authError, setAuthError] = useState<string | null>(null);

  // New Candidate User Account form
  const [newKeyLabel, setNewKeyLabel] = useState("");
  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newIsPremium, setNewIsPremium] = useState(false);
  const [showPins, setShowPins] = useState(false);
  const [savedBanner, setSavedBanner] = useState(false);
  const [confirmAction, setConfirmAction] = useState<{
    title: string;
    message: string;
    confirmLabel: string;
    danger?: boolean;
    onConfirm: () => Promise<void> | void;
  } | null>(null);
  const [isConfirmingAction, setIsConfirmingAction] = useState(false);

  useEffect(() => {
    setLocalConfig(config);
  }, [config]);

  useEffect(() => {
    if (isAdminAlreadyAuthenticated) {
      setIsAdminAuthenticated(true);
    }
  }, [isAdminAlreadyAuthenticated, isOpen]);

  // Fetch latest config from server whenever modal opens
  useEffect(() => {
    if (isOpen) {
      fetchAccessConfigServer().then((latest) => {
        setLocalConfig(latest);
        onUpdateConfig(latest);
      });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleAdminAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const enteredPin = adminAuthPIN.trim();
    if (!enteredPin) {
      setAuthError("Veuillez saisir le PIN Administrateur.");
      return;
    }
    const check = await validatePasscodeServer(enteredPin, localConfig);
    if (check.valid && check.role === "admin") {
      setTransientAdminPin(enteredPin);
      if (check.config) {
        setLocalConfig(check.config);
        onUpdateConfig(check.config);
      }
      setIsAdminAuthenticated(true);
      setAuthError(null);
    } else {
      setAuthError(check.errorReason || "PIN Administrateur incorrect.");
    }
  };

  const persistConfig = async (newCfg: AccessControlConfig) => {
    const res = await saveAccessSettingsServer(newCfg);
    if (res.success && res.config) {
      const updatedPin = String(res.config.masterPin || newCfg.masterPin || "").trim();
      if (updatedPin) {
        setTransientAdminPin(updatedPin);
        const sess = getUnlockedSession();
        if (sess?.role === "admin" && sess.keyCode !== updatedPin) {
          saveUnlockedSession({ ...sess, keyCode: updatedPin });
        }
      }
      setLocalConfig(res.config);
      onUpdateConfig(res.config);
      setAuthError(null);
      return true;
    }
    setAuthError(res.error || "Erreur lors de l'enregistrement des règles.");
    return false;
  };

  const handleSave = async () => {
    const ok = await persistConfig(localConfig);
    if (!ok) return;
    setSavedBanner(true);
    setTimeout(() => {
      setSavedBanner(false);
      onClose();
    }, 800);
  };

  const handleAddKey = async () => {
    if (!newKeyLabel.trim()) return;
    setAuthError(null);
    const cleanUser = (newUsername.trim() || newKeyLabel.trim().toLowerCase().replace(/\s+/g, "")).toLowerCase();
    const cleanPass = newPassword.trim() || Math.floor(1000 + Math.random() * 9000).toString();
    const res = await createCandidateServer({
      fullName: newKeyLabel.trim(),
      username: cleanUser,
      password: cleanPass,
      isPremium: newIsPremium,
    });
    if (res.success && res.config) {
      setLocalConfig(res.config);
      onUpdateConfig(res.config);
      setNewKeyLabel("");
      setNewUsername("");
      setNewPassword("");
      setNewIsPremium(false);
    } else if (res.error) {
      setAuthError(res.error);
    }
  };

  const handleToggleKeyPremium = async (id: string) => {
    const target = localConfig.candidateAccessKeys.find((k) => k.id === id);
    if (!target) return;
    setAuthError(null);
    const nextPremium = !target.isPremium;
    const res = await toggleCandidatePremiumServer(id, nextPremium);
    if (res.success && res.config) {
      setLocalConfig(res.config);
      onUpdateConfig(res.config);
    } else {
      setAuthError(res.error || "Impossible de modifier l'accès Examen Réel.");
    }
  };

  const handleGenerateRandomCode = () => {
    const randomPin = Math.floor(1000 + Math.random() * 9000).toString();
    setNewPassword(randomPin);
  };

  const executeRemoveKey = async (id: string) => {
    setAuthError(null);
    const res = await deleteCandidateServer(id);
    if (res.success && res.config) {
      setLocalConfig(res.config);
      onUpdateConfig(res.config);
    } else {
      setAuthError(res.error || "Impossible de supprimer cet utilisateur.");
    }
  };

  const handleRemoveKey = (id: string) => {
    const targetKey = localConfig.candidateAccessKeys.find((k) => k.id === id);
    const keyInfo = targetKey ? `"${targetKey.label}" (@${targetKey.username || targetKey.code})` : "ce compte utilisateur";
    setConfirmAction({
      title: "Supprimer cet utilisateur ?",
      message: `Êtes-vous sûr de vouloir supprimer définitivement ${keyInfo} ? Cette action est irréversible.`,
      confirmLabel: "Supprimer définitivement",
      danger: true,
      onConfirm: () => executeRemoveKey(id),
    });
  };

  const handleToggleKeyActive = async (id: string) => {
    const target = localConfig.candidateAccessKeys.find((k) => k.id === id);
    if (!target) return;
    setAuthError(null);
    const nextActive = target.active === false;
    const res = await toggleCandidateActiveServer(id, nextActive);
    if (res.success && res.config) {
      setLocalConfig(res.config);
      onUpdateConfig(res.config);
    } else {
      setAuthError(res.error || "Impossible de modifier le statut du compte.");
    }
  };

  const executeUnbindDevice = async (id: string) => {
    const serverCfg = await unbindDeviceServer(id);
    if (serverCfg) {
      setLocalConfig(serverCfg);
      onUpdateConfig(serverCfg);
    } else {
      const updated = {
        ...localConfig,
        candidateAccessKeys: localConfig.candidateAccessKeys.map((k) =>
          k.id === id
            ? {
                ...k,
                boundDeviceId: undefined,
                boundDeviceName: undefined,
                boundAt: undefined,
                clearDeviceBinding: true,
              }
            : k
        ),
      };
      await persistConfig(updated);
    }
  };

  const handleUnbindDevice = (id: string, label: string) => {
    setConfirmAction({
      title: "Délier cet appareil ?",
      message: `Voulez-vous délier l'appareil pour "${label}" ? Le compte pourra se verrouiller sur le prochain appareil utilisé.`,
      confirmLabel: "Délier l'appareil",
      danger: false,
      onConfirm: () => executeUnbindDevice(id),
    });
  };

  const executeUnbindAllDevices = async () => {
    const serverCfg = await unbindAllDevicesServer();
    if (serverCfg) {
      setLocalConfig(serverCfg);
      onUpdateConfig(serverCfg);
    } else {
      const updated = {
        ...localConfig,
        candidateAccessKeys: localConfig.candidateAccessKeys.map((k) => ({
          ...k,
          boundDeviceId: undefined,
          boundDeviceName: undefined,
          boundAt: undefined,
          clearDeviceBinding: true,
        })),
      };
      await persistConfig(updated);
    }
  };

  const handleUnbindAllDevices = () => {
    setConfirmAction({
      title: "Délier tous les appareils ?",
      message: "Êtes-vous sûr de vouloir délier TOUS les comptes de leurs appareils actuels ? Chaque candidat pourra se reconnecter depuis son nouvel appareil.",
      confirmLabel: "Délier tout le monde",
      danger: false,
      onConfirm: executeUnbindAllDevices,
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="bg-[#1E3A8A] text-white p-5 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-white/10 rounded-xl border border-white/20">
              <ShieldCheck className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <h2 className="text-lg font-bold">Contrôle d'Accès & Sécurité Administrateur</h2>
              <p className="text-xs text-blue-200">Gérez les autorisations, codes PIN et horaires d'accès au simulateur</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-blue-200 hover:text-white hover:bg-white/10 rounded-lg transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-gray-800 text-sm">
          {!isAdminAuthenticated ? (
            /* Admin Authentication Barrier */
            <div className="p-8 text-center space-y-5 max-w-md mx-auto">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto text-blue-800">
                <Lock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-900">Authentification Administrateur Requise</h3>
                <p className="text-xs text-gray-500 mt-1">
                  Saisissez le PIN maître pour modifier les règles de contrôle et créer des accès candidats.
                </p>
              </div>

              {authError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-800 text-xs font-semibold flex items-center justify-center space-x-2">
                  <AlertTriangle className="w-4 h-4 text-red-600" />
                  <span>{authError}</span>
                </div>
              )}

              <form onSubmit={handleAdminAuthSubmit} className="space-y-4">
                <input
                  type="password"
                  value={adminAuthPIN}
                  onChange={(e) => setAdminAuthPIN(e.target.value)}
                  placeholder="Saisissez le Code PIN Maître"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl text-center text-lg font-mono font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  autoFocus
                />
                <button
                  type="submit"
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-sm transition"
                >
                  Déverrouiller le Panneau de Contrôle
                </button>
              </form>
            </div>
          ) : (
            /* Admin Panel Interface */
            <>
              {savedBanner && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center space-x-2 animate-bounce">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Modifications enregistrées avec succès !</span>
                </div>
              )}

              {authError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-800 text-xs font-semibold flex items-center space-x-2">
                  <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              {/* Instant Lock Button & Master Switch */}
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
                <div>
                  <span className="font-bold text-gray-900 block">Activation du Contrôle d'Accès</span>
                  <span className="text-xs text-gray-500">
                    Exige un code PIN ou une clé candidat pour accéder au simulateur.
                  </span>
                </div>

                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => {
                      onLockAppNow();
                      onClose();
                    }}
                    className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold shadow-sm flex items-center space-x-1.5 transition"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Verrouiller Maintenant</span>
                  </button>

                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={localConfig.isEnabled}
                      onChange={(e) =>
                        setLocalConfig((prev) => ({ ...prev, isEnabled: e.target.checked }))
                      }
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>

              {/* Passcodes Section */}
              <div className="space-y-4 border-t border-gray-100 pt-4">
                <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wider flex items-center space-x-1.5">
                  <KeyRound className="w-4 h-4 text-blue-600" />
                  <span>Codes PIN & Sécurité Maître</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      PIN Maître Administrateur :
                    </label>
                    <div className="relative">
                      <input
                        type={showPins ? "text" : "password"}
                        value={localConfig.masterPin}
                        onChange={(e) =>
                          setLocalConfig((prev) => ({ ...prev, masterPin: e.target.value }))
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-mono font-bold text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPins(!showPins)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPins ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-xs font-semibold text-gray-700">
                        Code Candidat Général :
                      </label>
                      <label className="flex items-center space-x-1 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={localConfig.allowGeneralPasscode ?? true}
                          onChange={(e) =>
                            setLocalConfig((prev) => ({
                              ...prev,
                              allowGeneralPasscode: e.target.checked,
                            }))
                          }
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 text-xs"
                        />
                        <span className="text-[10px] text-gray-500 font-medium">Autoriser</span>
                      </label>
                    </div>
                    <input
                      type="text"
                      disabled={localConfig.allowGeneralPasscode === false}
                      value={localConfig.candidatePasscode}
                      onChange={(e) =>
                        setLocalConfig((prev) => ({
                          ...prev,
                          candidatePasscode: e.target.value.toUpperCase(),
                        }))
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-mono font-bold text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:bg-gray-100 disabled:text-gray-400"
                    />
                  </div>
                </div>
              </div>

              {/* Time Restriction Schedule */}
              <div className="space-y-3 border-t border-gray-100 pt-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wider flex items-center space-x-1.5">
                    <Clock className="w-4 h-4 text-blue-600" />
                    <span>Plage Horaire d'Accès Autorisée</span>
                  </h3>

                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={localConfig.allowedTimeWindow.enabled}
                      onChange={(e) =>
                        setLocalConfig((prev) => ({
                          ...prev,
                          allowedTimeWindow: {
                            ...prev.allowedTimeWindow,
                            enabled: e.target.checked,
                          },
                        }))
                      }
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                {localConfig.allowedTimeWindow.enabled && (
                  <div className="p-3 bg-blue-50/50 border border-blue-100 rounded-xl grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-gray-600 font-medium mb-1">
                        Heure de Début :
                      </label>
                      <input
                        type="time"
                        value={localConfig.allowedTimeWindow.startTime}
                        onChange={(e) =>
                          setLocalConfig((prev) => ({
                            ...prev,
                            allowedTimeWindow: {
                              ...prev.allowedTimeWindow,
                              startTime: e.target.value,
                            },
                          }))
                        }
                        className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm font-bold text-gray-900"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 font-medium mb-1">
                        Heure de Fin :
                      </label>
                      <input
                        type="time"
                        value={localConfig.allowedTimeWindow.endTime}
                        onChange={(e) =>
                          setLocalConfig((prev) => ({
                            ...prev,
                            allowedTimeWindow: {
                              ...prev.allowedTimeWindow,
                              endTime: e.target.value,
                            },
                          }))
                        }
                        className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm font-bold text-gray-900"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Candidate Access Keys Manager */}
              <div className="space-y-3 border-t border-gray-100 pt-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wider flex items-center space-x-1.5">
                    <Users className="w-4 h-4 text-blue-600" />
                    <span>Gestion des Clés Candidats & Accès Utilisateurs</span>
                  </h3>
                  <div className="flex items-center space-x-2">
                    <span className="text-[11px] text-gray-500 font-medium">
                      {localConfig.candidateAccessKeys.length} code(s) actif(s)
                    </span>
                    {localConfig.candidateAccessKeys.some((k) => k.boundDeviceId) && (
                      <button
                        type="button"
                        onClick={handleUnbindAllDevices}
                        className="px-2 py-0.5 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 rounded text-[10px] font-semibold transition flex items-center space-x-1"
                        title="Délier tous les codes de leurs appareils enregistrés"
                      >
                        <Unlock className="w-3 h-3 text-slate-600" />
                        <span>Délier tous les appareils</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-blue-950 text-xs flex items-start space-x-2.5">
                  <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-blue-900">🔒 Règle de Verrouillage Appareil Unique Active :</span>
                    <span>
                      Tous les codes créés (existants et futurs) sont strictement utilisables sur <strong>un seul et unique appareil</strong>. Dès la 1ère connexion d'un candidat, son code est verrouillé sur son appareil (smartphone, PC ou tablette) et refusé sur tout autre équipement. En tant qu'administrateur, vous pouvez à tout moment délier un appareil ci-dessous.
                    </span>
                  </div>
                </div>

                {/* Add User Form */}
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-2.5">
                  <span className="font-bold text-gray-800 text-xs block">
                    ➕ Ajouter / Créer un nouvel utilisateur :
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={newKeyLabel}
                      onChange={(e) => setNewKeyLabel(e.target.value)}
                      placeholder="Nom complet (ex: Jean Dupont)"
                      className="px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs font-medium"
                    />
                    <input
                      type="text"
                      value={newUsername}
                      onChange={(e) => setNewUsername(e.target.value)}
                      placeholder="Identifiant / Login (ex: jdupont)"
                      className="px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs font-medium"
                    />
                    <div className="flex space-x-1">
                      <input
                        type="text"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Mot de passe"
                        className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs font-mono font-bold"
                      />
                      <button
                        type="button"
                        onClick={handleGenerateRandomCode}
                        className="px-2 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-xs font-semibold border border-gray-300 shrink-0"
                        title="Générer un mot de passe aléatoire"
                      >
                        🎲
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 border-t border-slate-200/60">
                    <label className="flex items-center space-x-2 text-xs font-semibold text-gray-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={newIsPremium}
                        onChange={(e) => setNewIsPremium(e.target.checked)}
                        className="w-4 h-4 text-rose-600 rounded focus:ring-rose-500"
                      />
                      <span>⭐ Accorder l'accès Examen Réel (Payant / Premium)</span>
                    </label>

                    <button
                      type="button"
                      onClick={handleAddKey}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold flex items-center justify-center space-x-1.5 shrink-0 shadow-sm transition active:scale-95"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Ajouter l'utilisateur</span>
                    </button>
                  </div>
                </div>

                {/* Active Users List */}
                <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                  {localConfig.candidateAccessKeys.length === 0 ? (
                    <div className="p-4 text-center text-xs text-gray-500 italic bg-gray-50 rounded-lg">
                      Aucun compte utilisateur configuré.
                    </div>
                  ) : (
                    [...localConfig.candidateAccessKeys].reverse().map((key) => (
                      <div
                        key={key.id}
                        className={`p-3.5 rounded-xl border text-xs transition space-y-2.5 ${
                          key.active !== false
                            ? "bg-white border-gray-200 shadow-xs"
                            : "bg-red-50/80 border-red-300 opacity-80"
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div>
                            <div className="flex items-center space-x-2">
                              <span className="font-bold text-gray-900 text-sm">{key.label}</span>
                              <span className="text-[11px] font-mono text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">
                                @{key.username || key.code}
                              </span>
                              {key.active === false ? (
                                <span className="text-[10px] bg-red-600 text-white font-extrabold px-2 py-0.5 rounded-full">
                                  DÉSACTIVÉ (ACCÈS BLOQUÉ)
                                </span>
                              ) : (
                                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded">
                                  Actif
                                </span>
                              )}
                            </div>

                            <div className="flex flex-wrap items-center gap-2 mt-1.5">
                              <span className="font-mono text-slate-800 bg-slate-100 px-2 py-0.5 rounded border border-slate-200 text-xs">
                                Mot de passe : <strong>{key.password || key.code}</strong>
                              </span>

                              {/* Premium Status Badge / Toggle */}
                              <button
                                type="button"
                                onClick={() => handleToggleKeyPremium(key.id)}
                                className={`px-2 py-0.5 rounded text-[10px] font-bold border transition ${
                                  key.isPremium
                                    ? "bg-amber-100 text-amber-900 border-amber-300 hover:bg-amber-200"
                                    : "bg-gray-100 text-gray-600 border-gray-300 hover:bg-gray-200"
                                }`}
                                title="Cliquer pour activer ou désactiver l'accès Examen Réel"
                              >
                                {key.isPremium ? "Examen Réel Actif (Désactiver)" : "Examen Réel Inactif (Activer)"}
                              </button>

                              {key.createdAt && (
                                <span className="text-[10px] text-gray-400">Créé le {key.createdAt}</span>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center space-x-2 shrink-0">
                            {/* Toggle Active / Inactive (Instant ban / deactivation) */}
                            <button
                              type="button"
                              onClick={() => handleToggleKeyActive(key.id)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition shadow-2xs ${
                                key.active !== false
                                  ? "bg-red-50 text-red-700 border border-red-300 hover:bg-red-100"
                                  : "bg-emerald-600 text-white hover:bg-emerald-700"
                              }`}
                              title={key.active !== false ? "Désactiver immédiatement cet utilisateur" : "Activer le compte"}
                            >
                              {key.active !== false ? "Désactiver" : "Activer"}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleRemoveKey(key.id)}
                              className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                              title="Supprimer définitivement cet utilisateur"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {/* Device Lock & Activity Row */}
                        <div className="pt-2 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                          {key.boundDeviceId ? (
                            <>
                              <div className="flex items-center space-x-1.5 text-blue-900 font-medium">
                                <Smartphone className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                                <span>
                                  🔒 Verrouillé sur : <strong className="font-semibold">{key.boundDeviceName || "1 appareil"}</strong>
                                  {key.boundAt && <span className="text-gray-500 font-normal"> (lié le {key.boundAt})</span>}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleUnbindDevice(key.id, key.label)}
                                className="px-2 py-0.5 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-300 rounded text-[10px] font-semibold transition flex items-center space-x-1"
                                title="Délier cet appareil pour permettre la connexion sur un nouvel appareil"
                              >
                                <Unlock className="w-3 h-3 text-amber-600" />
                                <span>Délier l'appareil</span>
                              </button>
                            </>
                          ) : (
                            <div className="flex items-center space-x-1.5 text-emerald-700 font-medium">
                              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                              <span>📱 Prêt (Non encore lié) — Se verrouillera sur le 1er appareil utilisé</span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Modal Footer */}
        {isAdminAuthenticated && (
          <div className="p-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
            <button
              onClick={() => {
                setLocalConfig(config);
              }}
              className="text-xs text-gray-500 hover:text-gray-700 font-semibold flex items-center space-x-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Annuler les modifications</span>
            </button>

            <button
              onClick={handleSave}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs shadow-sm flex items-center space-x-2 transition"
            >
              <Save className="w-4 h-4" />
              <span>ENREGISTRER LES RÈGLES</span>
            </button>
          </div>
        )}
      </div>

      {confirmAction && (
        <div className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 max-w-md w-full overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className={`${confirmAction.danger ? "bg-red-700" : "bg-[#1E3A8A]"} text-white p-4 flex items-center justify-between`}>
              <div className="flex items-center space-x-2">
                {confirmAction.danger ? <Trash2 className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
                <h3 className="font-bold text-sm">{confirmAction.title}</h3>
              </div>
              <button
                type="button"
                disabled={isConfirmingAction}
                onClick={() => setConfirmAction(null)}
                className="p-1 rounded-full hover:bg-white/20 text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-4 text-xs text-gray-800">
              <p className="leading-relaxed font-medium">{confirmAction.message}</p>
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  disabled={isConfirmingAction}
                  onClick={() => setConfirmAction(null)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl font-bold"
                >
                  Annuler
                </button>
                <button
                  type="button"
                  disabled={isConfirmingAction}
                  onClick={async () => {
                    setIsConfirmingAction(true);
                    try {
                      await confirmAction.onConfirm();
                    } finally {
                      setIsConfirmingAction(false);
                      setConfirmAction(null);
                    }
                  }}
                  className={`px-4 py-2 text-white rounded-xl font-bold disabled:opacity-50 ${
                    confirmAction.danger ? "bg-red-600 hover:bg-red-700" : "bg-blue-600 hover:bg-blue-700"
                  }`}
                >
                  {isConfirmingAction ? "En cours..." : confirmAction.confirmLabel}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
