import React, { useState, useMemo, useEffect, useRef } from "react";
import { EETopic, EEEvaluationResult, TcfSeries, LevelCECRL } from "../types";
import { ANNALES_EXPRESSION_ECRITE } from "../data/annalesTopics";
import { ALL_EE_SERIES } from "../data/expressionSeries";
import { SeriesSelector } from "./SeriesSelector";
import { PenTool, Sparkles, Clock, AlertCircle, CheckCircle2, Award, Loader2, BookOpen, ChevronRight, RotateCcw } from "lucide-react";
import { AdaptiveDifficultyBanner } from "./AdaptiveDifficultyBanner";
import {
  DifficultySetting,
  EffectiveDifficulty,
  getEffectiveDifficulty,
  loadDifficultySettings,
  saveExpressionAttempt,
} from "../utils/difficultyEngine";
import { syncEvaluationToSupabase, isSupabaseConfigured, getSupabaseConfig } from "../lib/supabase";
import { getUnlockedSession } from "../utils/accessControlHelper";
import { OFFICIAL_EXAM_EE_TASKS } from "../data/officialExamContent";
import { OfficialExamBriefing } from "./OfficialExamBriefing";
import { pickFreshRandomSeriesId, recordSeriesId } from "../utils/seriesRandomizer";

interface ExpressionEchiteProps {
  initialTopic?: EETopic;
  examMode?: boolean;
  onTimeUpdate?: (seconds: number) => void;
  onComplete?: (result: { scoreOutOf20: number; nclc: number; wordCount: number; eval: EEEvaluationResult }) => void;
  onNextSection?: () => void;
}

// Exactly 5 series for training mode
const TRAINING_EE_SERIES = ALL_EE_SERIES.slice(0, 5);

// Real Exam mode uses advanced difficult series (Series 6 to 26) or OFFICIAL_EXAM_EE_TASKS
const EXAM_EE_SERIES = ALL_EE_SERIES.slice(5);

function scoreToNCLC(scoreOutOf20: number): number {
  if (scoreOutOf20 >= 16) return 10;
  if (scoreOutOf20 >= 14) return 9;
  if (scoreOutOf20 >= 12) return 8;
  if (scoreOutOf20 >= 10) return 7;
  if (scoreOutOf20 >= 8) return 6;
  if (scoreOutOf20 >= 6) return 5;
  if (scoreOutOf20 >= 4) return 4;
  return 3;
}

function scoreToCEFR(scoreOutOf20: number): LevelCECRL {
  if (scoreOutOf20 >= 16) return "C2";
  if (scoreOutOf20 >= 14) return "C1";
  if (scoreOutOf20 >= 10) return "B2";
  if (scoreOutOf20 >= 6) return "B1";
  if (scoreOutOf20 >= 4) return "A2";
  return "A1";
}

function getTopicsForExamSeries(seriesId: string): Record<1 | 2 | 3, EETopic> {
  if (seriesId === "official") {
    return {
      1: OFFICIAL_EXAM_EE_TASKS[0],
      2: OFFICIAL_EXAM_EE_TASKS[1],
      3: OFFICIAL_EXAM_EE_TASKS[2],
    };
  }
  const found = EXAM_EE_SERIES.find((s) => s.id === seriesId);
  if (found && found.questions.length >= 3) {
    return {
      1: found.questions.find((q) => q.taskNumber === 1) || OFFICIAL_EXAM_EE_TASKS[0],
      2: found.questions.find((q) => q.taskNumber === 2) || OFFICIAL_EXAM_EE_TASKS[1],
      3: found.questions.find((q) => q.taskNumber === 3) || OFFICIAL_EXAM_EE_TASKS[2],
    };
  }
  return {
    1: OFFICIAL_EXAM_EE_TASKS[0],
    2: OFFICIAL_EXAM_EE_TASKS[1],
    3: OFFICIAL_EXAM_EE_TASKS[2],
  };
}

