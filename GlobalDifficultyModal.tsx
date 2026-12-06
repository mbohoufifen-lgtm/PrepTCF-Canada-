import React, { useState } from "react";
import { ModuleType } from "../types";
import {
  DifficultySetting,
  EffectiveDifficulty,
  SectionDifficultySettings,
  loadDifficultySettings,
  saveDifficultySettings,
  getDifficultyRecommendation,
  getEffectiveDifficulty,
} from "../utils/difficultyEngine";
import { SlidersHorizontal, BrainCircuit, Check, X, Sparkles, Target } from "lucide-react";

interface GlobalDifficultyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSettingsUpdated?: () => void;
}

export const GlobalDifficultyModal: React.FC<GlobalDifficultyModalProps> = ({
  isOpen,
  onClose,
  onSettingsUpdated,
}) => {
  const [settings, setSettings] = useState<SectionDifficultySettings>(loadDifficultySettings());

  if (!isOpen) return null;

  const handleLevelChange = (module: ModuleType, level: DifficultySetting) => {
    const updated = { ...settings, [module]: level };
    setSettings(updated);
    saveDifficultySettings(updated);
    if (onSettingsUpdated) onSettingsUpdated();
  };

  const modules: { key: ModuleType; name: string; desc: string }[] = [
    { key: "CO", name: "Compréhension Orale", desc: "Écoute de documents audio et choix multiples (sur 699 pts)" },
    { key: "CE", name: "Compréhension Écrite", desc: "Lecture de textes administratifs et articles (sur 699 pts)" },
    { key: "EE", name: "Expression Écrite", desc: "Rédaction de 3 tâches évaluées par l'IA (sur 20 pts)" },
    { key: "EO", name: "Expression Orale", desc: "Mise en situation et enregistrement vocal (sur 20 pts)" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white border border-gray-200 rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto text-gray-900">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-[#1E3A8A] text-white rounded-xl shadow-sm">
              <SlidersHorizontal className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-serif text-gray-900">Format Officiel & Progression TCF</h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Progression continue du Niveau A1 au Niveau C2 (39 questions du plus facile au plus difficile).
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-700 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Informative Banner */}
        <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-950 space-y-2">
          <div className="font-bold text-blue-900 flex items-center space-x-1.5">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span>Examen Officiel TCF : Structure Progressive (39 Questions)</span>
          </div>
          <p className="text-blue-900/90 leading-relaxed">
            Conformément aux directives officielles de France Éducation International et d'IRCC pour le TCF Canada / TCF Tout Public, les questions ne sont pas sélectionnées par niveau manuel unique, mais s'enchaînent dans un ordre strictement croissant de difficulté (du Niveau A1 au Niveau C2) pour déterminer avec précision votre palier NCLC.
          </p>
        </div>

        {/* Section list */}
        <div className="space-y-4">
          {modules.map((m) => {
            const currentSetting = settings[m.key] || "adaptive";
            const effective = getEffectiveDifficulty(m.key, currentSetting);
            const rec = getDifficultyRecommendation(m.key);

            const options: { id: DifficultySetting; label: string; badge: string; color: string }[] = [
              { id: "adaptive", label: "Adaptatif IA", badge: `Recommandé : ${effective.toUpperCase()}`, color: "border-purple-300 text-purple-700 bg-purple-50" },
              { id: "easy", label: "Facile", badge: "A1-A2 (Q1-12)", color: "border-emerald-300 text-emerald-700 bg-emerald-50" },
              { id: "medium", label: "Intermédiaire", badge: "B1-B2 (Q13-28)", color: "border-blue-300 text-blue-700 bg-blue-50" },
              { id: "hard", label: "Avancé", badge: "C1-C2 (Q29-39)", color: "border-indigo-300 text-indigo-700 bg-indigo-50" },
              { id: "all", label: "Complet", badge: "A1 ➔ C2 (39 Qs)", color: "border-amber-300 text-amber-800 bg-amber-50" },
            ];

            return (
              <div key={m.key} className="p-4 rounded-xl border border-gray-200 bg-gray-50/70 space-y-3 hover:border-blue-200 transition">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-gray-900 text-sm">{m.name}</span>
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-[10px] font-extrabold rounded">
                      {m.key}
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-gray-500">
                    Niveau actuel : <span className="font-bold text-blue-700 uppercase">{currentSetting === "all" ? "Examen Complet" : currentSetting}</span>
                  </span>
                </div>

                <p className="text-xs text-gray-500">{m.desc}</p>

                {/* Interactive Level Buttons */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-1">
                  {options.map((opt) => {
                    const isSelected = currentSetting === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleLevelChange(m.key, opt.id)}
                        className={`px-2.5 py-2 rounded-lg text-left transition border flex flex-col justify-between ${
                          isSelected
                            ? "bg-[#1E3A8A] text-white border-[#1E3A8A] shadow-sm ring-2 ring-blue-300 ring-offset-1"
                            : "bg-white hover:bg-gray-100 text-gray-700 border-gray-200"
                        }`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <span className="text-xs font-bold leading-tight">{opt.label}</span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-amber-300 ml-1 shrink-0" />}
                        </div>
                        <span
                          className={`text-[9px] font-medium mt-1 truncate ${
                            isSelected ? "text-blue-200" : "text-gray-500"
                          }`}
                        >
                          {opt.badge}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="text-[11px] text-gray-600 bg-white p-2 rounded-lg border border-gray-200 flex items-center justify-between">
                  <span>Recommandation selon historique : <strong className="text-gray-800">{rec.levelLabel}</strong></span>
                  <span className="font-semibold text-blue-700">Objectif : {rec.nclcTarget}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
          <p className="text-xs text-gray-500">
            Les réglages sont sauvegardés automatiquement.
          </p>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-[#1E3A8A] hover:bg-blue-900 text-white rounded-md text-xs font-bold shadow-sm transition"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};
