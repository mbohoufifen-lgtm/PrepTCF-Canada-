import React, { useState, useEffect, useRef, useMemo } from "react";
import { EOTopic, EOEvaluationResult, TcfSeries, LevelCECRL } from "../types";
import { ANNALES_EXPRESSION_ORALE } from "../data/annalesTopics";
import { ALL_EO_SERIES } from "../data/expressionSeries";
import { SeriesSelector } from "./SeriesSelector";
import {
  Mic,
  MicOff,
  Sparkles,
  Clock,
  AlertCircle,
  CheckCircle2,
  Award,
  Loader2,
  MessageSquare,
  Volume2,
  RotateCcw,
  Send,
  ChevronRight,
  UserCheck,
  Headphones,
  Lock,
} from "lucide-react";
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
import { OFFICIAL_EXAM_EO_TASKS } from "../data/officialExamContent";
import { OfficialExamBriefing } from "./OfficialExamBriefing";
import { pickFreshRandomSeriesId, recordSeriesId } from "../utils/seriesRandomizer";

interface ExpressionOraleProps {
  examMode?: boolean;
  onTimeUpdate?: (seconds: number) => void;
  onComplete?: (result: { scoreOutOf20: number; nclc: number; eval: EOEvaluationResult }) => void;
  onShowFullSummary?: () => void;
}

interface DialogueTurn {
  id: string;
  role: "examiner" | "candidate";
  text: string;
}

const MAX_EO_PROMPT_PLAYS = 3; // 1 écoute initiale + 2 réécoutes maximum

// Exactly 5 series for training mode
const TRAINING_EO_SERIES = ALL_EO_SERIES.slice(0, 5);

// Real Exam mode uses advanced difficult series (Series 6 to 26) or OFFICIAL_EXAM_EO_TASKS
const EXAM_EO_SERIES = ALL_EO_SERIES.slice(5);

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

function getEOExamTopicsForSeries(seriesId: string): Record<1 | 2 | 3, EOTopic> {
  if (seriesId === "official") {
    return {
      1: OFFICIAL_EXAM_EO_TASKS[0],
      2: OFFICIAL_EXAM_EO_TASKS[1],
      3: OFFICIAL_EXAM_EO_TASKS[2],
    };
  }
  const found = EXAM_EO_SERIES.find((s) => s.id === seriesId);
  if (found && found.questions.length >= 3) {
    return {
      1: found.questions.find((q) => q.taskNumber === 1) || OFFICIAL_EXAM_EO_TASKS[0],
      2: found.questions.find((q) => q.taskNumber === 2) || OFFICIAL_EXAM_EO_TASKS[1],
      3: found.questions.find((q) => q.taskNumber === 3) || OFFICIAL_EXAM_EO_TASKS[2],
    };
  }
  return {
    1: OFFICIAL_EXAM_EO_TASKS[0],
    2: OFFICIAL_EXAM_EO_TASKS[1],
    3: OFFICIAL_EXAM_EO_TASKS[2],
  };
}

