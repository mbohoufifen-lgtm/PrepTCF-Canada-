import React, { useState, useEffect, useRef } from "react";
import {
  upgradeUserToPremiumServer,
  submitPaymentDeclarationServer,
  checkPaymentStatusServer,
  getSasPayConfigServer,
  initSasPayPaymentServer,
  confirmSasPayOtpServer,
  checkSasPayStatusServer,
  SasPayPublicConfig,
} from "../utils/accessControlHelper";
import {
  Sparkles,
  CheckCircle2,
  CreditCard,
  KeyRound,
  X,
  Loader2,
  AlertCircle,
  Smartphone,
  Building,
  Copy,
  Check,
  FileText,
  ExternalLink,
  ShieldCheck,
  MessageCircle,
  Clock,
  Radio,
  Send,
  RefreshCw,
} from "lucide-react";

import { AccessControlConfig } from "../types";

interface PremiumExamModalProps {
  isOpen: boolean;
  onClose: () => void;
  userId?: string;
  username?: string;
  userIsPremium?: boolean;
  onSuccessUpgrade: (updatedConfig?: AccessControlConfig, upgradedUser?: any) => void;
}

type PaymentMethod = "orange_money" | "mtn_momo" | "bank_transfer" | "interac" | "card" | "promo";

export const PremiumExamModal: React.FC<PremiumExamModalProps> = ({
  isOpen,
  onClose,
  userId,
  username,
  userIsPremium = false,
  onSuccessUpgrade,
}) => {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>("orange_money");

  // Orange Money & Bank form inputs
  const [mobileSenderName, setMobileSenderName] = useState("");
  const [mobileSenderPhone, setMobileSenderPhone] = useState("");
  const [mobileTxId, setMobileTxId] = useState("");
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [isAttestationModalOpen, setIsAttestationModalOpen] = useState(false);

  // Bank transfer inputs
  const [bankSenderName, setBankSenderName] = useState("");
  const [bankRefId, setBankRefId] = useState("");

  // Card inputs
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [cardName, setCardName] = useState("");

  // Interac
  const [interacRef, setInteracRef] = useState("");
  const [interacSenderName, setInteracSenderName] = useState("");

  // Activation Code Pass
  const [promoCode, setPromoCode] = useState("");

  // Submission & Pending tracking state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedDeclaration, setSubmittedDeclaration] = useState<any | null>(null);
  const [isPollingApproval, setIsPollingApproval] = useState(false);
  const [approvalConfirmed, setApprovalConfirmed] = useState(false);

  // SasPay automatic payment state
  const [saspayConfig, setSaspayConfig] = useState<SasPayPublicConfig>({
    configured: false,
    mode: "none",
    amountXaf: 14500,
  });
  const [useManualMobileFallback, setUseManualMobileFallback] = useState(false);
  const [customerEmail, setCustomerEmail] = useState("");
  const [saspayPending, setSaspayPending] = useState<{
    requestId: string;
    saspayId: string;
    paymentMethod: "orange_money" | "mtn_momo" | "card";
    saspayType: "softpay" | "checkout";
    checkoutUrl?: string;
    instructions?: string;
    requiresOtp?: boolean;
    mode?: "sandbox" | "live";
  } | null>(null);
  const [saspayOtp, setSaspayOtp] = useState("");
  const [isCheckingSasPay, setIsCheckingSasPay] = useState(false);

  const pollingTimerRef = useRef<any>(null);
  const saspayPollingRef = useRef<any>(null);
  const hasTriggeredUpgradeRef = useRef<boolean>(false);
  const onSuccessUpgradeRef = useRef(onSuccessUpgrade);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onSuccessUpgradeRef.current = onSuccessUpgrade;
    onCloseRef.current = onClose;
  }, [onSuccessUpgrade, onClose]);

  const completeUpgradeOnce = (cfg?: AccessControlConfig, user?: any) => {
    if (hasTriggeredUpgradeRef.current) return;
    hasTriggeredUpgradeRef.current = true;
    onSuccessUpgradeRef.current(cfg, user);
    onCloseRef.current();
  };

  // Stop polling on unmount
  useEffect(() => {
    return () => {
      if (pollingTimerRef.current) clearInterval(pollingTimerRef.current);
      if (saspayPollingRef.current) clearInterval(saspayPollingRef.current);
    };
  }, []);

  // Load SasPay availability when modal opens
  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    getSasPayConfigServer().then((cfg) => {
      if (!cancelled) {
        setSaspayConfig(cfg);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  // Instant Real-Time Unlock if Admin grants Real Exam access while modal is open
  useEffect(() => {
    if (isOpen && userIsPremium && !approvalConfirmed) {
      if (pollingTimerRef.current) clearInterval(pollingTimerRef.current);
      if (saspayPollingRef.current) clearInterval(saspayPollingRef.current);
      setApprovalConfirmed(true);
      setIsPollingApproval(false);
      const t = setTimeout(() => {
        completeUpgradeOnce();
      }, 900);
      return () => clearTimeout(t);
    }
  }, [isOpen, userIsPremium, approvalConfirmed]);

  useEffect(() => {
    if (!isOpen) {
      hasTriggeredUpgradeRef.current = false;
      setApprovalConfirmed(false);
      setIsPollingApproval(false);
      setErrorMsg(null);
      setSaspayPending(null);
      setSaspayOtp("");
    } else if (!userIsPremium) {
      hasTriggeredUpgradeRef.current = false;
      setApprovalConfirmed(false);
      setSubmittedDeclaration(null);
      setSaspayPending(null);
      setSaspayOtp("");
      setErrorMsg(null);
    }
  }, [isOpen, userIsPremium]);

  // Poll server for admin approval if declaration was submitted
  useEffect(() => {
    if (!submittedDeclaration || approvalConfirmed) return;

    setIsPollingApproval(true);
    pollingTimerRef.current = setInterval(async () => {
      try {
        const res = await checkPaymentStatusServer({
          candidateId: userId,
          username,
          requestId: submittedDeclaration.id,
        });

        if (res.isPremium || res.requestStatus === "approved") {
          if (pollingTimerRef.current) clearInterval(pollingTimerRef.current);
          setApprovalConfirmed(true);
          setIsPollingApproval(false);
          setTimeout(() => {
            completeUpgradeOnce();
          }, 1200);
        } else if (res.requestStatus === "rejected") {
          if (pollingTimerRef.current) clearInterval(pollingTimerRef.current);
          setIsPollingApproval(false);
          setErrorMsg(
            "Votre déclaration a été rejetée par l'administrateur. Veuillez vérifier la référence ou contacter M. Mefire Mouhammed Nourdine sur WhatsApp."
          );
        }
      } catch (e) {
        // silent polling catch
      }
    }, 2500);

    return () => {
      if (pollingTimerRef.current) clearInterval(pollingTimerRef.current);
    };
  }, [submittedDeclaration, approvalConfirmed, userId, username]);

  // Poll SasPay transaction status automatically every 2.5s
  useEffect(() => {
    if (!saspayPending || approvalConfirmed) return;

    saspayPollingRef.current = setInterval(async () => {
      try {
        const res = await checkSasPayStatusServer({
          requestId: saspayPending.requestId,
          candidateId: userId,
          username,
        });
        if (res.isPremium || res.requestStatus === "approved") {
          if (saspayPollingRef.current) clearInterval(saspayPollingRef.current);
          setApprovalConfirmed(true);
          setTimeout(() => {
            completeUpgradeOnce(res.config, res.user);
          }, 900);
        } else if (res.requestStatus === "rejected") {
          if (saspayPollingRef.current) clearInterval(saspayPollingRef.current);
          setSaspayPending(null);
          setErrorMsg(
            res.rejectionReason || "Le paiement SasPay a été annulé, expiré ou refusé. Veuillez réessayer."
          );
        }
      } catch {
        // ignore transient network errors during polling
      }
    }, 2500);

    return () => {
      if (saspayPollingRef.current) clearInterval(saspayPollingRef.current);
    };
  }, [saspayPending, approvalConfirmed, userId, username]);

  if (!isOpen) return null;

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const orangePhone = "+237 6 94 37 41 87";
  const orangePhoneClean = "237694374187";
  const mtnPhone = "+237 6 73 72 81 55";
  const mtnWhatsappClean = "237673728155";
  const mobileBeneficiaryName = "MEFIRE MOUHAMMED NOURDINE";
  const mobileBeneficiaryDisplay = "Mefire Mouhammed Nourdine";
  const bankBeneficiaryName = "MOUCHILI MBOHOU MOUSTAPHA";
  const iban = "CM21 10005 00059 07746191051 - 90";
  const ribAccount = "07746191051";
  const swiftCode = "CCEICMCX";
  const bankName = "Afriland First Bank (Makepe - Douala)";

  const activeDeclarationMethod = submittedDeclaration?.paymentMethod || selectedMethod;
  const isMtnActive = activeDeclarationMethod === "mtn_momo";
  const activeMobileLabel = isMtnActive ? "MTN Mobile Money" : "Orange Money";
  const activeMobilePhone = isMtnActive ? mtnPhone : orangePhone;
  const activeMobilePhoneClean = isMtnActive ? mtnWhatsappClean : orangePhoneClean;

  const whatsappMessage = encodeURIComponent(
    `Bonjour M. ${mobileBeneficiaryName},\nJe viens d'effectuer le transfert ${activeMobileLabel} de 14 500 FCFA pour le Pass Examen Réel TCF Canada.\n• Nom candidat : ${username || "Mon compte"}\n• Nom expéditeur ${activeMobileLabel} : ${mobileSenderName || "Candidat"}\n• Téléphone : ${mobileSenderPhone || ""}\n• Réf. Transaction ${activeMobileLabel} : ${mobileTxId || submittedDeclaration?.id || ""}\nMerci de valider mon accès s'il vous plaît.`
  );

  // Handle Form Submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    // MODE 1: PROMO / ACTIVATION CODE PASS (Direct Unlock if valid)
    if (selectedMethod === "promo") {
      const cleanCode = promoCode.trim().toUpperCase().replace(/\s+/g, "").replace(/^-+|-+$/g, "");
      if (!cleanCode) {
        setErrorMsg("Veuillez saisir votre code d'activation fourni par l'administrateur.");
        return;
      }

      setIsSubmitting(true);
      const res = await upgradeUserToPremiumServer({
        keyId: userId,
        username,
        promoCode: cleanCode,
      });
      setIsSubmitting(false);

      if (res.success) {
        setApprovalConfirmed(true);
        setTimeout(() => {
          completeUpgradeOnce(res.config, res.user);
        }, 450);
      } else {
        setErrorMsg(res.error || "Code pass invalide, désactivé ou expiré.");
      }
      return;
    }

    // MODE 2: ORANGE MONEY / MTN MOBILE MONEY
    if (selectedMethod === "orange_money" || selectedMethod === "mtn_momo") {
      const isMtn = selectedMethod === "mtn_momo";
      const methodLabel = isMtn ? "MTN Mobile Money" : "Orange Money";
      const examplePhone = isMtn ? "673 72 81 55" : "694 37 41 87";
      const cleanName = mobileSenderName.trim();
      const cleanPhone = mobileSenderPhone.replace(/\s+/g, "").trim();

      if (!cleanName || cleanName.length < 3) {
        setErrorMsg(`Veuillez saisir votre nom complet tel qu'il apparaît sur votre compte ${methodLabel} (min. 3 lettres).`);
        return;
      }

      if (!cleanPhone || cleanPhone.length < 9) {
        setErrorMsg(`Veuillez saisir un numéro de téléphone mobile camerounais valide (ex: ${examplePhone} ou +237 6XXXXXXXX).`);
        return;
      }

      // 2A: Automatic SasPay Push / Checkout when SasPay is configured and manual fallback is not toggled
      if (saspayConfig.configured && !useManualMobileFallback) {
        setIsSubmitting(true);
        const res = await initSasPayPaymentServer({
          candidateId: userId,
          username,
          paymentMethod: selectedMethod,
          senderName: cleanName,
          senderPhone: cleanPhone,
          customerEmail: customerEmail.trim() || undefined,
        });
        setIsSubmitting(false);

        if (!res.success) {
          setErrorMsg(res.error || "Impossible de lancer le paiement SasPay.");
          return;
        }

        if (res.isPremium || res.requestStatus === "approved") {
          setApprovalConfirmed(true);
          setTimeout(() => {
            completeUpgradeOnce(res.config, res.user);
          }, 600);
          return;
        }

        setSaspayPending({
          requestId: res.requestId || "",
          saspayId: res.saspayId || "",
          paymentMethod: selectedMethod,
          saspayType: res.saspayType || "softpay",
          checkoutUrl: res.checkoutUrl,
          instructions: res.instructions,
          requiresOtp: res.requiresOtp,
          mode: res.mode,
        });
        return;
      }

      // 2B: Manual SMS Reference fallback
      const cleanRef = mobileTxId.trim();
      if (!cleanRef || cleanRef.length < 5) {
        setErrorMsg(
          isMtn
            ? "Veuillez saisir l'ID ou la référence officielle reçue par SMS de MTN Mobile Money."
            : "Veuillez saisir l'ID ou la référence officielle reçue par SMS d'Orange Money (ex: MP2602..., CI2602...)."
        );
        return;
      }

      setIsSubmitting(true);
      const res = await submitPaymentDeclarationServer({
        candidateId: userId,
        username,
        paymentMethod: selectedMethod,
        senderName: cleanName,
        senderPhone: cleanPhone,
        transactionReference: cleanRef,
      });
      setIsSubmitting(false);

      if (res.success) {
        setApprovalConfirmed(true);
        setTimeout(() => {
          completeUpgradeOnce(res.config, res.user);
        }, 450);
      } else {
        setErrorMsg(res.error || "Erreur lors de la transmission de la déclaration.");
      }
      return;
    }

    // MODE 3: AFRILAND BANK (Accès immédiat Examen Réel + vérification admin)
    if (selectedMethod === "bank_transfer") {
      const cleanName = bankSenderName.trim();
      const cleanRef = bankRefId.trim();

      if (!cleanName || cleanName.length < 3) {
        setErrorMsg("Veuillez saisir le nom complet du titulaire de l'ordre de virement bancaire.");
        return;
      }

      if (!cleanRef || cleanRef.length < 4) {
        setErrorMsg("Veuillez saisir la référence de votre ordre de virement Afriland First Bank.");
        return;
      }

      setIsSubmitting(true);
      const res = await submitPaymentDeclarationServer({
        candidateId: userId,
        username,
        paymentMethod: "bank_transfer",
        senderName: cleanName,
        transactionReference: cleanRef,
      });
      setIsSubmitting(false);

      if (res.success) {
        setApprovalConfirmed(true);
        setTimeout(() => {
          completeUpgradeOnce(res.config, res.user);
        }, 450);
      } else {
        setErrorMsg(res.error || "Erreur lors de la transmission de la déclaration.");
      }
      return;
    }

    // MODE 4: INTERAC (Accès immédiat Examen Réel + vérification admin)
    if (selectedMethod === "interac") {
      if (!interacRef.trim()) {
        setErrorMsg("Veuillez saisir le numéro de référence du virement Interac reçu de votre institution bancaire canadienne.");
        return;
      }

      setIsSubmitting(true);
      const res = await submitPaymentDeclarationServer({
        candidateId: userId,
        username,
        paymentMethod: "interac",
        senderName: interacSenderName || (username || "Candidat Canada"),
        transactionReference: interacRef.trim(),
      });
      setIsSubmitting(false);

      if (res.success) {
        setApprovalConfirmed(true);
        setTimeout(() => {
          completeUpgradeOnce(res.config, res.user);
        }, 450);
      } else {
        setErrorMsg(res.error || "Erreur lors de la soumission Interac.");
      }
      return;
    }

    // MODE 5: CARTE BANCAIRE (SasPay Hosted Checkout prioritaire si configuré)
    if (selectedMethod === "card") {
      if (saspayConfig.configured) {
        const cleanCardName = (cardName || username || "").trim();
        if (!cleanCardName || cleanCardName.length < 2) {
          setErrorMsg("Veuillez saisir votre nom complet pour générer votre page de paiement sécurisée par carte.");
          return;
        }
        setIsSubmitting(true);
        const res = await initSasPayPaymentServer({
          candidateId: userId,
          username,
          paymentMethod: "card",
          senderName: cleanCardName,
          customerEmail: customerEmail.trim() || undefined,
        });
        setIsSubmitting(false);

        if (!res.success) {
          setErrorMsg(res.error || "Impossible de créer la session carte SasPay.");
          return;
        }
        if (res.isPremium || res.requestStatus === "approved") {
          setApprovalConfirmed(true);
          setTimeout(() => {
            completeUpgradeOnce(res.config, res.user);
          }, 600);
          return;
        }
        setSaspayPending({
          requestId: res.requestId || "",
          saspayId: res.saspayId || "",
          paymentMethod: "card",
          saspayType: res.saspayType || "checkout",
          checkoutUrl: res.checkoutUrl,
          instructions: res.instructions,
          requiresOtp: res.requiresOtp,
          mode: res.mode,
        });
        return;
      }

      if (!cardNumber.trim() || cardNumber.replace(/\s+/g, "").length < 14) {
        setErrorMsg("Veuillez saisir un numéro de carte bancaire valide à 16 chiffres.");
        return;
      }
      if (!cardExpiry.trim()) {
        setErrorMsg("Veuillez saisir la date d'expiration (MM/AA).");
        return;
      }
      if (!cardCvv.trim() || cardCvv.length < 3) {
        setErrorMsg("Veuillez saisir le cryptogramme visuel CVV.");
        return;
      }

      setIsSubmitting(true);
      const res = await submitPaymentDeclarationServer({
        candidateId: userId,
        username,
        paymentMethod: "card",
        senderName: cardName || (username || "Titulaire Carte"),
        transactionReference: `CARD-${cardNumber.replace(/\s+/g, "").slice(-4)}-${Date.now().toString(36)}`,
      });
      setIsSubmitting(false);

      if (res.success) {
        setApprovalConfirmed(true);
        setTimeout(() => {
          completeUpgradeOnce(res.config, res.user);
        }, 450);
      } else {
        setErrorMsg(res.error || "Erreur lors de la soumission par carte.");
      }
    }
  };

  const handleManualSasPayVerify = async () => {
    if (!saspayPending || isCheckingSasPay) return;
    setIsCheckingSasPay(true);
    setErrorMsg(null);
    const res = await checkSasPayStatusServer({
      requestId: saspayPending.requestId,
      candidateId: userId,
      username,
    });
    setIsCheckingSasPay(false);
    if (res.isPremium || res.requestStatus === "approved") {
      setApprovalConfirmed(true);
      setTimeout(() => {
        completeUpgradeOnce(res.config, res.user);
      }, 700);
    } else if (res.requestStatus === "rejected") {
      setSaspayPending(null);
      setErrorMsg(res.rejectionReason || "Paiement SasPay annulé ou refusé.");
    } else {
      setErrorMsg("Paiement toujours en attente de confirmation sur votre téléphone ou sur SasPay.");
    }
  };

  const handleSasPayOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!saspayPending) return;
    setErrorMsg(null);
    setIsSubmitting(true);
    const res = await confirmSasPayOtpServer({
      requestId: saspayPending.requestId,
      otp: saspayOtp.trim(),
    });
    setIsSubmitting(false);
    if (!res.success) {
      setErrorMsg(res.error || "Code OTP invalide.");
      return;
    }
    if (res.isPremium || res.requestStatus === "approved") {
      setApprovalConfirmed(true);
      setTimeout(() => {
        completeUpgradeOnce(res.config, res.user);
      }, 700);
    } else {
      setSaspayPending({ ...saspayPending, requiresOtp: false });
    }
  };

  return (
    <>
      <div className="fixed inset-0 z-[120] bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 max-w-xl w-full max-h-[92vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-red-600 via-rose-700 to-indigo-950 text-white p-5 sm:p-6 relative shrink-0">
            <button
              onClick={onClose}
              className="absolute right-4 top-4 p-1.5 bg-white/10 hover:bg-white/20 rounded-full transition text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center space-x-2 bg-amber-400/20 text-amber-200 text-[11px] font-extrabold uppercase px-3 py-0.5 rounded-full w-fit mb-2 border border-amber-400/30">
              <Sparkles className="w-3 h-3 text-amber-300" />
              <span>Pass Examen Réel Officiel / Sécurisé</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">Accès Mode Examen Réel TCF Canada</h2>
            <p className="text-xs text-rose-100 mt-1">
              Chronomètre officiel CCI Paris, écoute audio continue automatique & attribution aléatoire des séries
            </p>
          </div>

          {/* Body Content */}
          <div className="p-4 sm:p-6 overflow-y-auto space-y-4 text-xs">
            {/* Price banner */}
            <div className="p-3.5 bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-xs">
              <div>
                <span className="font-extrabold text-orange-950 text-sm block">
                  Abonnement Examen Réel Illimité (1 Mois)
                </span>
                <span className="text-orange-800 text-[11px]">
                  26 séries complètes (CO, CE, EE, EO) • Sécurité totale des transactions
                </span>
              </div>
              <div className="text-left sm:text-right">
                <span className="text-xl font-black text-orange-600 block">14 500 FCFA</span>
                <span className="text-[11px] font-semibold text-gray-500">ou 29.99 CAD / 19.99 €</span>
              </div>
            </div>

            {/* Error Message */}
            {errorMsg && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-800 font-semibold flex items-start space-x-2 animate-bounce">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* SCREEN 1: SUCCESSFUL APPROVAL CONFIRMATION */}
            {approvalConfirmed ? (
              <div className="p-6 bg-emerald-50 border-2 border-emerald-400 rounded-2xl text-center space-y-3 animate-in zoom-in-95 duration-200">
                <div className="w-14 h-14 bg-emerald-600 text-white rounded-full flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-black text-emerald-950">
                  🎉 Accès Mode Examen Réel Activé !
                </h3>
                <p className="text-xs text-emerald-800 leading-relaxed font-medium">
                  Votre accès au <strong>Mode Examen Réel TCF Canada</strong> est débloqué immédiatement pour <strong>30 jours</strong>.
                  <br />
                  Bonne chance pour votre simulation officielle !
                </p>
                <div className="pt-2">
                  <span className="inline-flex items-center space-x-1.5 px-3 py-1 bg-emerald-600 text-white font-bold rounded-lg text-xs shadow-xs">
                    <span>Ouverture directe de l'Examen Réel...</span>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  </span>
                </div>
              </div>
            ) : saspayPending ? (
              /* SCREEN 1B: SASPAY LIVE VERIFICATION / CHECKOUT SCREEN */
              <div className="space-y-4 bg-indigo-50/70 border border-indigo-200 rounded-2xl p-4 sm:p-5 shadow-xs animate-in fade-in duration-200">
                <div className="flex items-start justify-between gap-2 border-b border-indigo-200 pb-3">
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 rounded-full bg-indigo-600 animate-pulse" />
                    <span className="font-extrabold text-indigo-950 text-xs uppercase tracking-wider">
                      Paiement SasPay en cours {saspayPending.mode === "sandbox" ? "(Test Sandbox)" : ""}
                    </span>
                  </div>
                  <span className="px-2 py-0.5 bg-indigo-100 text-indigo-900 rounded font-mono font-bold text-[10px]">
                    {saspayPending.requestId}
                  </span>
                </div>

                <div className="bg-white p-3.5 rounded-xl border border-indigo-200 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Moyen :</span>
                    <strong className="font-bold text-gray-900">
                      {saspayPending.paymentMethod === "mtn_momo"
                        ? "MTN Mobile Money (SasPay)"
                        : saspayPending.paymentMethod === "orange_money"
                        ? "Orange Money (SasPay)"
                        : "Carte Visa / Mastercard (SasPay)"}
                    </strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Montant :</span>
                    <strong className="text-orange-700 font-black">14 500 FCFA</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">ID SasPay :</span>
                    <strong className="font-mono text-[11px] text-indigo-900 bg-indigo-50 px-2 py-0.5 rounded">
                      {saspayPending.saspayId}
                    </strong>
                  </div>
                </div>

                {saspayPending.instructions && (
                  <div className="p-3 bg-white border border-indigo-200 rounded-xl text-xs text-indigo-950 font-medium">
                    {saspayPending.instructions}
                  </div>
                )}

                {saspayPending.checkoutUrl ? (
                  <div className="space-y-2">
                    <a
                      href={saspayPending.checkoutUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-extrabold flex items-center justify-center space-x-2 shadow-sm transition active:scale-95"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Ouvrir la page de paiement SasPay (14 500 FCFA)</span>
                    </a>
                    <p className="text-[10px] text-center text-gray-600">
                      La page sécurisée SasPay s'ouvre dans un nouvel onglet. Revenez ici après avoir validé votre paiement.
                    </p>
                  </div>
                ) : (
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-950 font-medium">
                    Vérifiez votre téléphone (<strong>{mobileSenderPhone}</strong>) : une demande de confirmation {saspayPending.paymentMethod === "mtn_momo" ? "MTN MoMo" : "Orange Money"} de <strong>14 500 FCFA</strong> vient d'être envoyée. Tapez votre code secret pour valider.
                  </div>
                )}

                {saspayPending.requiresOtp && (
                  <form onSubmit={handleSasPayOtpSubmit} className="space-y-2 bg-white p-3 rounded-xl border border-indigo-200">
                    <label className="block font-bold text-indigo-950 text-[11px]">
                      Code OTP reçu par SMS :
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        required
                        value={saspayOtp}
                        onChange={(e) => setSaspayOtp(e.target.value)}
                        placeholder="Ex: 482913"
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg font-mono text-xs"
                      />
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold text-xs disabled:opacity-60"
                      >
                        Valider OTP
                      </button>
                    </div>
                  </form>
                )}

                <div className="p-3 bg-white/90 rounded-xl border border-indigo-200 flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center space-x-2">
                    <Loader2 className="w-4 h-4 text-indigo-600 animate-spin shrink-0" />
                    <span className="text-gray-700 font-medium">
                      Vérification automatique en cours... Dès validation par SasPay, votre accès Examen Réel s'ouvrira tout seul.
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap justify-between items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setSaspayPending(null)}
                    className="text-xs text-gray-600 hover:text-gray-900 underline font-medium"
                  >
                    Annuler ou changer de mode
                  </button>
                  <button
                    type="button"
                    onClick={handleManualSasPayVerify}
                    disabled={isCheckingSasPay}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-extrabold flex items-center space-x-1.5 disabled:opacity-60"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isCheckingSasPay ? "animate-spin" : ""}`} />
                    <span>{isCheckingSasPay ? "Vérification..." : "J'ai payé — Vérifier maintenant"}</span>
                  </button>
                </div>
              </div>
            ) : submittedDeclaration ? (
              /* SCREEN 2: PENDING APPROVAL RECEIPT (TWO-PARTY VERIFICATION) */
              <div className="space-y-4 bg-amber-50/70 border border-amber-300 rounded-2xl p-4 sm:p-5 shadow-xs animate-in fade-in duration-200">
                <div className="flex items-start justify-between gap-2 border-b border-amber-200 pb-3">
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 rounded-full bg-amber-500 animate-pulse" />
                    <span className="font-extrabold text-amber-950 text-xs uppercase tracking-wider">
                      Déclaration Enregistrée - En attente de validation
                    </span>
                  </div>
                  <span className="px-2 py-0.5 bg-amber-200 text-amber-900 rounded font-mono font-bold text-[10px]">
                    {submittedDeclaration.id}
                  </span>
                </div>

                <div className="bg-white p-3.5 rounded-xl border border-amber-200 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Bénéficiaire {activeMobileLabel} :</span>
                    <strong className="font-bold text-gray-900">{mobileBeneficiaryName}</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Numéro de réception :</span>
                    <strong className="font-mono font-black text-gray-900">{activeMobilePhone}</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Expéditeur déclaré :</span>
                    <strong className="font-semibold text-gray-900">
                      {submittedDeclaration.senderName} ({submittedDeclaration.senderPhone || username})
                    </strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Référence de la transaction :</span>
                    <strong className="font-mono text-blue-900 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                      {submittedDeclaration.transactionReference}
                    </strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Montant :</span>
                    <strong className="text-orange-700 font-black">{submittedDeclaration.amount}</strong>
                  </div>
                </div>

                {/* Direct WhatsApp Confirmation Button */}
                <div className="space-y-1.5">
                  <a
                    href={`https://wa.me/${activeMobilePhoneClean}?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-xl font-extrabold flex items-center justify-center space-x-2 shadow-sm transition active:scale-95"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Transférer le SMS / Capture sur WhatsApp ({activeMobilePhone})</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <p className="text-[10px] text-center text-gray-500">
                    M. {mobileBeneficiaryDisplay} validera votre transaction dès réception de la notification {activeMobileLabel}.
                  </p>
                </div>

                {/* Real-time Polling Status */}
                <div className="p-3 bg-white/90 rounded-xl border border-amber-200 flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-2">
                    <Loader2 className="w-4 h-4 text-orange-600 animate-spin" />
                    <span className="text-gray-700 font-medium">
                      Écoute en temps réel : dès que l'administrateur clique sur "Valider", cette fenêtre s'ouvrira automatiquement.
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-2">
                  <button
                    type="button"
                    onClick={() => setSubmittedDeclaration(null)}
                    className="text-xs text-gray-500 hover:text-gray-800 underline font-medium"
                  >
                    Modifier les informations ou changer de mode
                  </button>

                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg text-xs font-bold"
                  >
                    Fermer et attendre
                  </button>
                </div>
              </div>
            ) : (
              /* SCREEN 3: PAYMENT METHOD FORM */
              <>
                {selectedMethod !== "promo" && (
                  <div className="p-3 bg-purple-50 border border-purple-200 rounded-xl flex items-center justify-between gap-2">
                    <div className="flex items-center space-x-2 text-purple-950">
                      <KeyRound className="w-4 h-4 text-purple-700 shrink-0" />
                      <span className="font-bold">Vous avez reçu un Code Pass de l'administrateur ?</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setErrorMsg(null);
                        setSelectedMethod("promo");
                      }}
                      className="px-3 py-1.5 bg-purple-700 hover:bg-purple-800 text-white rounded-lg font-extrabold text-[11px] shrink-0 shadow-xs transition"
                    >
                      Entrer mon Code Pass
                    </button>
                  </div>
                )}

                {/* Method selector tabs */}
                <div>
                  <label className="font-bold text-gray-800 uppercase tracking-wider block mb-2 text-[11px]">
                    Sélectionnez votre moyen d'activation ou paiement :
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedMethod("orange_money")}
                      className={`p-2.5 rounded-xl border text-center transition flex flex-col items-center justify-center space-y-1 ${
                        selectedMethod === "orange_money"
                          ? "bg-orange-50 border-2 border-orange-600 text-orange-900 font-bold shadow-xs ring-2 ring-orange-200"
                          : "bg-gray-50 hover:bg-gray-100 border-gray-200 text-gray-700"
                      }`}
                    >
                      <Smartphone className="w-5 h-5 text-orange-600" />
                      <span className="text-[11px] font-bold">Orange Money</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedMethod("mtn_momo")}
                      className={`p-2.5 rounded-xl border text-center transition flex flex-col items-center justify-center space-y-1 ${
                        selectedMethod === "mtn_momo"
                          ? "bg-yellow-50 border-2 border-yellow-500 text-yellow-950 font-bold shadow-xs ring-2 ring-yellow-200"
                          : "bg-gray-50 hover:bg-gray-100 border-gray-200 text-gray-700"
                      }`}
                    >
                      <Smartphone className="w-5 h-5 text-yellow-600" />
                      <span className="text-[11px] font-bold">MTN MoMo</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedMethod("bank_transfer")}
                      className={`p-2.5 rounded-xl border text-center transition flex flex-col items-center justify-center space-y-1 ${
                        selectedMethod === "bank_transfer"
                          ? "bg-blue-50 border-2 border-blue-600 text-blue-900 font-bold shadow-xs ring-2 ring-blue-200"
                          : "bg-gray-50 hover:bg-gray-100 border-gray-200 text-gray-700"
                      }`}
                    >
                      <Building className="w-5 h-5 text-blue-700" />
                      <span className="text-[11px] font-bold">Afriland Bank</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedMethod("interac")}
                      className={`p-2.5 rounded-xl border text-center transition flex flex-col items-center justify-center space-y-1 ${
                        selectedMethod === "interac"
                          ? "bg-amber-50 border-2 border-amber-600 text-amber-900 font-bold shadow-xs ring-2 ring-amber-200"
                          : "bg-gray-50 hover:bg-gray-100 border-gray-200 text-gray-700"
                      }`}
                    >
                      <Send className="w-5 h-5 text-amber-600" />
                      <span className="text-[11px]">Interac Canada</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedMethod("card")}
                      className={`p-2.5 rounded-xl border text-center transition flex flex-col items-center justify-center space-y-1 ${
                        selectedMethod === "card"
                          ? "bg-emerald-50 border-2 border-emerald-600 text-emerald-900 font-bold shadow-xs ring-2 ring-emerald-200"
                          : "bg-gray-50 hover:bg-gray-100 border-gray-200 text-gray-700"
                      }`}
                    >
                      <CreditCard className="w-5 h-5 text-emerald-600" />
                      <span className="text-[11px]">Carte Visa/MC</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedMethod("promo")}
                      className={`p-2.5 rounded-xl border text-center transition flex flex-col items-center justify-center space-y-1 ${
                        selectedMethod === "promo"
                          ? "bg-purple-50 border-2 border-purple-600 text-purple-900 font-bold shadow-xs ring-2 ring-purple-200"
                          : "bg-gray-50 hover:bg-gray-100 border-gray-200 text-gray-700"
                      }`}
                    >
                      <KeyRound className="w-5 h-5 text-purple-600" />
                      <span className="text-[11px]">Code Pass</span>
                    </button>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3.5 pt-1">
                  {/* METHOD 1 & 1B: ORANGE MONEY / MTN MOBILE MONEY */}
                  {(selectedMethod === "orange_money" || selectedMethod === "mtn_momo") && (() => {
                    const isMtn = selectedMethod === "mtn_momo";
                    const displayPhone = isMtn ? mtnPhone : orangePhone;
                    const copyPhoneValue = isMtn ? "+237673728155" : "+237694374187";
                    const copyKey = isMtn ? "mtn" : "orange";
                    const methodTitle = isMtn
                      ? saspayConfig.configured && !useManualMobileFallback
                        ? "Paiement Automatique MTN Mobile Money (SasPay)"
                        : "Coordonnées Officielles MTN Mobile Money (MoMo)"
                      : saspayConfig.configured && !useManualMobileFallback
                      ? "Paiement Automatique Orange Money (SasPay)"
                      : "Coordonnées Officielles Orange Money Cameroun";
                    const methodShort = isMtn ? "MTN MoMo" : "Orange Money";
                    const isSasPayAuto = saspayConfig.configured && !useManualMobileFallback;
                    return (
                      <div
                        className={`space-y-3 p-4 rounded-2xl border shadow-xs ${
                          isMtn ? "bg-yellow-50/70 border-yellow-300" : "bg-orange-50/70 border-orange-200"
                        }`}
                      >
                        <div
                          className={`flex items-center justify-between pb-2 border-b ${
                            isMtn ? "border-yellow-300" : "border-orange-200"
                          }`}
                        >
                          <span
                            className={`font-extrabold text-xs uppercase tracking-wide flex items-center space-x-1.5 ${
                              isMtn ? "text-yellow-950" : "text-orange-950"
                            }`}
                          >
                            <Smartphone className={`w-4 h-4 ${isMtn ? "text-yellow-600" : "text-orange-600"}`} />
                            <span>{methodTitle}</span>
                          </span>
                          <span
                            className={`px-2 py-0.5 font-bold rounded-md text-[10px] ${
                              isMtn ? "bg-yellow-500 text-yellow-950" : "bg-orange-600 text-white"
                            }`}
                          >
                            14 500 FCFA
                          </span>
                        </div>

                        {isSasPayAuto ? (
                          <div className="space-y-2.5 pt-1">
                            <div className="p-2.5 bg-white border border-indigo-200 rounded-xl flex items-center justify-between text-[11px]">
                              <span className="font-semibold text-indigo-950">
                                Activation automatique immédiate après validation sur votre téléphone
                              </span>
                              {saspayConfig.mode === "sandbox" && (
                                <span className="px-2 py-0.5 bg-amber-100 text-amber-900 font-bold rounded text-[10px] shrink-0">
                                  Mode Test
                                </span>
                              )}
                            </div>

                            <div>
                              <label className="block text-gray-800 font-bold mb-1 text-[11px]">
                                1. Votre nom et prénom complet :
                              </label>
                              <input
                                type="text"
                                required
                                value={mobileSenderName}
                                onChange={(e) => setMobileSenderName(e.target.value)}
                                placeholder="ex: Jean Pierre Nguema"
                                className={`w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs focus:ring-2 ${
                                  isMtn ? "focus:ring-yellow-500" : "focus:ring-orange-500"
                                }`}
                              />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              <div>
                                <label className="block text-gray-800 font-bold mb-1 text-[11px]">
                                  2. Numéro {methodShort} à débiter :
                                </label>
                                <input
                                  type="tel"
                                  required
                                  value={mobileSenderPhone}
                                  onChange={(e) => setMobileSenderPhone(e.target.value)}
                                  placeholder={isMtn ? "+237 6 7X XX XX XX" : "+237 6 9X XX XX XX"}
                                  className={`w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs font-mono focus:ring-2 ${
                                    isMtn ? "focus:ring-yellow-500" : "focus:ring-orange-500"
                                  }`}
                                />
                              </div>

                              <div>
                                <label className="block text-gray-800 font-bold mb-1 text-[11px]">
                                  3. E-mail (reçu optionnel) :
                                </label>
                                <input
                                  type="email"
                                  value={customerEmail}
                                  onChange={(e) => setCustomerEmail(e.target.value)}
                                  placeholder="vous@exemple.com"
                                  className={`w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs focus:ring-2 ${
                                    isMtn ? "focus:ring-yellow-500" : "focus:ring-orange-500"
                                  }`}
                                />
                              </div>
                            </div>

                            <div className="flex justify-end">
                              <button
                                type="button"
                                onClick={() => setUseManualMobileFallback(true)}
                                className="text-[11px] text-gray-600 hover:text-gray-900 underline font-medium"
                              >
                                Déjà payé manuellement ? Saisir un ID SMS
                              </button>
                            </div>
                          </div>
                        ) : (
                          <>
                            {/* Official Coordinates Card (Manual Fallback) */}
                            <div
                              className={`bg-white p-3 rounded-xl border space-y-2 text-xs ${
                                isMtn ? "border-yellow-300" : "border-orange-200"
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-gray-600 shrink-0">Numéro de transfert :</span>
                                <div className="flex items-center space-x-2">
                                  <strong className="text-sm font-mono font-black text-gray-900">{displayPhone}</strong>
                                  <button
                                    type="button"
                                    onClick={() => handleCopy(copyPhoneValue, copyKey)}
                                    className={`px-2 py-1 rounded text-[11px] font-bold flex items-center space-x-1 ${
                                      isMtn
                                        ? "bg-yellow-100 hover:bg-yellow-200 text-yellow-900"
                                        : "bg-orange-100 hover:bg-orange-200 text-orange-800"
                                    }`}
                                  >
                                    {copiedField === copyKey ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                                    <span>{copiedField === copyKey ? "Copié !" : "Copier"}</span>
                                  </button>
                                </div>
                              </div>

                              <div className="flex items-center justify-between">
                                <span className="text-gray-600">Nom du bénéficiaire :</span>
                                <strong className="font-black text-gray-900 text-xs">{mobileBeneficiaryName}</strong>
                              </div>

                              <div className="flex items-center justify-between">
                                <span className="text-gray-600">Montant à transférer :</span>
                                <strong className={`font-extrabold ${isMtn ? "text-yellow-800" : "text-orange-700"}`}>
                                  14 500 FCFA (Pass 1 Mois)
                                </strong>
                              </div>
                            </div>

                            {/* Declaration Form Fields */}
                            <div className="space-y-2 pt-1">
                              <div>
                                <label className="block text-gray-800 font-bold mb-1 text-[11px]">
                                  1. Nom et prénom de l'expéditeur (tel qu'affiché sur {methodShort}) :
                                </label>
                                <input
                                  type="text"
                                  required
                                  value={mobileSenderName}
                                  onChange={(e) => setMobileSenderName(e.target.value)}
                                  placeholder="ex: Jean Pierre Nguema"
                                  className={`w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs focus:ring-2 ${
                                    isMtn ? "focus:ring-yellow-500" : "focus:ring-orange-500"
                                  }`}
                                />
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                <div>
                                  <label className="block text-gray-800 font-bold mb-1 text-[11px]">
                                    2. Votre numéro {methodShort} :
                                  </label>
                                  <input
                                    type="tel"
                                    required
                                    value={mobileSenderPhone}
                                    onChange={(e) => setMobileSenderPhone(e.target.value)}
                                    placeholder={isMtn ? "+237 6 8X XX XX XX" : "+237 6 9X XX XX XX"}
                                    className={`w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs font-mono focus:ring-2 ${
                                      isMtn ? "focus:ring-yellow-500" : "focus:ring-orange-500"
                                    }`}
                                  />
                                </div>

                                <div>
                                  <label className="block text-gray-800 font-bold mb-1 text-[11px]">
                                    3. ID de transaction {methodShort} (SMS) :
                                  </label>
                                  <input
                                    type="text"
                                    required
                                    value={mobileTxId}
                                    onChange={(e) => setMobileTxId(e.target.value)}
                                    placeholder={isMtn ? "ex: 1234567890..." : "ex: MP260208.1402..."}
                                    className={`w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs font-mono font-bold focus:ring-2 uppercase ${
                                      isMtn ? "focus:ring-yellow-500" : "focus:ring-orange-500"
                                    }`}
                                  />
                                </div>
                              </div>

                              <div className="flex items-center justify-between gap-2">
                                <p className="text-[10px] text-gray-500 italic">
                                  Accès immédiat au Mode Examen Réel dès soumission. L'administrateur (M. {mobileBeneficiaryDisplay}) vérifiera la transaction et conserve la possibilité d'ajuster l'accès à tout moment.
                                </p>
                                {saspayConfig.configured && (
                                  <button
                                    type="button"
                                    onClick={() => setUseManualMobileFallback(false)}
                                    className="text-[11px] text-indigo-700 hover:text-indigo-900 underline font-bold shrink-0"
                                  >
                                    Revenir à SasPay Auto
                                  </button>
                                )}
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    );
                  })()}

                  {/* METHOD 2: AFRILAND FIRST BANK */}
                  {selectedMethod === "bank_transfer" && (
                    <div className="space-y-3 bg-blue-50/70 p-4 rounded-2xl border border-blue-200 shadow-xs">
                      <div className="flex items-center justify-between pb-2 border-b border-blue-200">
                        <span className="font-extrabold text-blue-950 text-xs uppercase tracking-wide flex items-center space-x-1.5">
                          <Building className="w-4 h-4 text-blue-700" />
                          <span>Coordonnées Bancaires (Afriland First Bank)</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => setIsAttestationModalOpen(true)}
                          className="px-2.5 py-1 bg-blue-700 hover:bg-blue-800 text-white rounded-md text-[10px] font-bold flex items-center space-x-1 shadow-xs"
                        >
                          <FileText className="w-3 h-3" />
                          <span>Attestation Officielle</span>
                        </button>
                      </div>

                      <div className="bg-white p-3 rounded-xl border border-blue-200 space-y-1.5 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Banque & Agence :</span>
                          <strong className="text-gray-900">{bankName}</strong>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Titulaire du compte :</span>
                          <strong className="font-bold text-blue-950">{bankBeneficiaryName}</strong>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Code SWIFT (BIC) :</span>
                          <div className="flex items-center space-x-1.5">
                            <strong className="font-mono text-gray-900">{swiftCode}</strong>
                            <button
                              type="button"
                              onClick={() => handleCopy(swiftCode, "swift")}
                              className="text-blue-600 hover:text-blue-800 text-[10px] font-bold"
                            >
                              {copiedField === "swift" ? "Copié !" : "Copier"}
                            </button>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">N° de Compte :</span>
                          <div className="flex items-center space-x-1.5">
                            <strong className="font-mono font-bold text-gray-900">{ribAccount}</strong>
                            <button
                              type="button"
                              onClick={() => handleCopy(ribAccount, "acc")}
                              className="text-blue-600 hover:text-blue-800 text-[10px] font-bold"
                            >
                              {copiedField === "acc" ? "Copié !" : "Copier"}
                            </button>
                          </div>
                        </div>
                        <div className="p-2 bg-blue-50/80 rounded-lg border border-blue-200">
                          <span className="text-[10px] text-gray-600 block mb-0.5">IBAN International :</span>
                          <div className="flex items-center justify-between">
                            <strong className="font-mono text-xs text-blue-950">{iban}</strong>
                            <button
                              type="button"
                              onClick={() => handleCopy("CM2110005000590774619105190", "iban")}
                              className="px-2 py-0.5 bg-blue-700 text-white rounded text-[10px] font-bold"
                            >
                              {copiedField === "iban" ? "Copié !" : "Copier IBAN"}
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                        <div>
                          <label className="block text-gray-800 font-bold mb-1 text-[11px]">
                            Nom complet du donneur d'ordre :
                          </label>
                          <input
                            type="text"
                            required
                            value={bankSenderName}
                            onChange={(e) => setBankSenderName(e.target.value)}
                            placeholder="Nom sur votre ordre de virement"
                            className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-gray-800 font-bold mb-1 text-[11px]">
                            Référence du virement bancaire :
                          </label>
                          <input
                            type="text"
                            required
                            value={bankRefId}
                            onChange={(e) => setBankRefId(e.target.value)}
                            placeholder="ex: VIR-2026-AFRILAND"
                            className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs font-mono font-bold"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* METHOD 3: INTERAC */}
                  {selectedMethod === "interac" && (
                    <div className="space-y-2.5 bg-amber-50/70 p-4 rounded-2xl border border-amber-200">
                      <span className="font-extrabold text-amber-950 block text-xs uppercase">
                        Virement Interac e-Transfer (Canada) :
                      </span>
                      <div className="bg-white p-3 rounded-xl border border-amber-200 space-y-1 text-xs">
                        <p className="text-gray-700">
                          - Destinataire e-Transfer : <strong className="font-mono text-gray-900">mbohoufifen@gmail.com</strong><br />
                          - Question secrète : <strong>Test de Français</strong><br />
                          - Réponse secrète : <strong className="font-mono text-gray-900">TCF2026</strong><br />
                          - Montant : <strong>29.99 CAD</strong>
                        </p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div>
                          <label className="block text-gray-800 font-bold mb-1 text-[11px]">Nom émetteur :</label>
                          <input
                            type="text"
                            value={interacSenderName}
                            onChange={(e) => setInteracSenderName(e.target.value)}
                            placeholder="Votre nom"
                            className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-gray-800 font-bold mb-1 text-[11px]">N° de référence Interac :</label>
                          <input
                            type="text"
                            required
                            value={interacRef}
                            onChange={(e) => setInteracRef(e.target.value)}
                            placeholder="ex: INT-88927492-QC"
                            className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs font-mono font-bold"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* METHOD 4: CARTE BANCAIRE */}
                  {selectedMethod === "card" && (
                    <div className="space-y-2.5 bg-emerald-50/60 p-4 rounded-2xl border border-emerald-200">
                      {saspayConfig.configured ? (
                        <>
                          <div className="flex items-center justify-between pb-1 border-b border-emerald-200">
                            <span className="font-extrabold text-emerald-950 text-xs uppercase tracking-wide flex items-center space-x-1.5">
                              <CreditCard className="w-4 h-4 text-emerald-700" />
                              <span>Paiement Sécurisé par Carte (SasPay)</span>
                            </span>
                            {saspayConfig.mode === "sandbox" && (
                              <span className="px-2 py-0.5 bg-amber-100 text-amber-900 font-bold rounded text-[10px]">
                                Mode Test
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-emerald-900 leading-relaxed">
                            Vous serez redirigé vers la page chiffrée officielle SasPay pour payer <strong>14 500 FCFA</strong> par carte Visa / Mastercard sans saisir vos coordonnées bancaires ici.
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <div>
                              <label className="block text-gray-700 font-bold mb-1 text-[11px]">Votre nom complet :</label>
                              <input
                                type="text"
                                required
                                value={cardName}
                                onChange={(e) => setCardName(e.target.value)}
                                placeholder="ex: Jean Dupont"
                                className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs"
                              />
                            </div>
                            <div>
                              <label className="block text-gray-700 font-bold mb-1 text-[11px]">E-mail (reçu optionnel) :</label>
                              <input
                                type="email"
                                value={customerEmail}
                                onChange={(e) => setCustomerEmail(e.target.value)}
                                placeholder="vous@exemple.com"
                                className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs"
                              />
                            </div>
                          </div>
                        </>
                      ) : (
                        <>
                          <div>
                            <label className="block text-gray-700 font-bold mb-1 text-[11px]">Nom sur la carte :</label>
                            <input
                              type="text"
                              required
                              value={cardName}
                              onChange={(e) => setCardName(e.target.value)}
                              placeholder="ex: Jean Dupont"
                              className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs"
                            />
                          </div>
                          <div>
                            <label className="block text-gray-700 font-bold mb-1 text-[11px]">Numéro de carte :</label>
                            <input
                              type="text"
                              required
                              value={cardNumber}
                              onChange={(e) => setCardNumber(e.target.value)}
                              placeholder="4532 •••• •••• 8842 (Visa, MasterCard)"
                              className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs font-mono"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="block text-gray-700 font-bold mb-1 text-[11px]">Expiration :</label>
                              <input
                                type="text"
                                required
                                value={cardExpiry}
                                onChange={(e) => setCardExpiry(e.target.value)}
                                placeholder="MM/AA"
                                className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs text-center font-mono"
                              />
                            </div>
                            <div>
                              <label className="block text-gray-700 font-bold mb-1 text-[11px]">CVV :</label>
                              <input
                                type="password"
                                required
                                maxLength={4}
                                value={cardCvv}
                                onChange={(e) => setCardCvv(e.target.value)}
                                placeholder="123"
                                className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs text-center font-mono"
                              />
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  )}

                  {/* METHOD 5: CODE PASS / VALIDATION DIRECTE ADMIN */}
                  {selectedMethod === "promo" && (
                    <div className="space-y-2.5 bg-purple-50/70 p-4 rounded-2xl border border-purple-200">
                      <label className="block text-purple-950 font-bold text-xs uppercase">
                        Saisissez votre code d'activation fourni par l'administrateur :
                      </label>
                      <input
                        type="text"
                        required
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        placeholder="ex: TCF-4F9A-8C12"
                        className="w-full px-3.5 py-2.5 bg-white border border-purple-300 rounded-xl font-mono font-bold uppercase tracking-wider text-xs focus:ring-2 focus:ring-purple-600"
                      />
                      <p className="text-[11px] text-gray-600 leading-relaxed">
                        Saisissez le code pass créé par l'administrateur (valable <strong>30 jours</strong>) pour débloquer instantanément l'accès au Mode Examen Réel.
                      </p>
                    </div>
                  )}

                  {/* Submit Action Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 bg-gradient-to-r from-red-600 via-rose-600 to-indigo-700 hover:from-red-700 hover:to-indigo-800 text-white font-extrabold rounded-xl text-sm shadow-md transition flex items-center justify-center space-x-2 active:scale-95 disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>TRANSMISSION EN COURS...</span>
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-4 h-4" />
                        <span>
                          {selectedMethod === "promo"
                            ? "ACTIVER LE CODE ET DÉBLOQUER LE PASS"
                            : saspayConfig.configured &&
                              ((selectedMethod === "orange_money" && !useManualMobileFallback) ||
                                (selectedMethod === "mtn_momo" && !useManualMobileFallback) ||
                                selectedMethod === "card")
                            ? "PAYER 14 500 FCFA VIA SASPAY"
                            : "SOUMETTRE MA DÉCLARATION DE PAIEMENT"}
                        </span>
                      </>
                    )}
                  </button>
                </form>

                <p className="text-[11px] text-center text-gray-500 pt-1">
                  {saspayConfig.configured &&
                  ((selectedMethod === "orange_money" && !useManualMobileFallback) ||
                    (selectedMethod === "mtn_momo" && !useManualMobileFallback) ||
                    selectedMethod === "card")
                    ? "Paiement vérifié automatiquement via SasPay : dès confirmation, votre accès Examen Réel (30 jours) s'ouvre immédiatement."
                    : "L'accès au Mode Examen Réel s'ouvre directement après envoi. L'administrateur peut vérifier la transaction, désactiver ou réactiver votre accès à tout moment."}
                </p>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Attestation Fullscreen Modal */}
      {isAttestationModalOpen && (
        <div className="fixed inset-0 z-[150] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-hidden flex flex-col shadow-2xl">
            <div className="p-4 bg-blue-900 text-white flex items-center justify-between">
              <span className="font-bold text-sm">Attestation de Domiciliation Bancaire Afriland First Bank</span>
              <button
                onClick={() => setIsAttestationModalOpen(false)}
                className="p-1 rounded-full bg-white/10 hover:bg-white/20 text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 overflow-y-auto flex-1 flex justify-center bg-gray-100">
              <img
                src="/assets/aistudio/Screenshot_20261107-173047_Gallery_3ab357eb.jpg"
                alt="Document officiel Afriland First Bank"
                className="max-w-full h-auto rounded-lg shadow-md border border-gray-300"
              />
            </div>
            <div className="p-4 bg-white border-t border-gray-200 flex justify-between items-center text-xs">
              <span className="text-gray-600 font-semibold">Titulaire : MOUCHILI MBOHOU MOUSTAPHA</span>
              <button
                onClick={() => setIsAttestationModalOpen(false)}
                className="px-4 py-2 bg-blue-700 text-white rounded-xl font-bold"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
