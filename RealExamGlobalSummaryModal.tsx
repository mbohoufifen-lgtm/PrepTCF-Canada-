import React from "react";
import { UserExamResult, EEEvaluationResult, EOEvaluationResult } from "../types";
import {
  Award,
  CheckCircle2,
  Clock,
  Sparkles,
  TrendingUp,
  Download,
  RotateCcw,
  BookOpen,
  Headphones,
  PenTool,
  Mic,
  ShieldCheck,
  AlertCircle,
  HelpCircle,
  ExternalLink,
  Info,
} from "lucide-react";

export interface FullExamReportData {
  date: string;
  co: {
    score: number;
    total: number;
    tcfPoints: number;
    nclc: number;
    cefr: string;
    completed: boolean;
  };
  ce: {
    score: number;
    total: number;
    tcfPoints: number;
    nclc: number;
    cefr: string;
    completed: boolean;
  };
  ee: {
    scoreOutOf20: number;
    nclc: number;
    wordCount: number;
    completed: boolean;
    eval?: EEEvaluationResult | null;
  };
  eo: {
    scoreOutOf20: number;
    nclc: number;
    completed: boolean;
    eval?: EOEvaluationResult | null;
  };
}

interface RealExamGlobalSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  report: FullExamReportData;
  onRestartExam: () => void;
  onNavigateToScores?: () => void;
}

