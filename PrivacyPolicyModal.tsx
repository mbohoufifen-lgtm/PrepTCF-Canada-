import React, { useState } from "react";
import {
  ShieldCheck,
  X,
  MessageCircle,
  Mail,
  Lock,
  Mic,
  Database,
  FileText,
  UserCheck,
  AlertCircle,
  Copy,
  Check,
  ArrowLeft,
  Globe,
} from "lucide-react";

const WHATSAPP_DISPLAY = "+216 27 212 656";
const WHATSAPP_CLEAN = "21627212656";
const SUPPORT_EMAIL = "mbohoufifen@gmail.com";

export const PrivacyPolicyContent: React.FC = () => {
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  const handleCopy = (value: string, key: string) => {
    navigator.clipboard.writeText(value);
    setCopiedItem(key);
    setTimeout(() => setCopiedItem(null), 2000);
  };

  const whatsappUrl = `https://wa.me/${WHATSAPP_CLEAN}?text=${encodeURIComponent(
    "Bonjour, je vous contacte depuis l'application PrepTCF Canada concernant un problème ou une question sur la politique de confidentialité."
  )}`;

  return (
    <div className="space-y-6 text-sm text-gray-700 leading-relaxed">
      {/* Header summary */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start space-x-3">
        <ShieldCheck className="w-6 h-6 text-[#1E3A8A] shrink-0 mt-0.5" />
        <div>
          <p className="font-bold text-blue-950">
            PrepTCF Canada - Simulateur Examen &amp; Annales 2018-2026
          </p>
          <p className="text-xs text-blue-800 mt-1">
            Dernière mise à jour : 15 novembre 2026 — Cette politique explique comment vos données sont collectées, utilisées et protégées lors de votre préparation au TCF Canada.
          </p>
        </div>
      </div>

      {/* Prominent Support / Problem Contact Banner */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 space-y-3">
        <div className="flex items-center space-x-2 text-emerald-950 font-bold">
          <AlertCircle className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>Un problème technique, de connexion, de paiement ou une question sur vos données ?</span>
        </div>
        <p className="text-xs text-emerald-900">
          Notre support direct est joignable à tout moment par WhatsApp ou par e-mail pour vous assister rapidement ou traiter toute demande liée à vos données personnelles :
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="bg-white border border-emerald-200 rounded-lg p-3 flex items-center justify-between gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2.5 text-emerald-700 hover:text-emerald-900 font-bold"
            >
              <MessageCircle className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-gray-500 font-semibold">
                  WhatsApp Support
                </span>
                <span className="text-sm font-extrabold">{WHATSAPP_DISPLAY}</span>
              </div>
            </a>
            <button
              type="button"
              onClick={() => handleCopy("+21627212656", "wa")}
              className="p-1.5 text-gray-500 hover:text-emerald-700 hover:bg-emerald-50 rounded-md transition"
              title="Copier le numéro WhatsApp"
            >
              {copiedItem === "wa" ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>

          <div className="bg-white border border-blue-200 rounded-lg p-3 flex items-center justify-between gap-2">
            <a
              href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("Support PrepTCF Canada - Assistance")}`}
              className="flex items-center space-x-2.5 text-blue-700 hover:text-blue-900 font-bold min-w-0"
            >
              <Mail className="w-5 h-5 text-blue-600 shrink-0" />
              <div className="min-w-0">
                <span className="block text-[10px] uppercase tracking-wider text-gray-500 font-semibold">
                  E-mail Support
                </span>
                <span className="text-sm font-extrabold truncate block">{SUPPORT_EMAIL}</span>
              </div>
            </a>
            <button
              type="button"
              onClick={() => handleCopy(SUPPORT_EMAIL, "email")}
              className="p-1.5 text-gray-500 hover:text-blue-700 hover:bg-blue-50 rounded-md transition shrink-0"
              title="Copier l'adresse e-mail"
            >
              {copiedItem === "email" ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Section 1 */}
      <section className="space-y-2">
        <h3 className="font-bold text-gray-900 flex items-center space-x-2 text-base">
          <FileText className="w-4 h-4 text-[#1E3A8A]" />
          <span>1. Données collectées et finalités</span>
        </h3>
        <p>
          Dans le cadre de l’utilisation de la plateforme <strong>PrepTCF Canada</strong>, nous collectons uniquement les données strictement nécessaires au fonctionnement du simulateur et à la gestion de votre accès :
        </p>
        <ul className="list-disc pl-5 space-y-1 text-gray-600">
          <li>
            <strong>Données de compte et d’authentification :</strong> nom complet, identifiant ou adresse e-mail, mot de passe, statut d’accès (Entraînement ou Examen Réel) et code pass éventuel.
          </li>
          <li>
            <strong>Sécurité et liaison d’appareil :</strong> identifiant technique de session et nom simplifié de l’appareil afin de prévenir le partage non autorisé d’un même compte.
          </li>
          <li>
            <strong>Données pédagogiques et scores :</strong> réponses aux séries de Compréhension Orale et Écrite, textes rédigés en Expression Écrite, transcriptions/évaluations en Expression Orale, scores NCLC et historique de progression.
          </li>
          <li>
            <strong>Vérification des paiements (Mode Examen Réel) :</strong> en cas de déclaration de paiement (Orange Money, MTN Mobile Money, virement bancaire, Interac, etc.), le nom de l’expéditeur, le numéro de téléphone le cas échéant et la référence de transaction saisis volontairement pour validation manuelle.
          </li>
        </ul>
      </section>

      {/* Section 2 */}
      <section className="space-y-2">
        <h3 className="font-bold text-gray-900 flex items-center space-x-2 text-base">
          <Mic className="w-4 h-4 text-rose-600" />
          <span>2. Utilisation du microphone et des enregistrements audio</span>
        </h3>
        <p>
          L’application demande l’autorisation d’accéder au <strong>microphone</strong> uniquement lorsque vous lancez les exercices d’<strong>Expression Orale</strong> :
        </p>
        <ul className="list-disc pl-5 space-y-1 text-gray-600">
          <li>Le microphone n’est jamais activé en arrière-plan ni en dehors des épreuves orales que vous démarrez volontairement.</li>
          <li>L’audio capturé sert exclusivement à la transcription de votre prise de parole et à la génération d’une évaluation pédagogique selon les critères officiels du TCF Canada (niveaux CECRL / NCLC).</li>
        </ul>
      </section>

      {/* Section 3 */}
      <section className="space-y-2">
        <h3 className="font-bold text-gray-900 flex items-center space-x-2 text-base">
          <Globe className="w-4 h-4 text-indigo-600" />
          <span>3. Traitement par IA et services tiers</span>
        </h3>
        <p className="text-gray-600">
          Certaines fonctionnalités avancées (synthèse vocale des dialogues de Compréhension Orale, correction détaillée d’Expression Écrite et d’Expression Orale) transitent par notre serveur applicatif sécurisé vers des services d’intelligence artificielle générative. Si la synchronisation cloud est activée par l’administrateur, l’historique de progression peut être sauvegardé sur une base de données Supabase configurée à cet effet.
        </p>
        <p className="text-gray-600">
          <strong>Nous ne vendons, ne louons et ne partageons jamais vos données personnelles avec des annonceurs ou des courtiers en données.</strong>
        </p>
      </section>

      {/* Section 4 */}
      <section className="space-y-2">
        <h3 className="font-bold text-gray-900 flex items-center space-x-2 text-base">
          <Database className="w-4 h-4 text-emerald-600" />
          <span>4. Stockage local, conservation et sécurité</span>
        </h3>
        <ul className="list-disc pl-5 space-y-1 text-gray-600">
          <li>
            Votre navigateur conserve localement (via <code className="bg-gray-100 px-1 rounded text-xs">localStorage</code>) votre session active, vos préférences de difficulté et votre historique local de scores afin d’assurer une reprise fluide même en cas de coupure réseau.
          </li>
          <li>
            Les données de compte sont conservées pendant la durée de validité de votre accès à la plateforme et peuvent être supprimées à tout moment sur simple demande ou par l’administrateur.
          </li>
          <li>
            Des mesures techniques de contrôle d’accès et de validation serveur protègent votre compte contre les accès non autorisés.
          </li>
        </ul>
      </section>

      {/* Section 5 */}
      <section className="space-y-2">
        <h3 className="font-bold text-gray-900 flex items-center space-x-2 text-base">
          <UserCheck className="w-4 h-4 text-amber-600" />
          <span>5. Vos droits (Accès, rectification, suppression)</span>
        </h3>
        <p className="text-gray-600">
          Vous disposez d’un droit d’accès, de rectification, de déliaison d’appareil et de suppression définitive de votre compte et de vos données associées. Pour exercer l’un de ces droits ou signaler tout incident, contactez directement le responsable de la plateforme :
        </p>
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-3.5 text-xs text-gray-800 space-y-1">
          <p>
            <strong>WhatsApp :</strong>{" "}
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-700 font-bold hover:underline">
              {WHATSAPP_DISPLAY}
            </a>
          </p>
          <p>
            <strong>E-mail :</strong>{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`} className="text-blue-700 font-bold hover:underline">
              {SUPPORT_EMAIL}
            </a>
          </p>
        </div>
      </section>

      {/* Section 6 */}
      <section className="space-y-2">
        <h3 className="font-bold text-gray-900 flex items-center space-x-2 text-base">
          <Lock className="w-4 h-4 text-gray-700" />
          <span>6. Modifications de cette politique</span>
        </h3>
        <p className="text-gray-600">
          Nous pouvons mettre à jour la présente politique de confidentialité afin de refléter les évolutions fonctionnelles ou réglementaires de PrepTCF Canada. En cas de question ou de difficulté d’utilisation, privilégiez toujours le contact WhatsApp ou e-mail indiqué ci-dessus pour une prise en charge rapide.
        </p>
      </section>
    </div>
  );
};

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[130] bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="bg-[#1E3A8A] text-white px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-2.5">
            <ShieldCheck className="w-6 h-6 text-emerald-300" />
            <div>
              <h2 className="text-base sm:text-lg font-bold tracking-tight">
                Politique de Confidentialité &amp; Assistance
              </h2>
              <p className="text-[11px] text-blue-200">
                Protection des données et support direct WhatsApp / E-mail
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition"
            aria-label="Fermer la politique de confidentialité"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto flex-1">
          <PrivacyPolicyContent />
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 bg-gray-50 border-t border-gray-200 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <span className="text-xs text-gray-500">
            Support : <strong className="text-gray-800">{WHATSAPP_DISPLAY}</strong> •{" "}
            <strong className="text-gray-800">{SUPPORT_EMAIL}</strong>
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-[#1E3A8A] hover:bg-blue-800 text-white rounded-lg text-xs font-bold transition"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};

export const StandalonePrivacyPolicyPage: React.FC<{ onReturnToApp: () => void }> = ({ onReturnToApp }) => {
  return (
    <div className="min-h-screen bg-[#F3F4F6] text-gray-900 flex flex-col">
      <header className="bg-[#1E3A8A] text-white shadow-md">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <ShieldCheck className="w-6 h-6 text-emerald-300 shrink-0" />
            <div>
              <h1 className="text-base sm:text-lg font-bold">Politique de Confidentialité</h1>
              <p className="text-xs text-blue-200">PrepTCF Canada - Simulateur Examen &amp; Annales 2018-2026</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onReturnToApp}
            className="px-3.5 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-xs font-bold flex items-center space-x-1.5 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Retour à l'application</span>
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sm:p-8">
          <PrivacyPolicyContent />
        </div>
      </main>
    </div>
  );
};
