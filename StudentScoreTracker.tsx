import React, { useState, useEffect, useMemo } from "react";
import {
  fetchRemoteStudentHistory,
  RemoteQuizRecord,
  isSupabaseConfigured,
  getSupabaseConfig,
  deleteRemoteQuizRecord,
} from "../lib/supabase";
import { loadPerformanceHistory, QuizAttempt } from "../utils/difficultyEngine";
import { getUnlockedSession } from "../utils/accessControlHelper";
import {
  TrendingUp,
  Headphones,
  BookOpen,
  Calendar,
  Award,
  Sparkles,
  RefreshCw,
  Database,
  Filter,
  CheckCircle2,
  AlertCircle,
  Trash2,
  ArrowUpRight,
  Target,
  BarChart2,
  ChevronRight,
  Info,
} from "lucide-react";

interface UnifiedScoreRecord {
  id: string;
  source: "supabase" | "local";
  module: "CO" | "CE";
  score: number;
  total: number;
  percentage: number;
  nclcEstimated: number;
  cefrLevel: "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
  tcfPoints: number;
  dateStr: string;
  timestamp: number;
  candidateCode?: string;
  candidateLabel?: string;
}

function calculateCefrAndNclc(percentage: number): {
  cefr: "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
  nclc: number;
  tcfPoints: number;
} {
  const tcfPoints = Math.round((percentage / 100) * 699);

  if (percentage >= 85) {
    return { cefr: "C1", nclc: 9, tcfPoints };
  } else if (percentage >= 70) {
    return { cefr: "B2", nclc: 7, tcfPoints };
  } else if (percentage >= 50) {
    return { cefr: "B1", nclc: 5, tcfPoints };
  } else if (percentage >= 30) {
    return { cefr: "A2", nclc: 4, tcfPoints };
  } else {
    return { cefr: "A1", nclc: 3, tcfPoints };
  }
}

interface StudentScoreTrackerProps {
  onOpenSupabaseModal?: () => void;
  onNavigateToModule?: (module: "CO" | "CE") => void;
}