export const RealExamGlobalSummaryModal: React.FC<RealExamGlobalSummaryModalProps> = ({
  isOpen,
  onClose,
  report,
  onRestartExam,
  onNavigateToScores,
}) => {
  if (!isOpen) return null;

  // Calcul du NCLC Global et de l'admissibilité Entrée Express (Seuil NCLC 7 dans les 4 compétences)
  const nclcValues = [
    report.co.nclc,
    report.ce.nclc,
    report.ee.nclc,
    report.eo.nclc,
  ];
  const minNclc = Math.min(...nclcValues);
  const avgNclc = (
    nclcValues.reduce((acc, val) => acc + val, 0) / nclcValues.length
  ).toFixed(1);

  const isExpressEntryEligible = nclcValues.every((n) => n >= 7);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="relative bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="bg-gradient-to-r from-red-700 via-rose-800 to-indigo-950 text-white p-6 relative">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="px-2.5 py-0.5 rounded-full bg-amber-400 text-gray-950 text-[10px] font-black uppercase tracking-wider">
                  RAPPORT OFFICIEL COMPLET
                </span>
                <span className="text-xs text-rose-200 font-mono">
                  {report.date}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-serif font-black tracking-tight text-white flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-amber-300 shrink-0" />
                <span>Bilan Global de l'Examen Réel TCF Canada</span>
              </h2>
              <p className="text-xs text-rose-100/90">
                Synthèse certifiée des 4 épreuves : CO, CE, EE et EO selon les normes IRCC &amp; France Éducation International.
              </p>
            </div>

            {/* Global NCLC Badge */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-3 text-center sm:min-w-[140px] shrink-0">
              <span className="text-[10px] uppercase font-bold text-amber-300 block">
                NCLC Global Min.
              </span>
              <span className="text-3xl font-black text-white">
                {minNclc < 4 ? "NCLC < 4" : `NCLC ${minNclc}`}
              </span>
              <span className="text-[10px] text-gray-200 block mt-0.5">
                Moyenne : {avgNclc}
              </span>
            </div>
          </div>
        </div>

        {/* Express Entry Eligibility Status Box */}
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                isExpressEntryEligible
                  ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                  : "bg-amber-100 text-amber-800 border border-amber-300"
              }`}
            >
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-gray-900">
                {isExpressEntryEligible
                  ? "✅ Critère Entrée Express Atteint (NCLC 7+ validé dans les 4 rubriques)"
                  : "⚠️ Seuil Entrée Express NCLC 7 Non Atteint sur l'ensemble"}
              </h4>
              <p className="text-xs text-gray-600">
                {isExpressEntryEligible
                  ? "Félicitations ! Vous obtenez le maximum de points linguistique pour le bassin fédéral canadien."
                  : "Pour valider l'Entrée Express, chaque épreuve (CO, CE, EE, EO) doit obtenir au moins un niveau NCLC 7 (B2 minimum)."}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 self-end sm:self-auto shrink-0">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 rounded-lg text-xs font-semibold flex items-center space-x-1.5 shadow-2xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Imprimer / PDF</span>
            </button>
          </div>
        </div>

        {/* Scrollable Content: 4 Modules Breakdown */}
        <div className="p-6 overflow-y-auto space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* 1. Compréhension Orale (CO) */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:border-blue-300 transition space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 bg-blue-50 text-blue-800 rounded-lg border border-blue-200">
                    <Headphones className="w-5 h-5 text-blue-700" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-gray-900">
                      1. Compréhension Orale (CO)
                    </h4>
                    <span className="text-[11px] text-gray-500">
                      39 questions • Durée ~35 min
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="px-2.5 py-1 bg-blue-100 text-blue-800 text-xs font-extrabold rounded-full">
                    {report.co.nclc < 4 ? "NCLC < 4" : `NCLC ${report.co.nclc}`} ({report.co.cefr})
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 bg-gray-50 p-2.5 rounded-lg border border-gray-100 text-center">
                <div>
                  <span className="text-[10px] text-gray-500 font-bold block uppercase">
                    Bonnes rép.
                  </span>
                  <span className="text-base font-extrabold text-blue-700">
                    {report.co.score} / {report.co.total}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 font-bold block uppercase">
                    Score %
                  </span>
                  <span className="text-base font-extrabold text-gray-800">
                    {Math.round((report.co.score / report.co.total) * 100)}%
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 font-bold block uppercase">
                    Points TCF
                  </span>
                  <span className="text-base font-extrabold text-amber-700">
                    {report.co.tcfPoints} <span className="text-[10px] font-normal text-gray-500">/ 699</span>
                  </span>
                </div>
              </div>

              <p className="text-xs text-gray-600">
                {report.co.score === 0
                  ? "Aucune réponse enregistrée ou temps écoulé sans sélection."
                  : report.co.nclc >= 7
                  ? "Excellent ! Niveau B2+ validé pour la Compréhension Orale."
                  : "Poursuivez les entraînements pour atteindre le palier NCLC 7 (28/39 minimum)."}
              </p>
            </div>

            {/* 2. Compréhension Écrite (CE) */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:border-indigo-300 transition space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 bg-indigo-50 text-indigo-800 rounded-lg border border-indigo-200">
                    <BookOpen className="w-5 h-5 text-indigo-700" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-gray-900">
                      2. Compréhension Écrite (CE)
                    </h4>
                    <span className="text-[11px] text-gray-500">
                      39 questions • Durée 60 min
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="px-2.5 py-1 bg-indigo-100 text-indigo-800 text-xs font-extrabold rounded-full">
                    {report.ce.nclc < 4 ? "NCLC < 4" : `NCLC ${report.ce.nclc}`} ({report.ce.cefr})
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 bg-gray-50 p-2.5 rounded-lg border border-gray-100 text-center">
                <div>
                  <span className="text-[10px] text-gray-500 font-bold block uppercase">
                    Bonnes rép.
                  </span>
                  <span className="text-base font-extrabold text-indigo-700">
                    {report.ce.score} / {report.ce.total}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 font-bold block uppercase">
                    Score %
                  </span>
                  <span className="text-base font-extrabold text-gray-800">
                    {Math.round((report.ce.score / report.ce.total) * 100)}%
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 font-bold block uppercase">
                    Points TCF
                  </span>
                  <span className="text-base font-extrabold text-amber-700">
                    {report.ce.tcfPoints} <span className="text-[10px] font-normal text-gray-500">/ 699</span>
                  </span>
                </div>
              </div>

              <p className="text-xs text-gray-600">
                {report.ce.score === 0
                  ? "Aucune réponse enregistrée ou temps écoulé sans sélection."
                  : report.ce.nclc >= 7
                  ? "Excellent ! Niveau B2+ validé pour la Compréhension Écrite."
                  : "Poursuivez les entraînements pour atteindre le palier NCLC 7 (28/39 minimum)."}
              </p>
            </div>

            {/* 3. Expression Écrite (EE) */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:border-amber-300 transition space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 bg-amber-50 text-amber-800 rounded-lg border border-amber-200">
                    <PenTool className="w-5 h-5 text-amber-700" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-gray-900">
                      3. Expression Écrite (EE)
                    </h4>
                    <span className="text-[11px] text-gray-500">
                      3 tâches • Durée 60 min
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="px-2.5 py-1 bg-amber-100 text-amber-900 text-xs font-extrabold rounded-full">
                    {report.ee.nclc < 4 || report.ee.scoreOutOf20 < 4 ? "NCLC < 4" : `NCLC ${report.ee.nclc}`}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 bg-gray-50 p-2.5 rounded-lg border border-gray-100 text-center">
                <div>
                  <span className="text-[10px] text-gray-500 font-bold block uppercase">
                    Note Estimée
                  </span>
                  <span className="text-base font-extrabold text-amber-800">
                    {report.ee.scoreOutOf20} / 20
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 font-bold block uppercase">
                    Mots Rédigés
                  </span>
                  <span className="text-base font-extrabold text-gray-800">
                    {report.ee.wordCount} mots
                  </span>
                </div>
              </div>

              <p className="text-xs text-gray-600">
                {report.ee.eval?.commentaireGlobal
                  ? `"${report.ee.eval.commentaireGlobal.slice(0, 120)}..."`
                  : report.ee.wordCount === 0
                  ? "Copie blanche rendue à la fin du temps imparti."
                  : "Épreuve d'expression écrite enregistrée et évaluée."}
              </p>
            </div>

            {/* 4. Expression Orale (EO) */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:border-rose-300 transition space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 bg-rose-50 text-rose-800 rounded-lg border border-rose-200">
                    <Mic className="w-5 h-5 text-rose-700" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-gray-900">
                      4. Expression Orale (EO)
                    </h4>
                    <span className="text-[11px] text-gray-500">
                      3 tâches • Durée 12 min
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="px-2.5 py-1 bg-rose-100 text-rose-900 text-xs font-extrabold rounded-full">
                    {report.eo.nclc < 4 || report.eo.scoreOutOf20 < 4 ? "NCLC < 4" : `NCLC ${report.eo.nclc}`}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 bg-gray-50 p-2.5 rounded-lg border border-gray-100 text-center">
                <div>
                  <span className="text-[10px] text-gray-500 font-bold block uppercase">
                    Note Estimée
                  </span>
                  <span className="text-base font-extrabold text-rose-700">
                    {report.eo.scoreOutOf20} / 20
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 font-bold block uppercase">
                    Entretien Vocal
                  </span>
                  <span className="text-xs font-bold text-gray-700 flex items-center justify-center h-full">
                    {report.eo.scoreOutOf20 === 0 ? "Non enregistré" : "Évalué par IA"}
                  </span>
                </div>
              </div>

              <p className="text-xs text-gray-600">
                {report.eo.eval?.conseilsExam
                  ? `"${report.eo.eval.conseilsExam.slice(0, 120)}..."`
                  : report.eo.scoreOutOf20 === 0
                  ? "Aucune prise de parole détectée lors de l'épreuve."
                  : "Épreuve d'expression orale enregistrée et évaluée."}
              </p>
            </div>
          </div>

          {/* Official Conversion Reminder */}
          <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-blue-900 flex items-start space-x-3">
            <Info className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-bold block">
                Rappel de la grille de correspondance officielle NCLC / IRCC Canada :
              </span>
              <p className="text-blue-800 text-[11px] leading-relaxed">
                • <strong>NCLC 7 (B2) :</strong> CO (458-502 pts / 28+), CE (453-498 pts / 28+), EE (10-11/20), EO (10-11/20).
                <br />
                • <strong>NCLC 9 (C1) :</strong> CO (523-548 pts), CE (524-548 pts), EE (14-15/20), EO (14-15/20).
                <br />
                • <strong>NCLC 10+ (C2) :</strong> CO (549-699 pts), CE (549-699 pts), EE (16-20/20), EO (16-20/20).
              </p>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-5 bg-gray-100 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-2 border border-gray-300 text-gray-700 rounded-xl text-xs font-semibold hover:bg-white transition"
          >
            Fermer le bilan
          </button>

          <div className="flex items-center space-x-2.5 w-full sm:w-auto justify-end">
            {onNavigateToScores && (
              <button
                onClick={() => {
                  onClose();
                  onNavigateToScores();
                }}
                className="w-full sm:w-auto px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-sm transition flex items-center justify-center space-x-1.5"
              >
                <TrendingUp className="w-4 h-4" />
                <span>Consulter mes statistiques</span>
              </button>
            )}

            <button
              onClick={() => {
                onClose();
                onRestartExam();
              }}
              className="w-full sm:w-auto px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-sm transition flex items-center justify-center space-x-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Passer une nouvelle session d'examen réel</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
