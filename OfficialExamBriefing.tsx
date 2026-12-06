import React, { useState } from "react";
import {
  ShieldAlert,
  Clock,
  Headphones,
  BookOpen,
  PenTool,
  Mic,
  CheckCircle2,
  AlertTriangle,
  Play,
  ArrowRight,
  Info,
} from "lucide-react";
import { ModuleType } from "../types";
import { audioAutoplayManager } from "../utils/audioAutoplayManager";

export interface ExamSeriesOption {
  id: string;
  label: string;
  badge?: string;
  description?: string;
  isNew?: boolean;
}

interface OfficialExamBriefingProps {
  module: ModuleType;
  onStartExam: (selectedSeriesId?: string) => void;
  onCancelExam?: () => void;
  examSeriesOptions?: ExamSeriesOption[];
}

export const OfficialExamBriefing: React.FC<OfficialExamBriefingProps> = ({
  module,
  onStartExam,
  onCancelExam,
  examSeriesOptions,
}) => {
  const [hasAcknowledged, setHasAcknowledged] = useState(false);
  const [selectedSeriesId, setSelectedSeriesId] = useState<string>("random");

  const getModuleInfo = () => {
    switch (module) {
      case "CO":
        return {
          title: "Épreuve Officielle de Compréhension Orale",
          shortName: "Compréhension Orale (CO)",
          icon: <Headphones className="w-8 h-8 text-blue-600" />,
          duration: "35 minutes environ",
          questionsCount: "39 questions à choix multiple (A, B, C, D)",
          rules: [
            "Démarrage sonore immédiat : dès que vous cliquez sur Commencer l'épreuve, la première bande sonore démarre automatiquement.",
            "Écoute continue et pause interdite : une fois la lecture commencée, il est strictement impossible de mettre en pause ou de réécouter l'enregistrement.",
            "Compte à rebours de réflexion : à la fin de l'écoute, vous disposez d'un temps strict (15 à 25 s) pour sélectionner votre réponse (A, B, C ou D).",
            "Passage automatique obligatoire : vous ne pouvez pas passer manuellement à la question suivante. Dès que le temps du minuteur est écoulé (0 s), le système passe tout seul à la question suivante et l'audio suivant se lance automatiquement.",
            "Sujets d'examen exclusifs : par défaut, une série est tirée au sort parmi 27 sujets d'Examen Réel (dont les 5 nouvelles séries thématiques inédites 27 à 31). Vous pouvez aussi choisir directement une série ci-dessous."
          ],
          nclcTarget: "Niveau B2 (NCLC 7) requis pour l'immigration canadienne (28 bonnes réponses minimum)."
        };
      case "CE":
        return {
          title: "Épreuve Officielle de Compréhension Écrite",
          shortName: "Compréhension Écrite (CE)",
          icon: <BookOpen className="w-8 h-8 text-indigo-600" />,
          duration: "60 minutes consécutives",
          questionsCount: "39 questions à choix multiple sur documents écrits",
          rules: [
            "Documents authentiques : textes progressifs du niveau A1 (petites annonces) au niveau C2 (extraits d'essais philosophiques et sociologiques).",
            "Chronomètre global strict : un compte à rebours de 60 minutes s'affiche en permanence. À zéro minute, l'épreuve est soumise automatiquement.",
            "Navigation : vous pouvez naviguer entre les questions non encore répondues durant les 60 minutes de l'épreuve.",
            "Une seule réponse correcte par question parmi les 4 options proposées (A, B, C ou D)."
          ],
          nclcTarget: "Niveau B2 (NCLC 7) requis pour l'Entrée Express IRCC (28 bonnes réponses minimum)."
        };
      case "EE":
        return {
          title: "Épreuve Officielle d'Expression Écrite",
          shortName: "Expression Écrite (EE)",
          icon: <PenTool className="w-8 h-8 text-amber-600" />,
          duration: "60 minutes pour les 3 tâches",
          questionsCount: "3 tâches d'écriture obligatoires",
          rules: [
            "Tâche 1 : Rédaction d'un message descriptif ou d'invitation (60 à 120 mots — pondération 20%).",
            "Tâche 2 : Rédaction d'un article, d'un compte rendu ou d'un courrier (120 à 150 mots — pondération 35%).",
            "Tâche 3 : Rédaction d'un texte d'opinion argumenté comparant deux avis (120 à 180 mots — pondération 45%).",
            "Règle stricte de longueur : moins que le minimum ou plus que le maximum de mots demandés donne automatiquement lieu à une note de A1 (NCLC < 4) sur la tâche.",
            "Notation officielle TCF Canada : chaque tâche possède sa propre notation (/20, CECRL et NCLC) selon le barème rigoureux France Éducation International (consignes, orthographe, grammaire, cohérence)."
          ],
          nclcTarget: "Score minimal visé : 10 à 15/20 pour atteindre le palier NCLC 7 (B2)."
        };
      case "EO":
        return {
          title: "Épreuve Officielle d'Expression Orale",
          shortName: "Expression Orale (EO)",
          icon: <Mic className="w-8 h-8 text-rose-600" />,
          duration: "12 minutes au total",
          questionsCount: "3 tâches d'expression orale",
          rules: [
            "Tâche 1 (2 min) : Entretien dirigé sans préparation (se présenter, parler de son parcours et de son projet canadien).",
            "Tâche 2 (5 min 30) : Exercice en interaction (2 minutes de préparation puis 3 min 30 de dialogue où le candidat pose des questions à l'examinateur).",
            "Tâche 3 (4 min 30) : Expression d'un point de vue sans préparation sur un sujet de société.",
            "Enregistrement continu : vous parlez au microphone face à l'examinateur virtuel. Vos réponses sont retranscrites et analysées avec le barème officiel."
          ],
          nclcTarget: "Score minimal visé : 10 à 15/20 pour atteindre le palier NCLC 7 (B2)."
        };
      default:
        return {
          title: "Session Officielle Examen Réel TCF Canada",
          shortName: "Examen Réel",
          icon: <ShieldAlert className="w-8 h-8 text-blue-600" />,
          duration: "Temps officiel",
          questionsCount: "Sujets officiels",
          rules: ["Conditions strictes d'examen sans aide."],
          nclcTarget: "Niveau B2 / NCLC 7."
        };
    }
  };

  const info = getModuleInfo();

  return (
    <div className="max-w-4xl mx-auto my-6 p-4 sm:p-6 bg-white border border-gray-200 rounded-3xl shadow-xl animate-in fade-in duration-300">
      {/* Official Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-gray-100">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-red-50 text-red-700 rounded-2xl border border-red-200 shadow-xs">
            {info.icon}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-black uppercase tracking-wider bg-red-600 text-white px-2 py-0.5 rounded-md">
                Session Examen Réel
              </span>
              <span className="text-xs text-gray-500 font-semibold">
                Normes France Éducation International & IRCC
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold font-serif text-gray-950 mt-0.5">
              {info.title}
            </h1>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-xs bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-200 text-gray-700 font-medium shrink-0">
          <Clock className="w-4 h-4 text-red-600" />
          <span>Durée : <strong>{info.duration}</strong></span>
        </div>
      </div>

      {/* Protocol Banner */}
      <div className="mt-5 p-4 rounded-2xl bg-amber-50/70 border border-amber-200 flex items-start space-x-3 text-xs text-amber-950">
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <strong className="block text-sm font-bold text-amber-950 mb-0.5">
            Mise en garde officielle avant le démarrage :
          </strong>
          <span>
            Les sujets de cette session sont <strong>totalement exclusifs et distincts des séries d'entraînement</strong>. Dès le démarrage, les conditions réelles d'examen sont appliquées sans interruption possible.
          </span>
        </div>
      </div>

      {/* Rules list */}
      <div className="mt-6 space-y-4">
        <h2 className="text-sm font-bold uppercase tracking-wider text-gray-900 flex items-center space-x-2">
          <Info className="w-4 h-4 text-blue-600" />
          <span>Règles et conditions d'examen ({info.questionsCount})</span>
        </h2>

        <div className="grid grid-cols-1 gap-2.5">
          {info.rules.map((rule, idx) => (
            <div
              key={idx}
              className="p-3.5 bg-gray-50/80 rounded-2xl border border-gray-200 flex items-start space-x-3 text-xs text-gray-800"
            >
              <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-900 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                {idx + 1}
              </div>
              <p className="leading-relaxed">{rule}</p>
            </div>
          ))}
        </div>
      </div>

      {/* NCLC Target Info */}
      <div className="mt-5 p-3.5 bg-emerald-50 rounded-2xl border border-emerald-200 flex items-center space-x-3 text-xs text-emerald-950">
        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
        <div>
          <strong>Objectif Entrée Express Canada :</strong> {info.nclcTarget}
        </div>
      </div>

      {/* Optional Real Exam Series Picker for CO / CE */}
      {examSeriesOptions && examSeriesOptions.length > 0 && (
        <div className="mt-6 p-4 bg-blue-50/70 border border-blue-200 rounded-2xl space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="real-exam-series-select"
              className="text-xs font-extrabold uppercase tracking-wider text-blue-950"
            >
              Choix du sujet d'Examen Réel ({examSeriesOptions.length} sujets disponibles)
            </label>
            <span className="text-[11px] font-semibold text-blue-800 bg-white px-2.5 py-0.5 rounded-md border border-blue-200">
              Nouvelles séries thématiques 27 à 31 incluses
            </span>
          </div>

          <select
            id="real-exam-series-select"
            value={selectedSeriesId}
            onChange={(e) => setSelectedSeriesId(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-white border border-blue-300 rounded-xl text-xs sm:text-sm font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="random">
              Tirage aléatoire officiel (recommandé — sujet renouvelé automatiquement)
            </option>
            {examSeriesOptions.some((o) => o.isNew) && (
              <optgroup label="Nouvelles séries thématiques inédites (Séries 27 à 31)">
                {examSeriesOptions
                  .filter((o) => o.isNew)
                  .map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
              </optgroup>
            )}
            <optgroup label="Série officielle & séries thématiques avancées (Séries 6 à 26)">
              {examSeriesOptions
                .filter((o) => !o.isNew)
                .map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
            </optgroup>
          </select>

          {selectedSeriesId !== "random" && (
            <p className="text-xs text-blue-900 bg-white/90 px-3 py-2 rounded-xl border border-blue-100">
              {examSeriesOptions.find((o) => o.id === selectedSeriesId)?.description ||
                "Série complète de 39 questions en conditions réelles d'examen."}
            </p>
          )}
        </div>
      )}

      {/* Acknowledgment Checkbox */}
      <div className="mt-6 p-4 bg-slate-50 border border-slate-200 rounded-2xl">
        <label className="flex items-start space-x-3 cursor-pointer text-xs select-none">
          <input
            type="checkbox"
            checked={hasAcknowledged}
            onChange={(e) => setHasAcknowledged(e.target.checked)}
            className="w-4 h-4 text-red-600 rounded border-gray-300 focus:ring-red-500 mt-0.5"
          />
          <span className="font-semibold text-gray-800 leading-normal">
            Je confirme avoir lu et compris l'ensemble des règles ci-dessus. Je suis prêt à commencer l'épreuve dans les conditions officielles du TCF Canada (chronomètre actif, audio unique et passage automatique).
          </span>
        </label>
      </div>

      {/* Bottom Start Action Button */}
      <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-gray-100">
        {onCancelExam ? (
          <button
            type="button"
            onClick={onCancelExam}
            className="w-full sm:w-auto px-5 py-2.5 text-xs font-bold text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition"
          >
            Retourner au mode entraînement libre
          </button>
        ) : <div />}

        <button
          type="button"
          onClick={() => {
            audioAutoplayManager.prime();
            onStartExam(selectedSeriesId);
          }}
          disabled={!hasAcknowledged}
          className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-red-600 via-rose-600 to-indigo-900 hover:from-red-700 hover:to-indigo-950 text-white font-extrabold text-sm rounded-xl transition shadow-lg flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-98"
        >
          <Play className="w-4 h-4 fill-white" />
          <span>COMMENCER L'ÉPREUVE OFFICIELLE MAINTENANT</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