export const ExpressionOrale: React.FC<ExpressionOraleProps> = ({
  examMode = false,
  onTimeUpdate,
  onComplete,
  onShowFullSummary,
}) => {
  const [isBriefingAcknowledged, setIsBriefingAcknowledged] = useState(!examMode);
  const [examSecondsLeft, setExamSecondsLeft] = useState<number>(12 * 60); // Official 12-minute session
  const [isExamSubmitted, setIsExamSubmitted] = useState<boolean>(false);

  const [activeSeriesId, setActiveSeriesId] = useState<string>(() =>
    pickFreshRandomSeriesId("train_EO", TRAINING_EO_SERIES.map((s) => s.id))
  );
  const [examSeriesId, setExamSeriesId] = useState<string>(() =>
    pickFreshRandomSeriesId("exam_EO", ["official", ...EXAM_EO_SERIES.map((s) => s.id)])
  );

  const [difficultySetting, setDifficultySetting] = useState<DifficultySetting>(
    () => loadDifficultySettings().EO || "adaptive"
  );
  const [effectiveDiff, setEffectiveDiff] = useState<EffectiveDifficulty>(
    () => getEffectiveDifficulty("EO", difficultySetting)
  );

  const [selectedTaskNumber, setSelectedTaskNumber] = useState<1 | 2 | 3>(1);

  // Active series (strictly among the 5 series in training mode)
  const activeSeries = useMemo(() => {
    return TRAINING_EO_SERIES.find((s) => s.id === activeSeriesId) || TRAINING_EO_SERIES[0];
  }, [activeSeriesId]);

  const [examTopicsByTask, setExamTopicsByTask] = useState<Record<1 | 2 | 3, EOTopic>>(() =>
    getEOExamTopicsForSeries(examSeriesId)
  );

  const [currentTopic, setCurrentTopic] = useState<EOTopic>(() => {
    if (examMode) {
      return getEOExamTopicsForSeries(examSeriesId)[1];
    }
    return activeSeries.questions.find((t) => t.taskNumber === 1) || ALL_EO_SERIES[0].questions[0];
  });

  // Per-task persistence across Tasks 1, 2, 3
  const [taskTranscripts, setTaskTranscripts] = useState<Record<1 | 2 | 3, string>>({
    1: "",
    2: "",
    3: "",
  });
  const [taskAudioUrls, setTaskAudioUrls] = useState<Record<1 | 2 | 3, string | null>>({
    1: null,
    2: null,
    3: null,
  });
  const [taskAudioBase64Map, setTaskAudioBase64Map] = useState<Record<1 | 2 | 3, string | null>>({
    1: null,
    2: null,
    3: null,
  });
  const [taskAudioMimes, setTaskAudioMimes] = useState<Record<1 | 2 | 3, string>>({
    1: "audio/webm",
    2: "audio/webm",
    3: "audio/webm",
  });

  const [userTranscript, setUserTranscript] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluationResult, setEvaluationResult] = useState<EOEvaluationResult | null>(null);
  const [taskEvaluations, setTaskEvaluations] = useState<Partial<Record<1 | 2 | 3, EOEvaluationResult>>>({});
  const [activeResultTaskTab, setActiveResultTaskTab] = useState<1 | 2 | 3>(1);
  const [timerSeconds, setTimerSeconds] = useState(currentTopic.speakTimeSeconds);
  const [timerActive, setTimerActive] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Interactive Task 2 Roleplay Q&A state
  const [task2PrepSecondsLeft, setTask2PrepSecondsLeft] = useState<number>(examMode ? 120 : 0);
  const [task2DialogueStarted, setTask2DialogueStarted] = useState<boolean>(!examMode);
  const [task2Dialogue, setTask2Dialogue] = useState<DialogueTurn[]>([]);
  const [questionDraft, setQuestionDraft] = useState<string>("");
  const [isExaminerReplying, setIsExaminerReplying] = useState<boolean>(false);
  const [isExaminerSpeaking, setIsExaminerSpeaking] = useState<boolean>(false);
  const dialogueEndRef = useRef<HTMLDivElement | null>(null);
  const examinerAudioRef = useRef<HTMLAudioElement | null>(null);

  // Speech & Recorder refs
  const recognitionRef = useRef<any>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const isRecordingRef = useRef<boolean>(false);
  const initialTextBeforeRecordingRef = useRef<string>("");
  const userTranscriptRef = useRef<string>(userTranscript);
  const selectedTaskRef = useRef<1 | 2 | 3>(selectedTaskNumber);

  // Audio-Only Subject Listen Counter (1 initial + 2 replays = max 3 plays per task)
  const [taskListenCounts, setTaskListenCounts] = useState<Record<1 | 2 | 3, number>>({ 1: 0, 2: 0, 3: 0 });
  const [isPromptPlaying, setIsPromptPlaying] = useState<boolean>(false);
  const promptAudioRef = useRef<HTMLAudioElement | null>(null);
  const promptCancelledRef = useRef<boolean>(false);

  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);
  const [audioBase64, setAudioBase64] = useState<string | null>(null);
  const [audioMimeType, setAudioMimeType] = useState<string>("audio/webm");
  const [isTranscribing, setIsTranscribing] = useState<boolean>(false);
  const [audioLevel, setAudioLevel] = useState<number>(0);
  const [interimText, setInterimText] = useState<string>("");

  const taskTranscriptsRef = useRef<Record<1 | 2 | 3, string>>(taskTranscripts);
  const task2DialogueRef = useRef<DialogueTurn[]>(task2Dialogue);
  const taskAudioBase64MapRef = useRef<Record<1 | 2 | 3, string | null>>(taskAudioBase64Map);
  const taskAudioMimesRef = useRef<Record<1 | 2 | 3, string>>(taskAudioMimes);
  const audioBase64Ref = useRef<string | null>(audioBase64);
  const audioMimeTypeRef = useRef<string>(audioMimeType);

  useEffect(() => {
    userTranscriptRef.current = userTranscript;
  }, [userTranscript]);

  useEffect(() => {
    selectedTaskRef.current = selectedTaskNumber;
  }, [selectedTaskNumber]);

  useEffect(() => {
    taskTranscriptsRef.current = taskTranscripts;
  }, [taskTranscripts]);

  useEffect(() => {
    task2DialogueRef.current = task2Dialogue;
  }, [task2Dialogue]);

  useEffect(() => {
    taskAudioBase64MapRef.current = taskAudioBase64Map;
  }, [taskAudioBase64Map]);

  useEffect(() => {
    taskAudioMimesRef.current = taskAudioMimes;
  }, [taskAudioMimes]);

  useEffect(() => {
    audioBase64Ref.current = audioBase64;
  }, [audioBase64]);

  useEffect(() => {
    audioMimeTypeRef.current = audioMimeType;
  }, [audioMimeType]);

  // Speak French text via Gemini TTS API with graceful Web Speech API fallback
  const speakFrenchText = async (text: string) => {
    if (!text.trim()) return;
    if (examinerAudioRef.current) {
      examinerAudioRef.current.pause();
      examinerAudioRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    setIsExaminerSpeaking(true);

    try {
      const res = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text,
          voice: "Kore",
          accent: "Canadien (Québécois)",
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.audio) {
          const mime = data.mimeType || "audio/wav";
          const audio = new Audio(`data:${mime};base64,${data.audio}`);
          examinerAudioRef.current = audio;
          audio.onended = () => setIsExaminerSpeaking(false);
          audio.onerror = () => setIsExaminerSpeaking(false);
          await audio.play();
          return;
        }
      }
    } catch {
      // Fallback transparently to browser French speech synthesis
    }

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = "fr-CA";
        const voices = window.speechSynthesis.getVoices();
        const frVoice =
          voices.find((v) => v.lang.startsWith("fr-CA")) ||
          voices.find((v) => v.lang.startsWith("fr"));
        if (frVoice) utterance.voice = frVoice;
        utterance.rate = 0.98;
        utterance.onend = () => setIsExaminerSpeaking(false);
        utterance.onerror = () => setIsExaminerSpeaking(false);
        window.speechSynthesis.speak(utterance);
        return;
      } catch {
        // Ignore speech synthesis errors
      }
    }
    setIsExaminerSpeaking(false);
  };

  const stopPromptAudio = () => {
    promptCancelledRef.current = true;
    if (promptAudioRef.current) {
      promptAudioRef.current.pause();
      promptAudioRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsPromptPlaying(false);
  };

  const playTaskPromptAudio = async () => {
    const taskNum = selectedTaskNumber;
    const count = taskListenCounts[taskNum] || 0;
    if (count >= MAX_EO_PROMPT_PLAYS || isPromptPlaying) return;

    stopPromptAudio();
    if (examinerAudioRef.current) {
      examinerAudioRef.current.pause();
      examinerAudioRef.current = null;
    }
    setIsExaminerSpeaking(false);

    promptCancelledRef.current = false;
    setTaskListenCounts((prev) => ({ ...prev, [taskNum]: count + 1 }));
    setIsPromptPlaying(true);

    const cleanedPromptForExam =
      examMode && currentTopic.taskNumber === 2
        ? currentTopic.prompt.replace(/questions\s*\([^)]*\)/gi, "questions")
        : currentTopic.prompt;

    const spokenText =
      !examMode && currentTopic.roleplayContext
        ? `Tâche ${currentTopic.taskNumber}. ${currentTopic.prompt}. Situation d'interaction : ${currentTopic.roleplayContext}`
        : `Tâche ${currentTopic.taskNumber}. ${cleanedPromptForExam}`;

    try {
      const res = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: spokenText,
          voice: "Kore",
          accent: "Canadien (Québécois)",
        }),
      });
      if (promptCancelledRef.current) return;
      if (res.ok) {
        const data = await res.json();
        if (data?.audio) {
          const mime = data.mimeType || "audio/wav";
          const audio = new Audio(`data:${mime};base64,${data.audio}`);
          promptAudioRef.current = audio;
          audio.onended = () => setIsPromptPlaying(false);
          audio.onerror = () => setIsPromptPlaying(false);
          await audio.play();
          return;
        }
      }
    } catch {
      // Fallback gracefully to chunked French browser speech synthesis
    }

    if (promptCancelledRef.current) {
      setIsPromptPlaying(false);
      return;
    }

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
        const voices = window.speechSynthesis.getVoices();
        const frVoice =
          voices.find((v) => v.lang.startsWith("fr-CA")) ||
          voices.find((v) => v.lang.startsWith("fr"));

        // Split long sentences to avoid Chrome 15-second SpeechSynthesis cutoff
        const rawParts = spokenText
          .split(/(?<=[.!?])\s+/)
          .flatMap((part) => {
            const p = part.trim();
            if (p.length <= 160) return [p];
            return p.match(/.{1,150}(?:\s|$)/g)?.map((s) => s.trim()) || [p];
          })
          .filter(Boolean);

        if (rawParts.length === 0) {
          setIsPromptPlaying(false);
          return;
        }

        let idx = 0;
        const speakNextChunk = () => {
          if (promptCancelledRef.current || idx >= rawParts.length) {
            setIsPromptPlaying(false);
            return;
          }
          const utt = new SpeechSynthesisUtterance(rawParts[idx]);
          utt.lang = "fr-CA";
          if (frVoice) utt.voice = frVoice;
          utt.rate = 0.96;
          utt.onend = () => {
            idx += 1;
            speakNextChunk();
          };
          utt.onerror = () => {
            setIsPromptPlaying(false);
          };
          window.speechSynthesis.speak(utt);
        };
        speakNextChunk();
        return;
      } catch {
        // Ignore speech synthesis failures
      }
    }
    setIsPromptPlaying(false);
  };

  // Stop any playing examiner speech or subject prompt on unmount
  useEffect(() => {
    return () => {
      promptCancelledRef.current = true;
      if (promptAudioRef.current) {
        promptAudioRef.current.pause();
      }
      if (examinerAudioRef.current) {
        examinerAudioRef.current.pause();
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Initialize Task 2 opening greeting when Task 2 becomes active
  useEffect(() => {
    if (selectedTaskNumber === 2 && task2DialogueStarted && task2Dialogue.length === 0) {
      const opening =
        "Bonjour ! Je suis prêt(e) à répondre à toutes vos questions concernant cette situation. Quand vous le souhaitez, posez-moi votre première question.";
      setTask2Dialogue([{ id: `ex-${Date.now()}`, role: "examiner", text: opening }]);
      speakFrenchText(opening);
    }
  }, [selectedTaskNumber, task2DialogueStarted]);

  // Auto-scroll roleplay dialogue
  useEffect(() => {
    dialogueEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [task2Dialogue, isExaminerReplying]);

  // Task 2 2-minute prep timer when in exam mode
  useEffect(() => {
    if (!examMode || !isBriefingAcknowledged || selectedTaskNumber !== 2 || task2DialogueStarted) {
      return;
    }
    const t = setInterval(() => {
      setTask2PrepSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(t);
          setTask2DialogueStarted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [examMode, isBriefingAcknowledged, selectedTaskNumber, task2DialogueStarted]);

  // Official 12-minute exam timer for Expression Orale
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

  // Auto-submit when 12 minutes hit 00:00
  useEffect(() => {
    if (examMode && isBriefingAcknowledged && examSecondsLeft === 0 && !isExamSubmitted) {
      setIsExamSubmitted(true);
    }
  }, [examMode, isBriefingAcknowledged, examSecondsLeft, isExamSubmitted]);

  // Auto-trigger 3-task evaluation when 12 minutes expire or candidate validates Tâche 3
  useEffect(() => {
    if (examMode && isExamSubmitted && !evaluationResult && !isEvaluating) {
      handleEvaluateAllTasks();
    }
  }, [examMode, isExamSubmitted]);

  // Synchronize with parent Navbar / App.tsx
  useEffect(() => {
    if (examMode && onTimeUpdate) {
      onTimeUpdate(examSecondsLeft);
    }
  }, [examMode, examSecondsLeft, onTimeUpdate]);

  const formatExamTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  // Available topics for dropdown
  const availableTopicsForTask = useMemo(() => {
    if (examMode) {
      const examTopics = EXAM_EO_SERIES.flatMap((s) => s.questions).filter(
        (q) => q.taskNumber === selectedTaskNumber
      );
      const officialTopics = OFFICIAL_EXAM_EO_TASKS.filter((q) => q.taskNumber === selectedTaskNumber);
      return [...officialTopics, ...examTopics];
    }
    const seriesTopics = TRAINING_EO_SERIES.flatMap((s) => s.questions).filter(
      (q) => q.taskNumber === selectedTaskNumber
    );
    const annalesTopics = ANNALES_EXPRESSION_ORALE.filter((q) => q.taskNumber === selectedTaskNumber);
    const combined = [...seriesTopics, ...annalesTopics];
    return Array.from(new Map(combined.map((item) => [item.id, item])).values());
  }, [selectedTaskNumber, examMode]);

  const persistCurrentTaskData = () => {
    const tNum = selectedTaskRef.current;
    taskTranscriptsRef.current = { ...taskTranscriptsRef.current, [tNum]: userTranscriptRef.current };
    taskAudioBase64MapRef.current = { ...taskAudioBase64MapRef.current, [tNum]: audioBase64Ref.current };
    taskAudioMimesRef.current = { ...taskAudioMimesRef.current, [tNum]: audioMimeTypeRef.current };
    setTaskTranscripts((prev) => ({ ...prev, [tNum]: userTranscriptRef.current }));
    setTaskAudioUrls((prev) => ({ ...prev, [tNum]: recordedAudioUrl }));
    setTaskAudioBase64Map((prev) => ({ ...prev, [tNum]: audioBase64Ref.current }));
    setTaskAudioMimes((prev) => ({ ...prev, [tNum]: audioMimeTypeRef.current }));
  };

  const handleSelectSeries = (series: TcfSeries<EOTopic>) => {
    stopPromptAudio();
    recordSeriesId("train_EO", series.id);
    setActiveSeriesId(series.id);
    const topicForTask = series.questions.find((q) => q.taskNumber === selectedTaskNumber) || series.questions[0];
    if (topicForTask) {
      setCurrentTopic(topicForTask);
      userTranscriptRef.current = "";
      taskTranscriptsRef.current = { 1: "", 2: "", 3: "" };
      taskAudioBase64MapRef.current = { 1: null, 2: null, 3: null };
      task2DialogueRef.current = [];
      audioBase64Ref.current = null;
      setUserTranscript("");
      setTaskTranscripts({ 1: "", 2: "", 3: "" });
      setTaskAudioUrls({ 1: null, 2: null, 3: null });
      setTaskAudioBase64Map({ 1: null, 2: null, 3: null });
      setTaskListenCounts({ 1: 0, 2: 0, 3: 0 });
      setTask2Dialogue([]);
      setQuestionDraft("");
      setEvaluationResult(null);
      setTaskEvaluations({});
      setRecordedAudioUrl(null);
      setAudioBase64(null);
      setTimerSeconds(topicForTask.speakTimeSeconds);
      setTimerActive(false);
    }
  };

  const handleDifficultyChange = (setting: DifficultySetting, effective: EffectiveDifficulty) => {
    setDifficultySetting(setting);
    setEffectiveDiff(effective);

    let targetTask: 1 | 2 | 3 = 1;
    if (effective === "medium") targetTask = 2;
    if (effective === "hard") targetTask = 3;

    handleTaskChange(targetTask);
  };

  // Timer countdown effect for active task clock
  useEffect(() => {
    let interval: any = null;
    if (timerActive && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0) {
      setTimerActive(false);
      if (isRecording) stopRecording();
    }
    return () => clearInterval(interval);
  }, [timerActive, timerSeconds, isRecording]);

  // Speech Recognition initialization (run once)
  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = "fr-FR";

        recognition.onresult = (event: any) => {
          let finalChunk = "";
          let currentInterim = "";

          for (let i = 0; i < event.results.length; i++) {
            const res = event.results[i];
            if (res.isFinal) {
              finalChunk += res[0].transcript + " ";
            } else {
              currentInterim += res[0].transcript;
            }
          }

          if (selectedTaskRef.current === 2) {
            const combined = (finalChunk || currentInterim).trim();
            setQuestionDraft(combined);
            setInterimText(currentInterim);
          } else {
            const base = initialTextBeforeRecordingRef.current
              ? initialTextBeforeRecordingRef.current.trim() + " "
              : "";
            const combinedFinal = (base + finalChunk).trim();
            userTranscriptRef.current = combinedFinal;
            taskTranscriptsRef.current = {
              ...taskTranscriptsRef.current,
              [selectedTaskRef.current]: combinedFinal,
            };
            setUserTranscript(combinedFinal);
            setTaskTranscripts((prev) => ({ ...prev, [selectedTaskRef.current]: combinedFinal }));
            setInterimText(currentInterim);
          }
        };

        recognition.onerror = (e: any) => {
          console.warn("Erreur reconnaissance vocale navigateur:", e.error || e);
          if (e.error === "not-allowed" || e.error === "service-not-allowed") {
            setErrorMsg(
              "Accès au microphone non autorisé. Vous pouvez saisir votre réponse ou question manuellement ci-dessous."
            );
          }
        };

        recognition.onend = () => {
          if (isRecordingRef.current && recognitionRef.current) {
            try {
              initialTextBeforeRecordingRef.current = userTranscriptRef.current;
              recognitionRef.current.start();
            } catch {
              // ignore restart error
            }
          }
        };

        recognitionRef.current = recognition;
      }
    }

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      if (audioContextRef.current) audioContextRef.current.close().catch(() => {});
    };
  }, []);

  const handleTaskChange = (taskNum: 1 | 2 | 3) => {
    if (isRecording) stopRecording();
    stopPromptAudio();
    persistCurrentTaskData();

    selectedTaskRef.current = taskNum;
    setSelectedTaskNumber(taskNum);
    const newTopic = examMode
      ? examTopicsByTask[taskNum] ||
        availableTopicsForTask.find((t) => t.taskNumber === taskNum) ||
        OFFICIAL_EXAM_EO_TASKS[taskNum - 1]
      : activeSeries.questions.find((t) => t.taskNumber === taskNum) || availableTopicsForTask[0];

    if (newTopic) {
      const nextTranscript = taskTranscriptsRef.current[taskNum] || "";
      const nextB64 = taskAudioBase64MapRef.current[taskNum] || null;
      const nextMime = taskAudioMimesRef.current[taskNum] || "audio/webm";
      userTranscriptRef.current = nextTranscript;
      audioBase64Ref.current = nextB64;
      audioMimeTypeRef.current = nextMime;
      setCurrentTopic(newTopic);
      setUserTranscript(nextTranscript);
      setRecordedAudioUrl(taskAudioUrls[taskNum] || null);
      setAudioBase64(nextB64);
      setAudioMimeType(nextMime);
      if (!examMode) {
        setEvaluationResult(null);
      }
      setTimerSeconds(newTopic.speakTimeSeconds);
      setTimerActive(false);
    }
  };

  const handleSelectTopic = (topicId: string) => {
    stopPromptAudio();
    const topic =
      availableTopicsForTask.find((t) => t.id === topicId) ||
      ANNALES_EXPRESSION_ORALE.find((t) => t.id === topicId);
    if (topic) {
      setCurrentTopic(topic);
      userTranscriptRef.current = "";
      audioBase64Ref.current = null;
      setUserTranscript("");
      setTask2Dialogue([]);
      setQuestionDraft("");
      setTaskListenCounts((prev) => ({ ...prev, [topic.taskNumber]: 0 }));
      setEvaluationResult(null);
      setRecordedAudioUrl(null);
      setAudioBase64(null);
      setTimerSeconds(topic.speakTimeSeconds);
      setTimerActive(false);
    }
  };

  const blobToBase64 = (blob: Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        const base64Data = result.split(",")[1];
        resolve(base64Data);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  };

  const startRecording = async () => {
    setErrorMsg(null);
    setRecordedAudioUrl(null);
    setAudioBase64(null);
    audioChunksRef.current = [];
    initialTextBeforeRecordingRef.current = selectedTaskNumber === 2 ? "" : userTranscript;

    let stream: MediaStream | null = null;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioCtx) {
          const audioCtx = new AudioCtx();
          const analyser = audioCtx.createAnalyser();
          analyser.fftSize = 64;
          const source = audioCtx.createMediaStreamSource(stream);
          source.connect(analyser);
          audioContextRef.current = audioCtx;
          analyserRef.current = analyser;

          const dataArray = new Uint8Array(analyser.frequencyBinCount);
          const updateLevel = () => {
            if (!isRecordingRef.current) return;
            analyser.getByteFrequencyData(dataArray);
            let sum = 0;
            for (let i = 0; i < dataArray.length; i++) {
              sum += dataArray[i];
            }
            const avg = sum / dataArray.length;
            setAudioLevel(Math.min(100, Math.round((avg / 128) * 100)));
            animFrameRef.current = requestAnimationFrame(updateLevel);
          };
          updateLevel();
        }
      } catch {
        // Analyzer optional
      }

      const recorder = new MediaRecorder(stream);
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          audioChunksRef.current.push(e.data);
        }
      };

      recorder.onstop = async () => {
        const activeTask = selectedTaskRef.current;
        if (audioChunksRef.current.length > 0) {
          const mime = recorder.mimeType || "audio/webm";
          const blob = new Blob(audioChunksRef.current, { type: mime });
          const url = URL.createObjectURL(blob);
          setRecordedAudioUrl(url);
          setAudioMimeType(mime);
          setTaskAudioUrls((prev) => ({ ...prev, [activeTask]: url }));
          setTaskAudioMimes((prev) => ({ ...prev, [activeTask]: mime }));

          try {
            const b64 = await blobToBase64(blob);
            setAudioBase64(b64);
            setTaskAudioBase64Map((prev) => ({ ...prev, [activeTask]: b64 }));

            const currentText =
              activeTask === 2
                ? questionDraft.trim()
                : userTranscriptRef.current
                ? userTranscriptRef.current.trim()
                : "";
            if (!currentText || currentText.length < 10) {
              setIsTranscribing(true);
              const res = await fetch("/api/transcribe-audio", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  audioBase64: b64,
                  mimeType: mime,
                }),
              });

              if (res.ok) {
                const data = await res.json();
                if (data.transcription && data.transcription.trim()) {
                  const clean = data.transcription.trim();
                  if (activeTask === 2) {
                    setQuestionDraft(clean);
                  } else {
                    setUserTranscript(clean);
                    setTaskTranscripts((prev) => ({ ...prev, [activeTask]: clean }));
                  }
                }
              }
              setIsTranscribing(false);
            }
          } catch {
            setIsTranscribing(false);
          }
        }
        stream?.getTracks().forEach((track) => track.stop());
      };

      mediaRecorderRef.current = recorder;
      recorder.start(200);
    } catch {
      setErrorMsg(
        "Impossible d'accéder au microphone. Vous pouvez tout de même saisir votre réponse ou question au clavier ci-dessous."
      );
    }

    if (recognitionRef.current) {
      try {
        isRecordingRef.current = true;
        setIsRecording(true);
        setTimerActive(true);
        setInterimText("");
        recognitionRef.current.start();
      } catch {
        isRecordingRef.current = true;
        setIsRecording(true);
        setTimerActive(true);
      }
    } else {
      isRecordingRef.current = true;
      setIsRecording(true);
      setTimerActive(true);
    }
  };

  const stopRecording = () => {
    isRecordingRef.current = false;
    setIsRecording(false);
    setTimerActive(false);
    setAudioLevel(0);
    setInterimText("");

    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    if (audioContextRef.current) audioContextRef.current.close().catch(() => {});

    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // ignore
      }
    }

    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
    }
  };

  // Send a Question during Tâche 2 (Jeu de rôle interactif) & receive spoken Examiner answer
  const handleSendRoleplayQuestion = async (rawQuestion?: string) => {
    const qText = (rawQuestion ?? questionDraft).trim();
    if (!qText || isExaminerReplying) return;
    if (isRecording) stopRecording();

    const candidateTurn: DialogueTurn = {
      id: `cand-${Date.now()}`,
      role: "candidate",
      text: qText,
    };

    const nextHistory = [...task2Dialogue, candidateTurn];
    task2DialogueRef.current = nextHistory;
    setTask2Dialogue(nextHistory);
    setQuestionDraft("");
    setIsExaminerReplying(true);
    setErrorMsg(null);

    try {
      const response = await fetch("/api/eo-roleplay-respond", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: qText,
          context: currentTopic.roleplayContext || currentTopic.theme,
          taskPrompt: currentTopic.prompt,
          history: nextHistory.map((t) => ({ role: t.role, text: t.text })),
        }),
      });

      let replyText =
        "Oui, tout à fait. Les informations complètes sont disponibles dans notre règlement d'accueil. Avez-vous une autre précision à demander ?";
      if (response.ok) {
        const data = await response.json();
        const serverReply = data?.answer || data?.reply;
        if (serverReply) replyText = serverReply;
      }

      const examinerTurn: DialogueTurn = {
        id: `exam-${Date.now()}`,
        role: "examiner",
        text: replyText,
      };
      const updatedDialogue = [...nextHistory, examinerTurn];
      task2DialogueRef.current = updatedDialogue;
      setTask2Dialogue(updatedDialogue);

      // Sync candidate's full dialogue script cleanly into taskTranscripts[2]
      const formattedDialogue = updatedDialogue
        .map((turn) => `${turn.role === "candidate" ? "Candidat" : "Examinateur"} : ${turn.text}`)
        .join("\n");
      userTranscriptRef.current = formattedDialogue;
      taskTranscriptsRef.current = { ...taskTranscriptsRef.current, 2: formattedDialogue };
      setUserTranscript(formattedDialogue);
      setTaskTranscripts((prev) => ({ ...prev, 2: formattedDialogue }));

      speakFrenchText(replyText);
    } catch (err: any) {
      setErrorMsg(err?.message || "Erreur lors de l'échange avec l'examinateur.");
    } finally {
      setIsExaminerReplying(false);
    }
  };

  const buildBlankEOEval = (taskNum: number): EOEvaluationResult => ({
    estimatedNCLC: 3,
    cecrLevel: "A1",
    scoreOutOf20: 0,
    pointsForts: [],
    axesAmelioration: [
      `Aucune production vocale ou écrite détectée pour la Tâche ${taskNum}.`,
      "Selon les règles officielles FEI / TCF Canada, une tâche sans production reçoit 0/20 — Niveau A1 (NCLC < 4).",
    ],
    phrasesCorrigees: [],
    conseilsExam: `Tâche ${taskNum} non produite : 0/20 (A1 • NCLC < 4). Veillez à traiter les 3 tâches dans les 12 minutes de l'épreuve.`,
  });

  const evaluateSingleEOTask = async (
    topic: EOTopic,
    transcriptText: string,
    audioB64: string | null,
    mime: string
  ): Promise<EOEvaluationResult> => {
    const cleanText = transcriptText.trim();
    const hasText = cleanText.length >= 10;
    const hasAudio = !!audioB64;

    if (!hasText && !hasAudio) {
      return buildBlankEOEval(topic.taskNumber);
    }

    try {
      const response = await fetch("/api/evaluate-eo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          taskNumber: topic.taskNumber,
          taskPrompt: topic.prompt,
          userTranscript: cleanText,
          audioBase64: audioB64 || undefined,
          mimeType: mime,
          examMode,
        }),
      });
      if (!response.ok) {
        throw new Error("Erreur API évaluation EO");
      }
      return (await response.json()) as EOEvaluationResult;
    } catch {
      const wc = cleanText.split(/\s+/).filter(Boolean).length;
      const approxScore =
        wc < 15
          ? 2
          : Math.max(3, Math.min(examMode ? 9 : 11, Math.round((wc / 75) * 10)));
      return {
        estimatedNCLC: scoreToNCLC(approxScore),
        cecrLevel: scoreToCEFR(approxScore),
        scoreOutOf20: approxScore,
        pointsForts: wc >= 20 ? ["Prestation orale enregistrée pour cette tâche."] : [],
        axesAmelioration: [
          "Réponse trop brève ou imprécise au regard des exigences TCF Canada. Développez vos arguments et soignez la correction grammaticale.",
        ],
        phrasesCorrigees: [],
        conseilsExam: "Soignez les consignes, les structures interrogatives, la grammaire orale et la richesse du discours.",
      };
    }
  };

  const handleEvaluateAllTasks = async () => {
    stopPromptAudio();
    const activeTaskNum = selectedTaskRef.current;
    const latestTranscript = userTranscriptRef.current;
    const storedTranscripts = taskTranscriptsRef.current;
    const latestDialogue = task2DialogueRef.current;
    const latestAudioB64 = audioBase64Ref.current;
    const storedAudioMap = taskAudioBase64MapRef.current;
    const latestMime = audioMimeTypeRef.current;
    const storedMimes = taskAudioMimesRef.current;

    // Build merged Task 2 transcript from dialogue if candidate asked questions
    const dialogueCandidateText = latestDialogue
      .filter((t) => t.role === "candidate")
      .map((t) => t.text)
      .join(" ");
    const formattedDialogue =
      latestDialogue.length > 1
        ? latestDialogue
            .map((t) => `${t.role === "candidate" ? "Candidat" : "Examinateur"} : ${t.text}`)
            .join("\n")
        : "";

    const mergedTranscripts: Record<1 | 2 | 3, string> = {
      1: activeTaskNum === 1 ? latestTranscript : storedTranscripts[1] || "",
      2:
        activeTaskNum === 2
          ? formattedDialogue || latestTranscript
          : formattedDialogue || storedTranscripts[2] || "",
      3: activeTaskNum === 3 ? latestTranscript : storedTranscripts[3] || "",
    };

    const mergedAudioB64: Record<1 | 2 | 3, string | null> = {
      1: activeTaskNum === 1 ? latestAudioB64 : storedAudioMap[1],
      2: activeTaskNum === 2 ? latestAudioB64 : storedAudioMap[2],
      3: activeTaskNum === 3 ? latestAudioB64 : storedAudioMap[3],
    };

    const mergedMimes: Record<1 | 2 | 3, string> = {
      1: activeTaskNum === 1 ? latestMime : storedMimes[1],
      2: activeTaskNum === 2 ? latestMime : storedMimes[2],
      3: activeTaskNum === 3 ? latestMime : storedMimes[3],
    };

    const topicsByNum: Record<1 | 2 | 3, EOTopic> = examMode
      ? examTopicsByTask
      : {
          1: activeSeries.questions.find((q) => q.taskNumber === 1) || OFFICIAL_EXAM_EO_TASKS[0],
          2: activeSeries.questions.find((q) => q.taskNumber === 2) || OFFICIAL_EXAM_EO_TASKS[1],
          3: activeSeries.questions.find((q) => q.taskNumber === 3) || OFFICIAL_EXAM_EO_TASKS[2],
        };

    const hasAnyContent =
      mergedTranscripts[1].trim().length >= 5 ||
      mergedTranscripts[2].trim().length >= 5 ||
      dialogueCandidateText.length >= 5 ||
      mergedTranscripts[3].trim().length >= 5 ||
      !!mergedAudioB64[1] ||
      !!mergedAudioB64[2] ||
      !!mergedAudioB64[3];

    if (!examMode && !hasAnyContent) {
      setErrorMsg("Veuillez enregistrer ou saisir au moins une réponse avant d'évaluer.");
      return;
    }

    try {
      setIsEvaluating(true);
      setErrorMsg(null);

      const [res1, res2, res3] = await Promise.all([
        evaluateSingleEOTask(topicsByNum[1], mergedTranscripts[1], mergedAudioB64[1], mergedMimes[1]),
        evaluateSingleEOTask(
          topicsByNum[2],
          dialogueCandidateText.length >= 5 ? mergedTranscripts[2] : "",
          mergedAudioB64[2],
          mergedMimes[2]
        ),
        evaluateSingleEOTask(topicsByNum[3], mergedTranscripts[3], mergedAudioB64[3], mergedMimes[3]),
      ]);

      setTaskEvaluations({ 1: res1, 2: res2, 3: res3 });

      const weightedScore =
        Math.round((res1.scoreOutOf20 * 0.2 + res2.scoreOutOf20 * 0.35 + res3.scoreOutOf20 * 0.45) * 2) / 2;
      const globalNCLC = scoreToNCLC(weightedScore);

      const globalCEFR = scoreToCEFR(weightedScore);

      const combinedEval: EOEvaluationResult = {
        estimatedNCLC: globalNCLC,
        cecrLevel: globalCEFR,
        scoreOutOf20: weightedScore,
        pointsForts: Array.from(new Set([...res1.pointsForts, ...res2.pointsForts, ...res3.pointsForts])).slice(0, 5),
        axesAmelioration: Array.from(
          new Set([...res1.axesAmelioration, ...res2.axesAmelioration, ...res3.axesAmelioration])
        ).slice(0, 6),
        phrasesCorrigees: [
          ...(res1.phrasesCorrigees || []),
          ...(res2.phrasesCorrigees || []),
          ...(res3.phrasesCorrigees || []),
        ].slice(0, 6),
        conseilsExam: `Bilan complet des 3 tâches (T1 : ${res1.scoreOutOf20}/20 [${res1.cecrLevel || scoreToCEFR(res1.scoreOutOf20)}] • T2 : ${res2.scoreOutOf20}/20 [${res2.cecrLevel || scoreToCEFR(res2.scoreOutOf20)}] • T3 : ${res3.scoreOutOf20}/20 [${res3.cecrLevel || scoreToCEFR(res3.scoreOutOf20)}]). Note officielle pondérée : ${weightedScore}/20 (${globalCEFR} • ${weightedScore < 4 ? "NCLC < 4" : `NCLC ${globalNCLC}`}).`,
      };

      setEvaluationResult(combinedEval);
      setActiveResultTaskTab(
        res3.scoreOutOf20 > 0 ? 3 : res2.scoreOutOf20 > 0 ? 2 : 1
      );

      if (onComplete) {
        onComplete({
          scoreOutOf20: weightedScore,
          nclc: globalNCLC,
          eval: combinedEval,
        });
      }

      saveExpressionAttempt("EO", weightedScore, globalNCLC, difficultySetting);

      if (isSupabaseConfigured()) {
        const cfg = getSupabaseConfig();
        if (cfg.autoSync) {
          const sess = getUnlockedSession();
          const candidateCode = (sess?.username || sess?.keyCode || cfg.candidateLabel || "CANDIDAT").trim().toUpperCase();
          const candidateLabel = (sess?.label || cfg.candidateLabel || "Candidat").trim();
          syncEvaluationToSupabase({
            module: "EO",
            task_number: 3,
            task_prompt: "Épreuve complète 3 tâches EO",
            user_submission: `[T1] ${mergedTranscripts[1]}\n\n[T2] ${mergedTranscripts[2]}\n\n[T3] ${mergedTranscripts[3]}`,
            score_out_of_20: weightedScore,
            estimated_nclc: globalNCLC,
            evaluation_json: combinedEval,
            candidate_label: candidateLabel,
            candidate_code: candidateCode,
          }).catch((e) => console.warn("Supabase EO sync notice:", e));
        }
      }
    } catch (err: any) {
      setErrorMsg(err?.message || "Échec de l'évaluation vocale des 3 tâches.");
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleEvaluate = async () => {
    if (examMode) {
      await handleEvaluateAllTasks();
      return;
    }

    const candidateQuestions = task2Dialogue
      .filter((t) => t.role === "candidate")
      .map((t) => t.text)
      .join(" ");

    const effectiveText =
      selectedTaskNumber === 2 && candidateQuestions.length >= 10
        ? task2Dialogue
            .map((t) => `${t.role === "candidate" ? "Candidat" : "Examinateur"} : ${t.text}`)
            .join("\n")
        : userTranscript;

    const hasText = effectiveText.trim().length >= 10;
    const hasAudio = !!audioBase64;

    if (!hasText && !hasAudio) {
      setErrorMsg("Veuillez enregistrer votre voix ou écrire votre réponse avant de lancer l'évaluation.");
      return;
    }

    try {
      setIsEvaluating(true);
      setErrorMsg(null);

      const response = await fetch("/api/evaluate-eo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          taskNumber: currentTopic.taskNumber,
          taskPrompt: currentTopic.prompt,
          userTranscript: effectiveText,
          audioBase64: audioBase64 || undefined,
          mimeType: audioMimeType,
          examMode,
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || "Échec de l'évaluation vocale.");
      }

      const data: EOEvaluationResult & { transcription?: string } = await response.json();
      setEvaluationResult(data);
      setTaskEvaluations((prev) => ({ ...prev, [currentTopic.taskNumber]: data }));
      setActiveResultTaskTab(currentTopic.taskNumber);

      if (onComplete) {
        onComplete({
          scoreOutOf20: data.scoreOutOf20,
          nclc: data.estimatedNCLC,
          eval: data,
        });
      }

      if (data.transcription && !userTranscript.trim()) {
        setUserTranscript(data.transcription);
        setTaskTranscripts((prev) => ({ ...prev, [currentTopic.taskNumber]: data.transcription! }));
      }

      saveExpressionAttempt("EO", data.scoreOutOf20, data.estimatedNCLC, difficultySetting);

      if (isSupabaseConfigured()) {
        const cfg = getSupabaseConfig();
        if (cfg.autoSync) {
          const sess = getUnlockedSession();
          const candidateCode = (sess?.username || sess?.keyCode || cfg.candidateLabel || "CANDIDAT").trim().toUpperCase();
          const candidateLabel = (sess?.label || cfg.candidateLabel || "Candidat").trim();
          syncEvaluationToSupabase({
            module: "EO",
            task_number: currentTopic.taskNumber,
            task_prompt: currentTopic.prompt,
            user_submission: effectiveText || "(Enregistrement oral)",
            score_out_of_20: data.scoreOutOf20,
            estimated_nclc: data.estimatedNCLC,
            evaluation_json: data,
            candidate_label: candidateLabel,
            candidate_code: candidateCode,
          }).catch((e) => console.warn("Supabase EO sync notice:", e));
        }
      }
    } catch (err: any) {
      setErrorMsg(err.message || "Échec de la connexion au correcteur vocal IA TCF.");
    } finally {
      setIsEvaluating(false);
    }
  };

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  if (examMode && !isBriefingAcknowledged) {
    return (
      <OfficialExamBriefing
        module="EO"
        onStartExam={() => {
          const examPool = ["official", ...EXAM_EO_SERIES.map((s) => s.id)];
          const nextExamSeriesId = pickFreshRandomSeriesId("exam_EO", examPool, examSeriesId);
          setExamSeriesId(nextExamSeriesId);
          const newExamTopics = getEOExamTopicsForSeries(nextExamSeriesId);
          setExamTopicsByTask(newExamTopics);
          selectedTaskRef.current = 1;
          setSelectedTaskNumber(1);
          setCurrentTopic(newExamTopics[1]);
          userTranscriptRef.current = "";
          taskTranscriptsRef.current = { 1: "", 2: "", 3: "" };
          taskAudioBase64MapRef.current = { 1: null, 2: null, 3: null };
          task2DialogueRef.current = [];
          audioBase64Ref.current = null;
          setUserTranscript("");
          setTaskTranscripts({ 1: "", 2: "", 3: "" });
          setTaskAudioUrls({ 1: null, 2: null, 3: null });
          setTaskAudioBase64Map({ 1: null, 2: null, 3: null });
          setTaskListenCounts({ 1: 0, 2: 0, 3: 0 });
          setTask2Dialogue([]);
          setTask2PrepSecondsLeft(120);
          setTask2DialogueStarted(false);
          setEvaluationResult(null);
          setTaskEvaluations({});
          setRecordedAudioUrl(null);
          setAudioBase64(null);
          setIsBriefingAcknowledged(true);
        }}
      />
    );
  }

  const candidateQuestionCount = task2Dialogue.filter((t) => t.role === "candidate").length;

  return (
    <div className="max-w-5xl mx-auto space-y-6 my-6 text-gray-900">
      {/* Adaptive Difficulty Banner (Only in training) */}
      {!examMode && (
        <AdaptiveDifficultyBanner
          module="EO"
          moduleTitle="Expression Orale"
          onDifficultyChange={handleDifficultyChange}
        />
      )}

      {/* Series Selector Bar (Only in training) */}
      {!examMode && (
        <SeriesSelector
          seriesList={TRAINING_EO_SERIES}
          activeSeriesId={activeSeriesId}
          onSelectSeries={handleSelectSeries}
          moduleName="EO"
        />
      )}

      {/* Official Exam Session Banner (When in exam mode) */}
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
                Expression Orale TCF Canada — Tâche {selectedTaskNumber} sur 3 face à l'examinateur
              </h3>
            </div>
          </div>

          <div className="flex items-center space-x-3 self-end sm:self-auto">
            <div className="text-right">
              <span className="text-[10px] text-blue-200 uppercase font-bold block">Chronomètre Global (12 min)</span>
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
              <Mic className="w-5 h-5 text-blue-700" />
            </div>
            <h2 className="text-xl font-serif font-bold text-gray-900">
              {examMode ? "Session Officielle d'Examen — Expression Orale" : "Expression Orale TCF Canada"}
            </h2>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            {examMode
              ? "Tâche 1 (2 min) → Tâche 2 (Jeu de rôle Questions/Réponses) → Tâche 3 (Exposé 4m30). Sans indice ni lexique."
              : "Épreuve en 3 tâches face à l'examinateur (Durée totale ~12 minutes). Jeu de rôle interactif à la Tâche 2 & retour IA"}
          </p>
        </div>

        {/* Task Switcher with progress badges */}
        <div className="flex flex-wrap bg-gray-100 p-1.5 rounded-xl border border-gray-200 gap-1">
          {([1, 2, 3] as const).map((tNum) => {
            const hasDone =
              tNum === 2
                ? candidateQuestionCount > 0 || (taskTranscripts[2] || "").trim().length > 10 || !!taskAudioBase64Map[2]
                : (selectedTaskNumber === tNum ? userTranscript : taskTranscripts[tNum] || "").trim().length > 10 ||
                  !!(selectedTaskNumber === tNum ? audioBase64 : taskAudioBase64Map[tNum]);
            const label =
              tNum === 1
                ? "Tâche 1 (Entretien)"
                : tNum === 2
                ? "Tâche 2 (Jeu de rôle)"
                : "Tâche 3 (Exposé)";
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
                {hasDone && (
                  <CheckCircle2
                    className={`w-3.5 h-3.5 ${
                      selectedTaskNumber === tNum ? "text-emerald-300" : "text-emerald-600"
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Audio-Only Task Subject Card (NO written prompt revealed, max 2 re-listens) */}
        <div className="lg:col-span-5 space-y-4">
          {(() => {
            const listensUsed = taskListenCounts[selectedTaskNumber] || 0;
            const replaysRemaining = Math.max(0, MAX_EO_PROMPT_PLAYS - listensUsed);
            const isExhausted = listensUsed >= MAX_EO_PROMPT_PLAYS;
            const taskSubtitle =
              currentTopic.taskNumber === 1
                ? "Entretien dirigé sans préparation"
                : currentTopic.taskNumber === 2
                ? "Exercice en interaction (Jeu de rôle)"
                : "Expression d'un point de vue (Exposé)";

            return (
              <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-gray-200">
                  <span className="bg-yellow-100 text-yellow-800 text-xs px-2.5 py-0.5 rounded-full font-bold border border-yellow-200">
                    Tâche {currentTopic.taskNumber} • Sujet Audio
                  </span>
                  <span className="text-xs text-gray-500 font-mono flex items-center space-x-1 font-semibold">
                    <Clock className="w-3.5 h-3.5 text-blue-600" />
                    <span>
                      Temps : {Math.floor(currentTopic.speakTimeSeconds / 60)} min
                      {currentTopic.speakTimeSeconds % 60 > 0 ? ` ${currentTopic.speakTimeSeconds % 60}s` : ""}
                    </span>
                  </span>
                </div>

                <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white rounded-2xl p-5 space-y-4 shadow-md border border-blue-800/60">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2.5">
                      <div className="p-2.5 rounded-xl bg-blue-500/20 border border-blue-400/30">
                        <Headphones className="w-5 h-5 text-blue-300" />
                      </div>
                      <div>
                        <h3 className="font-serif font-bold text-sm text-white">
                          Consigne Audio — Tâche {currentTopic.taskNumber}
                        </h3>
                        <p className="text-[11px] text-blue-200">{taskSubtitle}</p>
                      </div>
                    </div>
                  </div>

                  {/* Listen & Re-listen Progress Slots */}
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    {[
                      { slot: 1, label: "1ère écoute" },
                      { slot: 2, label: "Réécoute 1" },
                      { slot: 3, label: "Réécoute 2" },
                    ].map((item) => {
                      const used = listensUsed >= item.slot;
                      return (
                        <div
                          key={item.slot}
                          className={`text-center py-1.5 px-2 rounded-lg text-[10px] font-bold border ${
                            used
                              ? "bg-emerald-500/20 border-emerald-400/40 text-emerald-200"
                              : "bg-white/5 border-white/10 text-blue-200"
                          }`}
                        >
                          {used ? `✓ ${item.label}` : item.label}
                        </div>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={playTaskPromptAudio}
                    disabled={isExhausted || isPromptPlaying}
                    className={`w-full py-3 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center space-x-2 transition-all shadow-sm ${
                      isPromptPlaying
                        ? "bg-amber-400 text-slate-950 cursor-wait animate-pulse"
                        : isExhausted
                        ? "bg-slate-800 text-slate-400 border border-slate-700 cursor-not-allowed"
                        : "bg-blue-600 hover:bg-blue-500 text-white active:scale-95"
                    }`}
                  >
                    {isPromptPlaying ? (
                      <>
                        <Volume2 className="w-4 h-4 animate-bounce" />
                        <span>Lecture audio du sujet en cours...</span>
                      </>
                    ) : isExhausted ? (
                      <>
                        <Lock className="w-4 h-4" />
                        <span>Réécoutes épuisées (2/2 réécoutes utilisées)</span>
                      </>
                    ) : listensUsed === 0 ? (
                      <>
                        <Headphones className="w-4 h-4" />
                        <span>Écouter le sujet audio (1ère écoute)</span>
                      </>
                    ) : (
                      <>
                        <RotateCcw className="w-4 h-4" />
                        <span>
                          Réécouter le sujet ({replaysRemaining} réécoute{replaysRemaining > 1 ? "s" : ""} restante
                          {replaysRemaining > 1 ? "s" : ""})
                        </span>
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-blue-200/90 leading-relaxed text-center">
                    Consigne strictement audio (aucun texte écrit affiché). Vous pouvez réécouter ce sujet{" "}
                    <strong className="text-white">2 fois maximum</strong> après la première écoute.
                  </p>
                </div>

                {/* Examiner Relances shown ONLY in training mode */}
                {!examMode && currentTopic.examinerRelances && currentTopic.examinerRelances.length > 0 && (
                  <div className="space-y-2 pt-2 border-t border-gray-200">
                    <span className="text-xs font-bold text-gray-700 flex items-center space-x-1 uppercase tracking-wider">
                      <MessageSquare className="w-3.5 h-3.5 text-blue-600" />
                      <span>Exemples de relances de l'examinateur :</span>
                    </span>
                    <ul className="text-xs text-gray-700 space-y-1 pl-2 border-l-2 border-blue-600">
                      {currentTopic.examinerRelances.map((relance, i) => (
                        <li key={i} className="italic">"{relance}"</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Selector for other topics in this task (Only in training, masked labels to keep subject audio-only) */}
                {!examMode && (
                  <div className="space-y-2 pt-2 border-t border-gray-200">
                    <label className="text-xs text-gray-600 font-bold block uppercase tracking-wider">
                      Changer de sujet audio (Annales &amp; Séries) :
                    </label>
                    <select
                      value={currentTopic.id}
                      onChange={(e) => handleSelectTopic(e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs text-gray-800 focus:outline-none focus:border-blue-600 font-sans"
                    >
                      {availableTopicsForTask.map((t, idx) => (
                        <option key={t.id} value={t.id}>
                          Sujet audio #{idx + 1} — Tâche {t.taskNumber} ({t.year})
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            );
          })()}
        </div>

        {/* Right: Audio Recording, Tâche 2 Live Q&A Roleplay, or Transcript Studio */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-4">
            {/* Task 2 Interactive Preparation Phase in Exam Mode */}
            {selectedTaskNumber === 2 && !task2DialogueStarted && examMode ? (
              <div className="p-5 bg-amber-50 border border-amber-200 rounded-2xl space-y-4 text-center">
                <div className="w-12 h-12 mx-auto rounded-full bg-amber-100 text-amber-800 flex items-center justify-center border border-amber-300">
                  <Clock className="w-6 h-6" />
                </div>
                <h4 className="font-serif font-bold text-lg text-amber-950">
                  Phase de préparation — Tâche 2 (2 minutes officielles)
                </h4>
                <p className="text-xs text-amber-900 max-w-md mx-auto leading-relaxed">
                  Écoutez attentivement le sujet audio à gauche (2 réécoutes maximum) et préparez vos questions à poser à l'examinateur pendant le temps imparti.
                </p>
                <div className="font-mono text-3xl font-black text-amber-800">
                  {formatExamTime(task2PrepSecondsLeft)}
                </div>
                <button
                  type="button"
                  onClick={() => setTask2DialogueStarted(true)}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-sm transition active:scale-95"
                >
                  Démarrer l'échange Questions-Réponses maintenant →
                </button>
              </div>
            ) : selectedTaskNumber === 2 ? (
              /* Task 2 Interactive Q&A Dialogue Mode */
              <div className="space-y-4">
                <div className="flex items-center justify-between bg-indigo-50 border border-indigo-200 p-3 rounded-xl">
                  <div className="flex items-center space-x-2.5">
                    <div className="p-2 bg-indigo-600 text-white rounded-lg">
                      <UserCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-indigo-950 block">
                        Échange Questions-Réponses en direct avec l'examinateur
                      </span>
                      <span className="text-[11px] text-indigo-700">
                        Posez vos questions au micro ou par écrit ({candidateQuestionCount} question{candidateQuestionCount > 1 ? "s" : ""} posée{candidateQuestionCount > 1 ? "s" : ""})
                      </span>
                    </div>
                  </div>
                  <div className="bg-white border border-indigo-200 px-3 py-1 rounded-lg text-right">
                    <span className="text-[10px] text-gray-500 block uppercase font-bold">Durée T2</span>
                    <span className="font-mono text-sm font-bold text-indigo-700">{formatTimer(timerSeconds)}</span>
                  </div>
                </div>

                {/* Live Conversation Log */}
                <div className="h-64 overflow-y-auto bg-gray-50 border border-gray-200 rounded-xl p-3.5 space-y-3 shadow-inner">
                  {task2Dialogue.map((turn) => (
                    <div
                      key={turn.id}
                      className={`flex ${turn.role === "candidate" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-2xs ${
                          turn.role === "candidate"
                            ? "bg-blue-600 text-white rounded-br-none"
                            : "bg-white text-gray-800 border border-gray-200 rounded-bl-none"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span
                            className={`text-[10px] font-bold uppercase ${
                              turn.role === "candidate" ? "text-blue-100" : "text-indigo-700"
                            }`}
                          >
                            {turn.role === "candidate" ? "Vous (Candidat)" : "Examinateur TCF"}
                          </span>
                          {turn.role === "examiner" && (
                            <button
                              type="button"
                              onClick={() => speakFrenchText(turn.text)}
                              className="text-indigo-600 hover:text-indigo-800 flex items-center space-x-1 text-[10px] font-bold"
                              title="Réécouter la réponse de l'examinateur"
                            >
                              <Volume2 className="w-3 h-3" />
                              <span>Écouter</span>
                            </button>
                          )}
                        </div>
                        <p>{turn.text}</p>
                      </div>
                    </div>
                  ))}
                  {isExaminerReplying && (
                    <div className="flex justify-start">
                      <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-none px-3.5 py-2.5 text-xs text-gray-500 flex items-center space-x-2">
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-indigo-600" />
                        <span>L'examinateur répond...</span>
                      </div>
                    </div>
                  )}
                  <div ref={dialogueEndRef} />
                </div>

                {/* Microphone + Draft Question Input */}
                <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-200 space-y-3">
                  <div className="flex items-center space-x-3">
                    <button
                      type="button"
                      onClick={isRecording ? stopRecording : startRecording}
                      className={`w-11 h-11 rounded-full flex items-center justify-center font-bold shadow-md transition-all shrink-0 ${
                        isRecording
                          ? "bg-red-600 hover:bg-red-700 text-white animate-pulse"
                          : "bg-blue-600 hover:bg-blue-700 text-white"
                      }`}
                      title={isRecording ? "Arrêter l'enregistrement de la question" : "Dicter ma question au micro"}
                    >
                      {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                    </button>

                    <input
                      type="text"
                      value={questionDraft}
                      onChange={(e) => setQuestionDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && questionDraft.trim()) {
                          e.preventDefault();
                          handleSendRoleplayQuestion();
                        }
                      }}
                      placeholder={
                        isRecording
                          ? interimText || "Parlez dans le micro pour poser votre question..."
                          : "Dictez au micro ou écrivez votre question ici..."
                      }
                      className="flex-1 bg-white border border-gray-300 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-gray-900 focus:outline-none focus:border-blue-600"
                    />

                    <button
                      type="button"
                      disabled={isExaminerReplying || isTranscribing || !questionDraft.trim()}
                      onClick={() => handleSendRoleplayQuestion()}
                      className={`px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl flex items-center space-x-1.5 transition shrink-0 ${
                        isExaminerReplying || isTranscribing || !questionDraft.trim()
                          ? "opacity-50 cursor-not-allowed"
                          : "active:scale-95"
                      }`}
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Poser</span>
                    </button>
                  </div>

                  {isExaminerSpeaking && (
                    <div className="text-[11px] text-indigo-700 font-semibold flex items-center space-x-1.5">
                      <Volume2 className="w-3.5 h-3.5 animate-pulse" />
                      <span>L'examinateur vous répond à l'oral...</span>
                    </div>
                  )}

                  {isTranscribing && (
                    <div className="text-[11px] text-purple-800 font-semibold flex items-center space-x-1.5">
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Transcription audio de votre question en cours...</span>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* Tasks 1 and 3: Monologue / Interview Studio */
              <>
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={isRecording ? stopRecording : startRecording}
                        className={`w-12 h-12 rounded-full flex items-center justify-center font-bold shadow-md transition-all ${
                          isRecording
                            ? "bg-red-600 hover:bg-red-700 text-white animate-pulse"
                            : "bg-blue-600 hover:bg-blue-700 text-white"
                        }`}
                      >
                        {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                      </button>
                      <div>
                        <span className="font-bold text-sm text-gray-900 block">
                          {isRecording ? "Enregistrement audio en cours..." : "Cliquez sur le micro pour parler"}
                        </span>
                        <span className="text-xs text-gray-500 font-medium">
                          {isRecording
                            ? "Votre voix est enregistrée & transcrite en direct"
                            : "Reconnaissance vocale haute précision (fr-FR)"}
                        </span>
                      </div>
                    </div>

                    <div className="bg-white border border-gray-300 px-3 py-1.5 rounded-lg text-right shadow-sm">
                      <span className="text-[10px] text-gray-500 block uppercase font-bold">Chronomètre</span>
                      <span className="font-mono text-lg font-bold text-blue-700">{formatTimer(timerSeconds)}</span>
                    </div>
                  </div>

                  {isRecording && (
                    <div className="space-y-1.5 pt-2 border-t border-gray-200 animate-fadeIn">
                      <div className="flex items-center justify-between text-xs text-red-700 font-bold">
                        <span className="flex items-center space-x-1.5">
                          <span className="w-2.5 h-2.5 bg-red-600 rounded-full animate-ping" />
                          <span>Volume Micro Actif : {audioLevel}%</span>
                        </span>
                        <span className="text-[10px] text-gray-500 font-normal">Parlez naturellement</span>
                      </div>

                      <div className="flex items-end justify-center space-x-1 h-8 bg-gray-900/90 rounded-lg p-1.5 overflow-hidden">
                        {[35, 65, 85, 45, 95, 75, 50, 90, 60, 40, 80, 55, 70, 90, 45].map((factor, idx) => {
                          const hPercent = Math.max(10, Math.min(100, (audioLevel * factor) / 50));
                          return (
                            <div
                              key={idx}
                              className="w-1.5 bg-gradient-to-t from-blue-500 to-emerald-400 rounded-t transition-all duration-75"
                              style={{ height: `${hPercent}%` }}
                            />
                          );
                        })}
                      </div>

                      {interimText && (
                        <div className="p-2 bg-blue-50 border border-blue-200 rounded-lg text-xs text-blue-900 font-serif italic flex items-center space-x-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-blue-600 shrink-0 animate-spin" />
                          <span>En train de dicter : "{interimText}"</span>
                        </div>
                      )}
                    </div>
                  )}

                  {recordedAudioUrl && !isRecording && (
                    <div className="p-3 bg-blue-50/80 border border-blue-200 rounded-xl space-y-2 animate-fadeIn">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-blue-950 flex items-center space-x-1.5">
                          <Volume2 className="w-4 h-4 text-blue-700" />
                          <span>Réécoute de votre prestation vocale :</span>
                        </span>
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-md border border-emerald-300">
                          Audio Capturé
                        </span>
                      </div>
                      <audio controls src={recordedAudioUrl} className="w-full h-9 rounded-lg accent-blue-600" />
                    </div>
                  )}

                  {isTranscribing && (
                    <div className="p-3 bg-purple-50 border border-purple-200 rounded-xl text-xs text-purple-900 font-bold flex items-center space-x-2 animate-pulse">
                      <Loader2 className="w-4 h-4 text-purple-600 animate-spin shrink-0" />
                      <span>Transcription automatique de votre voix en texte en cours...</span>
                    </div>
                  )}
                </div>

                {/* Transcription / Written Text Box */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs text-gray-700 font-bold flex items-center space-x-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-blue-600" />
                      <span>Transcription écrite de votre réponse orale (Tâche {selectedTaskNumber}) :</span>
                    </label>
                    {userTranscript.trim() && (
                      <button
                        onClick={() => {
                          let cleaned = userTranscript
                            .replace(/\s+/g, " ")
                            .replace(/(^\w|\.\s*\w)/g, (m) => m.toUpperCase());
                          if (!cleaned.endsWith(".") && !cleaned.endsWith("?") && !cleaned.endsWith("!")) {
                            cleaned += ".";
                          }
                          setUserTranscript(cleaned);
                          setTaskTranscripts((prev) => ({ ...prev, [selectedTaskNumber]: cleaned }));
                        }}
                        className="text-[11px] text-blue-700 hover:text-blue-900 bg-blue-50 hover:bg-blue-100 px-2 py-0.5 rounded font-bold border border-blue-200 transition"
                      >
                        ✨ Nettoyer la ponctuation
                      </button>
                    )}
                  </div>

                  <textarea
                    value={userTranscript}
                    onChange={(e) => {
                      const val = e.target.value;
                      userTranscriptRef.current = val;
                      taskTranscriptsRef.current = { ...taskTranscriptsRef.current, [selectedTaskNumber]: val };
                      setUserTranscript(val);
                      setTaskTranscripts((prev) => ({ ...prev, [selectedTaskNumber]: val }));
                    }}
                    placeholder="Votre réponse orale s'affichera ici en temps réel pendant que vous parlez..."
                    className="w-full h-52 bg-white text-gray-900 p-4 rounded-xl border border-gray-300 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 text-sm leading-relaxed resize-none focus:outline-none placeholder:text-gray-400 font-sans shadow-inner"
                  />
                </div>
              </>
            )}

            {errorMsg && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-800 flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Footer Action Buttons: Step-by-step Tâche 1 -> 2 -> 3, final validation & grading ONLY on Tâche 3 */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-gray-100">
              <button
                onClick={() => {
                  if (selectedTaskNumber === 2) {
                    const opening =
                      "Bonjour ! Je suis prêt(e) à répondre à toutes vos questions concernant cette situation. Allez-y !";
                    const resetDialogue: DialogueTurn[] = [{ id: `ex-${Date.now()}`, role: "examiner", text: opening }];
                    task2DialogueRef.current = resetDialogue;
                    taskTranscriptsRef.current = { ...taskTranscriptsRef.current, 2: "" };
                    setTask2Dialogue(resetDialogue);
                    setQuestionDraft("");
                    setTaskTranscripts((prev) => ({ ...prev, 2: "" }));
                  } else {
                    userTranscriptRef.current = "";
                    taskTranscriptsRef.current = { ...taskTranscriptsRef.current, [selectedTaskNumber]: "" };
                    setUserTranscript("");
                    setTaskTranscripts((prev) => ({ ...prev, [selectedTaskNumber]: "" }));
                  }
                  audioBase64Ref.current = null;
                  taskAudioBase64MapRef.current = { ...taskAudioBase64MapRef.current, [selectedTaskNumber]: null };
                  if (!examMode) setEvaluationResult(null);
                  setRecordedAudioUrl(null);
                  setAudioBase64(null);
                }}
                className="px-3 py-2 text-xs font-semibold text-gray-500 hover:text-gray-800 flex items-center space-x-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Réinitialiser cette tâche</span>
              </button>

              {examMode ? (
                !isExamSubmitted ? (
                  <div className="flex flex-wrap items-center justify-end gap-2">
                    {selectedTaskNumber < 3 ? (
                      <button
                        type="button"
                        onClick={() => handleTaskChange((selectedTaskNumber + 1) as 2 | 3)}
                        className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center space-x-1.5"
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
                        className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-md transition active:scale-95 flex items-center space-x-1.5"
                      >
                        <Award className="w-4 h-4" />
                        <span>Valider et obtenir les notes des 3 tâches</span>
                      </button>
                    )}
                  </div>
                ) : isEvaluating ? (
                  <div className="flex items-center space-x-2 text-xs text-blue-800 bg-blue-50 px-3.5 py-2 rounded-xl border border-blue-200 font-bold">
                    <Loader2 className="w-4 h-4 text-blue-600 animate-spin shrink-0" />
                    <span>Notation officielle des 3 tâches en cours...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2 text-xs text-emerald-800 bg-emerald-50 px-3.5 py-2 rounded-xl border border-emerald-200 font-bold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Les 3 tâches ont été validées et notées ci-dessous</span>
                  </div>
                )
              ) : (
                <div className="flex flex-wrap items-center gap-2 justify-end">
                  <button
                    onClick={handleEvaluate}
                    disabled={
                      isEvaluating ||
                      isTranscribing ||
                      (selectedTaskNumber === 2
                        ? candidateQuestionCount === 0 && !userTranscript.trim()
                        : !userTranscript.trim() && !audioBase64)
                    }
                    className={`px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm rounded-md shadow-sm transition-all flex items-center space-x-2 ${
                      isEvaluating ||
                      isTranscribing ||
                      (selectedTaskNumber === 2
                        ? candidateQuestionCount === 0 && !userTranscript.trim()
                        : !userTranscript.trim() && !audioBase64)
                        ? "opacity-60 cursor-not-allowed"
                        : "active:scale-95"
                    }`}
                  >
                    {isEvaluating ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Évaluation en cours...</span>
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
                      disabled={isEvaluating || isTranscribing}
                      className={`px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm rounded-md shadow-sm transition-all flex items-center space-x-1.5 ${
                        isEvaluating || isTranscribing ? "opacity-60 cursor-not-allowed" : "active:scale-95"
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

      {/* Evaluation Results Card */}
      {evaluationResult && (
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between pb-4 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-800 flex items-center justify-center font-bold border border-blue-200">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-gray-900">Évaluation de l'Expression Orale TCF</h3>
                <p className="text-xs text-gray-500">
                  Verdict de l'examinateur IA certifié — Note globale :{" "}
                  <span className="font-bold text-blue-700">{evaluationResult.scoreOutOf20} / 20</span>
                </p>
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs text-gray-500 block font-bold uppercase tracking-wider">Niveau attribué (CECRL • NCLC)</span>
              <span className="text-2xl font-black text-blue-800">
                {evaluationResult.cecrLevel || scoreToCEFR(evaluationResult.scoreOutOf20)} •{" "}
                {evaluationResult.scoreOutOf20 < 4 ? "NCLC < 4" : `NCLC ${evaluationResult.estimatedNCLC}`}
              </span>
            </div>
          </div>

          {/* Per-Task Notes Summary when all 3 tasks are graded */}
          {Object.keys(taskEvaluations).length > 1 && (
            <div className="space-y-3">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-gray-600">
                Détail des notes par tâche :
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {([1, 2, 3] as const).map((tNum) => {
                  const res = taskEvaluations[tNum];
                  if (!res) return null;
                  const weightLabel = tNum === 1 ? "20%" : tNum === 2 ? "35%" : "45%";
                  const taskName = tNum === 1 ? "Entretien" : tNum === 2 ? "Jeu de rôle" : "Exposé";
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
                          Tâche {tNum} • {taskName} ({weightLabel})
                        </span>
                        <span
                          className={`text-xs font-black px-2 py-0.5 rounded-full border ${
                            res.scoreOutOf20 < 4
                              ? "bg-red-50 border-red-300 text-red-700"
                              : "bg-white border-gray-200 text-blue-800"
                          }`}
                        >
                          {taskCefr} • {res.scoreOutOf20 < 4 ? "NCLC < 4" : `NCLC ${res.estimatedNCLC}`}
                        </span>
                      </div>
                      <div className="text-xl font-black text-blue-700 mt-2">{res.scoreOutOf20} / 20</div>
                      <p className="text-[11px] text-gray-600 mt-1 line-clamp-2">{res.conseilsExam}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {taskEvaluations[activeResultTaskTab] && Object.keys(taskEvaluations).length > 1 && (() => {
            const activeEo = taskEvaluations[activeResultTaskTab]!;
            const activeCefr = activeEo.cecrLevel || scoreToCEFR(activeEo.scoreOutOf20);
            return (
              <div className="bg-indigo-50/60 border border-indigo-200 rounded-xl p-4 space-y-1.5">
                <h4 className="font-bold text-sm text-indigo-950">
                  Commentaire Tâche {activeResultTaskTab} : {activeEo.scoreOutOf20}/20 ({activeCefr} •{" "}
                  {activeEo.scoreOutOf20 < 4 ? "NCLC < 4" : `NCLC ${activeEo.estimatedNCLC}`})
                </h4>
                <p className="text-xs text-indigo-900">{activeEo.conseilsExam}</p>
              </div>
            );
          })()}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-2">
              <h4 className="font-bold text-sm text-emerald-800 flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Points forts observés à l'oral :</span>
              </h4>
              <ul className="text-xs text-gray-700 space-y-1 list-disc pl-4">
                {evaluationResult.pointsForts.map((pf, i) => (
                  <li key={i}>{pf}</li>
                ))}
              </ul>
            </div>

            <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-2">
              <h4 className="font-bold text-sm text-amber-800 flex items-center space-x-1.5">
                <AlertCircle className="w-4 h-4 text-amber-600" />
                <span>Axes d'amélioration pour l'examen :</span>
              </h4>
              <ul className="text-xs text-gray-700 space-y-1 list-disc pl-4">
                {evaluationResult.axesAmelioration.map((ax, i) => (
                  <li key={i}>{ax}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Corrected Phrasings */}
          {evaluationResult.phrasesCorrigees && evaluationResult.phrasesCorrigees.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-bold text-sm text-gray-900">Reformulations conseillées :</h4>
              <div className="space-y-2">
                {evaluationResult.phrasesCorrigees.map((ph, idx) => (
                  <div key={idx} className="bg-gray-50 p-3 rounded-xl border border-gray-200 text-xs space-y-1">
                    <p className="text-red-600 line-through">"{ph.original}"</p>
                    <p className="text-emerald-700 font-bold">👉 "{ph.suggere}"</p>
                    <p className="text-gray-600 italic text-[11px]">{ph.raison}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Exam Advice */}
          <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 text-xs text-gray-800 space-y-1">
            <span className="font-bold text-blue-900 block">💬 Verdict &amp; Conseil stratégique d'examen :</span>
            <p>{evaluationResult.conseilsExam}</p>
          </div>

          {/* Post-grading collapsible prompt transcript review (only visible after evaluation) */}
          <details className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-700">
            <summary className="cursor-pointer font-bold text-slate-900 select-none">
              📜 Rappel écrit du sujet audio après correction (Tâche {currentTopic.taskNumber})
            </summary>
            <div className="mt-2 pt-2 border-t border-slate-200 space-y-1.5">
              <p className="font-semibold text-slate-900">{currentTopic.title}</p>
              <p className="whitespace-pre-line">{currentTopic.prompt}</p>
              {!examMode && currentTopic.roleplayContext && (
                <p className="italic text-blue-900">Situation : {currentTopic.roleplayContext}</p>
              )}
            </div>
          </details>

          {/* Action buttons including Full Exam Summary Button */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4 border-t border-gray-200">
            {examMode && onShowFullSummary && (
              <button
                onClick={onShowFullSummary}
                className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-red-600 to-indigo-800 hover:from-red-700 hover:to-indigo-900 text-white font-extrabold text-sm rounded-xl shadow-lg transition-all flex items-center justify-center space-x-2 animate-bounce"
              >
                <Award className="w-5 h-5 text-amber-300" />
                <span>VOIR TOUS LES RÉSULTATS DE L'EXAMEN RÉEL</span>
                <Sparkles className="w-4 h-4 text-amber-300" />
              </button>
            )}
            <button
              onClick={() => {
                stopPromptAudio();
                const examPool = ["official", ...EXAM_EO_SERIES.map((s) => s.id)];
                const nextExamId = pickFreshRandomSeriesId("exam_EO", examPool, examSeriesId);
                setExamSeriesId(nextExamId);
                const newExamTopics = getEOExamTopicsForSeries(nextExamId);
                setExamTopicsByTask(newExamTopics);
                selectedTaskRef.current = 1;
                setSelectedTaskNumber(1);
                setCurrentTopic(newExamTopics[1]);
                userTranscriptRef.current = "";
                taskTranscriptsRef.current = { 1: "", 2: "", 3: "" };
                taskAudioBase64MapRef.current = { 1: null, 2: null, 3: null };
                task2DialogueRef.current = [];
                audioBase64Ref.current = null;
                setEvaluationResult(null);
                setTaskEvaluations({});
                setIsExamSubmitted(false);
                setExamSecondsLeft(12 * 60);
                setUserTranscript("");
                setTaskTranscripts({ 1: "", 2: "", 3: "" });
                setTaskAudioUrls({ 1: null, 2: null, 3: null });
                setTaskAudioBase64Map({ 1: null, 2: null, 3: null });
                setTaskListenCounts({ 1: 0, 2: 0, 3: 0 });
                setTask2Dialogue([]);
                setTask2PrepSecondsLeft(examMode ? 120 : 0);
                setTask2DialogueStarted(!examMode);
                setRecordedAudioUrl(null);
                setAudioBase64(null);
                setIsBriefingAcknowledged(false);
              }}
              className="w-full sm:w-auto px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl transition shadow-sm flex items-center justify-center space-x-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{examMode ? "Recommencer l'Expression Orale" : "Recommencer la tâche"}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
