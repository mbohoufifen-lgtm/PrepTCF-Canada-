import React, { useState, useMemo, useEffect, useRef } from "react";
import { CEQuestion, TcfSeries } from "../types";
import {
  BookOpen,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ArrowLeft,
  RefreshCw,
  Award,
  FileText,
  ChevronDown,
  ChevronUp,
  Columns,
  Layout,
  TrendingUp,
  Clock,
  Sparkles,
} from "lucide-react";
import { AdaptiveDifficultyBanner } from "./AdaptiveDifficultyBanner";
import { SeriesSelector } from "./SeriesSelector";
import { ALL_CE_SERIES } from "../data/tcfMultiSeries";
import { OFFICIAL_EXAM_CE_QUESTIONS } from "../data/officialExamContent";
import { OfficialExamBriefing } from "./OfficialExamBriefing";
import {
  DifficultySetting,
  EffectiveDifficulty,
  getEffectiveDifficulty,
  loadDifficultySettings,
  saveQuizAttempt,
} from "../utils/difficultyEngine";
import { pickFreshRandomSeriesId, recordSeriesId } from "../utils/seriesRandomizer";

interface ComprehensionEciteProps {
  questions: CEQuestion[];
  examMode: boolean;
  onComplete: (score: number, total: number) => void;
  onNavigateToScores?: () => void;
  onTimeUpdate?: (seconds: number) => void;
  onNextSection?: () => void;
}

// Exactly 5 series for training mode as requested by user
const TRAINING_CE_SERIES = ALL_CE_SERIES.slice(0, 5);

// Real Exam mode uses advanced difficult series (Series 6 to 31), 100% distinct from training
const EXAM_CE_SERIES = ALL_CE_SERIES.slice(5);

