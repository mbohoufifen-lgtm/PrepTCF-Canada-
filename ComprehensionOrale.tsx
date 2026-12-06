import React, { useState, useMemo, useEffect, useRef } from "react";
import { COQuestion, TcfSeries } from "../types";
import { AudioPlayer, buildTCFAudioScript } from "./AudioPlayer";
import {
  Headphones,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ArrowLeft,
  RefreshCw,
  Award,
  TrendingUp,
  Clock,
  AlertTriangle,
  Sparkles,
  Image as ImageIcon,
  Volume2,
} from "lucide-react";
import { AdaptiveDifficultyBanner } from "./AdaptiveDifficultyBanner";
import { SeriesSelector } from "./SeriesSelector";
import { ALL_CO_SERIES } from "../data/tcfMultiSeries";
import { OFFICIAL_EXAM_CO_QUESTIONS } from "../data/officialExamContent";
import { OfficialExamBriefing } from "./OfficialExamBriefing";
import { audioAutoplayManager } from "../utils/audioAutoplayManager";
import {
  DifficultySetting,
  EffectiveDifficulty,
  getEffectiveDifficulty,
  loadDifficultySettings,
  saveQuizAttempt,
} from "../utils/difficultyEngine";
import { pickFreshRandomSeriesId, recordSeriesId } from "../utils/seriesRandomizer";

interface ComprehensionOraleProps {
  questions: COQuestion[];
  examMode: boolean;
  onComplete: (score: number, total: number) => void;
  onNavigateToScores?: () => void;
  onTimeUpdate?: (seconds: number) => void;
  onNextSection?: () => void;
}

// Exactly 5 series for training mode as requested by user
const TRAINING_CO_SERIES = ALL_CO_SERIES.slice(0, 5);

// Real Exam mode uses advanced difficult series (Series 6 to 31), 100% distinct from training series
const EXAM_CO_SERIES = ALL_CO_SERIES.slice(5);

function getQuestionAnswerTime(q: COQuestion): number {
  if (q.timeLimitSeconds) return q.timeLimitSeconds;
  if (q.level === "A1" || q.level === "A2") return 15;
  if (q.level === "B1" || q.level === "B2") return 20;
  return 25;
}

function estimateQuestionAudioTime(q: COQuestion, qNumber: number): number {
  const script = buildTCFAudioScript(
    q.audioScript || q.script || "",
    qNumber,
    q.questionText,
    q.options,
    q.isImageQuestion
  );
  const words = script.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(14, Math.round(words / 2.1) + 2);
}

