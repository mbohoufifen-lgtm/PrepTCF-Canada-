import React, { useState } from "react";
import { BarChart2, Award, CheckCircle2, HelpCircle, ShieldCheck, Flag } from "lucide-react";

export const NclcCalculator: React.FC = () => {
  const [targetNclc, setTargetNclc] = useState<number>(7);

  const nclcTable = [
    {
      nclc: 10,
      cecrl: "C2",
      coRange: "541 - 699 pts",
      ceRange: "541 - 699 pts",
      eeRange: "16 - 20 pts",
      eoRange: "16 - 20 pts",
      desc: "Niveau Supérieur / Maîtrise parfaite du français",
      crsPoints: "Score maximal en compétences linguistiques",
    },
    {
      nclc: 9,
      cecrl: "C1",
      coRange: "503 - 540 pts",
      ceRange: "503 - 540 pts",
      eeRange: "14 - 15 pts",
      eoRange: "14 - 15 pts",
      desc: "Autonomie complète & aisance professionnelle",
      crsPoints: "Bonus maximal Entrée Express (+50 points bilinguisme)",
    },
    {
      nclc: 8,
      cecrl: "B2.2",
      coRange: "458 - 502 pts",
      ceRange: "499 - 502 pts",
      eeRange: "12 - 13 pts",
      eoRange: "12 - 13 pts",
      desc: "Niveau Avancé solide",
      crsPoints: "Excellente bonification des points CRS",
    },
    {
      nclc: 7,
      cecrl: "B2.1",
      coRange: "398 - 457 pts",
      ceRange: "453 - 498 pts",
      eeRange: "10 - 11 pts",
      eoRange: "10 - 11 pts",
      desc: "Niveau Intermédiaire Avancé (Seuil minimal recommandé IRCC)",
      crsPoints: "Seuil clé pour débloquer les invitations ciblées francophones",
    },
    {
      nclc: 6,
      cecrl: "B1.2",
      coRange: "369 - 397 pts",
      ceRange: "406 - 452 pts",
      eeRange: "7 - 9 pts",
      eoRange: "7 - 9 pts",
      desc: "Niveau Intermédiaire moyen",
      crsPoints: "Admissible pour certains programmes des provinces (PCP)",
    },
    {
      nclc: 5,
      cecrl: "B1.1",
      coRange: "331 - 368 pts",
      ceRange: "375 - 405 pts",
      eeRange: "6 pts",
      eoRange: "6 pts",
      desc: "Niveau Seuil / Métiers spécialisés",
      crsPoints: "Requis minimal pour métiers de la catégorie FEER 4 ou 5",
    },
    {
      nclc: 4,
      cecrl: "A2",
      coRange: "330 pts et moins",
      ceRange: "342 - 374 pts",
      eeRange: "4 - 5 pts",
      eoRange: "4 - 5 pts",
      desc: "Niveau Élémentaire",
      crsPoints: "Non suffisant pour la majorité des programmes d'immigration",
    },
  ];

  const currentGoalData = nclcTable.find((row) => row.nclc === targetNclc) || nclcTable[3];

  return (
    <div className="max-w-5xl mx-auto space-y-6 my-6 text-gray-900">
      {/* Header Banner */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-3">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-blue-50 text-blue-800 rounded-xl border border-blue-200 shadow-sm">
            <BarChart2 className="w-6 h-6 text-blue-700" />
          </div>
          <div>
            <h2 className="text-2xl font-serif font-bold text-gray-900">Guide des Équivalences NCLC & Barème TCF Canada</h2>
            <p className="text-xs text-gray-500">
              Barème officiel d'évaluation de la compétence linguistique canadienne (IRCC / CCI Paris Île-de-France)
            </p>
          </div>
        </div>
      </div>

      {/* Target Goal Selector */}
      <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm space-y-4">
        <h3 className="font-serif font-bold text-base text-gray-900 flex items-center space-x-2">
          <Flag className="w-5 h-5 text-blue-800" />
          <span>Définir votre objectif de niveau NCLC pour le Canada :</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
          {[10, 9, 8, 7, 6, 5, 4].map((level) => (
            <button
              key={level}
              onClick={() => setTargetNclc(level)}
              className={`p-3 rounded-xl border text-center transition-all ${
                targetNclc === level
                  ? "bg-blue-600 border-blue-700 text-white font-black shadow-sm ring-2 ring-blue-300"
                  : "bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100 font-semibold"
              }`}
            >
              <span className="text-[10px] block opacity-80 uppercase font-bold">NIVEAU</span>
              <span className="text-lg font-bold">NCLC {level}</span>
            </button>
          ))}
        </div>

        {/* Selected Target Summary Card */}
        <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 space-y-3 shadow-inner">
          <div className="flex items-center justify-between pb-2 border-b border-gray-200">
            <div className="flex items-center space-x-2">
              <Award className="w-5 h-5 text-amber-600" />
              <span className="font-serif font-bold text-base text-gray-900">
                Objectif Cible : NCLC {currentGoalData.nclc} ({currentGoalData.cecrl})
              </span>
            </div>
            <span className="text-xs bg-blue-100 text-blue-900 px-3 py-1 rounded-full border border-blue-200 font-bold">
              {currentGoalData.crsPoints}
            </span>
          </div>

          <p className="text-xs text-gray-700 italic">{currentGoalData.desc}</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs pt-1">
            <div className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm">
              <span className="text-gray-500 block font-bold uppercase tracking-wider text-[10px]">Compréhension Orale</span>
              <span className="font-bold text-blue-800 text-sm">{currentGoalData.coRange}</span>
            </div>
            <div className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm">
              <span className="text-gray-500 block font-bold uppercase tracking-wider text-[10px]">Compréhension Écrite</span>
              <span className="font-bold text-emerald-800 text-sm">{currentGoalData.ceRange}</span>
            </div>
            <div className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm">
              <span className="text-gray-500 block font-bold uppercase tracking-wider text-[10px]">Expression Écrite</span>
              <span className="font-bold text-amber-800 text-sm">{currentGoalData.eeRange}</span>
            </div>
            <div className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm">
              <span className="text-gray-500 block font-bold uppercase tracking-wider text-[10px]">Expression Orale</span>
              <span className="font-bold text-rose-800 text-sm">{currentGoalData.eoRange}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Complete NCLC Conversion Table */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="font-serif font-bold text-lg text-gray-900">Tableau complet des correspondances TCF Canada / NCLC</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-700 border-b border-gray-200 uppercase font-bold">
                <th className="p-3">Niveau NCLC</th>
                <th className="p-3">CECRL</th>
                <th className="p-3">Comp. Orale (/699)</th>
                <th className="p-3">Comp. Écrite (/699)</th>
                <th className="p-3">Exp. Écrite (/20)</th>
                <th className="p-3">Exp. Orale (/20)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {nclcTable.map((row) => (
                <tr
                  key={row.nclc}
                  className={`hover:bg-blue-50/50 transition-colors ${
                    row.nclc === targetNclc ? "bg-blue-50 font-bold text-blue-950" : "text-gray-800"
                  }`}
                >
                  <td className="p-3 font-bold text-blue-800">NCLC {row.nclc}</td>
                  <td className="p-3 text-blue-700 font-semibold">{row.cecrl}</td>
                  <td className="p-3">{row.coRange}</td>
                  <td className="p-3">{row.ceRange}</td>
                  <td className="p-3">{row.eeRange}</td>
                  <td className="p-3">{row.eoRange}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
