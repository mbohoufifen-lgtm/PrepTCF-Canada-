import React, { useState } from "react";
import { TcfSeries } from "../types";
import { pickFreshRandomSeriesId, recordSeriesId } from "../utils/seriesRandomizer";
import { Layers, CheckCircle2, ChevronDown, ChevronUp, BookOpen, Headphones, PenTool, Mic, Info, Shuffle } from "lucide-react";

interface SeriesSelectorProps<T> {
  seriesList: TcfSeries<T>[];
  activeSeriesId: string;
  onSelectSeries: (series: TcfSeries<T>) => void;
  moduleName: "CO" | "CE" | "EE" | "EO";
}

export function SeriesSelector<T>({
  seriesList,
  activeSeriesId,
  onSelectSeries,
  moduleName,
}: SeriesSelectorProps<T>) {
  const [showDetails, setShowDetails] = useState(false);
  const activeSeries = seriesList.find((s) => s.id === activeSeriesId) || seriesList[0];

  const getModuleTitle = () => {
    switch (moduleName) {
      case "CO": return "Compréhension Orale";
      case "CE": return "Compréhension Écrite";
      case "EE": return "Expression Écrite";
      case "EO": return "Expression Orale";
    }
  };

  const getModuleIcon = () => {
    switch (moduleName) {
      case "CO": return <Headphones className="w-4 h-4" />;
      case "CE": return <BookOpen className="w-4 h-4" />;
      case "EE": return <PenTool className="w-4 h-4" />;
      case "EO": return <Mic className="w-4 h-4" />;
    }
  };

  const isExpression = moduleName === "EE" || moduleName === "EO";
  const perSeriesBadgeText = isExpression ? "3 Tâches (A1-C2)" : "39 Questions (A1-C2)";

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-3 sm:p-4 shadow-xs space-y-2.5 mb-3 transition-all">
      {/* Compact Top Bar: Active Series Title & Quick Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex items-center space-x-2.5 min-w-0">
          <div className="p-2 bg-gradient-to-br from-blue-700 to-indigo-800 text-white rounded-lg shadow-2xs shrink-0">
            {getModuleIcon()}
          </div>
          <div className="min-w-0">
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-extrabold text-blue-800 uppercase tracking-wider bg-blue-50 px-2 py-0.5 rounded border border-blue-200 shrink-0">
                Série {activeSeries.seriesNumber} / {seriesList.length}
              </span>
              <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200 shrink-0">
                {perSeriesBadgeText}
              </span>
              <span className="text-[10px] font-bold text-purple-700 bg-purple-50 px-1.5 py-0.5 rounded border border-purple-200 shrink-0">
                🎲 Tirage Système
              </span>
            </div>
            <h3 className="font-bold text-sm text-gray-900 truncate mt-0.5" title={activeSeries.title}>
              {activeSeries.title}
            </h3>
          </div>
        </div>

        {/* Small toggle button to see series description without clutter */}
        <button
          type="button"
          onClick={() => setShowDetails(!showDetails)}
          className="self-start sm:self-center text-[11px] text-gray-500 hover:text-blue-700 font-semibold flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-gray-50 hover:bg-gray-100 border border-gray-200 transition shrink-0"
        >
          <Info className="w-3.5 h-3.5 text-blue-600" />
          <span>{showDetails ? "Masquer le descriptif" : "Descriptif de la série"}</span>
          {showDetails ? <ChevronUp className="w-3 h-3 ml-0.5" /> : <ChevronDown className="w-3 h-3 ml-0.5" />}
        </button>
      </div>

      {/* Series Description */}
      {showDetails && (
        <div className="p-2.5 bg-blue-50/70 border border-blue-200/80 rounded-xl text-xs text-blue-950 animate-in fade-in duration-150">
          <p className="leading-relaxed">
            <strong className="font-bold text-blue-900">Thématique & Objectif : </strong>
            {activeSeries.description}
          </p>
        </div>
      )}

      {/* Random Series Assignment Bar: Application chooses the series */}
      <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-xs">
        <div className="flex items-center space-x-2 text-gray-600">
          <span className="px-2 py-0.5 bg-indigo-50 text-indigo-800 font-bold rounded text-[11px] border border-indigo-200 flex items-center space-x-1">
            <span>🎲</span>
            <span>Attribution automatique</span>
          </span>
          <span className="text-[11px] text-gray-500 hidden sm:inline">
            L'application sélectionne les séries au hasard parmi la banque officielle de {seriesList.length} séries.
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            const candidateIds = seriesList.map((s) => s.id);
            const chosenId = pickFreshRandomSeriesId(`train_${moduleName}`, candidateIds, activeSeriesId);
            const randomSeries = seriesList.find((s) => s.id === chosenId) || seriesList[0];
            recordSeriesId(`train_${moduleName}`, randomSeries.id);
            onSelectSeries(randomSeries);
          }}
          className="px-3 py-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-lg text-xs font-bold shadow-xs transition flex items-center space-x-1.5 active:scale-95"
          title="Lancer un nouveau tirage aléatoire de série"
        >
          <Shuffle className="w-3.5 h-3.5" />
          <span>Changer au hasard</span>
        </button>
      </div>
    </div>
  );
}