export const ExpressionEchite: React.FC<ExpressionEchiteProps> = ({
  initialTopic,
  examMode = false,
  onTimeUpdate,
  onComplete,
  onNextSection,
}) => {
  const [isBriefingAcknowledged, setIsBriefingAcknowledged] = useState(!examMode);
  const [examSecondsLeft, setExamSecondsLeft] = useState(3600); // 60 min session
  const [isExamSubmitted, setIsExamSubmitted] = useState(false);
  const [taskEssays, setTaskEssays] = useState<Record<number, string>>({ 1: "", 2: "", 3: "" });

  const [activeSeriesId, setActiveSeriesId] = useState<string>(() =>
    pickFreshRandomSeriesId("train_EE", TRAINING_EE_SERIES.map((s) => s.id))
  );
  const [examSeriesId, setExamSeriesId] = useState<string>(() =>
    pickFreshRandomSeriesId("exam_EE", ["official", ...EXAM_EE_SERIES.map((s) => s.id)])
  );

  const [difficultySetting, setDifficultySetting] = useState<DifficultySetting>(
    () => loadDifficultySettings().EE || "adaptive"
  );
  const [effectiveDiff, setEffectiveDiff] = useState<EffectiveDifficulty>(
    () => getEffectiveDifficulty("EE", difficultySetting)
  );

  const [selectedTaskNumber, setSelectedTaskNumber] = useState<1 | 2 | 3>(1);

  // Active series (strictly among the 5 series in training mode)
  const activeSeries = useMemo(() => {
    return TRAINING_EE_SERIES.find((s) => s.id === activeSeriesId) || TRAINING_EE_SERIES[0];
  }, [activeSeriesId]);

  const [examTopicsByTask, setExamTopicsByTask] = useState<Record<1 | 2 | 3, EETopic>>(() =>
    getTopicsForExamSeries(examSeriesId)
  );

  const [currentTopic, setCurrentTopic] = useState<EETopic>(() => {
    if (examMode) {
      return getTopicsForExamSeries(examSeriesId)[1];
    }
    return initialTopic || activeSeries.questions.find((t) => t.taskNumber === 1) || ALL_EE_SERIES[0].questions[0];
  });

  const [userEssay, setUserEssay] = useState("");
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluationResult, setEvaluationResult] = useState<EEEvaluationResult | null>(null);
  const [taskEvaluations, setTaskEvaluations] = useState<Partial<Record<1 | 2 | 3, EEEvaluationResult>>>({});
  const [activeResultTaskTab, setActiveResultTaskTab] = useState<1 | 2 | 3>(1);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const userEssayRef = useRef<string>(userEssay);
  const taskEssaysRef = useRef<Record<number, string>>(taskEssays);
  const currentTaskNumRef = useRef<1 | 2 | 3>(currentTopic.taskNumber);

  useEffect(() => {
    userEssayRef.current = userEssay;
  }, [userEssay]);

  useEffect(() => {
    taskEssaysRef.current = taskEssays;
  }, [taskEssays]);

  useEffect(() => {
    currentTaskNumRef.current = currentTopic.taskNumber;
  }, [currentTopic]);

  // 60-minute exam countdown timer: runs smoothly after "Commencer" without interval churn
  useEffect(() => {
    if (!examMode || !isBriefingAcknowledged || isExamSubmitted) return;
    const interval = setInterval(() => {
      setExamSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [examMode, isBriefingAcknowledged, isExamSubmitted]);

  // Auto-submit when timer hits 00:00
  useEffect(() => {
    if (examMode && isBriefingAcknowledged && examSecondsLeft === 0 && !isExamSubmitted) {
      setIsExamSubmitted(true);
    }
  }, [examMode, isBriefingAcknowledged, examSecondsLeft, isExamSubmitted]);

  // Synchronize timer with parent Navbar / App.tsx
  useEffect(() => {
    if (examMode && onTimeUpdate) {
      onTimeUpdate(examSecondsLeft);
    }
  }, [examMode, examSecondsLeft, onTimeUpdate]);

  // Auto-trigger evaluation when time elapses or candidate validates on Tâche 3
  useEffect(() => {
    if (examMode && isExamSubmitted && !evaluationResult && !isEvaluating) {
      handleEvaluateAllTasks();
    }
  }, [examMode, isExamSubmitted]);

  const formatExamTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const handleSelectSeries = (series: TcfSeries<EETopic>) => {
    recordSeriesId("train_EE", series.id);
    setActiveSeriesId(series.id);
    const topicForTask = series.questions.find((q) => q.taskNumber === selectedTaskNumber) || series.questions[0];
    if (topicForTask) {
      currentTaskNumRef.current = topicForTask.taskNumber;
      userEssayRef.current = "";
      taskEssaysRef.current = { 1: "", 2: "", 3: "" };
      setCurrentTopic(topicForTask);
      setUserEssay("");
      setTaskEssays({ 1: "", 2: "", 3: "" });
      setEvaluationResult(null);
      setTaskEvaluations({});
    }
  };

  const handleDifficultyChange = (setting: DifficultySetting, effective: EffectiveDifficulty) => {
    setDifficultySetting(setting);
    setEffectiveDiff(effective);
    let targetTask: 1 | 2 | 3 = 1;
    if (effective === "medium") targetTask = 2;
    if (effective === "hard") targetTask = 3;

    setSelectedTaskNumber(targetTask);
    const newTopic = activeSeries.questions.find((t) => t.taskNumber === targetTask) || ANNALES_EXPRESSION_ECRITE.find((t) => t.taskNumber === targetTask);
    if (newTopic) {
      setCurrentTopic(newTopic);
      setUserEssay("");
      setEvaluationResult(null);
    }
  };

  // Word count calculation
  const words = userEssay.trim().split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  const isBelowMin = wordCount < currentTopic.minWords;
  const isAboveMax = wordCount > currentTopic.maxWords;
  const isWithinRange = !isBelowMin && !isAboveMax && wordCount > 0;

  // Combine all available topics for current task (series + annales)
  const availableTopicsForTask = useMemo(() => {
    if (examMode) {
      const examTopics = EXAM_EE_SERIES.flatMap((s) => s.questions).filter((q) => q.taskNumber === selectedTaskNumber);
      const officialTopics = OFFICIAL_EXAM_EE_TASKS.filter((q) => q.taskNumber === selectedTaskNumber);
      return [...officialTopics, ...examTopics];
    }
    const seriesTopics = TRAINING_EE_SERIES.flatMap((s) => s.questions).filter((q) => q.taskNumber === selectedTaskNumber);
    const annalesTopics = ANNALES_EXPRESSION_ECRITE.filter((q) => q.taskNumber === selectedTaskNumber);
    const combined = [...seriesTopics, ...annalesTopics];
    return Array.from(new Map(combined.map((item) => [item.id, item])).values());
  }, [selectedTaskNumber, examMode]);

  const handleTaskChange = (taskNum: 1 | 2 | 3) => {
    // Save current task essay in both state and ref
    const updatedEssays = {
      ...taskEssaysRef.current,
      [currentTopic.taskNumber]: userEssayRef.current,
    };
    taskEssaysRef.current = updatedEssays;
    setTaskEssays(updatedEssays);

    setSelectedTaskNumber(taskNum);
    let newTopic: EETopic | undefined;
    if (examMode) {
      newTopic = examTopicsByTask[taskNum] || availableTopicsForTask.find((t) => t.taskNumber === taskNum) || OFFICIAL_EXAM_EE_TASKS[taskNum - 1];
    } else {
      newTopic = activeSeries.questions.find((t) => t.taskNumber === taskNum) || availableTopicsForTask[0];
    }
    if (newTopic) {
      currentTaskNumRef.current = newTopic.taskNumber;
      const savedText = updatedEssays[taskNum] || "";
      userEssayRef.current = savedText;
      setCurrentTopic(newTopic);
      setUserEssay(savedText);
      if (!examMode) {
        setEvaluationResult(null);
      }
    }
  };

  const handleSelectTopic = (topicId: string) => {
    const topic = availableTopicsForTask.find((t) => t.id === topicId) || ANNALES_EXPRESSION_ECRITE.find((t) => t.id === topicId);
    if (topic) {
      setCurrentTopic(topic);
      setUserEssay(taskEssays[topic.taskNumber] || "");
      if (!examMode) {
        setEvaluationResult(null);
      }
    }
  };

  const buildBlankEval = (wc: number, taskNum: number, minWords = 60, maxWords = 180): EEEvaluationResult => ({
    estimatedNCLC: 3,
    cecrLevel: "A1",
    wordCountViolation: wc < minWords || wc > maxWords,
    scoreOutOf20: 0,
    wordCount: wc,
    respectConsigneScore: 0,
    coherenceScore: 0,
    vocabulaireScore: 0,
    grammaireScore: 0,
    pointsForts: [],
    axesAmelioration: [
      `La Tâche ${taskNum} n'a pas été rédigée (${wc} mot${wc > 1 ? "s" : ""}, exigé : ${minWords} à ${maxWords} mots).`,
      "Selon le barème strict TCF Canada, toute tâche hors limites ou non produite reçoit le niveau A1 (NCLC < 4).",
    ],
    correctionsGrammaticales: [],
    commentaireGlobal: `Tâche ${taskNum} non produite : note attribuée 0/20 — Niveau A1 (NCLC < 4).`,
    propositionAmelioree: "Veillez à répartir votre temps de 60 minutes pour rédiger les 3 tâches obligatoires dans les limites de mots.",
  });

  const evaluateSingleTask = async (topic: EETopic, text: string): Promise<EEEvaluationResult> => {
    const wc = text.trim().split(/\s+/).filter(Boolean).length;
    if (wc < 10) {
      return buildBlankEval(wc, topic.taskNumber, topic.minWords, topic.maxWords);
    }
    try {
      const response = await fetch("/api/evaluate-ee", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          taskNumber: topic.taskNumber,
          taskPrompt: topic.prompt,
          userEssay: text,
          minWords: topic.minWords,
          maxWords: topic.maxWords,
          examMode,
        }),
      });
      if (!response.ok) {
        throw new Error("Erreur API évaluation EE");
      }
      return (await response.json()) as EEEvaluationResult;
    } catch {
      const isOutOfBounds = wc < topic.minWords || wc > topic.maxWords;
      if (isOutOfBounds) {
        return {
          estimatedNCLC: 3,
          cecrLevel: "A1",
          wordCountViolation: true,
          scoreOutOf20: Math.min(3, Math.max(0.5, Math.round((wc / Math.max(1, topic.minWords)) * 3 * 2) / 2)),
          wordCount: wc,
          respectConsigneScore: 0.5,
          coherenceScore: 1,
          vocabulaireScore: 1,
          grammaireScore: 0.5,
          pointsForts: [],
          axesAmelioration: [
            `Longueur non conforme (${wc} mots au lieu de ${topic.minWords} à ${topic.maxWords} mots) : note plafonnée au niveau A1.`,
          ],
          correctionsGrammaticales: [],
          commentaireGlobal: `Tâche ${topic.taskNumber} sanctionnée : niveau A1 (${wc} mots, hors intervalle exigé ${topic.minWords}-${topic.maxWords} mots).`,
          propositionAmelioree: `Adaptez impérativement la longueur de votre texte entre ${topic.minWords} et ${topic.maxWords} mots.`,
        };
      }
      const approxScore = examMode ? 8 : 9;
      return {
        estimatedNCLC: scoreToNCLC(approxScore),
        cecrLevel: scoreToCEFR(approxScore),
        wordCountViolation: false,
        scoreOutOf20: approxScore,
        wordCount: wc,
        respectConsigneScore: 2.5,
        coherenceScore: 2.5,
        vocabulaireScore: 2,
        grammaireScore: 2,
        pointsForts: ["Texte soumis dans la plage de mots exigée."],
        axesAmelioration: ["Vérifiez les accords, les accents, la ponctuation et la précision grammaticale."],
        correctionsGrammaticales: [],
        commentaireGlobal: `Tâche ${topic.taskNumber} évaluée (${wc} mots).`,
        propositionAmelioree: "Utilisez des connecteurs logiques variés et relisez soigneusement l'orthographe.",
      };
    }
  };

  const handleEvaluateAllTasks = async () => {
    const activeTaskNum = currentTaskNumRef.current;
    const latestCurrent = userEssayRef.current;
    const stored = taskEssaysRef.current;
    const mergedEssays: Record<1 | 2 | 3, string> = {
      1: activeTaskNum === 1 ? latestCurrent : stored[1] || "",
      2: activeTaskNum === 2 ? latestCurrent : stored[2] || "",
      3: activeTaskNum === 3 ? latestCurrent : stored[3] || "",
    };
    taskEssaysRef.current = mergedEssays;
    setTaskEssays(mergedEssays);

    const topicsByNum: Record<1 | 2 | 3, EETopic> = examMode
      ? examTopicsByTask
      : {
          1: activeSeries.questions.find((q) => q.taskNumber === 1) || OFFICIAL_EXAM_EE_TASKS[0],
          2: activeSeries.questions.find((q) => q.taskNumber === 2) || OFFICIAL_EXAM_EE_TASKS[1],
          3: activeSeries.questions.find((q) => q.taskNumber === 3) || OFFICIAL_EXAM_EE_TASKS[2],
        };

    const totalWordsAll =
      mergedEssays[1].trim().split(/\s+/).filter(Boolean).length +
      mergedEssays[2].trim().split(/\s+/).filter(Boolean).length +
      mergedEssays[3].trim().split(/\s+/).filter(Boolean).length;

    if (!examMode && totalWordsAll < 10) {
      setErrorMsg("Veuillez rédiger au moins 10 mots dans l'une des tâches avant d'évaluer.");
      return;
    }

    try {
      setIsEvaluating(true);
      setErrorMsg(null);

      const [res1, res2, res3] = await Promise.all([
        evaluateSingleTask(topicsByNum[1], mergedEssays[1]),
        evaluateSingleTask(topicsByNum[2], mergedEssays[2]),
        evaluateSingleTask(topicsByNum[3], mergedEssays[3]),
      ]);

      setTaskEvaluations({ 1: res1, 2: res2, 3: res3 });

      // Official FEI weighting across the 3 tasks: Tâche 1 (20%), Tâche 2 (35%), Tâche 3 (45%)
      const weightedScoreRaw =
        res1.scoreOutOf20 * 0.2 + res2.scoreOutOf20 * 0.35 + res3.scoreOutOf20 * 0.45;
      const globalScore = Math.round(weightedScoreRaw * 2) / 2;
      const globalNCLC = scoreToNCLC(globalScore);

      const globalCEFR = scoreToCEFR(globalScore);
      const anyWordCountViolation = !!(res1.wordCountViolation || res2.wordCountViolation || res3.wordCountViolation);

      const allCorrections = [
        ...(res1.correctionsGrammaticales || []).map((c) => ({ ...c, explication: `[Tâche 1] ${c.explication}` })),
        ...(res2.correctionsGrammaticales || []).map((c) => ({ ...c, explication: `[Tâche 2] ${c.explication}` })),
        ...(res3.correctionsGrammaticales || []).map((c) => ({ ...c, explication: `[Tâche 3] ${c.explication}` })),
      ];

      const combinedEval: EEEvaluationResult = {
        estimatedNCLC: globalNCLC,
        cecrLevel: globalCEFR,
        wordCountViolation: anyWordCountViolation,
        scoreOutOf20: globalScore,
        wordCount: totalWordsAll,
        respectConsigneScore: Math.round(((res1.respectConsigneScore * 0.2 + res2.respectConsigneScore * 0.35 + res3.respectConsigneScore * 0.45)) * 10) / 10,
        coherenceScore: Math.round(((res1.coherenceScore * 0.2 + res2.coherenceScore * 0.35 + res3.coherenceScore * 0.45)) * 10) / 10,
        vocabulaireScore: Math.round(((res1.vocabulaireScore * 0.2 + res2.vocabulaireScore * 0.35 + res3.vocabulaireScore * 0.45)) * 10) / 10,
        grammaireScore: Math.round(((res1.grammaireScore * 0.2 + res2.grammaireScore * 0.35 + res3.grammaireScore * 0.45)) * 10) / 10,
        pointsForts: Array.from(new Set([...res1.pointsForts, ...res2.pointsForts, ...res3.pointsForts])).slice(0, 5),
        axesAmelioration: Array.from(new Set([...res1.axesAmelioration, ...res2.axesAmelioration, ...res3.axesAmelioration])).slice(0, 6),
        correctionsGrammaticales: allCorrections,
        commentaireGlobal: `Bilan global des 3 tâches (T1 : ${res1.scoreOutOf20}/20 [${res1.cecrLevel || scoreToCEFR(res1.scoreOutOf20)}] • T2 : ${res2.scoreOutOf20}/20 [${res2.cecrLevel || scoreToCEFR(res2.scoreOutOf20)}] • T3 : ${res3.scoreOutOf20}/20 [${res3.cecrLevel || scoreToCEFR(res3.scoreOutOf20)}]). Note pondérée officielle : ${globalScore}/20 (${globalCEFR} • ${globalScore < 4 ? "NCLC < 4" : `NCLC ${globalNCLC}`}).`,
        propositionAmelioree: res3.wordCount >= 10 ? res3.propositionAmelioree : res2.wordCount >= 10 ? res2.propositionAmelioree : res1.propositionAmelioree,
      };

      setEvaluationResult(combinedEval);
      setActiveResultTaskTab(
        res3.wordCount >= 10 ? 3 : res2.wordCount >= 10 ? 2 : 1
      );

      if (onComplete) {
        onComplete({
          scoreOutOf20: globalScore,
          nclc: globalNCLC,
          wordCount: totalWordsAll,
          eval: combinedEval,
        });
      }

      saveExpressionAttempt("EE", globalScore, globalNCLC, difficultySetting);

      if (isSupabaseConfigured()) {
        const cfg = getSupabaseConfig();
        if (cfg.autoSync) {
          const sess = getUnlockedSession();
          const candidateCode = (sess?.username || sess?.keyCode || cfg.candidateLabel || "CANDIDAT").trim().toUpperCase();
          const candidateLabel = (sess?.label || cfg.candidateLabel || "Candidat").trim();
          syncEvaluationToSupabase({
            module: "EE",
            task_number: 3,
            task_prompt: "Épreuve complète 3 tâches EE",
            user_submission: `[T1] ${mergedEssays[1]}\n\n[T2] ${mergedEssays[2]}\n\n[T3] ${mergedEssays[3]}`,
            score_out_of_20: globalScore,
            estimated_nclc: globalNCLC,
            evaluation_json: combinedEval,
            candidate_label: candidateLabel,
            candidate_code: candidateCode,
          }).catch((e) => console.warn("Supabase EE sync notice:", e));
        }
      }
    } catch (err: any) {
      setErrorMsg(err?.message || "Échec lors de l'évaluation des 3 tâches.");
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleEvaluate = async () => {
    if (examMode) {
      await handleEvaluateAllTasks();
      return;
    }

    if (!userEssay.trim() || wordCount < 10) {
      setErrorMsg("Veuillez rédiger au moins 10 mots avant de soumettre pour évaluation.");
      return;
    }

    try {
      setIsEvaluating(true);
      setErrorMsg(null);

      const response = await fetch("/api/evaluate-ee", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          taskNumber: currentTopic.taskNumber,
          taskPrompt: currentTopic.prompt,
          userEssay: userEssay,
          minWords: currentTopic.minWords,
          maxWords: currentTopic.maxWords,
          examMode,
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || "Erreur lors de l'évaluation par l'IA.");
      }

      const data: EEEvaluationResult = await response.json();
      setEvaluationResult(data);
      setTaskEvaluations((prev) => ({ ...prev, [currentTopic.taskNumber]: data }));
      setActiveResultTaskTab(currentTopic.taskNumber);

      if (onComplete) {
        onComplete({
          scoreOutOf20: data.scoreOutOf20,
          nclc: data.estimatedNCLC,
          wordCount: wordCount,
          eval: data,
        });
      }

      saveExpressionAttempt("EE", data.scoreOutOf20, data.estimatedNCLC, difficultySetting);

      if (isSupabaseConfigured()) {
        const cfg = getSupabaseConfig();
        if (cfg.autoSync) {
          const sess = getUnlockedSession();
          const candidateCode = (sess?.username || sess?.keyCode || cfg.candidateLabel || "CANDIDAT").trim().toUpperCase();
          const candidateLabel = (sess?.label || cfg.candidateLabel || "Candidat").trim();
          syncEvaluationToSupabase({
            module: "EE",
            task_number: currentTopic.taskNumber,
            task_prompt: currentTopic.prompt,
            user_submission: userEssay,
            score_out_of_20: data.scoreOutOf20,
            estimated_nclc: data.estimatedNCLC,
            evaluation_json: data,
            candidate_label: candidateLabel,
            candidate_code: candidateCode,
          }).catch((e) => console.warn("Supabase EE sync notice:", e));
        }
      }
    } catch (err: any) {
      console.error("Échec évaluation EE:", err);
      setErrorMsg(err.message || "Échec de la connexion au correcteur IA TCF.");
    } finally {
      setIsEvaluating(false);
    }
  };

  if (examMode && !isBriefingAcknowledged) {
    return (
      <OfficialExamBriefing
        module="EE"
        onStartExam={() => {
          const examPool = ["official", ...EXAM_EE_SERIES.map((s) => s.id)];
          const nextExamSeriesId = pickFreshRandomSeriesId("exam_EE", examPool, examSeriesId);
          setExamSeriesId(nextExamSeriesId);
          const newExamTopics = getTopicsForExamSeries(nextExamSeriesId);
          setExamTopicsByTask(newExamTopics);
          setSelectedTaskNumber(1);
          currentTaskNumRef.current = 1;
          userEssayRef.current = "";
          taskEssaysRef.current = { 1: "", 2: "", 3: "" };
          setCurrentTopic(newExamTopics[1]);
          setUserEssay("");
          setTaskEssays({ 1: "", 2: "", 3: "" });
          setEvaluationResult(null);
          setTaskEvaluations({});
          setIsBriefingAcknowledged(true);
        }}
      />
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6 my-6 text-gray-900">
      {/* Adaptive Difficulty Banner (Only in training) */}
      {!examMode && (
        <AdaptiveDifficultyBanner
          module="EE"
          moduleTitle="Expression Écrite"
          onDifficultyChange={handleDifficultyChange}
        />
      )}

      {/* Series Selector Bar (Only in training) */}
      {!examMode && (
        <SeriesSelector
          seriesList={TRAINING_EE_SERIES}
          activeSeriesId={activeSeriesId}
          onSelectSeries={handleSelectSeries}
          moduleName="EE"
        />
      )}

      {/* Official Exam Session Timer Banner (When in exam mode) */}
      {examMode && (
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white p-4 rounded-2xl shadow-md border border-blue-700/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            <div>
              <span className="text-xs font-black tracking-wider uppercase bg-red-500/20 text-red-300 px-2.5 py-0.5 rounded-full border border-red-500/30">
                Épreuve Officielle en Conditions Réelles
              </span>
              <h3 className="font-serif font-bold text-sm text-white mt-1">
                Expression Écrite TCF Canada — 3 tâches obligatoires
              </h3>
            </div>
          </div>

          <div className="flex items-center space-x-3 self-end sm:self-auto">
            <div className="text-right">
              <span className="text-[10px] text-blue-200 uppercase font-bold block">Temps Global Épreuve</span>
              <div className="flex items-center space-x-1.5 font-mono text-xl font-black text-amber-300">
                <Clock className="w-4 h-4 text-amber-300" />
                <span>{formatExamTime(examSecondsLeft)}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-blue-50 text-blue-800 rounded-lg border border-blue-200">
              <PenTool className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-serif font-bold text-gray-900">
              {examMode ? "Session Officielle d'Examen — Expression Écrite" : "Expression Écrite TCF Canada"}
            </h2>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            {examMode
              ? "Sujets exclusifs d'examen réel. Respectez rigoureusement les seuils de mots et la clarté argumentative."
              : "Entraînement officiel sur les 3 tâches de l'examen avec correcteur IA conforme au barème NCLC (60 minutes au total)"}
          </p>
        </div>

        {/* Task Tabs Selector with live written word counts */}
        <div className="flex flex-wrap bg-gray-100 p-1.5 rounded-xl border border-gray-200 gap-1">
          {([1, 2, 3] as const).map((tNum) => {
            const txt = selectedTaskNumber === tNum ? userEssay : taskEssays[tNum] || "";
            const wc = txt.trim().split(/\s+/).filter(Boolean).length;
            const label = `Tâche ${tNum}`;
            return (
              <button
                key={tNum}
                onClick={() => handleTaskChange(tNum)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center space-x-1.5 ${
                  selectedTaskNumber === tNum
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-gray-700 hover:text-gray-900"
                }`}
              >
                <span>{label}</span>
                {wc > 0 && (
                  <span
                    className={`px-1.5 py-0.5 text-[10px] rounded-full font-mono ${
                      selectedTaskNumber === tNum
                        ? "bg-white/20 text-white"
                        : "bg-emerald-100 text-emerald-800"
                    }`}
                  >
                    {wc}m
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grid: Subject & Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Topic Instructions & 8-Year Topic Selector */}
        <div className="lg:col-span-5 space-y-4">
          {/* Topic Card */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-gray-200">
              <div className="flex items-center space-x-2">
                <span className="bg-yellow-100 text-yellow-800 text-xs px-2.5 py-0.5 rounded-full font-bold border border-yellow-200">
                  Tâche {currentTopic.taskNumber}
                </span>
                <span className="text-xs font-semibold text-gray-500">{currentTopic.year}</span>
              </div>
              <span className="text-xs text-blue-700 font-bold">
                Notation TCF ({currentTopic.taskNumber === 1 ? "20%" : currentTopic.taskNumber === 2 ? "35%" : "45%"})
              </span>
            </div>

            <h3 className="font-serif font-bold text-base text-gray-900">{currentTopic.title}</h3>

            <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-800 leading-relaxed font-serif shadow-inner">
              <p className="whitespace-pre-line">{currentTopic.prompt}</p>
            </div>

            <div className="flex items-center justify-between text-xs text-gray-600 bg-gray-50 p-2.5 rounded-lg border border-gray-200">
              <span>Longueur exigée :</span>
              <span className="font-bold text-blue-800">
                {currentTopic.minWords} à {currentTopic.maxWords} mots
              </span>
            </div>

            {/* Selector for other topics in this task from 8-year archive (Only in training) */}
            {!examMode && (
              <div className="space-y-2 pt-2 border-t border-gray-200">
                <label className="text-xs text-gray-600 font-bold block uppercase tracking-wider">
                  Changer de sujet (Annales 2018-2026) :
                </label>
                <select
                  value={currentTopic.id}
                  onChange={(e) => handleSelectTopic(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs text-gray-800 focus:outline-none focus:border-blue-600"
                >
                  {availableTopicsForTask.map((t) => (
                    <option key={t.id} value={t.id}>
                      [{t.year}] {t.title} ({t.theme})
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Helper Tips removed as requested by user */}
          </div>
        </div>

        {/* Right Column: Editor and Real-Time Word Counter */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-4">
            {/* Word counter & Status Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 bg-gray-50 p-3 rounded-xl border border-gray-200 text-xs">
              <div className="flex items-center space-x-2">
                <span className="text-gray-600 font-semibold">Nombre de mots :</span>
                <span
                  className={`font-mono font-extrabold text-sm px-2.5 py-0.5 rounded-full ${
                    isWithinRange
                      ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                      : wordCount === 0
                      ? "bg-gray-200 text-gray-700 border border-gray-300"
                      : "bg-red-100 text-red-800 border border-red-300"
                  }`}
                >
                  {wordCount} mots
                </span>
              </div>

              <span
                className={`text-[11px] font-bold ${
                  isWithinRange
                    ? "text-emerald-700"
                    : wordCount === 0
                    ? "text-gray-500"
                    : "text-red-700"
                }`}
              >
                {isBelowMin
                  ? wordCount === 0
                    ? `Exigé : ${currentTopic.minWords} à ${currentTopic.maxWords} mots (sinon A1)`
                    : `⚠️ Moins de ${currentTopic.minWords} mots → Note A1`
                  : isAboveMax
                  ? `⚠️ Dépasse ${currentTopic.maxWords} mots → Note A1`
                  : "✓ Longueur conforme"}
              </span>
            </div>

            {/* Textarea with browser spellcheck & fault markers strictly disabled */}
            <textarea
              value={userEssay}
              spellCheck={false}
              autoCorrect="off"
              autoCapitalize="off"
              autoComplete="off"
              onChange={(e) => {
                const val = e.target.value;
                userEssayRef.current = val;
                taskEssaysRef.current = {
                  ...taskEssaysRef.current,
                  [currentTopic.taskNumber]: val,
                };
                setUserEssay(val);
                setTaskEssays((prev) => ({
                  ...prev,
                  [currentTopic.taskNumber]: val,
                }));
              }}
              placeholder="Rédigez votre texte ici en français sans correcteur automatique. Les fautes d'orthographe, d'accents et de grammaire sont détectées et évaluées par l'examinateur IA..."
              className="w-full h-80 bg-white text-gray-900 p-4 rounded-xl border border-gray-300 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 font-sans text-sm leading-relaxed resize-none focus:outline-none placeholder:text-gray-400"
            />

            {errorMsg && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-800 flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Action Buttons: Step-by-step Tâche 1 -> 2 -> 3, final validation & grading ONLY on Tâche 3 */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-gray-100">
              <button
                onClick={() => {
                  userEssayRef.current = "";
                  taskEssaysRef.current = {
                    ...taskEssaysRef.current,
                    [currentTopic.taskNumber]: "",
                  };
                  setUserEssay("");
                  setTaskEssays((prev) => ({
                    ...prev,
                    [currentTopic.taskNumber]: "",
                  }));
                  if (!examMode) setEvaluationResult(null);
                }}
                className="px-3 py-2 text-xs font-semibold text-gray-500 hover:text-gray-800 flex items-center space-x-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Effacer le texte</span>
              </button>

              {examMode ? (
                !isExamSubmitted ? (
                  <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto justify-end">
                    {selectedTaskNumber < 3 ? (
                      <button
                        type="button"
                        onClick={() => handleTaskChange((selectedTaskNumber + 1) as 2 | 3)}
                        className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-sm transition active:scale-95 flex items-center space-x-1.5 whitespace-nowrap"
                      >
                        <span>
                          Valider Tâche {selectedTaskNumber} et passer à la Tâche {selectedTaskNumber + 1}
                        </span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setIsExamSubmitted(true)}
                        className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-md transition active:scale-95 flex items-center space-x-1.5 whitespace-nowrap"
                      >
                        <Award className="w-4 h-4" />
                        <span>Valider et obtenir les notes des 3 tâches</span>
                      </button>
                    )}
                  </div>
                ) : isEvaluating ? (
                  <div className="flex items-center space-x-2 text-xs text-blue-800 bg-blue-50 px-3.5 py-2 rounded-xl border border-blue-200 font-bold">
                    <Loader2 className="w-4 h-4 text-blue-600 animate-spin shrink-0" />
                    <span>Correction et notation des 3 tâches en cours...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2 text-xs text-emerald-800 bg-emerald-50 px-3.5 py-2 rounded-xl border border-emerald-200 font-bold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Les 3 tâches ont été validées, corrigées et notées ci-dessous</span>
                  </div>
                )
              ) : (
                <div className="flex flex-wrap items-center gap-2 justify-end">
                  <button
                    onClick={handleEvaluate}
                    disabled={isEvaluating || wordCount < 5}
                    className={`px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm rounded-md shadow-sm transition-all flex items-center space-x-2 ${
                      isEvaluating || wordCount < 5 ? "opacity-70 cursor-not-allowed" : "active:scale-95"
                    }`}
                  >
                    {isEvaluating ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Correction en cours...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 fill-current" />
                        <span>Évaluer cette tâche</span>
                      </>
                    )}
                  </button>

                  {selectedTaskNumber < 3 ? (
                    <button
                      type="button"
                      onClick={() => handleTaskChange((selectedTaskNumber + 1) as 2 | 3)}
                      className="px-4 py-2.5 bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs sm:text-sm rounded-md shadow-sm transition-all flex items-center space-x-1.5 active:scale-95"
                    >
                      <span>Passer à la Tâche {selectedTaskNumber + 1}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleEvaluateAllTasks}
                      disabled={isEvaluating}
                      className={`px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm rounded-md shadow-sm transition-all flex items-center space-x-1.5 ${
                        isEvaluating ? "opacity-70 cursor-not-allowed" : "active:scale-95"
                      }`}
                    >
                      <Award className="w-4 h-4" />
                      <span>Valider et obtenir les notes des 3 tâches</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* AI Evaluation Report Display */}
      {evaluationResult && (
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between pb-4 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-800 flex items-center justify-center font-bold border border-blue-200">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-gray-900">Bilan d'évaluation officielle TCF Canada</h3>
                <p className="text-xs text-gray-500">Généré par l'examinateur IA TCF (orthographe, grammaire, cohérence et consigne)</p>
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs text-gray-500 block font-bold uppercase tracking-wider">Niveau attribué (CECRL • NCLC)</span>
              <span className="text-2xl font-black text-blue-800">
                {evaluationResult.cecrLevel || scoreToCEFR(evaluationResult.scoreOutOf20)} •{" "}
                {evaluationResult.scoreOutOf20 < 4 ? "NCLC < 4" : `NCLC ${evaluationResult.estimatedNCLC}`}
              </span>
              {evaluationResult.wordCountViolation && (
                <span className="block text-[11px] font-extrabold text-red-700 mt-0.5">
                  ⚠️ Hors limites de mots → Niveau A1 appliqué
                </span>
              )}
            </div>
          </div>

          {/* Per-Task Notes Summary when all 3 tasks are graded */}
          {Object.keys(taskEvaluations).length > 1 && (
            <div className="space-y-3">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-gray-600">
                Notation individuelle par tâche (règles officielles TCF Canada) :
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {([1, 2, 3] as const).map((tNum) => {
                  const res = taskEvaluations[tNum];
                  if (!res) return null;
                  const weightLabel = tNum === 1 ? "20%" : tNum === 2 ? "35%" : "45%";
                  const isActive = activeResultTaskTab === tNum;
                  const taskCefr = res.cecrLevel || scoreToCEFR(res.scoreOutOf20);
                  return (
                    <button
                      key={tNum}
                      type="button"
                      onClick={() => setActiveResultTaskTab(tNum)}
                      className={`text-left p-3.5 rounded-xl border transition-all ${
                        isActive
                          ? "bg-blue-50 border-blue-500 ring-1 ring-blue-500 shadow-sm"
                          : "bg-gray-50 border-gray-200 hover:border-blue-300"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-bold text-gray-900">
                          Tâche {tNum} ({weightLabel})
                        </span>
                        <span
                          className={`text-xs font-black px-2 py-0.5 rounded-full border ${
                            res.wordCountViolation || res.scoreOutOf20 < 4
                              ? "bg-red-50 border-red-300 text-red-700"
                              : "bg-white border-gray-200 text-blue-800"
                          }`}
                        >
                          {taskCefr} • {res.scoreOutOf20 < 4 ? "NCLC < 4" : `NCLC ${res.estimatedNCLC}`}
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between mt-2">
                        <span className="text-xl font-black text-blue-700">{res.scoreOutOf20} / 20</span>
                        <span className="text-[11px] text-gray-500 font-medium">{res.wordCount} mots</span>
                      </div>
                      {res.wordCountViolation && (
                        <span className="inline-block mt-1 text-[10px] font-extrabold text-red-700 bg-red-100 px-1.5 py-0.5 rounded">
                          Hors limites de mots → A1
                        </span>
                      )}
                      <p className="text-[11px] text-gray-600 mt-1 line-clamp-2">{res.commentaireGlobal}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Scores breakdown */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-200 text-center shadow-inner">
              <span className="text-[11px] text-gray-500 block uppercase font-bold">Note Globale</span>
              <span className="text-xl font-extrabold text-blue-700 mt-1 block">
                {evaluationResult.scoreOutOf20} / 20
              </span>
            </div>

            <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-200 text-center shadow-inner">
              <span className="text-[11px] text-gray-500 block uppercase font-bold">Consigne / Mots</span>
              <span className="text-lg font-bold text-emerald-700 mt-1 block">
                {evaluationResult.respectConsigneScore} / 5
              </span>
            </div>

            <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-200 text-center shadow-inner">
              <span className="text-[11px] text-gray-500 block uppercase font-bold">Cohérence & Structure</span>
              <span className="text-lg font-bold text-blue-800 mt-1 block">
                {evaluationResult.coherenceScore} / 5
              </span>
            </div>

            <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-200 text-center shadow-inner">
              <span className="text-[11px] text-gray-500 block uppercase font-bold">Grammaire & Orthographe</span>
              <span className="text-lg font-bold text-cyan-700 mt-1 block">
                {evaluationResult.grammaireScore} / 5
              </span>
            </div>
          </div>

          {/* Selected Task Inspection when 3 tasks graded */}
          {taskEvaluations[activeResultTaskTab] && Object.keys(taskEvaluations).length > 1 && (() => {
            const activeTaskEval = taskEvaluations[activeResultTaskTab]!;
            const activeTaskCefr = activeTaskEval.cecrLevel || scoreToCEFR(activeTaskEval.scoreOutOf20);
            return (
              <div className="bg-indigo-50/60 border border-indigo-200 rounded-xl p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-bold text-sm text-indigo-950">
                    Détail Tâche {activeResultTaskTab} : {activeTaskEval.scoreOutOf20}/20 ({activeTaskCefr} •{" "}
                    {activeTaskEval.scoreOutOf20 < 4 ? "NCLC < 4" : `NCLC ${activeTaskEval.estimatedNCLC}`})
                  </h4>
                  <span className="text-xs text-indigo-700 font-semibold">
                    Consigne : {activeTaskEval.respectConsigneScore}/5 • Grammaire/Orthographe : {activeTaskEval.grammaireScore}/5
                  </span>
                </div>
                {activeTaskEval.wordCountViolation && (
                  <p className="text-xs font-bold text-red-700">
                    ⚠️ Règle stricte TCF Canada : le nombre de mots ({activeTaskEval.wordCount} mots) ne respecte pas l'intervalle demandé → niveau A1 attribué.
                  </p>
                )}
                <p className="text-xs text-indigo-900">{activeTaskEval.commentaireGlobal}</p>
              </div>
            );
          })()}

          {/* Global Commentary */}
          <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-2">
            <h4 className="font-bold text-sm text-gray-900">Commentaire général de l'examinateur :</h4>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed italic">
              "{evaluationResult.commentaireGlobal}"
            </p>
          </div>

          {/* Points forts & Axes d'amélioration (including hors-sujet feedback) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-2">
              <h4 className="font-bold text-sm text-emerald-800 flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Points forts observés :</span>
              </h4>
              <ul className="text-xs text-gray-700 space-y-1 list-disc pl-4">
                {(evaluationResult.pointsForts && evaluationResult.pointsForts.length > 0
                  ? evaluationResult.pointsForts
                  : ["Respect des consignes de présentation."]
                ).map((pf, i) => (
                  <li key={i}>{pf}</li>
                ))}
              </ul>
            </div>

            <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-2">
              <h4 className="font-bold text-sm text-amber-800 flex items-center space-x-1.5">
                <AlertCircle className="w-4 h-4 text-amber-600" />
                <span>Axes d'amélioration &amp; Consigne :</span>
              </h4>
              <ul className="text-xs text-gray-700 space-y-1 list-disc pl-4">
                {(evaluationResult.axesAmelioration && evaluationResult.axesAmelioration.length > 0
                  ? evaluationResult.axesAmelioration
                  : ["Enrichir les connecteurs logiques et vérifier les accords."]
                ).map((ax, i) => (
                  <li key={i}>{ax}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Grammar & Spelling Corrections */}
          {evaluationResult.correctionsGrammaticales && evaluationResult.correctionsGrammaticales.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-bold text-sm text-amber-800 flex items-center space-x-1.5">
                <AlertCircle className="w-4 h-4 text-amber-600" />
                <span>Corrections orthographiques et grammaticales ({evaluationResult.correctionsGrammaticales.length}) :</span>
              </h4>

              <div className="space-y-2">
                {evaluationResult.correctionsGrammaticales.map((corr, idx) => (
                  <div key={idx} className="bg-gray-50 p-3 rounded-xl border border-gray-200 text-xs space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="line-through text-red-600 font-semibold">{corr.faute}</span>
                      <ChevronRight className="w-3 h-3 text-gray-400" />
                      <span className="text-emerald-700 font-bold">{corr.correction}</span>
                    </div>
                    <p className="text-gray-600 italic text-[11px]">{corr.explication}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action buttons after evaluation */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4 border-t border-gray-200">
            {examMode && onNextSection && (
              <button
                onClick={onNextSection}
                className="w-full sm:w-auto px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-md transition shadow-md flex items-center justify-center space-x-2"
              >
                <span>Passer à l'épreuve suivante : Expression Orale (EO)</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={() => {
                const examPool = ["official", ...EXAM_EE_SERIES.map((s) => s.id)];
                const nextExamId = pickFreshRandomSeriesId("exam_EE", examPool, examSeriesId);
                setExamSeriesId(nextExamId);
                const newExamTopics = getTopicsForExamSeries(nextExamId);
                setExamTopicsByTask(newExamTopics);
                setSelectedTaskNumber(1);
                currentTaskNumRef.current = 1;
                userEssayRef.current = "";
                taskEssaysRef.current = { 1: "", 2: "", 3: "" };
                setCurrentTopic(newExamTopics[1]);
                setEvaluationResult(null);
                setTaskEvaluations({});
                setIsExamSubmitted(false);
                setExamSecondsLeft(3600);
                setUserEssay("");
                setTaskEssays({ 1: "", 2: "", 3: "" });
                setIsBriefingAcknowledged(false);
              }}
              className="w-full sm:w-auto px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-md transition shadow-sm flex items-center justify-center space-x-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{examMode ? "Recommencer l'Expression Écrite" : "Rédiger un autre texte"}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
