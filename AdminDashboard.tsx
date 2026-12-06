import React, { useState, useEffect, useRef } from "react";
import { AccessControlConfig, PaymentRequest, RealExamPassCode } from "../types";
import {
  fetchAccessConfigServer,
  createCandidateServer,
  unbindDeviceServer,
  unbindAllDevicesServer,
  toggleCandidateActiveServer,
  toggleCandidatePremiumServer,
  deleteCandidateServer,
  approvePaymentServer,
  rejectPaymentServer,
  createExamPassCodeServer,
  toggleExamPassCodeServer,
  deleteExamPassCodeServer,
  subscribeToAccessEvents,
  getEmailNotificationStatusServer,
  sendTestPaymentEmailServer,
  EmailNotificationStatus,
  getSasPayHealthServer,
  listBackupsServer,
  createServerBackupServer,
  exportBackupBundleServer,
  restoreBackupBundleServer,
  SasPayHealthStatus,
  ServerBackupInfo,
} from "../utils/accessControlHelper";
import {
  Users,
  UserCheck,
  UserX,
  Award,
  Search,
  Plus,
  RefreshCw,
  Unlock,
  Trash2,
  Eye,
  EyeOff,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Sparkles,
  Smartphone,
  SlidersHorizontal,
  Wifi,
  Copy,
  Check,
  Radio,
  Lock,
  KeyRound,
  Shuffle,
  Power,
  BellRing,
  Ban,
  X,
  Mail,
  Download,
  Upload,
  HardDrive,
  Activity,
  AlertTriangle,
} from "lucide-react";

