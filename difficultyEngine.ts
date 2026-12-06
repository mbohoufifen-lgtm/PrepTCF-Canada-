import { ModuleType } from "../types";
import { syncQuizResultToSupabase, getSupabaseConfig, isSupabaseConfigured } from "../lib/supabase";
import { getUnlockedSession } from "./accessControlHelper";

export type DifficultySetting = "all" | "easy" | "medium" | "hard" | "adaptive";
export type EffectiveDifficulty = "easy" | "medium" | "hard";

export interface SectionDifficultySettings {
  CO: DifficultySetting;
  CE: DifficultySetting;
  EE: DifficultySetting;
  EO: DifficultySetting;
}

export interface QuizAttempt {
  id: string;
  module: ModuleType;
  score: number;
  total: number;
  percentage: number;
  timestamp: number;
  date: string;
}

const STORAGE_KEY_SETTINGS = "tcf_difficulty_settings";
const STORAGE_KEY_HISTORY = "tcf_performance_history";

const DEFAULT_SETTINGS: SectionDifficultySettings = {
  CO: "all",
  CE: "all",
  EE: "all",
  EO: "all",
};

export function loadDifficultySettings(): SectionDifficultySettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SETTINGS);
    if (raw) {
      return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
    }
  } catch (e) {
    console.error("Failed to load difficulty settings", e);
  }
  return DEFAULT_SETTINGS;
}

export function saveDifficultySettings(settings: SectionDifficultySettings): void {
  try {
    localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(settings));
  } catch (e) {
    console.error("Failed to save difficulty settings", e);
  }
}

export function loadPerformanceHistory(module?: ModuleType): QuizAttempt[] & {
  CO: QuizAttempt[];
  CE: QuizAttempt[];
  EE: QuizAttempt[];
  EO: QuizAttempt[];
} {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_HISTORY);
    if (raw) {
      const all: QuizAttempt[] = JSON.parse(raw);
      const filtered = module ? all.filter((a) => a.module === module) : all;
      const result: any = filtered;
      result.CO = all.filter((a) => a.module === "CO");
      result.CE = all.filter((a) => a.module === "CE");
      result.EE = all.filter((a) => a.module === "EE");
      result.EO = all.filter((a) => a.module === "EO");
      return result;
    }
  } catch (e) {
    console.error("Failed to load performance history", e);
  }
  const empty: any = [];
  empty.CO = [];
  empty.CE = [];
  empty.EE = [];
  empty.EO = [];
  return empty;
}

export function saveQuizAttempt(
  moduleOrData: ModuleType | { module: ModuleType; score: number; total: number; percentage?: number },
  score?: number,
  total?: number,
  difficultySetting?: DifficultySetting
): void {
  try {
    let mod: ModuleType;
    let s: number;
    let t: number;

    if (typeof moduleOrData === "object") {
      mod = moduleOrData.module;
      s = moduleOrData.score;
      t = moduleOrData.total;
    } else {
      mod = moduleOrData;
      s = score || 0;
      t = total || 1;
    }

    const history = loadPerformanceHistory();
    const pct = t > 0 ? Math.round((s / t) * 100) : 0;
    const newAttempt: QuizAttempt = {
      id: "attempt-" + Date.now(),
      module: mod,
      score: s,
      total: t,
      percentage: pct,
      timestamp: Date.now(),
      date: new Date().toLocaleDateString("fr-CA"),
    };
    history.push(newAttempt);
    localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(history));

    // Asynchronously push to Supabase if configured & auto-sync enabled
    if (isSupabaseConfigured()) {
      const cfg = getSupabaseConfig();
      if (cfg.autoSync && (mod === "CO" || mod === "CE")) {
        const sess = getUnlockedSession();
        const candidateCode = (
          sess?.username ||
          sess?.keyCode ||
          cfg.candidateLabel ||
          "CANDIDAT"
        )
          .trim()
          .toUpperCase();
        const candidateLabel = (sess?.label || cfg.candidateLabel || "Candidat").trim();

        syncQuizResultToSupabase({
          module: mod,
          score: s,
          total: t,
          percentage: pct,
          candidate_label: candidateLabel,
          candidate_code: candidateCode,
        }).catch((err) => console.warn("Supabase background sync notice:", err));
      }
    }
  } catch (e) {
    console.error("Failed to save quiz attempt", e);
  }
}

export function saveExpressionAttempt(
  module: ModuleType,
  scoreOutOf20: number = 15,
  nclcEstimated?: string | number,
  difficultySetting?: DifficultySetting
): void {
  saveQuizAttempt(module, scoreOutOf20, 20, difficultySetting);
}

export function getEffectiveDifficulty(
  module: ModuleType,
  setting?: DifficultySetting
): EffectiveDifficulty {
  const currentSetting = setting || loadDifficultySettings()[module] || "adaptive";
  if (currentSetting === "easy" || currentSetting === "medium" || currentSetting === "hard") {
    return currentSetting;
  }
  const history = loadPerformanceHistory(module);
  if (history.length === 0) {
    return "medium";
  }
  const recent = history.slice(-5);
  const avgPct = recent.reduce((sum, h) => sum + h.percentage, 0) / recent.length;
  if (avgPct >= 75) return "hard";
  if (avgPct <= 45) return "easy";
  return "medium";
}

export function getDifficultyRecommendation(module: ModuleType): {
  level: EffectiveDifficulty;
  levelLabel: string;
  nclcTarget: string;
  reason: string;
  statsSummary: string;
  cecrlLevels: string[];
  confidenceScore: number;
  totalAttempts: number;
} {
  const effective = getEffectiveDifficulty(module, "adaptive");
  const history = loadPerformanceHistory(module);
  const totalAttempts = history.length;
  const recentPct = totalAttempts > 0
    ? Math.round(history.slice(-3).reduce((s, a) => s + a.percentage, 0) / Math.min(3, totalAttempts))
    : 0;

  const confidenceScore = Math.min(98, 60 + totalAttempts * 8);

  if (effective === "hard") {
    return {
      level: "hard",
      levelLabel: "Avancé (B2-C2)",
      nclcTarget: "NCLC 7 à 10+",
      reason: "Vos scores récents sont excellents (>75%). L'IA préconise des épreuves complexes pour maximiser votre score NCLC.",
      statsSummary: `${totalAttempts} test(s) - Moyenne récente: ${recentPct}%`,
      cecrlLevels: ["B2", "C1", "C2"],
      confidenceScore,
      totalAttempts,
    };
  } else if (effective === "easy") {
    return {
      level: "easy",
      levelLabel: "Élémentaire (A1-A2)",
      nclcTarget: "NCLC 4 à 5",
      reason: "L'IA recommande un rythme progressif pour consolider les bases grammaticales et lexicales.",
      statsSummary: `${totalAttempts} test(s) - Moyenne récente: ${recentPct}%`,
      cecrlLevels: ["A1", "A2"],
      confidenceScore,
      totalAttempts,
    };
  }
  return {
    level: "medium",
    levelLabel: "Intermédiaire (B1-B2)",
    nclcTarget: "NCLC 5 à 7",
    reason: "Difficulté équilibrée idéale pour valider les paliers B1/B2 exigés par IRCC.",
    statsSummary: totalAttempts > 0 ? `${totalAttempts} test(s) - Moyenne récente: ${recentPct}%` : "Aucun historique - Niveau standard",
    cecrlLevels: ["B1", "B2"],
    confidenceScore,
    totalAttempts,
  };
}
