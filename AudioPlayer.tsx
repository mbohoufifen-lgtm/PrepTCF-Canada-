import React, { useState, useEffect, useRef, useMemo } from "react";
import { Play, Pause, Volume2, Users, FileText, Loader2 } from "lucide-react";
import { audioAutoplayManager } from "../utils/audioAutoplayManager";
import {
  buildTCFAudioScript,
  parseDialogueScript,
  ParsedDialogueScript,
  GeminiVoiceName,
  OptionInput,
} from "../utils/dialogueScript";

export { buildTCFAudioScript };

export interface AudioPlayerProps {
  audioScript: string;
  questionNumber?: number;
  questionText?: string;
  options?: OptionInput[];
  speakers?: { name: string; voice: string }[];
  examMode: boolean;
  playsRemaining: number;
  onPlayStart?: () => void;
  onAudioEnded?: () => void;
  onAudioProgress?: (currentTime: number, duration: number) => void;
  contextNote?: string;
  audioType?: string;
  accent?: "Canadien (Québécois)" | "Métropolitain (France)" | "International / Afrique Francophone";
  backgroundAtmosphere?: string;
  autoPlay?: boolean;
  isImageQuestion?: boolean;
}

const FEMALE_BROWSER_VOICE_RE =
  /(amélie|amelie|audrey|aurélie|aurelie|hortense|denise|vivienne|éloïse|eloise|charline|brigitte|coralie|joséphine|josephine|ariane|nathalie|caroline|sylvie|chantal|julie|celine|céline|claire|virginie|lea|léa|marie|flo|sandy|shelley|grandma|female|femme)/i;
const MALE_BROWSER_VOICE_RE =
  /(thomas|paul|daniel|henri|remy|rémy|nicolas|alain|claude|bernard|pierre|jean|gérard|gerard|fabrice|jerome|jérôme|maurice|guillaume|antoine|eddy|jacques|reed|rocko|grandpa|male|homme)/i;