interface AdminDashboardProps {
  config: AccessControlConfig;
  onUpdateConfig: (newConfig: AccessControlConfig) => void;
  onOpenSettingsModal?: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  config,
  onUpdateConfig,
  onOpenSettingsModal,
}) => {
  const [localConfig, setLocalConfig] = useState<AccessControlConfig>(config);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterMode, setFilterMode] = useState<"all" | "active" | "inactive" | "premium" | "online">("all");
  const [showPasswords, setShowPasswords] = useState<Record<string, boolean>>({});
  const [showAllPasswords, setShowAllPasswords] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState<{ text: string; type: "success" | "error" } | null>(null);
  const [newCandidateAlert, setNewCandidateAlert] = useState<string | null>(null);
  const [newPaymentAlert, setNewPaymentAlert] = useState<PaymentRequest | null>(null);
  const [rejectModalTarget, setRejectModalTarget] = useState<{ req: PaymentRequest; reason: string } | null>(null);
  const [isRejectingPayment, setIsRejectingPayment] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState<{
    title: string;
    message: string;
    confirmLabel: string;
    danger?: boolean;
    onConfirm: () => Promise<void> | void;
  } | null>(null);
  const [isConfirmingAction, setIsConfirmingAction] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // New user form state
  const [newFullName, setNewFullName] = useState("");
  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newIsPremium, setNewIsPremium] = useState(false);

  // Real Exam Pass Code creation state
  const [passCodeInput, setPassCodeInput] = useState("");
  const [passLabelInput, setPassLabelInput] = useState("");
  const [passMaxUses, setPassMaxUses] = useState<number>(1);
  const [isCreatingPassCode, setIsCreatingPassCode] = useState(false);
  const [pendingActionIds, setPendingActionIds] = useState<Record<string, boolean>>({});
  const [emailStatus, setEmailStatus] = useState<EmailNotificationStatus | null>(null);
  const [isSendingTestEmail, setIsSendingTestEmail] = useState(false);
  const [saspayHealth, setSaspayHealth] = useState<SasPayHealthStatus | null>(null);
  const [isCheckingSasPay, setIsCheckingSasPay] = useState(false);
  const [backupsList, setBackupsList] = useState<ServerBackupInfo[]>([]);
  const [isBackupBusy, setIsBackupBusy] = useState(false);
  const restoreInputRef = useRef<HTMLInputElement | null>(null);

  const localConfigRef = useRef<AccessControlConfig>(config);
  const mutationSeqRef = useRef<number>(0);
  const inFlightMutationsRef = useRef<number>(0);

  const knownCandidateIdsRef = useRef<Set<string>>(
    new Set((config.candidateAccessKeys || []).map((k) => k?.id).filter(Boolean))
  );
  const knownPaymentIdsRef = useRef<Set<string>>(
    new Set((config.paymentRequests || []).map((p) => p?.id).filter(Boolean))
  );

  useEffect(() => {
    localConfigRef.current = localConfig;
  }, [localConfig]);

  useEffect(() => {
    if (inFlightMutationsRef.current > 0) return;
    if ((config.configVersion ?? 0) > (localConfigRef.current?.configVersion ?? 0)) {
      localConfigRef.current = config;
      setLocalConfig(config);
    }
  }, [config]);

  useEffect(() => {
    let active = true;
    getEmailNotificationStatusServer(config.masterPin).then((st) => {
      if (active && st) setEmailStatus(st);
    });
    getSasPayHealthServer(config.masterPin).then((sp) => {
      if (active && sp) setSaspayHealth(sp);
    });
    listBackupsServer(config.masterPin).then((list) => {
      if (active) setBackupsList(list);
    });
    return () => {
      active = false;
    };
  }, [config.masterPin]);

  const handleTestPaymentEmail = async () => {
    setIsSendingTestEmail(true);
    const res = await sendTestPaymentEmailServer(localConfig.masterPin);
    setIsSendingTestEmail(false);
    if (res.sent) {
      showNotification(
        res.message || `E-mail de test envoyé à ${res.recipientEmail || "mbohoufifen@gmail.com"}.`,
        "success"
      );
    } else {
      showNotification(res.error || "Impossible d'envoyer l'e-mail de test.", "error");
    }
    const fresh = await getEmailNotificationStatusServer(localConfig.masterPin);
    if (fresh) setEmailStatus(fresh);
  };

  const handleCheckSasPayHealth = async () => {
    setIsCheckingSasPay(true);
    const res = await getSasPayHealthServer(localConfig.masterPin);
    setIsCheckingSasPay(false);
    if (res) {
      setSaspayHealth(res);
      showNotification(
        res.authenticated
          ? `SasPay (${res.mode.toUpperCase()}) connecté et opérationnel.`
          : res.message,
        res.authenticated ? "success" : "error"
      );
    } else {
      showNotification("Impossible d'interroger le diagnostic SasPay.", "error");
    }
  };

  const handleCreateBackup = async () => {
    setIsBackupBusy(true);
    const res = await createServerBackupServer(localConfig.masterPin);
    setIsBackupBusy(false);
    if (res.success) {
      if (res.backups) setBackupsList(res.backups);
      showNotification("Sauvegarde instantanée enregistrée sur le serveur.");
    } else {
      showNotification(res.error || "Impossible de créer la sauvegarde.", "error");
    }
  };

  const handleExportBackup = async () => {
    setIsBackupBusy(true);
    const res = await exportBackupBundleServer(localConfig.masterPin);
    setIsBackupBusy(false);
    if (!res.success || !res.bundle) {
      showNotification(res.error || "Impossible d'exporter la sauvegarde.", "error");
      return;
    }
    try {
      const jsonStr = JSON.stringify(res.bundle, null, 2);
      const blob = new Blob([jsonStr], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = res.filename || `preptcf-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showNotification("Sauvegarde JSON complète téléchargée sur votre appareil.");
    } catch {
      showNotification("Erreur lors du téléchargement du fichier de sauvegarde.", "error");
    }
  };

  const handleRestoreFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    let parsed: any = null;
    try {
      const text = await file.text();
      parsed = JSON.parse(text);
    } catch {
      showNotification("Fichier JSON invalide ou corrompu.", "error");
      return;
    }

    const candidatesLen = Array.isArray(parsed?.accessControlConfig?.candidateAccessKeys)
      ? parsed.accessControlConfig.candidateAccessKeys.length
      : Array.isArray(parsed?.candidateAccessKeys)
      ? parsed.candidateAccessKeys.length
      : null;

    if (candidatesLen === null) {
      showNotification("Ce fichier ne correspond pas à une sauvegarde PrepTCF valide.", "error");
      return;
    }

    setConfirmDialog({
      title: "Restaurer une sauvegarde",
      message: `Vous êtes sur le point de restaurer la sauvegarde « ${file.name} » (${candidatesLen} candidat(s)). Une sauvegarde automatique de l'état actuel sera créée juste avant la restauration.`,
      confirmLabel: "Confirmer la restauration",
      danger: false,
      onConfirm: async () => {
        setIsBackupBusy(true);
        const res = await restoreBackupBundleServer(parsed, localConfig.masterPin);
        setIsBackupBusy(false);
        if (res.success && res.config) {
          localConfigRef.current = res.config;
          setLocalConfig(res.config);
          onUpdateConfig(res.config);
          if (res.backups) setBackupsList(res.backups);
          showNotification(res.message || "Sauvegarde restaurée avec succès.");
        } else {
          showNotification(res.error || "Échec de la restauration.", "error");
        }
      },
    });
  };

  // INSTANT REAL-TIME SSE + FALLBACK SYNC
  useEffect(() => {
    let isMounted = true;

    const applyLatest = (latest: AccessControlConfig, expectedMutationSeq?: number) => {
      if (!isMounted) return;
      if (inFlightMutationsRef.current > 0) return;
      if (expectedMutationSeq !== undefined && expectedMutationSeq !== mutationSeqRef.current) {
        return;
      }
      const currentVersion = localConfigRef.current?.configVersion ?? 0;
      const incomingVersion = latest.configVersion ?? 0;
      if (incomingVersion > 0 && currentVersion > 0 && incomingVersion < currentVersion) {
        return;
      }

      const currentKeys = latest.candidateAccessKeys || [];
      const newlyAdded = currentKeys.filter((k) => k?.id && !knownCandidateIdsRef.current.has(k.id));
      if (newlyAdded.length > 0 && knownCandidateIdsRef.current.size > 0) {
        const newest = newlyAdded[newlyAdded.length - 1];
        const name = newest?.label || newest?.username || "Nouveau candidat";
        setNewCandidateAlert(`🎉 Nouvel inscrit détecté en direct : ${name} (@${newest?.username || newest?.code}) !`);
        setTimeout(() => setNewCandidateAlert(null), 8000);
      }
      knownCandidateIdsRef.current = new Set(currentKeys.map((k) => k?.id).filter(Boolean));

      const currentPayments = latest.paymentRequests || [];
      const newlySubmittedPay = currentPayments.find(
        (p) => p?.id && !knownPaymentIdsRef.current.has(p.id) && p.status === "pending"
      );
      if (newlySubmittedPay && knownPaymentIdsRef.current.size > 0) {
        setNewPaymentAlert(newlySubmittedPay);
      }
      knownPaymentIdsRef.current = new Set(currentPayments.map((p) => p?.id).filter(Boolean));

      localConfigRef.current = latest;
      setLocalConfig(latest);
      onUpdateConfig(latest);
    };

    const unsubscribe = subscribeToAccessEvents({
      onConfigUpdated: (latest) => applyLatest(latest),
      onPaymentSubmitted: (payment) => {
        if (!isMounted || !payment?.id) return;
        knownPaymentIdsRef.current.add(payment.id);
        setNewPaymentAlert(payment);
      },
    });

    const poll = async () => {
      const seqAtStart = mutationSeqRef.current;
      try {
        const latest = await fetchAccessConfigServer();
        applyLatest(latest, seqAtStart);
      } catch (e) {
        // silent polling catch
      }
    };

    poll();
    const timer = setInterval(poll, 5000);
    return () => {
      isMounted = false;
      unsubscribe();
      clearInterval(timer);
    };
  }, []);

  const showNotification = (text: string, type: "success" | "error" = "success") => {
    setFeedbackMsg({ text, type });
    setTimeout(() => setFeedbackMsg(null), 3500);
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(id);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleManualRefresh = async () => {
    setIsRefreshing(true);
    try {
      const latest = await fetchAccessConfigServer();
      setLocalConfig(latest);
      onUpdateConfig(latest);
      knownCandidateIdsRef.current = new Set((latest.candidateAccessKeys || []).map((k) => k?.id).filter(Boolean));
      showNotification("Liste des candidats actualisée en direct avec succès.");
    } catch (err) {
      showNotification("Erreur lors de l'actualisation des données.", "error");
    } finally {
      setIsRefreshing(false);
    }
  };

  const setActionPending = (key: string, pending: boolean) => {
    if (pending) {
      inFlightMutationsRef.current += 1;
    } else {
      inFlightMutationsRef.current = Math.max(0, inFlightMutationsRef.current - 1);
    }
    setPendingActionIds((prev) => {
      if (pending) return { ...prev, [key]: true };
      const copy = { ...prev };
      delete copy[key];
      return copy;
    });
  };

  // Toggle user active status (deactivates / reactivates candidate in real-time)
  const handleToggleActive = async (id: string) => {
    const prevConfig = localConfigRef.current;
    const candidate = prevConfig.candidateAccessKeys.find((k) => k.id === id);
    if (!candidate || pendingActionIds[`active-${id}`]) return;
    const newActiveState = candidate.active === false;

    mutationSeqRef.current += 1;
    setActionPending(`active-${id}`, true);

    // Optimistic UI update
    const updatedKeys = prevConfig.candidateAccessKeys.map((k) =>
      k.id === id ? { ...k, active: newActiveState } : k
    );
    const updatedConfig = { ...prevConfig, candidateAccessKeys: updatedKeys };
    localConfigRef.current = updatedConfig;
    setLocalConfig(updatedConfig);
    onUpdateConfig(updatedConfig);

    const serverRes = await toggleCandidateActiveServer(id, newActiveState);
    setActionPending(`active-${id}`, false);

    if (serverRes.success && serverRes.config) {
      localConfigRef.current = serverRes.config;
      setLocalConfig(serverRes.config);
      onUpdateConfig(serverRes.config);
      showNotification(
        newActiveState
          ? `Le compte de ${candidate.label} a été activé.`
          : `Le compte de ${candidate.label} a été désactivé. L'accès lui est immédiatement coupé.`
      );
    } else {
      localConfigRef.current = prevConfig;
      setLocalConfig(prevConfig);
      onUpdateConfig(prevConfig);
      showNotification(
        serverRes.error || `Impossible de modifier le statut de ${candidate.label}.`,
        "error"
      );
    }
  };

  // Toggle paid real exam mode
  const handleTogglePremium = async (id: string) => {
    const prevConfig = localConfigRef.current;
    const candidate = prevConfig.candidateAccessKeys.find((k) => k.id === id);
    if (!candidate || pendingActionIds[`premium-${id}`]) return;
    const newPremiumState = !candidate.isPremium;

    mutationSeqRef.current += 1;
    setActionPending(`premium-${id}`, true);

    // Optimistic UI update
    const updatedKeys = prevConfig.candidateAccessKeys.map((k) =>
      k.id === id ? { ...k, isPremium: newPremiumState } : k
    );
    const updatedConfig = { ...prevConfig, candidateAccessKeys: updatedKeys };
    localConfigRef.current = updatedConfig;
    setLocalConfig(updatedConfig);
    onUpdateConfig(updatedConfig);

    const serverRes = await toggleCandidatePremiumServer(id, newPremiumState);
    setActionPending(`premium-${id}`, false);

    if (serverRes.success && serverRes.config) {
      localConfigRef.current = serverRes.config;
      setLocalConfig(serverRes.config);
      onUpdateConfig(serverRes.config);
      showNotification(
        newPremiumState
          ? `Accès Examen Réel activé instantanément pour ${candidate.label} !`
          : `Accès Examen Réel désactivé immédiatement pour ${candidate.label}.`
      );
    } else {
      localConfigRef.current = prevConfig;
      setLocalConfig(prevConfig);
      onUpdateConfig(prevConfig);
      showNotification(
        serverRes.error || `Impossible de modifier l'accès Examen Réel pour ${candidate.label}.`,
        "error"
      );
    }
  };

  // Real Exam Pass Code Handlers
  const [lastCreatedPassCode, setLastCreatedPassCode] = useState<string | null>(null);

  const handleCreatePassCode = async (e?: React.FormEvent, autoGenerate = false, explicitCode?: string) => {
    if (e) e.preventDefault();
    mutationSeqRef.current += 1;
    inFlightMutationsRef.current += 1;
    setIsCreatingPassCode(true);
    const chosenCode = explicitCode || passCodeInput.trim() || undefined;
    const res = await createExamPassCodeServer({
      code: autoGenerate && !chosenCode ? undefined : chosenCode,
      label: passLabelInput.trim() || "Pass Examen Réel",
      durationDays: 30,
      maxUses: passMaxUses,
    });
    inFlightMutationsRef.current = Math.max(0, inFlightMutationsRef.current - 1);
    setIsCreatingPassCode(false);

    if (res.success && res.config) {
      localConfigRef.current = res.config;
      setLocalConfig(res.config);
      onUpdateConfig(res.config);
      setPassCodeInput("");
      setPassLabelInput("");
      if (res.passCode?.code) {
        setLastCreatedPassCode(res.passCode.code);
      }
      showNotification(`Code pass « ${res.passCode?.code} » créé et activé avec succès !`);
    } else {
      showNotification(res.error || "Erreur lors de la création du code pass.", "error");
    }
  };

  const handleGeneratePassCode = async () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const seg = (len: number) =>
      Array.from({ length: len }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
    const generated = `TCF-${seg(4)}-${seg(4)}`;
    await handleCreatePassCode(undefined, false, generated);
  };

  const handleTogglePassCode = async (passItem: RealExamPassCode) => {
    if (pendingActionIds[`pass-${passItem.id}`]) return;
    const prevConfig = localConfigRef.current;
    const nextActive = passItem.active === false;

    mutationSeqRef.current += 1;
    setActionPending(`pass-${passItem.id}`, true);

    const updatedPassCodes = (prevConfig.realExamPassCodes || []).map((pc) =>
      pc.id === passItem.id ? { ...pc, active: nextActive } : pc
    );
    const optimisticConfig = { ...prevConfig, realExamPassCodes: updatedPassCodes };
    localConfigRef.current = optimisticConfig;
    setLocalConfig(optimisticConfig);
    onUpdateConfig(optimisticConfig);

    const res = await toggleExamPassCodeServer(passItem.id, nextActive);
    setActionPending(`pass-${passItem.id}`, false);

    if (res.success && res.config) {
      localConfigRef.current = res.config;
      setLocalConfig(res.config);
      onUpdateConfig(res.config);
      showNotification(
        nextActive
          ? `Le code pass ${passItem.code} est maintenant actif.`
          : `Le code pass ${passItem.code} a été désactivé.`
      );
    } else {
      localConfigRef.current = prevConfig;
      setLocalConfig(prevConfig);
      onUpdateConfig(prevConfig);
      showNotification(res.error || "Erreur lors de la modification du code pass.", "error");
    }
  };

  const executeDeletePassCode = async (passItem: RealExamPassCode) => {
    if (pendingActionIds[`pass-del-${passItem.id}`]) return;

    const prevConfig = localConfigRef.current;
    mutationSeqRef.current += 1;
    setActionPending(`pass-del-${passItem.id}`, true);

    const res = await deleteExamPassCodeServer(passItem.id);
    setActionPending(`pass-del-${passItem.id}`, false);

    if (res.success && res.config) {
      localConfigRef.current = res.config;
      setLocalConfig(res.config);
      onUpdateConfig(res.config);
      showNotification(`Code pass ${passItem.code} supprimé.`);
    } else {
      localConfigRef.current = prevConfig;
      setLocalConfig(prevConfig);
      onUpdateConfig(prevConfig);
      showNotification(res.error || "Erreur lors de la suppression du code pass.", "error");
    }
  };

  const handleDeletePassCode = (passItem: RealExamPassCode) => {
    if (pendingActionIds[`pass-del-${passItem.id}`]) return;
    setConfirmDialog({
      title: "Supprimer ce code pass ?",
      message: `Voulez-vous supprimer définitivement le code pass « ${passItem.code} » ?`,
      confirmLabel: "Supprimer le code pass",
      danger: true,
      onConfirm: () => executeDeletePassCode(passItem),
    });
  };

  // Unbind candidate device
  const handleUnbindDevice = async (id: string) => {
    const candidate = localConfigRef.current.candidateAccessKeys.find((k) => k.id === id);
    if (!candidate) return;

    mutationSeqRef.current += 1;
    inFlightMutationsRef.current += 1;
    try {
      const res = await unbindDeviceServer(id);
      if (res) {
        localConfigRef.current = res;
        setLocalConfig(res);
        onUpdateConfig(res);
        showNotification(`L'appareil de ${candidate.label} a été délié. Il peut se connecter depuis un nouvel appareil.`);
      } else {
        showNotification("Erreur lors de la déliaison de l'appareil.", "error");
      }
    } catch (err) {
      showNotification("Erreur lors de la déliaison de l'appareil.", "error");
    } finally {
      inFlightMutationsRef.current = Math.max(0, inFlightMutationsRef.current - 1);
    }
  };

  // Unbind all devices
  const executeUnbindAll = async () => {
    mutationSeqRef.current += 1;
    inFlightMutationsRef.current += 1;
    try {
      const res = await unbindAllDevicesServer();
      if (res) {
        localConfigRef.current = res;
        setLocalConfig(res);
        onUpdateConfig(res);
        showNotification("Tous les appareils ont été déliés avec succès.");
      } else {
        showNotification("Erreur lors de la déliaison générale.", "error");
      }
    } catch (e) {
      showNotification("Erreur lors de la déliaison générale.", "error");
    } finally {
      inFlightMutationsRef.current = Math.max(0, inFlightMutationsRef.current - 1);
    }
  };

  const handleUnbindAll = () => {
    setConfirmDialog({
      title: "Délier tous les appareils ?",
      message: "Voulez-vous délier les appareils de TOUS les candidats ? Ils pourront se reconnecter librement.",
      confirmLabel: "Délier tout le monde",
      danger: false,
      onConfirm: executeUnbindAll,
    });
  };

  // Delete candidate permanently
  const executeDeleteCandidate = async (id: string) => {
    const prevConfig = localConfigRef.current;
    const candidate = prevConfig.candidateAccessKeys.find((k) => k.id === id);
    if (!candidate || pendingActionIds[`del-${id}`]) return;

    mutationSeqRef.current += 1;
    setActionPending(`del-${id}`, true);

    const updatedKeys = prevConfig.candidateAccessKeys.filter((k) => k.id !== id);
    const updatedConfig = { ...prevConfig, candidateAccessKeys: updatedKeys };
    localConfigRef.current = updatedConfig;
    setLocalConfig(updatedConfig);
    onUpdateConfig(updatedConfig);

    const serverRes = await deleteCandidateServer(id);
    setActionPending(`del-${id}`, false);

    if (serverRes.success && serverRes.config) {
      localConfigRef.current = serverRes.config;
      setLocalConfig(serverRes.config);
      onUpdateConfig(serverRes.config);
      showNotification(`Le compte de ${candidate.label} a été définitivement supprimé.`);
    } else {
      localConfigRef.current = prevConfig;
      setLocalConfig(prevConfig);
      onUpdateConfig(prevConfig);
      showNotification(serverRes.error || `Impossible de supprimer le compte de ${candidate.label}.`, "error");
    }
  };

  const handleDeleteCandidate = (id: string) => {
    const candidate = localConfigRef.current.candidateAccessKeys.find((k) => k.id === id);
    if (!candidate || pendingActionIds[`del-${id}`]) return;
    setConfirmDialog({
      title: "Supprimer cet utilisateur ?",
      message: `Confirmez-vous la suppression DÉFINITIVE du compte de ${candidate.label} (@${candidate.username || candidate.code}) ? Cette action révoque immédiatement sa session et le supprime de la base.`,
      confirmLabel: "Supprimer définitivement",
      danger: true,
      onConfirm: () => executeDeleteCandidate(id),
    });
  };

  // Add new candidate manually (atomic server endpoint)
  const handleCreateCandidate = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = newFullName.trim();
    const rawUser = newUsername.trim() || cleanName.toLowerCase().replace(/\s+/g, "");
    const cleanUser = rawUser.toLowerCase().replace(/\s+/g, "");
    const cleanPass = newPassword.trim() || "password123";

    if (!cleanName) {
      showNotification("Veuillez saisir le nom complet du candidat.", "error");
      return;
    }

    mutationSeqRef.current += 1;
    inFlightMutationsRef.current += 1;
    try {
      const res = await createCandidateServer({
        fullName: cleanName,
        username: cleanUser,
        password: cleanPass,
        isPremium: newIsPremium,
      });

      if (res.success && res.config) {
        localConfigRef.current = res.config;
        setLocalConfig(res.config);
        onUpdateConfig(res.config);
        setNewFullName("");
        setNewUsername("");
        setNewPassword("");
        setNewIsPremium(false);
        showNotification(`Le compte de ${cleanName} a été créé avec succès.`);
      } else {
        showNotification(res.error || "Impossible de créer le compte candidat.", "error");
      }
    } finally {
      inFlightMutationsRef.current = Math.max(0, inFlightMutationsRef.current - 1);
    }
  };

  // Payment approval / rejection handlers
  const handleApprovePayment = async (requestId: string) => {
    mutationSeqRef.current += 1;
    inFlightMutationsRef.current += 1;
    try {
      const res = await approvePaymentServer(requestId);
      if (res.success && res.config) {
        localConfigRef.current = res.config;
        setLocalConfig(res.config);
        onUpdateConfig(res.config);
        showNotification(res.message || "Paiement validé avec succès ! Accès 1 mois débloqué.");
      } else {
        showNotification(res.error || "Erreur lors de la validation du paiement.", "error");
      }
    } catch (e) {
      showNotification("Erreur réseau lors de la validation.", "error");
    } finally {
      inFlightMutationsRef.current = Math.max(0, inFlightMutationsRef.current - 1);
    }
  };

  const handleOpenRejectModal = (req: PaymentRequest) => {
    setRejectModalTarget({
      req,
      reason: "Paiement non reçu ou référence introuvable. L'accès à l'Examen Réel a été coupé.",
    });
  };

  const handleConfirmRejectPayment = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!rejectModalTarget) return;
    const { req, reason } = rejectModalTarget;

    mutationSeqRef.current += 1;
    inFlightMutationsRef.current += 1;
    setIsRejectingPayment(true);
    try {
      const res = await rejectPaymentServer(req.id, reason.trim());
      if (res.success && res.config) {
        localConfigRef.current = res.config;
        setLocalConfig(res.config);
        onUpdateConfig(res.config);
        setNewPaymentAlert((prev) => (prev?.id === req.id ? null : prev));
        setRejectModalTarget(null);
        showNotification(
          res.message ||
            `Paiement rejeté et accès Examen Réel immédiatement coupé pour ${req.candidateLabel || req.username}.`
        );
      } else {
        showNotification(res.error || "Erreur lors du rejet du paiement.", "error");
      }
    } catch (err) {
      showNotification("Erreur lors du rejet du paiement.", "error");
    } finally {
      setIsRejectingPayment(false);
      inFlightMutationsRef.current = Math.max(0, inFlightMutationsRef.current - 1);
    }
  };

  // Metric Computations
  const totalCandidates = localConfig.candidateAccessKeys.length;
  const activeCount = localConfig.candidateAccessKeys.filter((k) => k.active !== false).length;
  const deactivatedCount = localConfig.candidateAccessKeys.filter((k) => k.active === false).length;
  const premiumCount = localConfig.candidateAccessKeys.filter((k) => k.isPremium).length;
  const onlineCount = localConfig.candidateAccessKeys.filter((k) => k.isOnline).length;

  const paymentRequests = localConfig.paymentRequests || [];
  const pendingPayments = paymentRequests.filter((p) => p.status === "pending");

  const filteredCandidates = [...localConfig.candidateAccessKeys]
    .reverse()
    .filter((k) => {
      if (!k) return false;
      const matchSearch =
        (k.label && k.label.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (k.username && k.username.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (k.code && String(k.code).toUpperCase().includes(searchTerm.toUpperCase()));

      if (!matchSearch) return false;

      if (filterMode === "active") return k.active !== false;
      if (filterMode === "inactive") return k.active === false;
      if (filterMode === "premium") return !!k.isPremium;
      if (filterMode === "online") return !!k.isOnline;
      return true;
    });

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-[#1E3A8A] via-blue-900 to-indigo-950 text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-blue-800/60 relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="p-2 bg-amber-400 text-blue-950 rounded-xl font-bold shadow-md">
                <ShieldCheck className="w-6 h-6" />
              </span>
              <span className="text-xs font-black tracking-widest uppercase bg-blue-500/30 text-blue-200 px-2.5 py-1 rounded-md border border-blue-400/30">
                Espace Superviseur & Administration
              </span>
              <span className="flex items-center space-x-1.5 text-[11px] font-bold bg-emerald-500/20 text-emerald-300 px-3 py-0.5 rounded-full border border-emerald-400/30">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>Synchronisation Temps Réel</span>
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-serif text-white">
              Gestion Immédiate des Candidats & Inscrits
            </h1>
            <p className="text-sm text-blue-200/90 mt-1 max-w-2xl">
              Tous les nouveaux utilisateurs enregistrés apparaissent <strong>instantanément</strong> avec leurs identifiants, mots de passe, appareils et statut de connexion.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={handleManualRefresh}
              disabled={isRefreshing}
              className="px-4 py-2.5 bg-blue-600/80 hover:bg-blue-600 text-white rounded-xl text-xs font-bold transition flex items-center space-x-2 border border-blue-400/40 shadow-sm disabled:opacity-50"
              title="Forcer la relecture immédiate de la liste sur le serveur"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? "animate-spin" : ""}`} />
              <span>Actualiser maintenant</span>
            </button>

            {onOpenSettingsModal && (
              <button
                onClick={onOpenSettingsModal}
                className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold transition flex items-center space-x-2 border border-white/20"
                title="Modifier les codes maîtres, plages horaires et règles de verrouillage"
              >
                <SlidersHorizontal className="w-4 h-4 text-amber-300" />
                <span>Paramètres Sécurité</span>
              </button>
            )}
          </div>
        </div>

        {/* Ambient subtle glow */}
        <div className="absolute right-0 bottom-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Instant New Payment Declaration Alert Banner */}
      {newPaymentAlert && (
        <div className="p-4 bg-gradient-to-r from-orange-50 via-amber-50 to-red-50 border-2 border-orange-400 rounded-2xl text-orange-950 text-xs sm:text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg animate-in slide-in-from-top-4 duration-300">
          <div className="flex items-start space-x-3">
            <span className="p-2 bg-orange-600 text-white rounded-xl shrink-0 animate-pulse">
              <BellRing className="w-5 h-5" />
            </span>
            <div className="space-y-0.5">
              <div className="font-black text-orange-950">
                💳 Nouvelle déclaration de paiement reçue en direct !
              </div>
              <div className="text-xs text-gray-800">
                <strong>{newPaymentAlert.candidateLabel || newPaymentAlert.senderName}</strong> (@{newPaymentAlert.username}) •{" "}
                <span className="font-bold uppercase text-[10px] bg-white px-1.5 py-0.5 rounded border border-orange-200">
                  {newPaymentAlert.paymentMethod === "mtn_momo"
                    ? "MTN MoMo"
                    : newPaymentAlert.paymentMethod === "orange_money"
                    ? "Orange Money"
                    : newPaymentAlert.paymentMethod === "bank_transfer"
                    ? "Virement Afriland"
                    : newPaymentAlert.paymentMethod === "interac"
                    ? "Interac"
                    : "Carte"}
                </span>{" "}
                • <strong className="text-orange-700">{newPaymentAlert.amount}</strong> • Réf :{" "}
                <span className="font-mono font-bold bg-white px-1.5 py-0.5 rounded border border-orange-200">
                  {newPaymentAlert.transactionReference}
                </span>
                {newPaymentAlert.senderPhone ? ` • Tél : ${newPaymentAlert.senderPhone}` : ""}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                handleApprovePayment(newPaymentAlert.id);
                setNewPaymentAlert(null);
              }}
              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-extrabold transition"
            >
              Confirmer reçu
            </button>
            <button
              type="button"
              onClick={() => handleOpenRejectModal(newPaymentAlert)}
              className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-extrabold transition flex items-center space-x-1"
            >
              <Ban className="w-3.5 h-3.5" />
              <span>Rejeter &amp; Couper</span>
            </button>
            <button
              type="button"
              onClick={() => setNewPaymentAlert(null)}
              className="p-1.5 text-gray-500 hover:text-gray-800 rounded-lg"
              aria-label="Fermer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Instant New Candidate Alert Banner */}
      {newCandidateAlert && (
        <div className="p-4 bg-gradient-to-r from-emerald-50 to-teal-50 border-2 border-emerald-400 rounded-2xl text-emerald-950 font-bold text-sm flex items-center justify-between shadow-lg animate-in slide-in-from-top-4 duration-300">
          <div className="flex items-center space-x-3">
            <span className="w-3 h-3 bg-emerald-500 rounded-full animate-ping" />
            <span>{newCandidateAlert}</span>
          </div>
          <button
            onClick={() => setNewCandidateAlert(null)}
            className="text-xs px-2.5 py-1 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-semibold"
          >
            Fermer
          </button>
        </div>
      )}

      {/* Floating feedback alert */}
      {feedbackMsg && (
        <div
          className={`p-3.5 rounded-xl border text-xs font-bold flex items-center space-x-2 shadow-md animate-in slide-in-from-top-2 duration-200 ${
            feedbackMsg.type === "success"
              ? "bg-emerald-50 text-emerald-900 border-emerald-300"
              : "bg-red-50 text-red-900 border-red-300"
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{feedbackMsg.text}</span>
        </div>
      )}

      {/* Overview KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4">
        <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs flex items-center space-x-3.5">
          <div className="p-3 bg-blue-50 text-blue-700 rounded-xl">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-gray-900">{totalCandidates}</div>
            <div className="text-xs font-semibold text-gray-500">Candidats Inscrits</div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs flex items-center space-x-3.5">
          <div className="p-3 bg-emerald-50 text-emerald-700 rounded-xl">
            <Wifi className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-emerald-700">{onlineCount}</div>
            <div className="text-xs font-semibold text-gray-500">En Ligne Direct</div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs flex items-center space-x-3.5">
          <div className="p-3 bg-teal-50 text-teal-700 rounded-xl">
            <UserCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-teal-800">{activeCount}</div>
            <div className="text-xs font-semibold text-gray-500">Comptes Actifs</div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs flex items-center space-x-3.5">
          <div className="p-3 bg-red-50 text-red-600 rounded-xl">
            <UserX className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-red-600">{deactivatedCount}</div>
            <div className="text-xs font-semibold text-gray-500">Comptes Bloqués</div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs flex items-center space-x-3.5">
          <div className="p-3 bg-amber-50 text-amber-700 rounded-xl">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-amber-800">{premiumCount}</div>
            <div className="text-xs font-semibold text-gray-500">Pass Examen Réel</div>
          </div>
        </div>
      </div>

      {/* Orange Money & Bank Transfers Payment Validation Panel */}
      <div className="bg-white rounded-2xl p-5 border border-orange-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-orange-100">
          <div>
            <div className="flex items-center space-x-2">
              <span className="p-2 bg-orange-100 text-orange-800 rounded-xl font-bold">
                <Smartphone className="w-5 h-5 text-orange-600" />
              </span>
              <div>
                <div className="flex items-center space-x-2">
                  <h2 className="text-base font-bold text-gray-900 font-serif">
                    Paiements Orange Money (+237 6 94 37 41 87), MTN MoMo (+237 6 73 72 81 55) &amp; Virements
                  </h2>
                  {pendingPayments.length > 0 ? (
                    <span className="px-2.5 py-0.5 bg-orange-600 text-white text-xs font-black rounded-full animate-pulse">
                      {pendingPayments.length} en attente
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs font-semibold rounded-full">
                      À jour
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-0.5">
                  Bénéficiaire officiel : <strong>MEFIRE MOUHAMMED NOURDINE</strong> (Orange Money &amp; MTN MoMo) • Virement Afriland : <strong>MOUCHILI MBOHOU MOUSTAPHA</strong> • Tarif : <strong>14 500 FCFA (Pass 1 mois)</strong>
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleTestPaymentEmail}
              disabled={isSendingTestEmail}
              className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition flex items-center space-x-1.5 shadow-2xs disabled:opacity-60"
              title="Envoyer un e-mail de test vers mbohoufifen@gmail.com"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{isSendingTestEmail ? "Envoi test..." : "Tester alerte e-mail"}</span>
            </button>
          </div>
        </div>

        {/* Email notification status banner */}
        <div
          className={`p-3 rounded-xl border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
            emailStatus?.configured
              ? "bg-emerald-50/70 border-emerald-200 text-emerald-950"
              : "bg-amber-50/80 border-amber-200 text-amber-950"
          }`}
        >
          <div className="flex items-start space-x-2">
            <Mail className={`w-4 h-4 shrink-0 mt-0.5 ${emailStatus?.configured ? "text-emerald-600" : "text-amber-600"}`} />
            <div>
              <span className="font-bold">
                Notifications par e-mail vers{" "}
                <span className="font-mono">{emailStatus?.recipientEmail || "mbohoufifen@gmail.com"}</span> :{" "}
              </span>
              {emailStatus?.configured ? (
                <span className="font-semibold text-emerald-800">
                  Actives ({emailStatus.provider === "smtp" ? "SMTP Gmail" : "Resend API"}) — envoi automatique à chaque paiement.
                </span>
              ) : (
                <span className="text-amber-900">
                  Service en attente d'activation : ajoutez le secret <code className="font-mono bg-white px-1 py-0.5 rounded border border-amber-200">SMTP_PASS</code> (mot de passe d'application Gmail) ou <code className="font-mono bg-white px-1 py-0.5 rounded border border-amber-200">RESEND_API_KEY</code> dans les paramètres Secrets du projet.
                </span>
              )}
            </div>
          </div>
        </div>

        {paymentRequests.length === 0 ? (
          <div className="p-6 text-center text-xs text-gray-500 bg-gray-50 rounded-xl border border-gray-100">
            Aucune déclaration de paiement soumise pour l'instant. Les déclarations Orange Money, MTN MoMo et bancaires des candidats s'afficheront ici en direct dès soumission.
          </div>
        ) : (
          <div className="space-y-2.5">
            {paymentRequests.slice(0, 15).map((req) => {
              const isPending = req.status === "pending";
              const isApproved = req.status === "approved";
              const cleanPhone = req.senderPhone ? req.senderPhone.replace(/[^0-9]/g, "") : "";
              const waLink = cleanPhone ? `https://wa.me/${cleanPhone.startsWith("237") ? cleanPhone : "237" + cleanPhone}` : null;

              return (
                <div
                  key={req.id}
                  className={`p-3.5 rounded-xl border transition flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs ${
                    isPending
                      ? "bg-orange-50/80 border-orange-300 ring-1 ring-orange-200"
                      : isApproved
                      ? "bg-emerald-50/40 border-emerald-200"
                      : "bg-gray-50 border-gray-200 opacity-70"
                  }`}
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono font-bold text-[11px] text-gray-800 bg-white px-2 py-0.5 rounded border border-gray-200">
                        {req.id}
                      </span>
                      <span className="font-bold text-gray-900 text-sm">
                        {req.candidateLabel || req.username} (@{req.username})
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                          isPending
                            ? "bg-amber-500 text-white animate-pulse"
                            : isApproved
                            ? "bg-emerald-600 text-white"
                            : "bg-red-600 text-white"
                        }`}
                      >
                        {isPending ? "🟢 Accès actif (À vérifier)" : isApproved ? "🟢 Confirmé (1 Mois)" : "🔴 Rejeté / Coupé"}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                          req.paymentMethod === "mtn_momo"
                            ? "bg-yellow-200 text-yellow-950"
                            : req.paymentMethod === "orange_money"
                            ? "bg-orange-200 text-orange-950"
                            : req.paymentMethod === "bank_transfer"
                            ? "bg-blue-100 text-blue-900"
                            : req.paymentMethod === "interac"
                            ? "bg-amber-100 text-amber-900"
                            : "bg-emerald-100 text-emerald-900"
                        }`}
                      >
                        {req.paymentMethod === "mtn_momo"
                          ? "MTN MoMo"
                          : req.paymentMethod === "orange_money"
                          ? "Orange Money"
                          : req.paymentMethod === "bank_transfer"
                          ? "Afriland Bank"
                          : req.paymentMethod === "interac"
                          ? "Interac"
                          : "Carte"}
                      </span>
                      <span className="text-[11px] font-black text-orange-700 bg-orange-100 px-2 py-0.5 rounded">
                        {req.amount}
                      </span>
                      {req.provider === "saspay" && (
                        <span className="text-[10px] font-extrabold text-indigo-800 bg-indigo-100 px-2 py-0.5 rounded border border-indigo-200">
                          SasPay Auto
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-gray-600 text-[11px]">
                      <span>
                        <strong>Expéditeur :</strong> {req.senderName}
                      </span>
                      {req.senderPhone && (
                        <span>
                          <strong>{req.paymentMethod === "mtn_momo" ? "Tél. MTN MoMo :" : "Tél. Orange :"}</strong>{" "}
                          <span className="font-mono text-gray-900 font-bold">{req.senderPhone}</span>
                        </span>
                      )}
                      <span>
                        <strong>Réf. SMS :</strong> <span className="font-mono text-blue-900 font-black bg-blue-50 px-1.5 py-0.5 rounded border border-blue-200">{req.transactionReference}</span>
                      </span>
                      <span className="text-gray-400">
                        {req.createdAt}
                      </span>
                      {req.emailNotified === true && (
                        <span className="inline-flex items-center space-x-1 px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                          <Mail className="w-3 h-3" />
                          <span>Mail envoyé</span>
                        </span>
                      )}
                      {req.emailNotified === false && req.emailError && (
                        <span
                          className="inline-flex items-center space-x-1 px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 font-semibold text-[10px]"
                          title={req.emailError}
                        >
                          <Mail className="w-3 h-3" />
                          <span>Mail non envoyé</span>
                        </span>
                      )}
                    </div>

                    {req.rejectionReason && (
                      <div className="text-[11px] text-red-700 font-semibold">
                        Motif du rejet : {req.rejectionReason}
                      </div>
                    )}
                  </div>

                  {/* Action buttons */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {waLink && (
                      <a
                        href={waLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-lg font-bold text-xs flex items-center space-x-1 shadow-2xs"
                        title="Discuter avec le candidat sur WhatsApp"
                      >
                        <span>WhatsApp</span>
                      </a>
                    )}

                    {req.status !== "approved" && (
                      <button
                        type="button"
                        onClick={() => handleApprovePayment(req.id)}
                        className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-extrabold text-xs shadow-xs transition flex items-center space-x-1.5"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{req.status === "rejected" ? "Réactiver & Confirmer" : "Confirmer reçu"}</span>
                      </button>
                    )}

                    {req.status !== "rejected" && (
                      <button
                        type="button"
                        onClick={() => handleOpenRejectModal(req)}
                        className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg font-extrabold text-xs shadow-xs transition flex items-center space-x-1"
                        title="Rejeter ce paiement et couper immédiatement l'accès au Mode Examen Réel"
                      >
                        <Ban className="w-3.5 h-3.5" />
                        <span>Rejeter &amp; Couper l'accès</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Real Exam Pass Codes Manager */}
      <div className="bg-white rounded-2xl p-5 border border-purple-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-purple-100">
          <div className="flex items-center space-x-2.5">
            <span className="p-2 bg-purple-100 text-purple-800 rounded-xl font-bold">
              <KeyRound className="w-5 h-5 text-purple-600" />
            </span>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-base font-bold text-gray-900 font-serif">
                  Codes Pass — Accès Mode Examen Réel
                </h2>
                <span className="px-2 py-0.5 bg-purple-100 text-purple-800 text-xs font-black rounded-full">
                  {(localConfig.realExamPassCodes || []).length}
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Créez des codes pass personnalisés ou aléatoires pour débloquer immédiatement le Mode Examen Réel aux candidats.
              </p>
            </div>
          </div>
        </div>

        {/* Create Pass Code Form */}
        <form onSubmit={(e) => handleCreatePassCode(e, false)} className="space-y-3 bg-purple-50/50 p-4 rounded-xl border border-purple-100">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <div className="sm:col-span-4">
              <label className="block text-xs font-bold text-gray-700 mb-1">Code Pass (vide = généré auto) :</label>
              <div className="flex space-x-1.5">
                <input
                  type="text"
                  value={passCodeInput}
                  onChange={(e) => setPassCodeInput(e.target.value.toUpperCase())}
                  placeholder="ex: TCF-8A4K-2026"
                  className="w-full px-3 py-2 bg-white border border-purple-200 rounded-xl text-xs font-mono font-bold uppercase text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button
                  type="button"
                  onClick={handleGeneratePassCode}
                  className="px-2.5 py-2 bg-white hover:bg-purple-100 text-purple-700 border border-purple-200 rounded-xl text-xs font-bold flex items-center space-x-1 shrink-0 transition"
                  title="Remplir le champ avec un code aléatoire"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>Aléatoire</span>
                </button>
              </div>
            </div>

            <div className="sm:col-span-4">
              <label className="block text-xs font-bold text-gray-700 mb-1">Libellé / Bénéficiaire :</label>
              <input
                type="text"
                value={passLabelInput}
                onChange={(e) => setPassLabelInput(e.target.value)}
                placeholder="ex: Session VIP Mai"
                className="w-full px-3 py-2 bg-white border border-purple-200 rounded-xl text-xs font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-gray-700 mb-1">Durée validité :</label>
              <div className="w-full px-3 py-2 bg-purple-100/70 border border-purple-200 rounded-xl text-xs font-extrabold text-purple-900 text-center">
                30 jours (1 mois)
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-gray-700 mb-1">Utilisations max :</label>
              <select
                value={passMaxUses}
                onChange={(e) => setPassMaxUses(Number(e.target.value))}
                className="w-full px-2.5 py-2 bg-white border border-purple-200 rounded-xl text-xs font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value={1}>1 fois (unique)</option>
                <option value={5}>5 fois</option>
                <option value={10}>10 fois</option>
                <option value={0}>Illimité</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            {passCodeInput.trim() ? (
              <p className="text-[11px] font-bold text-amber-800 bg-amber-100 px-2.5 py-1 rounded-lg border border-amber-300">
                Cliquez sur « Créer le Code Pass » pour enregistrer « {passCodeInput.trim().toUpperCase()} » sur le serveur avant de le partager.
              </p>
            ) : (
              <p className="text-[11px] text-purple-800">
                Le code apparaît dans la liste ci-dessous dès qu'il est créé et actif.
              </p>
            )}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={isCreatingPassCode}
                onClick={() => handleCreatePassCode(undefined, true)}
                className="py-2 px-3.5 bg-white hover:bg-purple-100 text-purple-900 border border-purple-300 rounded-xl text-xs font-bold transition shadow-2xs flex items-center space-x-1.5 disabled:opacity-50"
              >
                <Shuffle className="w-3.5 h-3.5 text-purple-700" />
                <span>Générer &amp; Créer (1 clic)</span>
              </button>

              <button
                type="submit"
                disabled={isCreatingPassCode}
                className="py-2 px-4 bg-purple-700 hover:bg-purple-800 text-white rounded-xl text-xs font-extrabold transition shadow-sm flex items-center space-x-1.5 disabled:opacity-50"
              >
                <Plus className="w-4 h-4" />
                <span>Créer le Code Pass</span>
              </button>
            </div>
          </div>
        </form>

        {lastCreatedPassCode && (
          <div className="p-3 bg-emerald-50 border border-emerald-300 rounded-xl flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center space-x-2 text-emerald-950">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                Code Pass prêt à partager au candidat :{" "}
                <strong className="font-mono text-sm bg-white px-2 py-0.5 rounded border border-emerald-300">
                  {lastCreatedPassCode}
                </strong>
              </span>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(lastCreatedPassCode, "last-pc")}
              className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold flex items-center space-x-1"
            >
              {copiedKey === "last-pc" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedKey === "last-pc" ? "Copié !" : "Copier le code"}</span>
            </button>
          </div>
        )}

        {/* Existing Pass Codes List */}
        {(localConfig.realExamPassCodes || []).length === 0 ? (
          <div className="p-5 text-center text-xs text-gray-500 bg-gray-50 rounded-xl border border-dashed border-gray-200">
            Aucun code pass créé pour le moment. Cliquez sur « Générer &amp; Créer (1 clic) » ou saisissez un code puis cliquez sur « Créer le Code Pass ».
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {(localConfig.realExamPassCodes || []).map((pc) => {
              const isExhausted = pc.maxUses > 0 && (pc.usedCount || 0) >= pc.maxUses;
              const isExpired = Boolean(pc.expiresAt && !Number.isNaN(new Date(pc.expiresAt).getTime()) && Date.now() > new Date(pc.expiresAt).getTime());
              return (
                <div
                  key={pc.id}
                  className={`p-3 rounded-xl border flex items-center justify-between gap-3 text-xs transition ${
                    pc.active === false || isExpired
                      ? "bg-red-50/60 border-red-200 opacity-80"
                      : isExhausted
                      ? "bg-gray-50 border-gray-200 opacity-80"
                      : "bg-white border-purple-200 shadow-2xs"
                  }`}
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleCopy(pc.code, `pc-${pc.id}`)}
                        className="font-mono font-black text-sm text-purple-950 bg-purple-100 hover:bg-purple-200 px-2.5 py-0.5 rounded-lg flex items-center space-x-1.5 border border-purple-300"
                        title="Cliquer pour copier le code pass"
                      >
                        <span>{pc.code}</span>
                        {copiedKey === `pc-${pc.id}` ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3 h-3 text-purple-700" />
                        )}
                      </button>

                      {pc.active === false ? (
                        <span className="px-2 py-0.5 bg-red-600 text-white rounded-full text-[10px] font-black uppercase">
                          Désactivé
                        </span>
                      ) : isExpired ? (
                        <span className="px-2 py-0.5 bg-red-600 text-white rounded-full text-[10px] font-black uppercase">
                          Expiré (30j)
                        </span>
                      ) : isExhausted ? (
                        <span className="px-2 py-0.5 bg-gray-600 text-white rounded-full text-[10px] font-black uppercase">
                          Épuisé
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full text-[10px] font-black uppercase">
                          Actif
                        </span>
                      )}
                    </div>

                    <div className="text-[11px] text-gray-600 flex flex-wrap items-center gap-x-3 gap-y-0.5">
                      <span className="font-semibold text-gray-800">{pc.label}</span>
                      <span>
                        Valable : <strong>{pc.durationDays || 30} jours</strong>
                        {pc.expiresAtLabel ? ` (jusqu'au ${pc.expiresAtLabel})` : ""}
                      </span>
                      <span>
                        Utilisé : <strong>{pc.usedCount || 0} / {pc.maxUses === 0 ? "∞" : pc.maxUses}</strong>
                      </span>
                      {pc.usedBy && pc.usedBy.length > 0 && (
                        <span className="text-purple-700 font-medium">
                          Par : {pc.usedBy.join(", ")}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center space-x-1.5 shrink-0">
                    <button
                      type="button"
                      disabled={!!pendingActionIds[`pass-${pc.id}`]}
                      onClick={() => handleTogglePassCode(pc)}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition flex items-center space-x-1 disabled:opacity-50 ${
                        pc.active === false
                          ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                          : "bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300"
                      }`}
                      title={pc.active === false ? "Activer ce code pass" : "Désactiver ce code pass"}
                    >
                      <Power className="w-3 h-3" />
                      <span>{pc.active === false ? "Activer" : "Désactiver"}</span>
                    </button>

                    <button
                      type="button"
                      disabled={!!pendingActionIds[`pass-del-${pc.id}`]}
                      onClick={() => handleDeletePassCode(pc)}
                      className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition disabled:opacity-50"
                      title="Supprimer ce code pass"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Quick Add Candidate Form */}
      <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm space-y-3">
        <div className="flex items-center space-x-2">
          <Plus className="w-4 h-4 text-blue-600 font-bold" />
          <h2 className="font-bold text-gray-900 text-sm uppercase tracking-wider">
            Inscrire manuellement un nouveau candidat
          </h2>
        </div>

        <form onSubmit={handleCreateCandidate} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Nom complet du candidat :</label>
              <input
                type="text"
                required
                value={newFullName}
                onChange={(e) => setNewFullName(e.target.value)}
                placeholder="ex: Moustapha Mbohou"
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Identifiant (@username) :</label>
              <input
                type="text"
                value={newUsername}
                onChange={(e) => setNewUsername(e.target.value)}
                placeholder="ex: moustapha"
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-mono font-medium text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Mot de passe :</label>
              <input
                type="text"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="ex: 1234 ou password123"
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-mono font-medium text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-end gap-2">
              <button
                type="submit"
                className="w-full py-2 bg-[#1E3A8A] hover:bg-blue-800 text-white rounded-xl text-xs font-bold transition shadow-sm flex items-center justify-center space-x-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Créer le compte</span>
              </button>
            </div>
          </div>

          <label className="inline-flex items-center space-x-2 text-xs font-semibold text-amber-900 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-xl cursor-pointer">
            <input
              type="checkbox"
              checked={newIsPremium}
              onChange={(e) => setNewIsPremium(e.target.checked)}
              className="w-4 h-4 text-amber-600 rounded focus:ring-amber-500"
            />
            <Award className="w-3.5 h-3.5 text-amber-600" />
            <span>Accorder immédiatement l'accès au Mode Examen Réel</span>
          </label>
        </form>
      </div>

      {/* Registered Users Section Header & Filters */}
      <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100">
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-base font-bold text-gray-900 font-serif">
                Liste Détaillée des Candidats Inscrits & Sessions
              </h2>
              <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-xs font-black rounded-full">
                {filteredCandidates.length}
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-0.5">
              Activez ou désactivez un compte en temps réel pour couper immédiatement l'accès du candidat.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowAllPasswords(!showAllPasswords)}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 rounded-xl text-xs font-semibold transition flex items-center space-x-1.5"
              title="Afficher tous les mots de passe des candidats"
            >
              {showAllPasswords ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5 text-blue-600" />}
              <span>{showAllPasswords ? "Masquer les mots de passe" : "Afficher tous les mots de passe"}</span>
            </button>

            <button
              type="button"
              onClick={handleUnbindAll}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 rounded-xl text-xs font-semibold transition flex items-center space-x-1.5"
              title="Permet à tous les candidats de se connecter sur un autre appareil"
            >
              <Unlock className="w-3.5 h-3.5 text-slate-600" />
              <span>Délier tous les appareils</span>
            </button>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Rechercher par nom, identifiant (@login), code..."
              className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Status Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1 bg-gray-100 p-1 rounded-xl text-xs font-semibold">
            <button
              onClick={() => setFilterMode("all")}
              className={`px-3 py-1.5 rounded-lg transition ${
                filterMode === "all" ? "bg-white text-gray-900 shadow-xs font-bold" : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Tous ({totalCandidates})
            </button>
            <button
              onClick={() => setFilterMode("online")}
              className={`px-3 py-1.5 rounded-lg transition ${
                filterMode === "online" ? "bg-white text-emerald-700 shadow-xs font-bold" : "text-gray-600 hover:text-gray-900"
              }`}
            >
              En Ligne ({onlineCount})
            </button>
            <button
              onClick={() => setFilterMode("active")}
              className={`px-3 py-1.5 rounded-lg transition ${
                filterMode === "active" ? "bg-white text-teal-800 shadow-xs font-bold" : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Actifs ({activeCount})
            </button>
            <button
              onClick={() => setFilterMode("inactive")}
              className={`px-3 py-1.5 rounded-lg transition ${
                filterMode === "inactive" ? "bg-white text-red-700 shadow-xs font-bold" : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Bloqués ({deactivatedCount})
            </button>
            <button
              onClick={() => setFilterMode("premium")}
              className={`px-3 py-1.5 rounded-lg transition ${
                filterMode === "premium" ? "bg-white text-amber-800 shadow-xs font-bold" : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Examen Réel ({premiumCount})
            </button>
          </div>
        </div>

        {/* Candidate List Cards */}
        <div className="space-y-3 pt-2">
          {filteredCandidates.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
              <Users className="w-10 h-10 text-gray-300 mx-auto mb-2" />
              <div className="text-sm font-bold text-gray-700">Aucun candidat trouvé</div>
              <p className="text-xs text-gray-500 mt-1">
                Aucun compte ne correspond à votre recherche ou filtre actuel.
              </p>
            </div>
          ) : (
            filteredCandidates.map((c) => {
              const isPasswordVisible = showAllPasswords || !!showPasswords[c.id];
              const isDeactivated = c.active === false;
              const isOnline = !!c.isOnline;
              const effectivePassword = c.password || c.code || "password123";

              return (
                <div
                  key={c.id}
                  className={`p-4 rounded-2xl border transition space-y-3 ${
                    isDeactivated
                      ? "bg-red-50/60 border-red-200"
                      : isOnline
                      ? "bg-emerald-50/40 border-emerald-300 shadow-xs ring-1 ring-emerald-200"
                      : "bg-white hover:bg-slate-50/60 border-gray-200 shadow-xs"
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                    {/* User Identity Info */}
                    <div className="flex items-start space-x-3">
                      <div
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center font-bold text-base shrink-0 shadow-xs ${
                          isDeactivated
                            ? "bg-red-100 text-red-800 border border-red-300"
                            : isOnline
                            ? "bg-emerald-100 text-emerald-900 border border-emerald-300"
                            : "bg-[#1E3A8A]/10 text-[#1E3A8A] border border-[#1E3A8A]/20"
                        }`}
                      >
                        {c.label ? c.label.charAt(0).toUpperCase() : "U"}
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-bold text-gray-900 text-sm">{c.label}</h3>

                          {/* Username Badge with copy */}
                          <button
                            type="button"
                            onClick={() => handleCopy(c.username || c.code || "", `u-${c.id}`)}
                            className="text-xs font-mono font-semibold bg-gray-100 hover:bg-gray-200 text-gray-800 px-2 py-0.5 rounded-md flex items-center space-x-1"
                            title="Cliquer pour copier l'identifiant"
                          >
                            <span>@{c.username || c.code}</span>
                            {copiedKey === `u-${c.id}` ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3 text-gray-400" />}
                          </button>

                          {/* Live Online Badge */}
                          {isOnline ? (
                            <span className="text-[10px] font-black uppercase bg-emerald-600 text-white px-2 py-0.5 rounded-full shadow-xs flex items-center space-x-1 animate-pulse">
                              <span className="w-1.5 h-1.5 bg-white rounded-full" />
                              <span>En Ligne</span>
                            </span>
                          ) : (
                            <span className="text-[10px] font-semibold bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
                              Hors Ligne
                            </span>
                          )}

                          {/* Active / Blocked Status */}
                          {isDeactivated ? (
                            <span className="text-[10px] font-black uppercase bg-red-600 text-white px-2 py-0.5 rounded-full shadow-2xs">
                              Accès Révoqué
                            </span>
                          ) : (
                            <span className="text-[10px] font-bold uppercase bg-teal-100 text-teal-800 px-2 py-0.5 rounded-full border border-teal-200">
                              Actif
                            </span>
                          )}

                          {/* Paid Exam Badge */}
                          {c.isPremium ? (
                            <span className="text-[10px] font-black uppercase bg-amber-400 text-blue-950 px-2.5 py-0.5 rounded-full shadow-xs flex items-center space-x-1">
                              <Sparkles className="w-3 h-3" />
                              <span>
                                Pass Examen Réel{c.premiumValidUntilLabel ? ` (jusqu'au ${c.premiumValidUntilLabel})` : ""}
                              </span>
                            </span>
                          ) : (
                            <span className="text-[10px] font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                              Compte Standard
                            </span>
                          )}
                        </div>

                        {/* Metadata Details Row */}
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500 mt-1.5">
                          {c.createdAt && (
                            <span className="flex items-center space-x-1">
                              <Clock className="w-3.5 h-3.5 text-gray-400" />
                              <span>Inscrit : <strong className="text-gray-700">{c.createdAt}</strong></span>
                            </span>
                          )}

                          {c.lastUsedAt && (
                            <span className="flex items-center space-x-1">
                              <Radio className="w-3.5 h-3.5 text-teal-600" />
                              <span>Dernière connexion : <strong className="text-gray-700">{c.lastUsedAt}</strong></span>
                            </span>
                          )}

                          {c.boundDeviceName ? (
                            <span className="flex items-center space-x-1 text-slate-700">
                              <Smartphone className="w-3.5 h-3.5 text-blue-600" />
                              <span>Appareil : <strong>{c.boundDeviceName}</strong></span>
                            </span>
                          ) : (
                            <span className="text-gray-400 italic">Aucun appareil verrouillé</span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-2">
                      {/* Activate / Deactivate Account Toggle Button */}
                      <button
                        type="button"
                        disabled={!!pendingActionIds[`active-${c.id}`]}
                        onClick={() => handleToggleActive(c.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 shadow-xs disabled:opacity-50 ${
                          isDeactivated
                            ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                            : "bg-red-600 hover:bg-red-700 text-white"
                        }`}
                        title={
                          isDeactivated
                            ? "Activer l'accès pour ce candidat"
                            : "Désactiver immédiatement ce candidat (accès révoqué)"
                        }
                      >
                        {isDeactivated ? (
                          <>
                            <UserCheck className="w-3.5 h-3.5" />
                            <span>Activer</span>
                          </>
                        ) : (
                          <>
                            <UserX className="w-3.5 h-3.5" />
                            <span>Désactiver</span>
                          </>
                        )}
                      </button>

                      {/* Real Exam Activate / Deactivate Toggle Button */}
                      <button
                        type="button"
                        disabled={!!pendingActionIds[`premium-${c.id}`]}
                        onClick={() => handleTogglePremium(c.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition border flex items-center space-x-1.5 shadow-2xs disabled:opacity-50 ${
                          c.isPremium
                            ? "bg-amber-100 hover:bg-amber-200 text-amber-950 border-amber-400"
                            : "bg-blue-600 hover:bg-blue-700 text-white border-blue-700"
                        }`}
                        title={
                          c.isPremium
                            ? "Désactiver immédiatement l'accès au Mode Examen Réel"
                            : "Activer instantanément l'accès au Mode Examen Réel"
                        }
                      >
                        <Award className={`w-3.5 h-3.5 ${c.isPremium ? "text-amber-700" : "text-amber-300"}`} />
                        <span>{c.isPremium ? "Désactiver Examen Réel" : "Activer Examen Réel"}</span>
                      </button>

                      {/* Unbind Device if bound */}
                      {c.boundDeviceId && (
                        <button
                          type="button"
                          onClick={() => handleUnbindDevice(c.id)}
                          className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 rounded-xl text-xs font-semibold transition flex items-center space-x-1"
                          title="Délier cet appareil (permet au candidat de se connecter sur un autre équipement)"
                        >
                          <Unlock className="w-3.5 h-3.5 text-slate-600" />
                          <span>Délier</span>
                        </button>
                      )}

                      {/* Delete button */}
                      <button
                        type="button"
                        disabled={!!pendingActionIds[`del-${c.id}`]}
                        onClick={() => handleDeleteCandidate(c.id)}
                        className="px-2.5 py-1.5 text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 rounded-xl text-xs font-bold transition flex items-center space-x-1 disabled:opacity-50"
                        title="Supprimer définitivement ce compte"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Supprimer</span>
                      </button>
                    </div>
                  </div>

                  {/* Password & Credentials Inspection Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs bg-slate-100/90 p-2.5 rounded-xl border border-slate-200">
                    <div className="flex items-center space-x-2">
                      <Lock className="w-3.5 h-3.5 text-gray-500" />
                      <span className="text-gray-600 font-semibold">Mot de passe de connexion :</span>
                      <span className="font-mono font-bold text-gray-950 bg-white px-2.5 py-0.5 rounded border border-gray-300">
                        {isPasswordVisible ? effectivePassword : "••••••••"}
                      </span>
                      {isPasswordVisible && (
                        <button
                          type="button"
                          onClick={() => handleCopy(effectivePassword, `p-${c.id}`)}
                          className="text-gray-500 hover:text-blue-700"
                          title="Copier le mot de passe"
                        >
                          {copiedKey === `p-${c.id}` ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                      )}
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        type="button"
                        onClick={() =>
                          setShowPasswords((prev) => ({
                            ...prev,
                            [c.id]: !prev[c.id],
                          }))
                        }
                        className="text-blue-700 hover:text-blue-900 font-bold flex items-center space-x-1 text-[11px]"
                      >
                        {isPasswordVisible ? (
                          <>
                            <EyeOff className="w-3.5 h-3.5" />
                            <span>Masquer</span>
                          </>
                        ) : (
                          <>
                            <Eye className="w-3.5 h-3.5" />
                            <span>Afficher mot de passe</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Diagnostic SasPay & Sauvegardes (Backup / Restauration) */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div className="flex items-center space-x-2.5">
            <span className="p-2 bg-slate-100 text-slate-800 rounded-xl font-bold">
              <HardDrive className="w-5 h-5 text-blue-700" />
            </span>
            <div>
              <h2 className="text-base font-bold text-gray-900 font-serif">
                Diagnostic SasPay &amp; Sauvegardes (Backup)
              </h2>
              <p className="text-xs text-gray-500">
                Vérifiez la passerelle de paiement SasPay en temps réel et exportez ou restaurez vos données à tout moment.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* SasPay Live Health */}
          <div className="p-4 rounded-xl border border-indigo-200 bg-indigo-50/40 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center space-x-2">
                <Activity className="w-4 h-4 text-indigo-700" />
                <h3 className="text-sm font-extrabold text-indigo-950">Passerelle SasPay</h3>
                {saspayHealth && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                      saspayHealth.mode === "live"
                        ? "bg-emerald-600 text-white"
                        : saspayHealth.mode === "sandbox"
                        ? "bg-amber-500 text-white"
                        : "bg-gray-400 text-white"
                    }`}
                  >
                    {saspayHealth.mode === "live"
                      ? "MODE LIVE"
                      : saspayHealth.mode === "sandbox"
                      ? "SANDBOX"
                      : "NON CONFIGURÉ"}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={handleCheckSasPayHealth}
                disabled={isCheckingSasPay}
                className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold flex items-center space-x-1.5 disabled:opacity-60"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isCheckingSasPay ? "animate-spin" : ""}`} />
                <span>{isCheckingSasPay ? "Vérification..." : "Tester SasPay"}</span>
              </button>
            </div>

            {saspayHealth ? (
              <div className="space-y-2 text-xs">
                <div
                  className={`p-3 rounded-lg border flex items-start space-x-2 ${
                    saspayHealth.authenticated
                      ? "bg-emerald-50 border-emerald-200 text-emerald-950"
                      : "bg-amber-50 border-amber-200 text-amber-950"
                  }`}
                >
                  {saspayHealth.authenticated ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-1">
                    <div className="font-bold">{saspayHealth.message}</div>
                    <div className="text-[11px] opacity-85">
                      Tarif : <strong>{saspayHealth.amountXaf.toLocaleString("fr-FR")} FCFA</strong> • Webhook HMAC :{" "}
                      <strong>{saspayHealth.hasWebhookSecret ? "Configuré" : "En attente d'URL publique"}</strong>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-xs text-gray-500">Chargement du diagnostic SasPay...</div>
            )}
          </div>

          {/* Backups & Restore */}
          <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/30 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                <h3 className="text-sm font-extrabold text-emerald-950">
                  Sauvegardes ({backupsList.length} sur serveur)
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleCreateBackup}
                  disabled={isBackupBusy}
                  className="px-2.5 py-1.5 bg-white hover:bg-gray-50 text-gray-800 border border-gray-300 rounded-lg text-[11px] font-bold flex items-center space-x-1 disabled:opacity-60"
                >
                  <HardDrive className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Instantané serveur</span>
                </button>
                <button
                  type="button"
                  onClick={handleExportBackup}
                  disabled={isBackupBusy}
                  className="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[11px] font-bold flex items-center space-x-1 disabled:opacity-60"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Exporter JSON</span>
                </button>
                <button
                  type="button"
                  onClick={() => restoreInputRef.current?.click()}
                  disabled={isBackupBusy}
                  className="px-2.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-[11px] font-bold flex items-center space-x-1 disabled:opacity-60"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Restaurer</span>
                </button>
                <input
                  ref={restoreInputRef}
                  type="file"
                  accept="application/json,.json"
                  onChange={handleRestoreFileSelected}
                  className="hidden"
                />
              </div>
            </div>

            <div className="text-[11px] text-gray-600">
              Des sauvegardes automatiques tournantes sont créées lors des modifications. Exportez le fichier JSON complet (candidats, codes pass, paiements et résultats) pour le conserver hors ligne.
            </div>

            {backupsList.length > 0 && (
              <div className="max-h-32 overflow-y-auto space-y-1.5 pr-1">
                {backupsList.slice(0, 5).map((b) => (
                  <div
                    key={b.filename}
                    className="flex items-center justify-between gap-2 bg-white px-2.5 py-1.5 rounded-lg border border-gray-200 text-[11px]"
                  >
                    <div className="truncate">
                      <span className="font-mono font-bold text-gray-800">{b.reason}</span>
                      <span className="text-gray-400 mx-1.5">•</span>
                      <span className="text-gray-600">
                        {new Date(b.createdAt).toLocaleString("fr-FR")}
                      </span>
                    </div>
                    <span className="shrink-0 font-semibold text-emerald-700">
                      {b.candidatesCount} cand. / {b.paymentsCount} paie.
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* In-App Payment Rejection & Real Exam Cutoff Modal */}
      {rejectModalTarget && (
        <div className="fixed inset-0 z-[140] bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-red-200 max-w-md w-full overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="bg-red-700 text-white p-4 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Ban className="w-5 h-5 text-red-100" />
                <h3 className="font-extrabold text-sm">Rejeter le paiement &amp; Couper l'accès</h3>
              </div>
              <button
                type="button"
                onClick={() => setRejectModalTarget(null)}
                className="p-1 rounded-full hover:bg-white/20 text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleConfirmRejectPayment} className="p-5 space-y-4 text-xs">
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl space-y-1 text-red-950">
                <div>
                  <strong>Candidat :</strong> {rejectModalTarget.req.candidateLabel || rejectModalTarget.req.senderName} (@{rejectModalTarget.req.username})
                </div>
                <div>
                  <strong>Montant / Réf :</strong> {rejectModalTarget.req.amount} —{" "}
                  <span className="font-mono font-bold">{rejectModalTarget.req.transactionReference}</span>
                </div>
                <p className="text-[11px] text-red-800 pt-1">
                  Cette action marque la déclaration comme <strong>Rejetée</strong> et coupe immédiatement l'accès du candidat au Mode Examen Réel.
                </p>
              </div>

              <div>
                <label className="block font-bold text-gray-800 mb-1.5">
                  Motif du rejet (visible / archivé) :
                </label>
                <textarea
                  rows={3}
                  value={rejectModalTarget.reason}
                  onChange={(e) =>
                    setRejectModalTarget((prev) => (prev ? { ...prev, reason: e.target.value } : null))
                  }
                  placeholder="Ex: Paiement non reçu sur Orange Money / référence invalide..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setRejectModalTarget(null)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl font-bold"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={isRejectingPayment}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl font-extrabold flex items-center space-x-1.5 disabled:opacity-50"
                >
                  <Ban className="w-3.5 h-3.5" />
                  <span>{isRejectingPayment ? "Traitement..." : "Rejeter & Couper l'accès"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Generic In-App Confirmation Modal (replaces window.confirm cleanly inside iframes) */}
      {confirmDialog && (
        <div className="fixed inset-0 z-[145] bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 max-w-md w-full overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className={`${confirmDialog.danger ? "bg-red-700" : "bg-[#1E3A8A]"} text-white p-4 flex items-center justify-between`}>
              <div className="flex items-center space-x-2">
                {confirmDialog.danger ? (
                  <Trash2 className="w-5 h-5 text-red-100" />
                ) : (
                  <Unlock className="w-5 h-5 text-blue-100" />
                )}
                <h3 className="font-extrabold text-sm">{confirmDialog.title}</h3>
              </div>
              <button
                type="button"
                disabled={isConfirmingAction}
                onClick={() => setConfirmDialog(null)}
                className="p-1 rounded-full hover:bg-white/20 text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-xs text-gray-700">
              <p className="leading-relaxed font-medium text-gray-800">{confirmDialog.message}</p>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  disabled={isConfirmingAction}
                  onClick={() => setConfirmDialog(null)}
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
                      await confirmDialog.onConfirm();
                    } finally {
                      setIsConfirmingAction(false);
                      setConfirmDialog(null);
                    }
                  }}
                  className={`px-4 py-2 text-white rounded-xl font-extrabold flex items-center space-x-1.5 disabled:opacity-50 ${
                    confirmDialog.danger ? "bg-red-600 hover:bg-red-700" : "bg-blue-600 hover:bg-blue-700"
                  }`}
                >
                  {confirmDialog.danger ? <Trash2 className="w-3.5 h-3.5" /> : <Check className="w-3.5 h-3.5" />}
                  <span>{isConfirmingAction ? "En cours..." : confirmDialog.confirmLabel}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
