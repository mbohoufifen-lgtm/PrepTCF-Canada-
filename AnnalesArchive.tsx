import React, { useState } from "react";
import { ModuleType, EETopic, EOTopic } from "../types";
import { ANNALES_EXPRESSION_ECRITE, ANNALES_EXPRESSION_ORALE } from "../data/annalesTopics";
import { Archive, Search, Filter, Calendar, BookOpen, PenTool, Mic, ArrowRight, Sparkles, CheckCircle, HelpCircle } from "lucide-react";

interface AnnalesArchiveProps {
  onSelectEETopic: (topic: EETopic) => void;
  onSelectEOTopic: (topic: EOTopic) => void;
}

export const AnnalesArchive: React.FC<AnnalesArchiveProps> = ({
  onSelectEETopic,
  onSelectEOTopic,
}) => {
  const [activeType, setActiveType] = useState<"ALL" | "EE" | "EO">("ALL");
  const [selectedYear, setSelectedYear] = useState<string>("ALL");
  const [selectedTask, setSelectedTask] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const yearsList = ["2026", "2025", "2024", "2023", "2022", "2021", "2020", "2019", "2018"];

  // Combine and filter EE and EO topics
  const filteredEE = ANNALES_EXPRESSION_ECRITE.filter((topic) => {
    if (activeType === "EO") return false;
    if (selectedYear !== "ALL" && topic.year.toString() !== selectedYear) return false;
    if (selectedTask !== "ALL" && topic.taskNumber.toString() !== selectedTask) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        topic.title.toLowerCase().includes(q) ||
        topic.prompt.toLowerCase().includes(q) ||
        topic.theme.toLowerCase().includes(q) ||
        topic.keyVocabulary.some((v) => v.toLowerCase().includes(q))
      );
    }
    return true;
  });

  const filteredEO = ANNALES_EXPRESSION_ORALE.filter((topic) => {
    if (activeType === "EE") return false;
    if (selectedYear !== "ALL" && topic.year.toString() !== selectedYear) return false;
    if (selectedTask !== "ALL" && topic.taskNumber.toString() !== selectedTask) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        topic.title.toLowerCase().includes(q) ||
        topic.prompt.toLowerCase().includes(q) ||
        topic.theme.toLowerCase().includes(q) ||
        topic.keyVocabulary.some((v) => v.toLowerCase().includes(q))
      );
    }
    return true;
  });

  const totalResultsCount = filteredEE.length + filteredEO.length;

  return (
    <div className="max-w-6xl mx-auto space-y-6 my-6 text-white">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-950/80 via-slate-900 to-slate-900 border border-amber-500/30 rounded-2xl p-6 shadow-xl space-y-3">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-amber-500/20 text-amber-400 rounded-xl border border-amber-500/30">
            <Archive className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-100 tracking-tight">
              Annales & Sujets TCF Canada (2018 - 2026)
            </h2>
            <p className="text-xs text-slate-300">
              Banque complète des sujets réels traités lors des sessions officielles des 8 dernières années en Expression Écrite et Expression Orale
            </p>
          </div>
        </div>

        {/* Quick Stats badges */}
        <div className="flex flex-wrap gap-2 pt-2 text-xs">
          <span className="bg-amber-500/10 text-amber-300 px-3 py-1 rounded-lg border border-amber-500/20 font-semibold">
            📚 {ANNALES_EXPRESSION_ECRITE.length} sujets d'Expression Écrite
          </span>
          <span className="bg-rose-500/10 text-rose-300 px-3 py-1 rounded-lg border border-rose-500/20 font-semibold">
            🗣️ {ANNALES_EXPRESSION_ORALE.length} sujets d'Expression Orale
          </span>
          <span className="bg-emerald-500/10 text-emerald-300 px-3 py-1 rounded-lg border border-emerald-500/20 font-semibold">
            🗓️ Couverture complète 2018 à 2026
          </span>
        </div>
      </div>

      {/* Search & Filters Toolbar */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl shadow-lg space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-3">
          {/* Search bar */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher par thème, mot-clé, sujet (ex: télétravail, environnement)..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* Module Filter */}
          <div className="md:col-span-3">
            <select
              value={activeType}
              onChange={(e) => setActiveType(e.target.value as any)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
            >
              <option value="ALL">Tous les modules (EE + EO)</option>
              <option value="EE">✍️ Expression Écrite seulement</option>
              <option value="EO">🗣️ Expression Orale seulement</option>
            </select>
          </div>

          {/* Year Filter */}
          <div className="md:col-span-2">
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
            >
              <option value="ALL">Toutes les années</option>
              {yearsList.map((y) => (
                <option key={y} value={y}>
                  Année {y}
                </option>
              ))}
            </select>
          </div>

          {/* Task Filter */}
          <div className="md:col-span-2">
            <select
              value={selectedTask}
              onChange={(e) => setSelectedTask(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
            >
              <option value="ALL">Toutes les tâches</option>
              <option value="1">Tâche 1</option>
              <option value="2">Tâche 2</option>
              <option value="3">Tâche 3</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-400 pt-1 border-t border-slate-800">
          <span>{totalResultsCount} sujet(s) trouvé(s) correspondant à vos critères</span>
          {(searchQuery || selectedYear !== "ALL" || selectedTask !== "ALL" || activeType !== "ALL") && (
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedYear("ALL");
                setSelectedTask("ALL");
                setActiveType("ALL");
              }}
              className="text-amber-400 hover:underline font-semibold"
            >
              Réinitialiser les filtres
            </button>
          )}
        </div>
      </div>

      {/* Subject Cards Grid */}
      <div className="space-y-6">
        {/* Expression Écrite Section */}
        {filteredEE.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center space-x-2 border-b border-slate-800 pb-2">
              <PenTool className="w-5 h-5 text-amber-400" />
              <h3 className="font-bold text-lg text-slate-100">Sujets d'Expression Écrite ({filteredEE.length})</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredEE.map((ee) => (
                <div
                  key={ee.id}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl hover:border-amber-500/50 transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="bg-amber-500/20 text-amber-300 text-xs px-2.5 py-0.5 rounded-full font-bold border border-amber-500/30">
                          Tâche {ee.taskNumber}
                        </span>
                        <span className="bg-slate-800 text-slate-300 text-xs px-2 py-0.5 rounded font-mono font-semibold">
                          {ee.year}
                        </span>
                      </div>
                      <span className="text-xs text-amber-400 font-semibold">{ee.theme}</span>
                    </div>

                    <h4 className="font-bold text-base text-slate-100">{ee.title}</h4>

                    <p className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-xs text-slate-300 font-serif leading-relaxed italic">
                      "{ee.prompt}"
                    </p>

                    <div className="flex items-center justify-between text-xs text-slate-400 bg-slate-950/60 p-2 rounded-lg">
                      <span>Exigence mots :</span>
                      <span className="font-bold text-amber-300">
                        {ee.minWords} - {ee.maxWords} mots
                      </span>
                    </div>

                    {/* Vocabulary chips */}
                    <div className="flex flex-wrap gap-1">
                      {ee.keyVocabulary.slice(0, 4).map((v, idx) => (
                        <span key={idx} className="bg-slate-800 text-slate-300 text-[10px] px-2 py-0.5 rounded">
                          {v}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => onSelectEETopic(ee)}
                    className="w-full py-2.5 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs rounded-xl transition shadow flex items-center justify-center space-x-2"
                  >
                    <span>Rédiger ce sujet dans le simulateur</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Expression Orale Section */}
        {filteredEO.length > 0 && (
          <div className="space-y-4 pt-4">
            <div className="flex items-center space-x-2 border-b border-slate-800 pb-2">
              <Mic className="w-5 h-5 text-rose-400" />
              <h3 className="font-bold text-lg text-slate-100">Sujets d'Expression Orale ({filteredEO.length})</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredEO.map((eo) => (
                <div
                  key={eo.id}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl hover:border-rose-500/50 transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="bg-rose-500/20 text-rose-300 text-xs px-2.5 py-0.5 rounded-full font-bold border border-rose-500/30">
                          Tâche {eo.taskNumber}
                        </span>
                        <span className="bg-slate-800 text-slate-300 text-xs px-2 py-0.5 rounded font-mono font-semibold">
                          {eo.year}
                        </span>
                      </div>
                      <span className="text-xs text-rose-400 font-semibold">{eo.theme}</span>
                    </div>

                    <h4 className="font-bold text-base text-slate-100">{eo.title}</h4>

                    <p className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-xs text-slate-300 font-serif leading-relaxed italic">
                      "{eo.prompt}"
                    </p>

                    <div className="flex items-center justify-between text-xs text-slate-400 bg-slate-950/60 p-2 rounded-lg">
                      <span>Durée recommandée :</span>
                      <span className="font-bold text-rose-300">
                        {Math.round(eo.speakTimeSeconds / 60)} minutes
                      </span>
                    </div>

                    {/* Vocabulary chips */}
                    <div className="flex flex-wrap gap-1">
                      {eo.keyVocabulary.slice(0, 4).map((v, idx) => (
                        <span key={idx} className="bg-slate-800 text-slate-300 text-[10px] px-2 py-0.5 rounded">
                          {v}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => onSelectEOTopic(eo)}
                    className="w-full py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl transition shadow flex items-center justify-center space-x-2"
                  >
                    <span>Pratiquer ce sujet à l'oral</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {totalResultsCount === 0 && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400 space-y-3">
            <Search className="w-12 h-12 text-slate-600 mx-auto" />
            <p className="font-semibold text-slate-200">Aucun sujet ne correspond à vos critères de recherche.</p>
            <p className="text-xs text-slate-500">Essayez de modifier votre mot-clé ou d'élargir l'année sélectionnée.</p>
          </div>
        )}
      </div>
    </div>
  );
};