export const ComprehensionOrale: React.FC<ComprehensionOraleProps> = ({
  questions,
  examMode,
  onComplete,
  onNavigateToScores,
  onTimeUpdate,
  onNextSection,
}) => {
  // Training mode draws a fresh series from the 5 distinct training series; Real Exam draws a fresh difficult series (Series 6..26 or official)
  const [activeSeriesId, setActiveSeriesId] = useState<string>(() =>
    pickFreshRandomSeriesId("train_CO", TRAINING_CO_SERIES.map((s) => s.id))
  );
  const [examSeriesId, setExamSeriesId] = useState<string>(() =>
    pickFreshRandomSeriesId("exam_CO", ["official", ...EXAM_CO_SERIES.map((s) => s.id)])
  );

  const [difficultySetting, setDifficultySetting] = useState<DifficultySetting>("all");
  const [effectiveDiff, setEffectiveDiff] = useState<EffectiveDifficulty>(
    () => getEffectiveDifficulty("CO", "all")
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, "A" | "B" | "C" | "D">>({});
  const [showResults, setShowResults] = useState(false);

  const currentIndexRef = useRef(currentIndex);
  currentIndexRef.current = currentIndex;

  const selectedAnswersRef = useRef(selectedAnswers);
  selectedAnswersRef.current = selectedAnswers;

  // Official Real Exam states
  const [isBriefingAcknowledged, setIsBriefingAcknowledged] = useState(false);
  const [isAudioFinished, setIsAudioFinished] = useState(false);
  const [audioRemaining, setAudioRemaining] = useState<number | null>(null);
  const [countdownRemaining, setCountdownRemaining] = useState<number | null>(null);
  const [maxCountdown, setMaxCountdown] = useState<number>(15);
  const timerRef = useRef<any>(null);

  // When exam mode changes or question changes, reset audio/timer states
  useEffect(() => {
    setIsAudioFinished(false);
    setAudioRemaining(null);
    setCountdownRemaining(null);
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, [currentIndex, examMode]);

  // Active series for training mode (restricted to the 5 training series)
  const currentSeries = useMemo(() => {
    return TRAINING_CO_SERIES.find((s) => s.id === activeSeriesId) || TRAINING_CO_SERIES[0];
  }, [activeSeriesId]);

  // Active questions: always full 39 questions for both official exam and training series
  const activeQuestions = useMemo(() => {
    if (examMode) {
      if (examSeriesId === "official") {
        return OFFICIAL_EXAM_CO_QUESTIONS;
      }
      const examSeries = EXAM_CO_SERIES.find((s) => s.id === examSeriesId);
      if (examSeries && examSeries.questions && examSeries.questions.length >= 39) {
        return examSeries.questions;
      }
      const fallbackRandom = EXAM_CO_SERIES[Math.floor(Math.random() * EXAM_CO_SERIES.length)];
      return fallbackRandom?.questions || OFFICIAL_EXAM_CO_QUESTIONS;
    }

    const rawList = currentSeries ? currentSeries.questions : questions;
    const sorted = [...rawList].sort((a, b) => a.number - b.number);

    // Standard complete series has all 39 questions (A1 to C2)
    if (difficultySetting === "all" || difficultySetting === "adaptive") {
      return sorted;
    }

    if (difficultySetting === "easy") {
      const filtered = sorted.filter((q) => q.level === "A1" || q.level === "A2");
      return filtered.length > 0 ? filtered : sorted.slice(0, 15);
    }
    if (difficultySetting === "medium") {
      const filtered = sorted.filter((q) => q.level === "B1" || q.level === "B2");
      return filtered.length > 0 ? filtered : sorted.slice(15, 32);
    }
    if (difficultySetting === "hard") {
      const filtered = sorted.filter((q) => q.level === "C1" || q.level === "C2");
      return filtered.length > 0 ? filtered : sorted.slice(32);
    }

    return sorted;
  }, [examMode, examSeriesId, currentSeries, questions, difficultySetting]);

  const currentQuestion = activeQuestions[currentIndex] || activeQuestions[0];
  const totalQuestions = activeQuestions.length;

  // Precompute question durations to keep timer perfectly synchronized with series readings
  const questionDurations = useMemo(() => {
    return activeQuestions.map((q, idx) => {
      const audioSec = estimateQuestionAudioTime(q, idx + 1);
      const answerSec = getQuestionAnswerTime(q);
      return { audioSec, answerSec, totalSec: audioSec + answerSec };
    });
  }, [activeQuestions]);

  const totalInitialDuration = useMemo(() => {
    return questionDurations.reduce((sum, item) => sum + item.totalSec, 0);
  }, [questionDurations]);

  // Synchronized countdown: starts ONLY when candidate clicks "Commencer",
  // ticks down with audio and reflection, and reaches 00:00 precisely when question 39 finishes!
  const examTimeRemaining = useMemo(() => {
    if (!examMode) return 0;
    if (showResults) return 0;
    if (!isBriefingAcknowledged) return totalInitialDuration;

    let futureRemaining = 0;
    for (let i = currentIndex + 1; i < activeQuestions.length; i++) {
      futureRemaining += questionDurations[i]?.totalSec || 35;
    }

    let currentRemaining = 0;
    const curQDuration = questionDurations[currentIndex] || { audioSec: 20, answerSec: 20 };
    if (countdownRemaining !== null) {
      currentRemaining = countdownRemaining;
    } else {
      const remAudio = audioRemaining !== null ? audioRemaining : curQDuration.audioSec;
      currentRemaining = remAudio + curQDuration.answerSec;
    }

    return Math.max(0, currentRemaining + futureRemaining);
  }, [
    examMode,
    showResults,
    isBriefingAcknowledged,
    totalInitialDuration,
    currentIndex,
    activeQuestions.length,
    questionDurations,
    countdownRemaining,
    audioRemaining,
  ]);

  // Propagate synchronized time to Navbar / App.tsx
  useEffect(() => {
    if (examMode && onTimeUpdate) {
      onTimeUpdate(examTimeRemaining);
    }
  }, [examMode, examTimeRemaining, onTimeUpdate]);

  // Pre-fetch next question's authentic studio audio politely in background after current question settles
  useEffect(() => {
    if (currentIndex + 1 < totalQuestions) {
      const nextQ = activeQuestions[currentIndex + 1];
      if (nextQ) {
        const timer = setTimeout(() => {
          const nextDocText = nextQ.audioScript || nextQ.script || "";
          const nextScript = buildTCFAudioScript(
            nextDocText,
            currentIndex + 2,
            nextQ.questionText,
            nextQ.options,
            nextQ.isImageQuestion
          );
          fetch("/api/tts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              text: nextScript,
              documentText: nextDocText,
              questionNumber: currentIndex + 2,
              questionText: nextQ.questionText,
              options: nextQ.options,
              speakers: nextQ.speakers,
              voice: nextQ.speakers?.[0]?.voice || "Kore",
              accent: nextQ.accent,
              backgroundAtmosphere: nextQ.backgroundAtmosphere,
              contextNote: nextQ.contextNote || nextQ.context,
              audioType: nextQ.audioType,
              isImageQuestion: nextQ.isImageQuestion,
            }),
          }).catch(() => {});
        }, 6500);
        return () => clearTimeout(timer);
      }
    }
  }, [currentIndex, totalQuestions, activeQuestions]);

  const handleSelectSeries = (series: TcfSeries<COQuestion>) => {
    recordSeriesId("train_CO", series.id);
    setActiveSeriesId(series.id);
    setCurrentIndex(0);
    setSelectedAnswers({});
    setShowResults(false);
  };

  const handleDifficultyChange = (setting: DifficultySetting, effective: EffectiveDifficulty) => {
    setDifficultySetting(setting);
    setEffectiveDiff(effective);
    setCurrentIndex(0);
    setSelectedAnswers({});
    setShowResults(false);
  };

  const handleOptionSelect = (optionId: "A" | "B" | "C" | "D") => {
    if (!currentQuestion) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionId,
    }));
  };

  const handleNext = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsAudioFinished(false);
    setAudioRemaining(null);
    setCountdownRemaining(null);

    const nextIdx = currentIndexRef.current + 1;
    if (nextIdx < totalQuestions) {
      setCurrentIndex(nextIdx);
    } else {
      calculateAndFinish();
    }
  };

  const handlePrev = () => {
    if (examMode) return; // Strict: no going back in real exam
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  // Called when audio finishes playing
  const handleAudioEnded = () => {
    setIsAudioFinished(true);
    setAudioRemaining(0);
    if (!examMode || !currentQuestion) return;

    // Determine thinking time for current question level
    const timeForLevel = getQuestionAnswerTime(currentQuestion);

    setMaxCountdown(timeForLevel);
    setCountdownRemaining(timeForLevel);

    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setCountdownRemaining((prev) => {
        if (prev === null || prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          timerRef.current = null;
          // Automatically advance to next question when time is up!
          handleNext();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const calculateAndFinish = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    const answers = selectedAnswersRef.current;
    let score = 0;
    activeQuestions.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) {
        score += 1;
      }
    });

    try {
      saveQuizAttempt("CO", score, totalQuestions, difficultySetting);
    } catch (e) {
      console.warn("Quiz attempt save notice:", e);
    }

    setShowResults(true);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    try {
      onComplete(score, totalQuestions);
    } catch (e) {
      console.warn("onComplete callback notice:", e);
    }
  };

  const restartTest = () => {
    const nextTrain = pickFreshRandomSeriesId(
      "train_CO",
      TRAINING_CO_SERIES.map((s) => s.id),
      activeSeriesId
    );
    const examPool = ["official", ...EXAM_CO_SERIES.map((s) => s.id)];
    const nextExam = pickFreshRandomSeriesId("exam_CO", examPool, examSeriesId);
    setActiveSeriesId(nextTrain || "co-series-1");
    setExamSeriesId(nextExam);
    setSelectedAnswers({});
    setCurrentIndex(0);
    setShowResults(false);
    setIsBriefingAcknowledged(false);
    setIsAudioFinished(false);
    setAudioRemaining(null);
    setCountdownRemaining(null);
  };

  // 1. If in examMode and candidate hasn't acknowledged the official briefing, show briefing first!
  if (examMode && !isBriefingAcknowledged && !showResults) {
    const coExamOptions = [
      ...EXAM_CO_SERIES.map((s) => ({
        id: s.id,
        label: s.title,
        badge: s.badge,
        description: s.description,
        isNew: s.seriesNumber >= 27,
      })),
      {
        id: "official",
        label: "Série Officielle TCF Canada 2026 (Session Principale)",
        badge: "Officiel",
        description: "Épreuve complète officielle de 39 questions avec progression A1 à C2.",
        isNew: false,
      },
    ];

    return (
      <OfficialExamBriefing
        module="CO"
        examSeriesOptions={coExamOptions}
        onStartExam={(pickedSeriesId) => {
          const examPool = ["official", ...EXAM_CO_SERIES.map((s) => s.id)];
          const nextExam =
            pickedSeriesId && pickedSeriesId !== "random" && examPool.includes(pickedSeriesId)
              ? pickedSeriesId
              : pickFreshRandomSeriesId("exam_CO", examPool, examSeriesId);
          recordSeriesId("exam_CO", nextExam);
          setExamSeriesId(nextExam);
          audioAutoplayManager.prime();
          setIsBriefingAcknowledged(true);
        }}
      />
    );
  }

  // 2. Results Screen
  if (showResults) {
    let totalScore = 0;
    activeQuestions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctAnswer) totalScore += 1;
    });

    const percentage = Math.round((totalScore / totalQuestions) * 100);
    // Official TCF Canada scale ranges from 100 to 699 points (0/39 -> 100 points minimum, Niveau < NCLC 4)
    const estimatedTcfPoints = totalScore === 0 ? 100 : Math.max(100, Math.round(100 + (totalScore / totalQuestions) * 599));

    let nclcEquivalent = "NCLC < 4 (Non atteint — Aucune réponse valide)";
    if (percentage >= 85) nclcEquivalent = "NCLC 9 à 10+ (C1/C2 - Maîtrise)";
    else if (percentage >= 70) nclcEquivalent = "NCLC 7 à 8 (B2 - Entrée Express OK)";
    else if (percentage >= 50) nclcEquivalent = "NCLC 5 à 6 (B1 - Intermédiaire)";
    else if (totalScore > 0) nclcEquivalent = "NCLC 4 (A2 - Élémentaire)";

    return (
      <div className="max-w-4xl mx-auto space-y-6 my-6 animate-in fade-in duration-200">
        {!examMode && (
          <AdaptiveDifficultyBanner
            module="CO"
            moduleTitle="Compréhension Orale"
            onDifficultyChange={handleDifficultyChange}
          />
        )}

        <div className="p-6 bg-white border border-gray-200 rounded-2xl text-gray-900 shadow-sm space-y-6">
          <div className="text-center space-y-3 pb-6 border-b border-gray-200">
            <div className="w-16 h-16 bg-blue-50 text-blue-800 rounded-full flex items-center justify-center mx-auto border border-blue-200 shadow-sm">
              <Award className="w-8 h-8" />
            </div>
            {examMode ? (
              <span className="px-3 py-1 bg-red-600 text-white text-xs font-black uppercase rounded-full tracking-wider">
                RÉSULTAT OFFICIEL EXAMEN RÉEL TCF CANADA
              </span>
            ) : null}
            <h2 className="text-2xl font-serif font-bold text-gray-900">
              Résultat de la Compréhension Orale
            </h2>
            <p className="text-gray-500 text-sm">
              Épreuve complétée selon l'échelle officielle 699 points CCI Paris / IRCC
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 text-center shadow-inner">
              <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">Score Obtenu</span>
              <div className="text-3xl font-extrabold text-blue-700 mt-1">
                {totalScore} / {totalQuestions}
              </div>
              <p className="text-xs text-gray-500 mt-1">{percentage}% de bonnes réponses</p>
            </div>

            <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 text-center shadow-inner">
              <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">Points TCF Estimés</span>
              <div className="text-3xl font-extrabold text-amber-600 mt-1">
                {estimatedTcfPoints} <span className="text-sm font-normal text-gray-500">/ 699 pts</span>
              </div>
              <p className="text-xs text-gray-500 mt-1">Échelle officielle CCI Paris</p>
            </div>

            <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 text-center shadow-inner">
              <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">Niveau NCLC Estimé</span>
              <div className="text-lg font-bold text-emerald-700 mt-2">{nclcEquivalent}</div>
              <p className="text-xs text-gray-500 mt-1">Seuil NCLC 7 requis Entrée Express</p>
            </div>
          </div>

          {/* Detailed Question Review */}
          <div className="space-y-4 pt-4">
            <h3 className="font-bold text-lg text-gray-900">Revue détaillée des questions</h3>
            {activeQuestions.map((q, idx) => {
              const userAnswer = selectedAnswers[q.id];
              const isCorrect = userAnswer === q.correctAnswer;

              return (
                <div
                  key={q.id}
                  className={`p-4 rounded-xl border ${
                    isCorrect
                      ? "bg-emerald-50/70 border-emerald-200"
                      : "bg-red-50/70 border-red-200"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-sm text-gray-800">Question {idx + 1}</span>
                      <span className="px-2.5 py-0.5 text-xs rounded-full bg-gray-200 text-gray-700 font-semibold">
                        Niveau {q.level}
                      </span>
                    </div>
                    {isCorrect ? (
                      <span className="text-emerald-700 text-xs font-bold flex items-center space-x-1">
                        <CheckCircle2 className="w-4 h-4" /> <span>Correct (+1)</span>
                      </span>
                    ) : (
                      <span className="text-red-700 text-xs font-bold flex items-center space-x-1">
                        <XCircle className="w-4 h-4" /> <span>Incorrect (0)</span>
                      </span>
                    )}
                  </div>

                  <p className="font-semibold text-sm text-gray-900 mt-2">{q.questionText}</p>

                  {q.imageUrl && (
                    <div className="mt-2.5 flex items-center gap-3 bg-white p-2.5 rounded-lg border border-gray-200">
                      <img
                        src={q.imageUrl}
                        alt={q.imageAlt || `Illustration question ${idx + 1}`}
                        referrerPolicy="no-referrer"
                        className="w-24 h-18 object-cover rounded border border-gray-200 shrink-0"
                      />
                      <div className="text-[11px] text-gray-600">
                        <span className="font-bold text-gray-800 block">Question visuelle A1</span>
                        <span>{q.imageAlt || "Document photographique présenté à l'écran."}</span>
                      </div>
                    </div>
                  )}

                  <div className="mt-3 text-xs space-y-1">
                    <p className="text-gray-700">
                      Votre réponse :{" "}
                      <span className={isCorrect ? "text-emerald-700 font-bold" : "text-red-700 font-bold"}>
                        {userAnswer
                          ? (() => {
                              const picked = q.options.find((o) => o.id === userAnswer);
                              return picked
                                ? `${userAnswer}${picked.speakerRole ? ` (${picked.speakerRole})` : ""} - ${picked.text}`
                                : userAnswer;
                            })()
                          : "Aucune réponse (temps écoulé)"}
                      </span>
                    </p>
                    <p className="text-emerald-800 font-bold">
                      Réponse correcte :{" "}
                      {(() => {
                        const ans = q.options.find((o) => o.id === q.correctAnswer);
                        return ans
                          ? `${q.correctAnswer}${ans.speakerRole ? ` (${ans.speakerRole})` : ""} - ${ans.text}`
                          : q.correctAnswer;
                      })()}
                    </p>
                    <p className="text-gray-600 italic mt-1 bg-white p-2.5 rounded border border-gray-200">
                      💡 Explication : {q.explanation}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            {examMode && onNextSection && (
              <button
                onClick={onNextSection}
                className="w-full sm:w-auto px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-md transition shadow-md flex items-center justify-center space-x-2"
              >
                <span>Passer à l'épreuve suivante : Compréhension Écrite (CE)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={restartTest}
              className="w-full sm:w-auto px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-md transition shadow-sm flex items-center justify-center space-x-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>{examMode ? "Recommencer la Compréhension Orale" : "Recommencer le test d'entraînement"}</span>
            </button>
            {onNavigateToScores && (
              <button
                type="button"
                onClick={onNavigateToScores}
                className="w-full sm:w-auto px-6 py-2.5 bg-gray-700 hover:bg-gray-800 text-white font-bold text-sm rounded-md transition shadow-sm flex items-center justify-center space-x-2"
              >
                <TrendingUp className="w-4 h-4" />
                <span>Voir ma courbe de progression</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 my-6">
      {/* If training mode, display Series & Difficulty selectors */}
      {!examMode ? (
        <>
          <SeriesSelector
            seriesList={TRAINING_CO_SERIES}
            activeSeriesId={activeSeriesId}
            onSelectSeries={handleSelectSeries}
            moduleName="CO"
          />
          <AdaptiveDifficultyBanner
            module="CO"
            moduleTitle="Compréhension Orale"
            onDifficultyChange={handleDifficultyChange}
          />
        </>
      ) : (
        /* Real Exam Header Banner */
        <div className="p-4 bg-gradient-to-r from-red-600 to-indigo-950 text-white rounded-2xl shadow-md flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="p-2 bg-white/10 rounded-xl">
              <Headphones className="w-5 h-5 text-amber-300" />
            </span>
            <div>
              <span className="text-[10px] uppercase font-black tracking-widest text-red-200 block">
                Session Examen Réel TCF Canada • Question {currentIndex + 1} / {totalQuestions}
              </span>
              <span className="font-bold text-sm">
                Niveau {currentQuestion?.level} • Écoute unique sans réécoute
                {examSeriesId !== "official"
                  ? ` • ${EXAM_CO_SERIES.find((s) => s.id === examSeriesId)?.title || ""}`
                  : " • Série Officielle"}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2.5">
            <div className="flex items-center space-x-2 bg-black/40 px-3.5 py-1.5 rounded-xl border border-white/20 shadow-inner">
              <Clock className="w-4 h-4 text-amber-400" />
              <span className="font-mono font-bold text-sm tracking-wider text-amber-200">
                {Math.floor(examTimeRemaining / 60).toString().padStart(2, "0")}:
                {(examTimeRemaining % 60).toString().padStart(2, "0")}
              </span>
            </div>
            <span className="hidden sm:inline-block text-xs bg-white/20 px-3 py-1.5 rounded-xl font-mono font-bold">
              39 Questions Officielles
            </span>
          </div>
        </div>
      )}

      {/* Progress Bar */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 text-gray-900 shadow-sm flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <span className="px-3 py-1 bg-blue-100 text-blue-900 font-bold text-xs rounded-full">
            Question {currentIndex + 1} sur {totalQuestions}
          </span>
          <span className="text-xs font-semibold text-gray-500">
            Niveau {currentQuestion?.level}
          </span>
        </div>

        <div className="w-32 sm:w-48 bg-gray-200 h-2.5 rounded-full overflow-hidden">
          <div
            className="bg-blue-600 h-full transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
          />
        </div>
      </div>

      {currentQuestion && (
        <>
          {/* Audio Playback Player */}
          <AudioPlayer
            key={`co-player-q${currentIndex + 1}-${currentQuestion.id}`}
            audioScript={currentQuestion.audioScript || currentQuestion.script || ""}
            questionNumber={currentIndex + 1}
            questionText={currentQuestion.questionText}
            options={currentQuestion.options}
            speakers={currentQuestion.speakers}
            contextNote={currentQuestion.contextNote || currentQuestion.context}
            audioType={currentQuestion.audioType}
            examMode={examMode}
            autoPlay={examMode}
            playsRemaining={1}
            accent={currentQuestion.accent}
            backgroundAtmosphere={currentQuestion.backgroundAtmosphere}
            isImageQuestion={currentQuestion.isImageQuestion}
            onAudioProgress={(cur, dur) => {
              setAudioRemaining(Math.max(0, Math.round(dur - cur)));
            }}
            onAudioEnded={handleAudioEnded}
          />

          {/* REAL EXAM TIMER COUNTDOWN: displays immediately after audio finishes */}
          {examMode && countdownRemaining !== null && (
            <div className="p-4 bg-red-50 border-2 border-red-300 rounded-2xl shadow-sm space-y-2 animate-in fade-in duration-200">
              <div className="flex items-center justify-between text-xs font-extrabold text-red-950">
                <span className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-red-600 animate-spin" />
                  <span className="uppercase tracking-wide">Temps pour choisir votre réponse :</span>
                </span>
                <span className="text-lg font-black text-red-700 font-mono">
                  {countdownRemaining}s
                </span>
              </div>
              <div className="w-full bg-red-200 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-red-600 h-full transition-all duration-1000 ease-linear rounded-full"
                  style={{ width: `${(countdownRemaining / maxCountdown) * 100}%` }}
                />
              </div>
              <p className="text-[11px] text-red-700 italic text-right">
                Passage automatique à la question suivante dès l'expiration du temps.
              </p>
            </div>
          )}

          {/* Unified Question Card: Side-by-side Photo + A/B/C/D buttons for Image Questions, classic layout otherwise */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 text-gray-900 shadow-sm space-y-5">
            <div className="pb-3 border-b border-gray-100 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center space-x-2">
                {currentQuestion.isImageQuestion && (
                  <ImageIcon className="w-4 h-4 text-blue-600 shrink-0" />
                )}
                <span className="text-xs font-bold text-blue-900 uppercase tracking-wider">
                  Question {currentIndex + 1} sur {totalQuestions}
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-blue-50 text-blue-800 border border-blue-100">
                  Niveau {currentQuestion.level}
                </span>
              </div>
              <span className="text-xs text-gray-500 italic">
                {currentQuestion.isImageQuestion
                  ? "Regardez l'image attentivement et choisissez la bonne réponse (A, B, C ou D)"
                  : "Écoutez la question dans l'enregistrement sonore et sélectionnez votre réponse :"}
              </span>
            </div>

            {currentQuestion.isImageQuestion && currentQuestion.imageUrl ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                {/* Left Photo Frame */}
                <div className="lg:col-span-7 bg-slate-50 rounded-xl border border-slate-200 p-2 sm:p-3 flex items-center justify-center">
                  <img
                    src={currentQuestion.imageUrl}
                    alt={currentQuestion.imageAlt || `Illustration de la question ${currentIndex + 1}`}
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[4/3] object-cover rounded-lg shadow-xs"
                  />
                </div>

                {/* Right Clean A/B/C/D Answer Cards */}
                <div className="lg:col-span-5 space-y-2.5">
                  <div className="flex items-center justify-between px-1 pb-1">
                    <span className="text-xs font-bold text-gray-700">
                      Choisissez votre réponse
                    </span>
                    <span className="inline-flex items-center space-x-1 text-[11px] font-semibold text-blue-700">
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Propositions orales</span>
                    </span>
                  </div>

                  {currentQuestion.options.map((option) => {
                    const isSelected = selectedAnswers[currentQuestion.id] === option.id;

                    return (
                      <button
                        type="button"
                        key={option.id}
                        onClick={() => handleOptionSelect(option.id)}
                        className={`w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl cursor-pointer transition-all text-left ${
                          isSelected
                            ? "border-2 border-blue-600 bg-blue-50 text-blue-950 shadow-sm ring-1 ring-blue-300"
                            : "border border-gray-200 hover:border-blue-300 hover:bg-slate-50/70 bg-white text-gray-800"
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <span
                            className={`w-9 h-9 flex items-center justify-center rounded-full font-black text-sm shrink-0 ${
                              isSelected
                                ? "bg-blue-600 text-white shadow-xs"
                                : "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {option.id}
                          </span>
                          <span className="text-sm font-bold">
                            Proposition {option.id}
                          </span>
                        </div>
                        <span
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                            isSelected
                              ? "border-blue-600 bg-blue-600"
                              : "border-gray-300 bg-white"
                          }`}
                        >
                          {isSelected && <span className="w-2 h-2 rounded-full bg-white" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {currentQuestion.options.map((option) => {
                  const isSelected = selectedAnswers[currentQuestion.id] === option.id;

                  return (
                    <label
                      key={option.id}
                      onClick={() => handleOptionSelect(option.id)}
                      className={`flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all ${
                        isSelected
                          ? "border-2 border-blue-600 bg-blue-50 text-blue-950 shadow-sm ring-1 ring-blue-300"
                          : "border border-gray-200 hover:border-blue-300 bg-white text-gray-800"
                      }`}
                    >
                      <span
                        className={`w-8 h-8 flex items-center justify-center rounded-full font-bold text-sm shrink-0 ${
                          isSelected
                            ? "bg-blue-600 text-white shadow-xs"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {option.id}
                      </span>
                      <span className="text-sm font-medium leading-relaxed">{option.text}</span>
                    </label>
                  );
                })}
              </div>
            )}

            {/* Navigation Buttons & Auto-sequence Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-gray-200">
              {/* Back button only in training mode */}
              {!examMode ? (
                <button
                  onClick={handlePrev}
                  disabled={currentIndex === 0}
                  className={`w-full sm:w-auto px-5 py-2 border border-gray-300 rounded-lg text-sm font-bold transition ${
                    currentIndex === 0
                      ? "text-gray-400 bg-gray-50 cursor-not-allowed border-gray-200"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <ArrowLeft className="w-4 h-4 inline mr-1" />
                  <span>PRÉCÉDENT</span>
                </button>
              ) : (
                <div className="flex items-center space-x-2 text-xs text-blue-900 bg-blue-50/80 px-3 py-1.5 rounded-lg border border-blue-200">
                  <Clock className="w-4 h-4 text-blue-700 shrink-0" />
                  <span className="font-semibold">
                    {isAudioFinished
                      ? "Sélectionnez votre réponse : passage automatique dès que le minuteur arrive à 0s."
                      : "Écoute en cours : le compte à rebours se déclenchera dès la fin de l'audio."}
                  </span>
                </div>
              )}

              {/* In training mode, manual next/validate button. In examMode, strictly automatic upon timer expiration! */}
              {!examMode ? (
                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  <button
                    onClick={handleNext}
                    className="w-full sm:w-auto px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-bold shadow-sm flex items-center justify-center space-x-2 transition active:scale-95"
                  >
                    <span>
                      {currentIndex === totalQuestions - 1
                        ? "VALIDER ET TERMINER L'ÉPREUVE"
                        : "VALIDER ET QUESTION SUIVANTE"}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row items-center gap-2.5 w-full sm:w-auto justify-end">
                  {selectedAnswers[currentQuestion.id] ? (
                    <div className="flex items-center space-x-2 text-xs">
                      <span className="text-emerald-700 font-bold flex items-center space-x-1.5 bg-emerald-50 px-3.5 py-2 rounded-xl border border-emerald-200 shadow-2xs">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>Réponse enregistrée : Option {selectedAnswers[currentQuestion.id]}</span>
                      </span>
                      <span className="text-gray-500 font-semibold text-[11px] hidden sm:inline bg-gray-100 px-2.5 py-1.5 rounded-lg border border-gray-200">
                        ⏳ Passage automatique à la question suivante à 0s
                      </span>
                    </div>
                  ) : (
                    <span className="text-amber-800 bg-amber-50 px-3.5 py-2 rounded-xl border border-amber-200 text-xs font-semibold inline-block">
                      ⚠️ Cliquez sur une option (A, B, C ou D) avant l'expiration du temps
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