export const ComprehensionEcite: React.FC<ComprehensionEciteProps> = ({
  questions,
  examMode,
  onComplete,
  onNavigateToScores,
  onTimeUpdate,
  onNextSection,
}) => {
  // Training mode draws a fresh series from the 5 distinct training series; Real Exam draws a fresh difficult series (Series 6..26 or official)
  const [activeSeriesId, setActiveSeriesId] = useState<string>(() =>
    pickFreshRandomSeriesId("train_CE", TRAINING_CE_SERIES.map((s) => s.id))
  );
  const [examSeriesId, setExamSeriesId] = useState<string>(() =>
    pickFreshRandomSeriesId("exam_CE", ["official", ...EXAM_CE_SERIES.map((s) => s.id)])
  );

  const [difficultySetting, setDifficultySetting] = useState<DifficultySetting>("all");
  const [effectiveDiff, setEffectiveDiff] = useState<EffectiveDifficulty>(
    () => getEffectiveDifficulty("CE", "all")
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, "A" | "B" | "C" | "D">>({});
  const [showResults, setShowResults] = useState(false);
  const [fontSize, setFontSize] = useState<"sm" | "base" | "lg">("base");
  const [isTextCollapsed, setIsTextCollapsed] = useState(false);
  const [mobileViewMode, setMobileViewMode] = useState<"split" | "text" | "question">("split");

  // Real Exam states
  const [isBriefingAcknowledged, setIsBriefingAcknowledged] = useState(false);
  const [examTimeRemaining, setExamTimeRemaining] = useState<number>(60 * 60); // 60 minutes

  const selectedAnswersRef = useRef(selectedAnswers);
  selectedAnswersRef.current = selectedAnswers;

  // Active series (restricted to the 5 training series in training mode)
  const currentSeries = useMemo(() => {
    return TRAINING_CE_SERIES.find((s) => s.id === activeSeriesId) || TRAINING_CE_SERIES[0];
  }, [activeSeriesId]);

  // Exam timer: only starts when candidate clicks "Commencer" (isBriefingAcknowledged)
  useEffect(() => {
    if (!examMode || !isBriefingAcknowledged || showResults) return;
    const interval = setInterval(() => {
      setExamTimeRemaining((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [examMode, isBriefingAcknowledged, showResults]);

  // Trigger automatic grading when 60-min timer hits 00:00
  useEffect(() => {
    if (examMode && isBriefingAcknowledged && !showResults && examTimeRemaining === 0) {
      calculateAndFinish();
    }
  }, [examMode, isBriefingAcknowledged, showResults, examTimeRemaining]);

  // Synchronize timer with Navbar / App.tsx
  useEffect(() => {
    if (examMode && onTimeUpdate) {
      onTimeUpdate(examTimeRemaining);
    }
  }, [examMode, examTimeRemaining, onTimeUpdate]);

  // Dynamically filter CE questions - default to full 39 questions for complete series
  const activeQuestions = useMemo(() => {
    if (examMode) {
      if (examSeriesId === "official") {
        return OFFICIAL_EXAM_CE_QUESTIONS;
      }
      const examSeries = EXAM_CE_SERIES.find((s) => s.id === examSeriesId);
      if (examSeries && examSeries.questions && examSeries.questions.length >= 39) {
        return examSeries.questions;
      }
      const fallbackRandom = EXAM_CE_SERIES[Math.floor(Math.random() * EXAM_CE_SERIES.length)];
      return fallbackRandom?.questions || OFFICIAL_EXAM_CE_QUESTIONS;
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

  const handleSelectSeries = (series: TcfSeries<CEQuestion>) => {
    recordSeriesId("train_CE", series.id);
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
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      calculateAndFinish();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const calculateAndFinish = () => {
    const answers = selectedAnswersRef.current;
    let score = 0;
    activeQuestions.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) score += 1;
    });

    try {
      saveQuizAttempt("CE", score, totalQuestions, difficultySetting);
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
      "train_CE",
      TRAINING_CE_SERIES.map((s) => s.id),
      activeSeriesId
    );
    const examPool = ["official", ...EXAM_CE_SERIES.map((s) => s.id)];
    const nextExam = pickFreshRandomSeriesId("exam_CE", examPool, examSeriesId);
    setActiveSeriesId(nextTrain || "ce-series-1");
    setExamSeriesId(nextExam);
    setSelectedAnswers({});
    setCurrentIndex(0);
    setShowResults(false);
    setIsBriefingAcknowledged(false);
    setExamTimeRemaining(60 * 60);
  };

  // Briefing screen in exam mode
  if (examMode && !isBriefingAcknowledged && !showResults) {
    const ceExamOptions = [
      ...EXAM_CE_SERIES.map((s) => ({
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
        description: "Épreuve complète officielle de 39 documents écrits (A1 à C2).",
        isNew: false,
      },
    ];

    return (
      <OfficialExamBriefing
        module="CE"
        examSeriesOptions={ceExamOptions}
        onStartExam={(pickedSeriesId) => {
          const examPool = ["official", ...EXAM_CE_SERIES.map((s) => s.id)];
          const nextExam =
            pickedSeriesId && pickedSeriesId !== "random" && examPool.includes(pickedSeriesId)
              ? pickedSeriesId
              : pickFreshRandomSeriesId("exam_CE", examPool, examSeriesId);
          recordSeriesId("exam_CE", nextExam);
          setExamSeriesId(nextExam);
          setIsBriefingAcknowledged(true);
        }}
      />
    );
  }

  // Results Screen
  if (showResults) {
    let totalScore = 0;
    activeQuestions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctAnswer) totalScore += 1;
    });

    const percentage = Math.round((totalScore / totalQuestions) * 100);
    // Official TCF Canada scale ranges from 100 to 699 points (0/39 -> 100 points minimum, Niveau A1 non atteint)
    const estimatedTcfPoints = totalScore === 0 ? 100 : Math.max(100, Math.round(100 + (totalScore / totalQuestions) * 599));

    let nclcEquivalent = "NCLC < 4 (Non atteint — Production nulle ou insuffisante)";
    if (percentage >= 85) nclcEquivalent = "NCLC 9 à 10+ (C1/C2 - Maîtrise)";
    else if (percentage >= 70) nclcEquivalent = "NCLC 7 à 8 (B2 - Entrée Express OK)";
    else if (percentage >= 50) nclcEquivalent = "NCLC 5 à 6 (B1 - Intermédiaire)";
    else if (totalScore > 0) nclcEquivalent = "NCLC 4 (A2 - Élémentaire)";

    return (
      <div className="max-w-4xl mx-auto space-y-6 my-6 animate-in fade-in duration-200">
        {!examMode && (
          <AdaptiveDifficultyBanner
            module="CE"
            moduleTitle="Compréhension Écrite"
            onDifficultyChange={handleDifficultyChange}
          />
        )}

        <div className="p-6 bg-white border border-gray-200 rounded-2xl text-gray-900 shadow-sm space-y-6">
          <div className="text-center space-y-3 pb-6 border-b border-gray-200">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-800 rounded-full flex items-center justify-center mx-auto border border-emerald-200 shadow-sm">
              <Award className="w-8 h-8" />
            </div>
            {examMode ? (
              <span className="px-3 py-1 bg-red-600 text-white text-xs font-black uppercase rounded-full tracking-wider">
                RÉSULTAT OFFICIEL EXAMEN RÉEL TCF CANADA
              </span>
            ) : null}
            <h2 className="text-2xl font-serif font-bold text-gray-900">
              Résultat de la Compréhension Écrite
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
            <h3 className="font-bold text-lg text-gray-900">Revue détaillée des documents et questions</h3>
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
                      <span className="font-bold text-sm text-gray-800">Texte {idx + 1}</span>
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
                  <div className="mt-2 text-xs space-y-1">
                    <p className="text-emerald-800 font-bold">
                      Réponse exacte : {q.correctAnswer} - {q.options.find((o) => o.id === q.correctAnswer)?.text}
                    </p>
                    <p className="text-gray-600 italic bg-white p-2.5 rounded border border-gray-200 mt-1">
                      📖 Repère : {q.explanation}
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
                <span>Passer à l'épreuve suivante : Expression Écrite (EE)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={restartTest}
              className="w-full sm:w-auto px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-md transition shadow-sm flex items-center justify-center space-x-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>{examMode ? "Recommencer la Compréhension Écrite" : "Recommencer la Compréhension Écrite"}</span>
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

  const categoryNames: Record<string, string> = {
    annonce: "📢 Annonce publique",
    courriel: "✉️ Courriel professionnel/personnel",
    article_presse: "📰 Article de presse canadienne",
    opinion: "💬 Tribune d'opinion & Débat",
    communique_officiel: "📜 Communiqué institutionnel",
    extrait_essai: "📚 Extrait d'essai sociologique",
  };

  const minutes = Math.floor(examTimeRemaining / 60);
  const seconds = examTimeRemaining % 60;

  return (
    <div className="max-w-6xl mx-auto space-y-6 my-6">
      {/* If training mode, display Series & Difficulty Selector */}
      {!examMode ? (
        <>
          <SeriesSelector
            seriesList={TRAINING_CE_SERIES}
            activeSeriesId={activeSeriesId}
            onSelectSeries={handleSelectSeries}
            moduleName="CE"
          />
          <AdaptiveDifficultyBanner
            module="CE"
            moduleTitle="Compréhension Écrite"
            onDifficultyChange={handleDifficultyChange}
          />
        </>
      ) : (
        /* Real Exam Header Banner with 60-min timer */
        <div className="p-4 bg-gradient-to-r from-red-600 to-indigo-950 text-white rounded-2xl shadow-md flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="p-2 bg-white/10 rounded-xl">
              <BookOpen className="w-5 h-5 text-amber-300" />
            </span>
            <div>
              <span className="text-[10px] uppercase font-black tracking-widest text-red-200 block">
                Session Examen Réel TCF Canada • Document {currentIndex + 1} / {totalQuestions}
              </span>
              <span className="font-bold text-sm">
                Niveau {currentQuestion?.level} • Durée totale : 60 minutes
                {examSeriesId !== "official"
                  ? ` • ${EXAM_CE_SERIES.find((s) => s.id === examSeriesId)?.title || ""}`
                  : " • Série Officielle"}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2 bg-black/40 px-3.5 py-1.5 rounded-xl border border-white/20">
            <Clock className="w-4 h-4 text-amber-400" />
            <span className="font-mono font-bold text-sm">
              {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
            </span>
          </div>
        </div>
      )}

      {/* Progress & Category Bar */}
      <div className="bg-white p-4 rounded-xl border border-gray-200 text-gray-900 flex items-center justify-between shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-emerald-50 text-emerald-700 rounded-lg border border-emerald-200">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-gray-500 uppercase font-bold tracking-wider">
              {categoryNames[currentQuestion.category || currentQuestion.textCategory || ""] || "Texte TCF Canada"}
            </span>
            <div className="flex items-center space-x-2">
              <span className="font-bold text-base text-gray-900">
                Document {currentIndex + 1} sur {totalQuestions}
              </span>
              <span className="px-2.5 py-0.5 bg-yellow-100 text-yellow-800 text-xs font-bold rounded-full border border-yellow-200">
                Niveau {currentQuestion.level}
              </span>
            </div>
          </div>
        </div>

        {/* Font resize buttons */}
        <div className="flex items-center space-x-1">
          <button
            onClick={() => setFontSize("sm")}
            className={`px-2 py-1 text-xs rounded border ${
              fontSize === "sm" ? "bg-gray-200 font-bold border-gray-400" : "bg-white text-gray-600 border-gray-300"
            }`}
          >
            A-
          </button>
          <button
            onClick={() => setFontSize("base")}
            className={`px-2 py-1 text-xs rounded border ${
              fontSize === "base" ? "bg-gray-200 font-bold border-gray-400" : "bg-white text-gray-600 border-gray-300"
            }`}
          >
            A
          </button>
          <button
            onClick={() => setFontSize("lg")}
            className={`px-2 py-1 text-xs rounded border ${
              fontSize === "lg" ? "bg-gray-200 font-bold border-gray-400" : "bg-white text-gray-600 border-gray-300"
            }`}
          >
            A+
          </button>
        </div>
      </div>

      {/* Split View: Text on Left, Question & Options on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Document Panel */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 text-xs text-gray-500 font-semibold">
              <span className="flex items-center space-x-1.5">
                <FileText className="w-4 h-4 text-emerald-600" />
                <span>Document à lire attentivement</span>
              </span>
              <span className="italic">
                {(() => {
                  const text = currentQuestion.textSnippet || currentQuestion.textContent || "";
                  const words = text.trim().split(/\s+/).filter(Boolean).length;
                  return `${words} mots • Niveau ${currentQuestion.level}`;
                })()}
              </span>
            </div>

            {currentQuestion.textTitle && (
              <h4 className="font-bold text-sm sm:text-base text-slate-900 px-1">
                {currentQuestion.textTitle}
              </h4>
            )}

            <div
              className={`font-serif leading-relaxed whitespace-pre-line text-gray-800 bg-slate-50/70 p-5 rounded-xl border border-slate-200 max-h-[540px] overflow-y-auto ${
                fontSize === "sm" ? "text-xs" : fontSize === "lg" ? "text-base" : "text-sm"
              }`}
            >
              {currentQuestion.textSnippet || currentQuestion.textContent}
            </div>
          </div>
        </div>

        {/* Question & Options Panel */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="pb-3 border-b border-gray-100">
              <span className="text-xs font-bold text-blue-700 uppercase tracking-wider block mb-1">
                Question {currentIndex + 1}
              </span>
              <h3 className="font-bold text-base text-gray-900 leading-snug">
                {currentQuestion.questionText}
              </h3>
            </div>

            {/* Options */}
            <div className="space-y-2.5">
              {currentQuestion.options.map((option) => {
                const isSelected = selectedAnswers[currentQuestion.id] === option.id;

                return (
                  <label
                    key={option.id}
                    onClick={() => handleOptionSelect(option.id)}
                    className={`flex items-center gap-3.5 p-3.5 rounded-xl cursor-pointer transition-all ${
                      isSelected
                        ? "border-2 border-emerald-600 bg-emerald-50 text-emerald-950 font-semibold shadow-xs ring-1 ring-emerald-300"
                        : "border border-gray-200 hover:border-emerald-300 bg-white text-gray-800"
                    }`}
                  >
                    <span
                      className={`w-7 h-7 flex items-center justify-center rounded-full font-bold text-xs shrink-0 ${
                        isSelected
                          ? "bg-emerald-600 text-white"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {option.id}
                    </span>
                    <span className="text-xs sm:text-sm font-medium leading-relaxed">{option.text}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between gap-3 pt-4 border-t border-gray-100">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className={`px-4 py-2 border rounded-xl text-xs font-bold transition flex items-center space-x-1 ${
                currentIndex === 0
                  ? "text-gray-300 bg-gray-50 border-gray-200 cursor-not-allowed"
                  : "text-gray-700 border-gray-300 hover:bg-gray-50"
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Précédent</span>
            </button>

            <button
              onClick={handleNext}
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center space-x-1.5"
            >
              <span>{currentIndex === totalQuestions - 1 ? "Terminer l'épreuve" : "Question suivante"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