export const StudentScoreTracker: React.FC<StudentScoreTrackerProps> = ({
  onOpenSupabaseModal,
  onNavigateToModule,
}) => {
  const [selectedModule, setSelectedModule] = useState<"ALL" | "CO" | "CE">("ALL");
  const [remoteRecords, setRemoteRecords] = useState<RemoteQuizRecord[]>([]);
  const [localAttempts, setLocalAttempts] = useState<QuizAttempt[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hoveredPoint, setHoveredPoint] = useState<UnifiedScoreRecord | null>(null);
  const [noticeMsg, setNoticeMsg] = useState<{ text: string; type: "success" | "error" } | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const session = getUnlockedSession();
  const candidateCode = session?.username || session?.keyCode || undefined;
  const isCloudActive = isSupabaseConfigured();

  const loadAllScores = async () => {
    setIsLoading(true);
    // 1. Read local history
    const locals = loadPerformanceHistory().filter(
      (a) => a.module === "CO" || a.module === "CE"
    );
    setLocalAttempts(locals);

    // 2. Read Supabase remote history if configured
    if (isCloudActive) {
      try {
        const { results } = await fetchRemoteStudentHistory(candidateCode);
        setRemoteRecords(results || []);
      } catch (err) {
        console.warn("Could not fetch remote scores from Supabase:", err);
      }
    }
    setIsLoading(false);
  };

  useEffect(() => {
    loadAllScores();
  }, [candidateCode, isCloudActive]);

  const showNotice = (text: string, type: "success" | "error" = "success") => {
    setNoticeMsg({ text, type });
    setTimeout(() => setNoticeMsg(null), 3000);
  };

  // Merge and deduplicate records
  const unifiedRecords: UnifiedScoreRecord[] = useMemo(() => {
    const list: UnifiedScoreRecord[] = [];
    const seenSignatures = new Set<string>();

    // Add Supabase remote records first
    for (const r of remoteRecords) {
      const pct = r.percentage || Math.round((r.score / (r.total || 39)) * 100);
      const { cefr, nclc, tcfPoints } = calculateCefrAndNclc(pct);
      const ts = r.created_at ? new Date(r.created_at).getTime() : Date.now();
      const dateStr = r.created_at
        ? new Date(r.created_at).toLocaleDateString("fr-FR", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })
        : "Récent";

      const sig = `${r.module}-${r.score}-${r.total}-${Math.floor(ts / 300000)}`; // 5-minute window dedup
      seenSignatures.add(sig);

      list.push({
        id: r.id || `remote-${ts}-${Math.random()}`,
        source: "supabase",
        module: r.module,
        score: r.score,
        total: r.total || 39,
        percentage: pct,
        nclcEstimated: r.nclc_estimated || nclc,
        cefrLevel: cefr,
        tcfPoints,
        dateStr,
        timestamp: ts,
        candidateCode: r.candidate_code,
        candidateLabel: r.candidate_label,
      });
    }

    // Add local attempts that aren't already represented in remote
    for (const l of localAttempts) {
      const sig = `${l.module}-${l.score}-${l.total}-${Math.floor(l.timestamp / 300000)}`;
      if (!seenSignatures.has(sig)) {
        const { cefr, nclc, tcfPoints } = calculateCefrAndNclc(l.percentage);
        const dateStr = new Date(l.timestamp).toLocaleDateString("fr-FR", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        });

        list.push({
          id: l.id,
          source: "local",
          module: l.module as "CO" | "CE",
          score: l.score,
          total: l.total,
          percentage: l.percentage,
          nclcEstimated: nclc,
          cefrLevel: cefr,
          tcfPoints,
          dateStr,
          timestamp: l.timestamp,
        });
      }
    }

    // Sort chronologically ascending for progress curve
    return list.sort((a, b) => a.timestamp - b.timestamp);
  }, [remoteRecords, localAttempts]);

  // Filtered dataset according to selected module
  const filteredData = useMemo(() => {
    if (selectedModule === "ALL") return unifiedRecords;
    return unifiedRecords.filter((r) => r.module === selectedModule);
  }, [unifiedRecords, selectedModule]);

  // Summary Metrics
  const metrics = useMemo(() => {
    if (filteredData.length === 0) {
      return {
        count: 0,
        avgPct: 0,
        avgTcf: 0,
        bestPct: 0,
        bestTcf: 0,
        latestPct: 0,
        latestCefr: "A1" as const,
        latestNclc: 3,
        nclc7Reached: false,
      };
    }

    const count = filteredData.length;
    const sumPct = filteredData.reduce((acc, curr) => acc + curr.percentage, 0);
    const avgPct = Math.round(sumPct / count);
    const avgTcf = Math.round((avgPct / 100) * 699);

    const bestRecord = [...filteredData].sort((a, b) => b.percentage - a.percentage)[0];
    const latestRecord = filteredData[filteredData.length - 1];

    return {
      count,
      avgPct,
      avgTcf,
      bestPct: bestRecord.percentage,
      bestTcf: bestRecord.tcfPoints,
      latestPct: latestRecord.percentage,
      latestCefr: latestRecord.cefrLevel,
      latestNclc: latestRecord.nclcEstimated,
      nclc7Reached: latestRecord.percentage >= 70,
    };
  }, [filteredData]);

  // Handle deletion of a record
  const handleDeleteRecord = async (rec: UnifiedScoreRecord) => {
    setConfirmDeleteId(null);

    if (rec.source === "supabase" && rec.id) {
      await deleteRemoteQuizRecord(rec.id);
    }

    // Also remove from local history
    const locals = loadPerformanceHistory().filter((a) => a.id !== rec.id);
    localStorage.setItem("tcf_performance_history", JSON.stringify(locals));

    showNotice("Résultat supprimé.");
    loadAllScores();
  };

  // SVG Chart Geometry Constants
  const chartHeight = 240;
  const chartWidth = 720;
  const paddingX = 50;
  const paddingY = 30;
  const innerWidth = chartWidth - paddingX * 2;
  const innerHeight = chartHeight - paddingY * 2;

  // Compute SVG Points for the Progress Curve
  const chartPoints = useMemo(() => {
    if (filteredData.length === 0) return [];
    if (filteredData.length === 1) {
      const y = paddingY + innerHeight - (filteredData[0].percentage / 100) * innerHeight;
      return [{ x: paddingX + innerWidth / 2, y, record: filteredData[0] }];
    }

    return filteredData.map((rec, idx) => {
      const x = paddingX + (idx / (filteredData.length - 1)) * innerWidth;
      const y = paddingY + innerHeight - (rec.percentage / 100) * innerHeight;
      return { x, y, record: rec };
    });
  }, [filteredData, innerWidth, innerHeight, paddingX, paddingY]);

  // SVG Polyline and Area path definition
  const svgPaths = useMemo(() => {
    if (chartPoints.length === 0) return { line: "", area: "" };
    if (chartPoints.length === 1) {
      return {
        line: `M ${chartPoints[0].x} ${chartPoints[0].y}`,
        area: "",
      };
    }

    const linePath = chartPoints
      .map((p, idx) => (idx === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`))
      .join(" ");

    const firstX = chartPoints[0].x;
    const lastX = chartPoints[chartPoints.length - 1].x;
    const bottomY = paddingY + innerHeight;
    const areaPath = `${linePath} L ${lastX} ${bottomY} L ${firstX} ${bottomY} Z`;

    return { line: linePath, area: areaPath };
  }, [chartPoints, innerHeight, paddingY]);

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-[#1E3A8A] via-indigo-900 to-blue-950 text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-blue-800/60 relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2.5 mb-2">
              <span className="p-2 bg-amber-400 text-blue-950 rounded-xl font-bold shadow-md">
                <TrendingUp className="w-6 h-6" />
              </span>
              <span className="text-xs font-black tracking-widest uppercase bg-blue-500/30 text-blue-200 px-2.5 py-1 rounded-md border border-blue-400/30">
                Suivi Analytique & Courbe de Progression
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-serif text-white">
              Historique des Scores & Progression TCF
            </h1>
            <p className="text-sm text-blue-200/90 mt-1 max-w-2xl">
              Visualisez l'évolution de vos résultats en Compréhension Orale et Écrite, sauvegardés de façon sécurisée et synchronisés en temps réel.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {/* Status indicator: only shown if onOpenSupabaseModal is provided */}
            {onOpenSupabaseModal && (
              <div
                onClick={onOpenSupabaseModal}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-2 border cursor-pointer ${
                  isCloudActive
                    ? "bg-emerald-500/20 text-emerald-200 border-emerald-400/40 hover:bg-emerald-500/30"
                    : "bg-amber-500/20 text-amber-200 border-amber-400/40 hover:bg-amber-500/30"
                }`}
                title="État de synchronisation des données"
              >
                <Database className="w-4 h-4 text-emerald-400" />
                <span>{isCloudActive ? "Synchronisé" : "Local"}</span>
                <span
                  className={`w-2 h-2 rounded-full ${
                    isCloudActive ? "bg-emerald-400 animate-pulse" : "bg-amber-400"
                  }`}
                />
              </div>
            )}

            <button
              onClick={loadAllScores}
              disabled={isLoading}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold transition flex items-center space-x-2 border border-white/20 shadow-sm disabled:opacity-50"
              title="Recharger l'historique des résultats"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
              <span>Actualiser</span>
            </button>
          </div>
        </div>

        {/* Ambient subtle glow */}
        <div className="absolute right-0 bottom-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Floating feedback alert */}
      {noticeMsg && (
        <div
          className={`p-3.5 rounded-xl border text-xs font-bold flex items-center space-x-2 shadow-md animate-in slide-in-from-top-2 duration-200 ${
            noticeMsg.type === "success"
              ? "bg-emerald-50 text-emerald-900 border-emerald-300"
              : "bg-red-50 text-red-900 border-red-300"
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{noticeMsg.text}</span>
        </div>
      )}

      {/* KPI Overview Tiles */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {/* Total Sessions */}
        <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs flex items-center space-x-3.5">
          <div className="p-3 bg-blue-50 text-[#1E3A8A] rounded-xl">
            <BarChart2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-gray-900">{metrics.count}</div>
            <div className="text-xs font-semibold text-gray-500">Sessions Réalisées</div>
          </div>
        </div>

        {/* Moyenne Globale */}
        <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs flex items-center space-x-3.5">
          <div className="p-3 bg-indigo-50 text-indigo-700 rounded-xl">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-indigo-900">{metrics.avgPct}%</div>
            <div className="text-xs font-semibold text-gray-500">
              Moyenne : <strong className="text-gray-700">{metrics.avgTcf} pts</strong>
            </div>
          </div>
        </div>

        {/* Meilleur Score */}
        <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs flex items-center space-x-3.5">
          <div className="p-3 bg-amber-50 text-amber-700 rounded-xl">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-amber-800">{metrics.bestPct}%</div>
            <div className="text-xs font-semibold text-gray-500">
              Record : <strong className="text-gray-700">{metrics.bestTcf} pts</strong>
            </div>
          </div>
        </div>

        {/* Objectif NCLC 7 (Canada / Entrée Express) */}
        <div
          className={`p-4 rounded-2xl border shadow-xs flex items-center space-x-3.5 ${
            metrics.nclc7Reached
              ? "bg-emerald-50/70 border-emerald-300"
              : "bg-slate-50 border-gray-200"
          }`}
        >
          <div
            className={`p-3 rounded-xl ${
              metrics.nclc7Reached
                ? "bg-emerald-100 text-emerald-800"
                : "bg-blue-100 text-blue-800"
            }`}
          >
            <Target className="w-6 h-6" />
          </div>
          <div>
            <div
              className={`text-sm font-black uppercase ${
                metrics.nclc7Reached ? "text-emerald-800" : "text-gray-800"
              }`}
            >
              {metrics.nclc7Reached ? "NCLC 7+ Atteint !" : "Palier NCLC 7"}
            </div>
            <div className="text-xs text-gray-500 font-medium">
              {metrics.nclc7Reached
                ? "Éligible Entrée Express Canada"
                : `Dernier niveau : ${metrics.latestCefr}`}
            </div>
          </div>
        </div>
      </div>

      {/* Main Interactive Progress Curve Card */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100">
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-base sm:text-lg font-bold font-serif text-gray-900">
                Courbe d'Évolution des Scores
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 text-xs font-extrabold">
                {filteredData.length} point{filteredData.length > 1 ? "s" : ""}
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-0.5">
              Évolution temporelle du pourcentage de réussite avec les paliers officiels CECRL & NCLC.
            </p>
          </div>

          {/* Module Filter Tabs */}
          <div className="flex items-center space-x-1 bg-gray-100 p-1 rounded-xl text-xs font-semibold shrink-0">
            <button
              onClick={() => setSelectedModule("ALL")}
              className={`px-3 py-1.5 rounded-lg transition ${
                selectedModule === "ALL"
                  ? "bg-white text-gray-900 shadow-xs font-bold"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Tous ({unifiedRecords.length})
            </button>
            <button
              onClick={() => setSelectedModule("CO")}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg transition ${
                selectedModule === "CO"
                  ? "bg-white text-[#1E3A8A] shadow-xs font-bold"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              <Headphones className="w-3.5 h-3.5 text-blue-600" />
              <span>Oral ({unifiedRecords.filter((r) => r.module === "CO").length})</span>
            </button>
            <button
              onClick={() => setSelectedModule("CE")}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg transition ${
                selectedModule === "CE"
                  ? "bg-white text-emerald-800 shadow-xs font-bold"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
              <span>Écrit ({unifiedRecords.filter((r) => r.module === "CE").length})</span>
            </button>
          </div>
        </div>

        {/* SVG Progress Curve Graphic */}
        <div className="relative w-full overflow-x-auto pt-2 pb-2">
          {filteredData.length === 0 ? (
            <div className="text-center py-16 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
              <TrendingUp className="w-12 h-12 text-gray-300 mx-auto mb-2" />
              <div className="text-sm font-bold text-gray-700">Aucun résultat enregistré pour l'instant</div>
              <p className="text-xs text-gray-500 max-w-md mx-auto mt-1 mb-4">
                Complétez une session de Compréhension Orale ou Écrite pour tracer automatiquement votre courbe de progression.
              </p>
              <div className="flex items-center justify-center space-x-3">
                <button
                  type="button"
                  onClick={() => onNavigateToModule?.("CO")}
                  className="px-4 py-2 bg-[#1E3A8A] hover:bg-blue-900 text-white rounded-xl text-xs font-bold transition flex items-center space-x-1.5 shadow-sm"
                >
                  <Headphones className="w-3.5 h-3.5" />
                  <span>Commencer la CO</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateToModule?.("CE")}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition flex items-center space-x-1.5 shadow-sm"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Commencer la CE</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="min-w-[640px]">
              <svg
                viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                className="w-full h-64 overflow-visible selection:bg-none"
              >
                <defs>
                  {/* Subtle Gradient under curve */}
                  <linearGradient id="curveGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563EB" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#2563EB" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Horizontal Level Benchmark Grid Lines */}
                {/* C1/C2 Benchmark: 85% */}
                <line
                  x1={paddingX}
                  y1={paddingY + innerHeight - 0.85 * innerHeight}
                  x2={chartWidth - paddingX}
                  y2={paddingY + innerHeight - 0.85 * innerHeight}
                  stroke="#9333EA"
                  strokeDasharray="4 4"
                  strokeWidth="1.2"
                  opacity="0.6"
                />
                <text
                  x={paddingX + 4}
                  y={paddingY + innerHeight - 0.85 * innerHeight - 4}
                  fill="#9333EA"
                  fontSize="9"
                  fontWeight="bold"
                >
                  🟣 C1/C2 (NCLC 9+) — 85% (594 pts)
                </text>

                {/* B2 Benchmark (NCLC 7 Requis Canada): 70% */}
                <line
                  x1={paddingX}
                  y1={paddingY + innerHeight - 0.7 * innerHeight}
                  x2={chartWidth - paddingX}
                  y2={paddingY + innerHeight - 0.7 * innerHeight}
                  stroke="#D97706"
                  strokeDasharray="3 3"
                  strokeWidth="1.6"
                  opacity="0.85"
                />
                <text
                  x={paddingX + 4}
                  y={paddingY + innerHeight - 0.7 * innerHeight - 4}
                  fill="#B45309"
                  fontSize="9.5"
                  fontWeight="bold"
                >
                  ⭐ B2 / NCLC 7 (Seuil IRCC Canada) — 70% (498 pts)
                </text>

                {/* B1 Benchmark: 50% */}
                <line
                  x1={paddingX}
                  y1={paddingY + innerHeight - 0.5 * innerHeight}
                  x2={chartWidth - paddingX}
                  y2={paddingY + innerHeight - 0.5 * innerHeight}
                  stroke="#2563EB"
                  strokeDasharray="4 4"
                  strokeWidth="1"
                  opacity="0.5"
                />
                <text
                  x={paddingX + 4}
                  y={paddingY + innerHeight - 0.5 * innerHeight - 4}
                  fill="#2563EB"
                  fontSize="9"
                  fontWeight="bold"
                >
                  🔵 B1 (NCLC 5) — 50% (398 pts)
                </text>

                {/* Base axis */}
                <line
                  x1={paddingX}
                  y1={paddingY + innerHeight}
                  x2={chartWidth - paddingX}
                  y2={paddingY + innerHeight}
                  stroke="#E2E8F0"
                  strokeWidth="1.5"
                />

                {/* Shaded Area under Curve */}
                {svgPaths.area && (
                  <path d={svgPaths.area} fill="url(#curveGradient)" />
                )}

                {/* Polyline Path */}
                {svgPaths.line && (
                  <path
                    d={svgPaths.line}
                    fill="none"
                    stroke="#1E3A8A"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )}

                {/* Point markers */}
                {chartPoints.map((pt, idx) => {
                  const isHovered = hoveredPoint?.id === pt.record.id;
                  const isOral = pt.record.module === "CO";
                  const color = isOral ? "#2563EB" : "#059669";

                  return (
                    <g
                      key={pt.record.id || idx}
                      className="cursor-pointer transition-transform"
                      onMouseEnter={() => setHoveredPoint(pt.record)}
                      onMouseLeave={() => setHoveredPoint(null)}
                      onClick={() => setHoveredPoint(pt.record)}
                    >
                      {/* Pulse circle on hover */}
                      {isHovered && (
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r="10"
                          fill={color}
                          opacity="0.25"
                          className="animate-ping"
                        />
                      )}

                      {/* Main point dot */}
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isHovered ? "6.5" : "5"}
                        fill={isHovered ? "#FFFFFF" : color}
                        stroke={color}
                        strokeWidth={isHovered ? "3.5" : "2"}
                      />

                      {/* Score label text over point */}
                      <text
                        x={pt.x}
                        y={pt.y - 10}
                        textAnchor="middle"
                        fill="#1E293B"
                        fontSize="9.5"
                        fontWeight="bold"
                      >
                        {pt.record.score}/{pt.record.total}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Active Hover / Tap Tooltip Detail Box */}
              {hoveredPoint && (
                <div className="mt-3 p-3.5 bg-blue-950 text-white rounded-xl shadow-lg border border-blue-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs animate-in fade-in duration-150">
                  <div className="flex items-center space-x-3">
                    <span
                      className={`p-2 rounded-lg font-bold text-xs ${
                        hoveredPoint.module === "CO"
                          ? "bg-blue-600 text-white"
                          : "bg-emerald-600 text-white"
                      }`}
                    >
                      {hoveredPoint.module === "CO" ? "🎧 Compréhension Orale" : "📖 Compréhension Écrite"}
                    </span>
                    <div>
                      <div className="font-bold text-sm text-white">
                        Score : {hoveredPoint.score} / {hoveredPoint.total} ({hoveredPoint.percentage}%)
                      </div>
                      <div className="text-blue-200 text-[11px]">
                        Session du {hoveredPoint.dateStr}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="text-right">
                      <div className="font-mono font-bold text-amber-300">
                        {hoveredPoint.tcfPoints} / 699 points TCF
                      </div>
                      <div className="text-[11px] text-blue-200">
                        Niveau équivalent : <strong className="text-white">{hoveredPoint.cefrLevel}</strong> (NCLC {hoveredPoint.nclcEstimated})
                      </div>
                    </div>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        hoveredPoint.source === "supabase"
                          ? "bg-emerald-500/30 text-emerald-300 border border-emerald-400/40"
                          : "bg-blue-500/30 text-blue-300 border border-blue-400/40"
                      }`}
                    >
                      {hoveredPoint.source === "supabase" ? "☁️ En ligne" : "💾 Local"}
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Historical Sessions Log Table */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
          <div>
            <h2 className="text-base font-bold font-serif text-gray-900">
              Détail des Sessions d'Évaluation
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Historique complet de chaque épreuve passée avec notation officielle sur 699 points.
            </p>
          </div>

          <span className="text-xs text-gray-500 font-semibold">
            {filteredData.length} entrée{filteredData.length > 1 ? "s" : ""}
          </span>
        </div>

        <div className="space-y-2.5">
          {filteredData.length === 0 ? (
            <div className="text-center py-8 text-xs text-gray-500 italic bg-gray-50 rounded-xl">
              Aucune session répertoriée pour ce filtre.
            </div>
          ) : (
            [...filteredData].reverse().map((rec) => {
              const isOral = rec.module === "CO";
              const isPassedNclc7 = rec.percentage >= 70;

              return (
                <div
                  key={rec.id}
                  className="p-3.5 rounded-xl border border-gray-200 hover:border-blue-300 bg-white hover:bg-slate-50/50 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  {/* Left: Module & Date */}
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${
                        isOral
                          ? "bg-blue-100 text-[#1E3A8A]"
                          : "bg-emerald-100 text-emerald-800"
                      }`}
                    >
                      {isOral ? <Headphones className="w-4 h-4" /> : <BookOpen className="w-4 h-4" />}
                    </div>

                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-gray-900">
                          {isOral ? "Compréhension Orale" : "Compréhension Écrite"}
                        </span>
                        <span
                          className={`text-[10px] font-black px-1.5 py-0.2 rounded uppercase ${
                            isOral ? "bg-blue-100 text-blue-800" : "bg-emerald-100 text-emerald-800"
                          }`}
                        >
                          {rec.module}
                        </span>
                        {isPassedNclc7 && (
                          <span className="text-[10px] font-bold bg-amber-100 text-amber-900 px-1.5 py-0.2 rounded border border-amber-200 flex items-center space-x-0.5">
                            <Sparkles className="w-2.5 h-2.5 text-amber-600" />
                            <span>NCLC 7+</span>
                          </span>
                        )}
                      </div>
                      <div className="text-gray-400 text-[11px] mt-0.5 flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>{rec.dateStr}</span>
                      </div>
                    </div>
                  </div>

                  {/* Middle: Scores & Benchmarks */}
                  <div className="flex flex-wrap items-center gap-4 text-left sm:text-right">
                    <div>
                      <div className="font-bold text-gray-900 text-sm">
                        {rec.score} / {rec.total}{" "}
                        <span className="text-xs text-gray-500 font-normal">({rec.percentage}%)</span>
                      </div>
                      <div className="text-[11px] text-blue-700 font-semibold font-mono">
                        {rec.tcfPoints} / 699 pts TCF
                      </div>
                    </div>

                    <div className="text-center sm:text-right">
                      <span className="px-2 py-0.5 rounded-md font-bold text-[11px] bg-slate-100 text-slate-800 border border-slate-200">
                        {rec.cefrLevel} (NCLC {rec.nclcEstimated})
                      </span>
                    </div>

                    {/* Source Cloud Badge */}
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        rec.source === "supabase"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-gray-100 text-gray-600 border border-gray-200"
                      }`}
                      title={
                        rec.source === "supabase"
                          ? "Synchronisé sur votre compte"
                          : "Enregistré en local sur cet appareil"
                      }
                    >
                      {rec.source === "supabase" ? "☁️ En ligne" : "💾 Local"}
                    </span>

                    {/* Delete button / inline confirm */}
                    {confirmDeleteId === rec.id ? (
                      <div className="flex items-center space-x-1">
                        <button
                          type="button"
                          onClick={() => handleDeleteRecord(rec)}
                          className="px-2 py-0.5 bg-red-600 hover:bg-red-700 text-white rounded text-[10px] font-bold transition"
                        >
                          Confirmer
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-1.5 py-0.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded text-[10px] font-semibold transition"
                        >
                          Annuler
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(rec.id)}
                        className="p-1 text-gray-400 hover:text-red-600 rounded transition"
                        title="Supprimer cet essai"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
