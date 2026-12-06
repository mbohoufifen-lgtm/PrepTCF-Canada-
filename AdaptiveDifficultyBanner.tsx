import React, { useState } from "react";
import { ModuleType } from "../types";
import {
  DifficultySetting,
  EffectiveDifficulty,
  getDifficultyRecommendation,
  getEffectiveDifficulty,
  saveDifficultySettings,
  loadDifficultySettings,
  SectionDifficultySettings,
} from "../utils/difficultyEngine";
import {
  Sparkles,
  SlidersHorizontal,
  BrainCircuit,
  Info,
  TrendingUp,
  Target,
  Zap,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

interface AdaptiveDifficultyBannerProps {
  module: ModuleType;
  moduleTitle: string;
  onDifficultyChange?: (setting: DifficultySetting, effective: EffectiveDifficulty) => void;
}

export const AdaptiveDifficultyBanner: React.FC<AdaptiveDifficultyBannerProps> = ({
  module,
  moduleTitle,
  onDifficultyChange,
}) => {
  // Collapsible state: HIDDEN BY DEFAULT as requested by user
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [settings, setSettings] = useState<SectionDifficultySettings>(loadDifficultySettings());
  const [showDetailModal, setShowDetailModal] = useState<boolean>(false);

  const currentSetting: DifficultySetting = settings[module] || "adaptive";
  const recommendation = getDifficultyRecommendation(module);
  const effectiveDifficulty = getEffectiveDifficulty(module, currentSetting);

  const handleSelectSetting = (newSetting: DifficultySetting) => {
    const updated = { ...settings, [module]: newSetting };
    setSettings(updated);
    saveDifficultySettings(updated);
    const newEffective = getEffectiveDifficulty(module, newSetting);
    if (onDifficultyChange) {
      onDifficultyChange(newSetting, newEffective);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-2xs mb-4 overflow-hidden transition-all">
      {/* Clickable Collapsible Bar ("Bande Déroulante") */}
      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-3 sm:px-4 sm:py-3 bg-gradient-to-r from-slate-50 via-blue-50/40 to-indigo-50/30 hover:bg-blue-50/70 border-b border-gray-100 transition text-left cursor-pointer select-none"
        title="Cliquez pour afficher ou masquer les réglages d'adaptativité et niveau"
      >
        <div className="flex items-center space-x-2.5 min-w-0">
          <div className="p-1.5 bg-blue-600 text-white rounded-lg shadow-2xs shrink-0">
            <SlidersHorizontal className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-bold text-gray-900 text-xs sm:text-sm">
                Adaptativité & Niveau de Difficulté
              </span>
              <span className="text-[10px] font-extrabold px-1.5 py-0.2 bg-blue-100 text-blue-800 rounded border border-blue-200">
                {module}
              </span>
            </div>
            <div className="text-[11px] text-gray-500 flex items-center gap-1.5 truncate mt-0.5">
              <span>Niveau actif :</span>
              <span className="font-bold text-gray-800">
                {currentSetting === "all" && "📋 Examen Complet (39 Qs A1-C2)"}
                {currentSetting !== "all" && effectiveDifficulty === "easy" && "🟢 Facile (A1-A2)"}
                {currentSetting !== "all" && effectiveDifficulty === "medium" && "🔵 Intermédiaire (B1-B2)"}
                {currentSetting !== "all" && effectiveDifficulty === "hard" && "🟣 Avancé (C1-C2)"}
              </span>
              {currentSetting === "adaptive" && (
                <span className="text-amber-700 font-semibold inline-flex items-center gap-0.5">
                  <Sparkles className="w-3 h-3 text-amber-500 inline" /> (Calibré par l'IA)
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Accordion Toggle Indicator */}
        <div className="flex items-center space-x-1.5 text-xs font-semibold text-blue-700 bg-white/90 hover:bg-white px-2.5 py-1 rounded-lg border border-blue-200 shadow-2xs shrink-0 ml-2">
          <span>{isExpanded ? "Masquer" : "Afficher les réglages"}</span>
          {isExpanded ? (
            <ChevronUp className="w-4 h-4 text-blue-600" />
          ) : (
            <ChevronDown className="w-4 h-4 text-blue-600" />
          )}
        </div>
      </button>

      {/* Expanded Content (Only visible when user toggles the bande déroulante) */}
      {isExpanded && (
        <div className="p-4 sm:p-5 space-y-4 animate-in fade-in duration-200 border-t border-gray-100">
          {/* Header Row with Diagnostic Button */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100">
            <div className="text-xs text-gray-600">
              <span className="font-bold text-gray-900 block mb-0.5">Mode d'entraînement & Difficulté :</span>
              <span>Choisissez un palier ciblé ou laissez l'IA calibrer les questions selon vos scores.</span>
            </div>

            {/* AI Recommendation Badge / Button */}
            <button
              type="button"
              onClick={() => setShowDetailModal(!showDetailModal)}
              className="flex items-center space-x-2 px-3 py-1.5 bg-amber-50 hover:bg-amber-100/80 border border-amber-200 text-amber-900 rounded-xl text-xs font-semibold transition shrink-0"
            >
              <BrainCircuit className="w-4 h-4 text-amber-600 animate-pulse" />
              <span>Diagnostic & Recommandation IA</span>
              {showDetailModal ? (
                <ChevronUp className="w-3.5 h-3.5 text-amber-700" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 text-amber-700" />
              )}
            </button>
          </div>

          {/* Interactive Difficulty Level Selector Grid */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-gray-800 uppercase tracking-wider">
              Choisissez votre palier pour cette épreuve :
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {/* Option 1: Adaptatif IA */}
              <button
                type="button"
                onClick={() => handleSelectSetting("adaptive")}
                className={`p-3 rounded-xl border text-left transition-all relative cursor-pointer ${
                  currentSetting === "adaptive"
                    ? "bg-amber-50 border-amber-400 ring-2 ring-amber-400/50 shadow-sm"
                    : "bg-white border-gray-200 hover:border-amber-300 hover:bg-amber-50/30"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-xs text-amber-900 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    <span>Adaptatif IA (Recommandé)</span>
                  </span>
                  {currentSetting === "adaptive" && (
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                  )}
                </div>
                <p className="text-[11px] text-gray-600 leading-tight">
                  L'IA calibre automatiquement le niveau des questions selon votre historique.
                </p>
                <div className="mt-2 text-[10px] font-bold text-amber-800 bg-amber-100/70 px-2 py-0.5 rounded inline-block">
                  Actuel : {recommendation.levelLabel}
                </div>
              </button>

              {/* Option 2: Facile A1-A2 */}
              <button
                type="button"
                onClick={() => handleSelectSetting("easy")}
                className={`p-3 rounded-xl border text-left transition-all relative cursor-pointer ${
                  currentSetting === "easy"
                    ? "bg-emerald-50 border-emerald-400 ring-2 ring-emerald-400/50 shadow-sm"
                    : "bg-white border-gray-200 hover:border-emerald-300 hover:bg-emerald-50/30"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-xs text-emerald-900 flex items-center gap-1.5">
                    <span>🟢 Facile (A1 - A2)</span>
                  </span>
                  {currentSetting === "easy" && (
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  )}
                </div>
                <p className="text-[11px] text-gray-600 leading-tight">
                  Questions de base pour acquérir les réflexes et consolider les acquis.
                </p>
                <div className="mt-2 text-[10px] font-bold text-emerald-800 bg-emerald-100/70 px-2 py-0.5 rounded inline-block">
                  Questions A1 & A2 (1-12)
                </div>
              </button>

              {/* Option 3: Intermédiaire B1-B2 */}
              <button
                type="button"
                onClick={() => handleSelectSetting("medium")}
                className={`p-3 rounded-xl border text-left transition-all relative cursor-pointer ${
                  currentSetting === "medium"
                    ? "bg-blue-50 border-blue-400 ring-2 ring-blue-400/50 shadow-sm"
                    : "bg-white border-gray-200 hover:border-blue-300 hover:bg-blue-50/30"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-xs text-blue-900 flex items-center gap-1.5">
                    <span>🔵 Intermédiaire (B1 - B2)</span>
                  </span>
                  {currentSetting === "medium" && (
                    <span className="w-2 h-2 rounded-full bg-blue-500" />
                  )}
                </div>
                <p className="text-[11px] text-gray-600 leading-tight">
                  Palier clé pour le Canada / Entrée Express (NCLC 7 requis).
                </p>
                <div className="mt-2 text-[10px] font-bold text-blue-800 bg-blue-100/70 px-2 py-0.5 rounded inline-block">
                  Questions B1 & B2 (13-28)
                </div>
              </button>

              {/* Option 4: Avancé C1-C2 */}
              <button
                type="button"
                onClick={() => handleSelectSetting("hard")}
                className={`p-3 rounded-xl border text-left transition-all relative cursor-pointer ${
                  currentSetting === "hard"
                    ? "bg-purple-50 border-purple-400 ring-2 ring-purple-400/50 shadow-sm"
                    : "bg-white border-gray-200 hover:border-purple-300 hover:bg-purple-50/30"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-xs text-purple-900 flex items-center gap-1.5">
                    <span>🟣 Avancé (C1 - C2)</span>
                  </span>
                  {currentSetting === "hard" && (
                    <span className="w-2 h-2 rounded-full bg-purple-500" />
                  )}
                </div>
                <p className="text-[11px] text-gray-600 leading-tight">
                  Situations complexes, débats d'experts et vocabulaire soutenu.
                </p>
                <div className="mt-2 text-[10px] font-bold text-purple-800 bg-purple-100/70 px-2 py-0.5 rounded inline-block">
                  Questions C1 & C2 (29-39)
                </div>
              </button>

              {/* Option 5: Examen Complet 39 Questions */}
              <button
                type="button"
                onClick={() => handleSelectSetting("all")}
                className={`p-3 rounded-xl border text-left transition-all relative cursor-pointer ${
                  currentSetting === "all"
                    ? "bg-indigo-50 border-indigo-400 ring-2 ring-indigo-400/50 shadow-sm"
                    : "bg-white border-gray-200 hover:border-indigo-300 hover:bg-indigo-50/30"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-xs text-indigo-900 flex items-center gap-1.5">
                    <span>📋 Épreuve Complète (39 Qs)</span>
                  </span>
                  {currentSetting === "all" && (
                    <span className="w-2 h-2 rounded-full bg-indigo-500" />
                  )}
                </div>
                <p className="text-[11px] text-gray-600 leading-tight">
                  Format officiel complet : enchaînement progressif A1 ➔ C2.
                </p>
                <div className="mt-2 text-[10px] font-bold text-indigo-800 bg-indigo-100/70 px-2 py-0.5 rounded inline-block">
                  Toutes les 39 questions
                </div>
              </button>
            </div>
          </div>
            <div className="grid grid-cols-6 gap-1.5 pt-1">
              <div className="p-2 bg-emerald-50 border border-emerald-200 rounded-lg text-center">
                <div className="font-extrabold text-emerald-800 text-xs">A1</div>
                <div className="text-[9px] text-emerald-600 font-medium">Q. 1-6</div>
              </div>
              <div className="p-2 bg-teal-50 border border-teal-200 rounded-lg text-center">
                <div className="font-extrabold text-teal-800 text-xs">A2</div>
                <div className="text-[9px] text-teal-600 font-medium">Q. 7-12</div>
              </div>
              <div className="p-2 bg-blue-50 border border-blue-200 rounded-lg text-center">
                <div className="font-extrabold text-blue-800 text-xs">B1</div>
                <div className="text-[9px] text-blue-600 font-medium">Q. 13-20</div>
              </div>
              <div className="p-2 bg-indigo-50 border border-indigo-200 rounded-lg text-center">
                <div className="font-extrabold text-indigo-800 text-xs">B2</div>
                <div className="text-[9px] text-indigo-600 font-medium">Q. 21-28</div>
              </div>
              <div className="p-2 bg-purple-50 border border-purple-200 rounded-lg text-center">
                <div className="font-extrabold text-purple-800 text-xs">C1</div>
                <div className="text-[9px] text-purple-600 font-medium">Q. 29-34</div>
              </div>
              <div className="p-2 bg-pink-50 border border-pink-200 rounded-lg text-center">
                <div className="font-extrabold text-pink-800 text-xs">C2</div>
                <div className="text-[9px] text-pink-600 font-medium">Q. 35-39</div>
              </div>
            </div>

          {/* Adaptive Mode Status / Explanation Banner */}
          {currentSetting === "adaptive" && (
            <div className="p-3.5 rounded-xl bg-gradient-to-r from-amber-50 via-orange-50 to-yellow-50 border border-amber-200 text-xs text-amber-950 space-y-2 relative">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center space-x-2 font-bold text-amber-900">
                  <BrainCircuit className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Niveau Adaptatif Calculé : {recommendation.levelLabel}</span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-amber-200 text-amber-900 text-[10px] font-extrabold uppercase">
                  {recommendation.statsSummary}
                </span>
              </div>

              <p className="text-amber-900/90 leading-relaxed font-normal">{recommendation.reason}</p>

              <div className="flex items-center justify-between text-[11px] text-amber-800 pt-1 border-t border-amber-200/60">
                <span className="flex items-center space-x-1 font-medium">
                  <Target className="w-3.5 h-3.5 text-amber-600" />
                  <span>Objectif : {recommendation.nclcTarget}</span>
                </span>

                <button
                  type="button"
                  onClick={() => setShowDetailModal(true)}
                  className="text-amber-900 underline font-bold hover:text-amber-950"
                >
                  Pourquoi ce choix ?
                </button>
              </div>
            </div>
          )}

          {/* Detailed AI Recommendation Modal / Expansion Panel */}
          {showDetailModal && (
            <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 text-xs space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <div className="flex items-center space-x-2">
                  <Zap className="w-4 h-4 text-amber-500" />
                  <h4 className="font-bold text-gray-900 text-sm">
                    Rapport d'Adaptativité IA - {moduleTitle}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setShowDetailModal(false)}
                  className="text-gray-400 hover:text-gray-600 text-xs font-bold"
                >
                  Fermer ✕
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 bg-white rounded-lg border border-gray-200 shadow-2xs">
                  <span className="text-[10px] text-gray-500 uppercase font-bold block">Niveau Recommandé</span>
                  <span className="text-sm font-extrabold text-blue-700 block mt-0.5">
                    {recommendation.levelLabel}
                  </span>
                  <span className="text-[10px] text-gray-500">
                    CECRL: {recommendation.cecrlLevels.join(", ")}
                  </span>
                </div>

                <div className="p-3 bg-white rounded-lg border border-gray-200 shadow-2xs">
                  <span className="text-[10px] text-gray-500 uppercase font-bold block">Indice de Confiance IA</span>
                  <span className="text-sm font-extrabold text-emerald-600 block mt-0.5">
                    {recommendation.confidenceScore}%
                  </span>
                  <span className="text-[10px] text-gray-500">Basé sur {recommendation.totalAttempts} essai(s)</span>
                </div>

                <div className="p-3 bg-white rounded-lg border border-gray-200 shadow-2xs">
                  <span className="text-[10px] text-gray-500 uppercase font-bold block">Cible d'Immigration</span>
                  <span className="text-sm font-extrabold text-amber-700 block mt-0.5">
                    {recommendation.nclcTarget}
                  </span>
                  <span className="text-[10px] text-gray-500">Entrée Express / IRCC</span>
                </div>
              </div>

              <div className="p-3 bg-white rounded-lg border border-blue-100 text-gray-800 space-y-1.5">
                <div className="flex items-center space-x-1.5 font-bold text-blue-900 text-xs">
                  <Info className="w-3.5 h-3.5 text-blue-600" />
                  <span>Explication détaillée de la recommandation :</span>
                </div>
                <p className="text-xs text-gray-700 leading-relaxed">{recommendation.reason}</p>
              </div>

              <div className="flex items-center justify-between text-gray-500 text-[11px] pt-1">
                <span>Le système réévalue automatiquement votre niveau après chaque exercice.</span>
                <button
                  type="button"
                  onClick={() => handleSelectSetting("adaptive")}
                  className={`px-3 py-1 rounded-md text-xs font-bold transition ${
                    currentSetting === "adaptive"
                      ? "bg-amber-600 text-white"
                      : "bg-gray-200 hover:bg-amber-500 hover:text-white text-gray-800"
                  }`}
                >
                  Activer le mode Adaptatif IA
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