function pickBrowserVoicesForRoles(
  allVoices: SpeechSynthesisVoice[],
  parsed: ParsedDialogueScript
): Map<string, { voice: SpeechSynthesisVoice | undefined; pitch: number; rate: number }> {
  const frVoices = allVoices.filter(
    (v) => v.lang.toLowerCase().startsWith("fr") || v.lang.toLowerCase().includes("fr")
  );
  // Rank voices that truly sound distinct & honor pitch: Natural/Online first, then localService OS voices,
  // and remote legacy "Google français" last (since Chrome's remote Google voice ignores pitch modulation).
  const rankedFr = [...frVoices].sort((a, b) => {
    const score = (v: SpeechSynthesisVoice) =>
      (v.name.includes("Natural") || v.name.includes("Online") ? 10 : 0) +
      (v.localService ? 5 : 0) +
      (/google/i.test(v.name) ? -4 : 0) +
      (FEMALE_BROWSER_VOICE_RE.test(v.name) || MALE_BROWSER_VOICE_RE.test(v.name) ? 2 : 0);
    return score(b) - score(a);
  });

  const usedBrowserVoiceNames = new Set<string>();
  const roleMap = new Map<string, { voice: SpeechSynthesisVoice | undefined; pitch: number; rate: number }>();

  const findVoiceForRole = (
    geminiVoice: GeminiVoiceName,
    explicitGender?: "female" | "male" | null
  ): SpeechSynthesisVoice | undefined => {
    const wantsFemale =
      explicitGender === "female"
        ? true
        : explicitGender === "male"
        ? false
        : geminiVoice === "Kore" || geminiVoice === "Zephyr";

    const unusedPool = rankedFr.filter((v) => !usedBrowserVoiceNames.has(v.name));
    const activePool = unusedPool.length > 0 ? unusedPool : rankedFr;

    // 1. Exact gender match among unused voices
    const unusedGenderMatch = activePool.find((v) =>
      wantsFemale ? FEMALE_BROWSER_VOICE_RE.test(v.name) : MALE_BROWSER_VOICE_RE.test(v.name)
    );
    if (unusedGenderMatch) {
      usedBrowserVoiceNames.add(unusedGenderMatch.name);
      return unusedGenderMatch;
    }

    // 2. Exact gender match across all French voices (prefer keeping a true male voice for a man even if shared)
    const anyGenderMatch = rankedFr.find((v) =>
      wantsFemale ? FEMALE_BROWSER_VOICE_RE.test(v.name) : MALE_BROWSER_VOICE_RE.test(v.name)
    );
    if (anyGenderMatch) {
      usedBrowserVoiceNames.add(anyGenderMatch.name);
      return anyGenderMatch;
    }

    // 3. Neutral/unclassified unused voice (excluding known opposite gender)
    const neutralUnused = activePool.find((v) =>
      wantsFemale ? !MALE_BROWSER_VOICE_RE.test(v.name) : !FEMALE_BROWSER_VOICE_RE.test(v.name)
    );
    if (neutralUnused) {
      usedBrowserVoiceNames.add(neutralUnused.name);
      return neutralUnused;
    }

    // 4. For male roles with zero male OS voices, prefer localService voice that responds to pitch-down over remote Google voice
    if (!wantsFemale) {
      const localPitchable = rankedFr.find((v) => v.localService);
      if (localPitchable) {
        usedBrowserVoiceNames.add(localPitchable.name);
        return localPitchable;
      }
    }

    const chosen = activePool[0];
    if (chosen) usedBrowserVoiceNames.add(chosen.name);
    return chosen;
  };

  let femaleCount = 0;
  let maleCount = 0;
  for (const sp of parsed.speakers) {
    const isFemale =
      sp.gender === "female"
        ? true
        : sp.gender === "male"
        ? false
        : sp.voice === "Kore" || sp.voice === "Zephyr";

    const browserVoice = findVoiceForRole(sp.voice, sp.gender);
    const sameGenderOffset = isFemale ? femaleCount++ : maleCount++;
    const hasExactBrowserGender = browserVoice
      ? isFemale
        ? FEMALE_BROWSER_VOICE_RE.test(browserVoice.name)
        : MALE_BROWSER_VOICE_RE.test(browserVoice.name)
      : false;

    const pitch = isFemale
      ? (hasExactBrowserGender ? 1.12 : 1.28) + (sameGenderOffset % 2) * 0.1
      : (hasExactBrowserGender ? 0.84 : 0.60) - (sameGenderOffset % 2) * 0.08;
    const rate = isFemale ? 1.0 - (sameGenderOffset % 2) * 0.04 : 0.91 + (sameGenderOffset % 2) * 0.04;

    roleMap.set(`role:${sp.roleIndex}`, {
      voice: browserVoice || allVoices[0],
      pitch: Math.max(0.55, Math.min(1.5, pitch)),
      rate,
    });
  }

  // Examiner role (male neutral authoritative voice)
  const examinerBrowserVoice = findVoiceForRole(parsed.examinerVoice, "male");
  roleMap.set("examiner", {
    voice: examinerBrowserVoice || rankedFr[0] || allVoices[0],
    pitch: 0.94,
    rate: 0.95,
  });

  return roleMap;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({
  audioScript,
  questionNumber,
  questionText,
  options,
  speakers,
  examMode,
  playsRemaining: _playsRemaining,
  onPlayStart,
  onAudioEnded,
  onAudioProgress,
  contextNote,
  audioType,
  accent = "Canadien (Québécois)",
  backgroundAtmosphere,
  autoPlay = false,
  isImageQuestion = false,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [, setAudioUrl] = useState<string | null>(null);
  const [hasPlayedInExam, setHasPlayedInExam] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [, setAudioError] = useState<string | null>(null);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [selectedVoice] = useState<string>("Kore");

  const speechCancelledRef = useRef(false);
  const speechTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const fullAudioScript = useMemo(() => {
    return buildTCFAudioScript(audioScript, questionNumber, questionText, options, isImageQuestion);
  }, [audioScript, questionNumber, questionText, options, isImageQuestion]);

  const parsedDialogue = useMemo(() => {
    return parseDialogueScript({
      documentText: audioScript,
      questionNumber,
      questionText,
      options,
      speakers,
      preferredVoice: selectedVoice,
      contextNote,
      audioType,
      isImageQuestion,
    });
  }, [audioScript, questionNumber, questionText, options, speakers, selectedVoice, contextNote, audioType, isImageQuestion]);

  const stopBrowserSpeech = () => {
    speechCancelledRef.current = true;
    if (speechTimeoutRef.current) {
      clearTimeout(speechTimeoutRef.current);
      speechTimeoutRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
  };

  // Role-aware Web Speech API fallback (distinct voices/pitch per role in dialogues & interviews)
  const speakWithChunkedSpeech = (parsed: ParsedDialogueScript) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      if (examMode) setHasPlayedInExam(true);
      if (onAudioEnded) onAudioEnded();
      return;
    }

    try {
      stopBrowserSpeech();
      speechCancelledRef.current = false;

      const splitIntoChunks = (rawText: string) =>
        rawText
          .replace(/([.?!])\s+/g, "$1|")
          .split("|")
          .map((c) => c.trim())
          .filter(Boolean);

      interface SpeechChunk {
        text: string;
        roleKey: string;
        pauseAfterMs: number;
      }

      const chunks: SpeechChunk[] = [];
      parsed.turns.forEach((turn, tIdx) => {
        const subChunks = splitIntoChunks(turn.text);
        const isCueTurn = Boolean(turn.isExaminer && /^Proposition\s+[A-D]\.?$/i.test(turn.text));
        const turnRoleKey = turn.isExaminer ? "examiner" : `role:${turn.roleIndex}`;
        subChunks.forEach((sc, cIdx) => {
          const isLastOfTurn = cIdx === subChunks.length - 1;
          const isLastTurn = tIdx === parsed.turns.length - 1;
          const pauseAfterMs = isLastOfTurn
            ? isCueTurn
              ? 140
              : turn.isExaminer
              ? 360
              : parsed.isImageActorSequence
              ? isLastTurn
                ? 120
                : 420
              : isLastTurn && parsed.examinerText
              ? 420
              : 200
            : 0;
          chunks.push({
            text: sc,
            roleKey: turnRoleKey,
            pauseAfterMs,
          });
        });
      });

      if (parsed.examinerText) {
        const examChunks = splitIntoChunks(parsed.examinerText);
        examChunks.forEach((ec) => {
          chunks.push({
            text: ec,
            roleKey: "examiner",
            pauseAfterMs: 0,
          });
        });
      }

      if (chunks.length === 0) {
        if (examMode) setHasPlayedInExam(true);
        if (onAudioEnded) onAudioEnded();
        return;
      }

      setIsPlaying(true);
      if (examMode) setHasPlayedInExam(true);
      if (onPlayStart) onPlayStart();

      let currentChunkIdx = 0;
      let voices = window.speechSynthesis.getVoices();
      let roleVoiceMap = pickBrowserVoicesForRoles(voices, parsed);

      const speakNextChunk = () => {
        if (speechCancelledRef.current) return;
        if (currentChunkIdx >= chunks.length) {
          setIsPlaying(false);
          if (onAudioEnded) onAudioEnded();
          return;
        }

        if (voices.length === 0) {
          const updated = window.speechSynthesis.getVoices();
          if (updated.length > 0) {
            voices = updated;
            roleVoiceMap = pickBrowserVoicesForRoles(voices, parsed);
          }
        }

        const item = chunks[currentChunkIdx];
        const profile = roleVoiceMap.get(item.roleKey) || roleVoiceMap.get("examiner");
        const utterance = new SpeechSynthesisUtterance(item.text);
        utterance.lang = profile?.voice?.lang || "fr-FR";
        utterance.rate = profile?.rate ?? 0.95;
        utterance.pitch = profile?.pitch ?? 1.0;
        if (profile?.voice) utterance.voice = profile.voice;

        const advance = () => {
          if (speechCancelledRef.current) return;
          currentChunkIdx++;
          if (item.pauseAfterMs > 0 && currentChunkIdx < chunks.length) {
            speechTimeoutRef.current = setTimeout(speakNextChunk, item.pauseAfterMs);
          } else {
            speakNextChunk();
          }
        };

        utterance.onend = advance;
        utterance.onerror = (e) => {
          console.warn("Chunk speech error:", e);
          advance();
        };

        window.speechSynthesis.speak(utterance);
      };

      speakNextChunk();
    } catch (err) {
      console.warn("Speech API failed:", err);
      setIsPlaying(false);
      if (examMode) setHasPlayedInExam(true);
      if (onAudioEnded) onAudioEnded();
    }
  };

  const [rawBase64Audio, setRawBase64Audio] = useState<string | null>(null);
  const [audioProgress, setAudioProgress] = useState<{ current: number; total: number } | null>(null);

  // Play audio data via Web Audio API (or HTMLAudio fallback)
  const startAudioPlayback = async (base64Audio: string) => {
    setIsLoadingAudio(false);
    setAudioError(null);

    await audioAutoplayManager.playAudioData(base64Audio, {
      onStart: (dur) => {
        setIsPlaying(true);
        setAutoplayBlocked(false);
        setAudioProgress({ current: 0, total: dur });
        if (examMode) setHasPlayedInExam(true);
        if (onAudioProgress) onAudioProgress(0, dur);
        if (onPlayStart) onPlayStart();
      },
      onProgress: (cur, dur) => {
        setAudioProgress({ current: cur, total: dur });
        if (onAudioProgress) onAudioProgress(cur, dur);
      },
      onEnded: () => {
        setIsPlaying(false);
        setAudioProgress(null);
        if (examMode) setHasPlayedInExam(true);
        if (onAudioProgress) onAudioProgress(0, 0);
        if (onAudioEnded) onAudioEnded();
      },
      onError: (err) => {
        console.warn("Audio playback error, falling back to speech synthesis:", err);
        setAutoplayBlocked(true);
        setAudioProgress(null);
        speakWithChunkedSpeech(parsedDialogue);
      },
    });
  };

  // Core Play Audio Execution with generous timeout and server caching
  const executePlay = async (forceInExam = false) => {
    if (examMode && hasPlayedInExam && !forceInExam) {
      return;
    }

    setAutoplayBlocked(false);

    // Play soft TCF attention chime
    try {
      await audioAutoplayManager.playTCFAttentionChime();
    } catch {
      // chime non-fatal
    }

    if (rawBase64Audio) {
      startAudioPlayback(rawBase64Audio);
      return;
    }

    try {
      setIsLoadingAudio(true);
      setAudioError(null);

      // Generous 22-second timeout for multi-speaker Gemini TTS generation & WAV stitching
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 22000);

      const response = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          text: fullAudioScript,
          documentText: audioScript,
          questionNumber,
          questionText,
          options,
          speakers,
          voice: selectedVoice,
          accent,
          backgroundAtmosphere,
          contextNote,
          audioType,
          isImageQuestion,
        }),
      });
      clearTimeout(timeoutId);

      if (!response.ok) throw new Error("TTS non disponible");
      const data = await response.json();
      if (!data.audio) throw new Error("Pas de flux audio reçu");

      setRawBase64Audio(data.audio);
      const mime = data.mimeType || "audio/wav";
      const finalUrl = `data:${mime};base64,${data.audio}`;
      setAudioUrl(finalUrl);

      startAudioPlayback(data.audio);
    } catch (err) {
      console.warn("Gemini TTS unavailable, using role-aware speech synthesis fallback:", err);
      setIsLoadingAudio(false);
      speakWithChunkedSpeech(parsedDialogue);
    }
  };

  const formatAudioTime = (sec: number) => {
    if (!sec || isNaN(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  // Trigger audio automatically when question mounts or changes
  useEffect(() => {
    setIsPlaying(false);
    setIsLoadingAudio(false);
    setHasPlayedInExam(false);
    setAudioError(null);
    setAutoplayBlocked(false);
    setRawBase64Audio(null);
    setAudioUrl(null);
    setAudioProgress(null);

    stopBrowserSpeech();
    audioAutoplayManager.stopAll();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.getVoices();
      } catch {
        // ignore
      }
    }

    let timer: ReturnType<typeof setTimeout> | undefined;
    if (autoPlay || examMode) {
      // Small 150ms delay for clean transition
      timer = setTimeout(() => {
        executePlay(true);
      }, 150);
    }

    return () => {
      if (timer) clearTimeout(timer);
      stopBrowserSpeech();
      audioAutoplayManager.stopAll();
    };
  }, [questionNumber, fullAudioScript]);

  const handleManualPlay = () => {
    if (examMode && isPlaying) {
      // Strict TCF Canada protocol: pause is completely forbidden once playback has started
      return;
    }
    audioAutoplayManager.prime();
    if (isPlaying) {
      stopBrowserSpeech();
      audioAutoplayManager.stopAll();
      setIsPlaying(false);
      return;
    }
    executePlay(true);
  };

  const isInterviewType =
    audioType === "interview_expert" ||
    /\b(interview|entrevue|entretien|débat)\b/i.test(contextNote || "");

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-5 text-gray-800 shadow-sm space-y-4 transition-all">
      {/* Context note */}
      {contextNote && (
        <div className="bg-blue-50/80 border-l-4 border-blue-600 p-3 rounded-r-xl text-xs sm:text-sm text-blue-950 flex items-start space-x-2">
          <Volume2 className="w-4 h-4 text-blue-700 mt-0.5 shrink-0" />
          <span className="font-semibold">{contextNote}</span>
        </div>
      )}

      {/* Prominent Banner if Browser Autoplay Policy required a user tap */}
      {autoplayBlocked && (
        <div
          onClick={handleManualPlay}
          className="bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-800 text-white p-4 rounded-2xl font-bold text-xs sm:text-sm flex items-center justify-between cursor-pointer shadow-lg animate-bounce transition active:scale-98"
        >
          <div className="flex items-center space-x-3">
            <span className="p-2 bg-white/20 rounded-xl">
              <Play className="w-5 h-5 fill-white" />
            </span>
            <div>
              <span className="block font-black text-sm">
                Question {questionNumber || 1} : Cliquez ici pour lancer l'écoute
              </span>
              <span className="text-xs text-blue-100 font-normal">
                Votre navigateur nécessite un clic pour autoriser la lecture sonore continue.
              </span>
            </div>
          </div>
          <span className="px-3.5 py-2 bg-white text-blue-900 rounded-xl text-xs font-black uppercase tracking-wider shrink-0 shadow-md">
            Lancer l'audio
          </span>
        </div>
      )}

      {/* Audio Playback Centerpiece */}
      <div className="bg-gradient-to-br from-slate-50 to-blue-50/40 p-5 rounded-2xl border border-gray-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3.5 w-full sm:w-auto">
          {/* Main Play / Loading Button */}
          <button
            type="button"
            onClick={handleManualPlay}
            disabled={(examMode && hasPlayedInExam && !isPlaying) || (examMode && isPlaying)}
            className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all shadow-md shrink-0 ${
              isPlaying
                ? examMode
                  ? "bg-gradient-to-br from-blue-700 to-indigo-900 text-white cursor-not-allowed ring-4 ring-blue-300 animate-pulse"
                  : "bg-amber-500 hover:bg-amber-600 text-white ring-4 ring-amber-200 active:scale-95"
                : isLoadingAudio
                ? "bg-blue-600 text-white opacity-80 cursor-wait"
                : examMode && hasPlayedInExam
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-gradient-to-r from-blue-700 to-indigo-800 hover:from-blue-800 hover:to-indigo-900 text-white ring-4 ring-blue-100 active:scale-95"
            }`}
            title={
              examMode && isPlaying
                ? "Lecture officielle en cours — pause interdite en examen réel"
                : isPlaying
                ? "Mettre en pause"
                : examMode && hasPlayedInExam
                ? "Écoute terminée (écoute unique)"
                : "Écouter l'enregistrement officiel"
            }
          >
            {isLoadingAudio ? (
              <Loader2 className="w-6 h-6 animate-spin text-white" />
            ) : isPlaying ? (
              examMode ? (
                <Volume2 className="w-6 h-6 animate-pulse" />
              ) : (
                <Pause className="w-6 h-6 fill-current" />
              )
            ) : (
              <Play className="w-6 h-6 fill-current ml-0.5" />
            )}
          </button>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="px-2 py-0.5 bg-blue-100 text-blue-900 rounded font-bold text-[10px] uppercase tracking-wider">
                Voix Officielle TCF
              </span>
              {parsedDialogue.isDialogue && (
                <span className="px-2 py-0.5 bg-indigo-100 text-indigo-900 rounded font-bold text-[10px] flex items-center space-x-1">
                  <Users className="w-3 h-3" />
                  <span>
                    {isInterviewType ? "Interview" : "Dialogue"} • {parsedDialogue.speakerCount} voix distinctes
                  </span>
                </span>
              )}
              {examMode && (
                <span className="px-2 py-0.5 bg-rose-100 text-rose-800 rounded font-bold text-[10px] flex items-center space-x-1">
                  <span>🔒</span>
                  <span>Écoute Unique • Pause Interdite</span>
                </span>
              )}
            </div>

            <div className="text-sm font-black text-gray-900 mt-0.5 truncate">
              {isLoadingAudio
                ? parsedDialogue.isDialogue
                  ? "Préparation des voix studio du dialogue..."
                  : "Chargement de la voix studio TCF..."
                : isPlaying
                ? examMode
                  ? "Lecture officielle en cours (pause interdite)..."
                  : "Écoute en cours : document, question et choix..."
                : examMode && hasPlayedInExam
                ? "Écoute terminée - Choisissez votre réponse"
                : "Prêt pour l'écoute officielle"}
            </div>

            <div className="text-xs text-gray-500 flex items-center space-x-2 mt-0.5">
              <span>
                {parsedDialogue.isDialogue || parsedDialogue.isImageActorSequence
                  ? `Voix distinctes : ${parsedDialogue.speakers.map((s) => s.name).join(" & ")}${
                      parsedDialogue.examinerText || parsedDialogue.isImageActorSequence ? " + Examinateur" : ""
                    }`
                  : "Voix française certifiée (CCI Paris / TCF Canada)"}
              </span>
            </div>

            {/* Real-time Synchronized Audio Progress Bar */}
            {isPlaying && audioProgress && audioProgress.total > 0 && (
              <div className="mt-2.5 space-y-1 w-full max-w-sm animate-in fade-in duration-150">
                <div className="flex items-center justify-between text-[11px] font-mono font-bold text-blue-900">
                  <span className="flex items-center space-x-1.5">
                    <span className="w-2 h-2 rounded-full bg-blue-600 animate-ping inline-block" />
                    <span>{formatAudioTime(audioProgress.current)}</span>
                  </span>
                  <span className="text-gray-500 font-medium">
                    {formatAudioTime(audioProgress.total)}
                  </span>
                </div>
                <div className="w-full bg-blue-100 h-2 rounded-full overflow-hidden border border-blue-200">
                  <div
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 h-full transition-all duration-100 ease-linear rounded-full"
                    style={{
                      width: `${Math.min(100, Math.max(0, (audioProgress.current / audioProgress.total) * 100))}%`,
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Visual Audio Waveform Animation while playing */}
        <div className="flex items-center space-x-1.5 px-3 py-2 bg-white rounded-xl border border-gray-200 shadow-2xs">
          {[40, 75, 55, 95, 60, 85, 45, 90, 70, 50, 80, 65].map((height, i) => (
            <div
              key={i}
              className={`w-1 rounded-full transition-all duration-200 ${
                isPlaying
                  ? "bg-gradient-to-t from-blue-600 to-indigo-600 animate-pulse"
                  : "bg-gray-300"
              }`}
              style={{
                height: isPlaying ? `${height}%` : "30%",
                animationDelay: `${i * 75}ms`,
                minHeight: "6px",
                maxHeight: "26px",
              }}
            />
          ))}
        </div>
      </div>

      {/* Transcript accordion for Training Mode (strictly hidden in examMode) */}
      {!examMode && (
        <div className="pt-1">
          <button
            type="button"
            onClick={() => setShowTranscript(!showTranscript)}
            className="text-xs text-blue-700 hover:text-blue-900 font-bold flex items-center space-x-1 transition"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{showTranscript ? "Masquer la transcription" : "Afficher la transcription écrite"}</span>
          </button>

          {showTranscript && (
            <div className="mt-2.5 p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 whitespace-pre-line leading-relaxed font-mono">
              {isImageQuestion && options && options.length > 0
                ? `${audioScript}\n\n${questionText ? questionText + "\n" : ""}${options
                    .map((o) =>
                      o.speakerRole
                        ? `${o.id} (${o.speakerRole}) : « ${o.text} »`
                        : `${o.id} : ${o.text}`
                    )
                    .join("\n")}`
                : audioScript}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
