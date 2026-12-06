/**
 * Audio Autoplay & Speech Engine for TCF Canada Real Exam Mode
 * Ensures 100% reliable continuous auto-play across all 39 questions,
 * overcoming browser autoplay restrictions via pre-flight priming.
 */

class AudioAutoplayManager {
  private audioCtx: AudioContext | null = null;
  private sharedAudioElement: HTMLAudioElement | null = null;
  private currentBufferSource: AudioBufferSourceNode | null = null;
  private progressTimer: any = null;
  private isPrimed: boolean = false;

  /**
   * Must be called synchronously during a user gesture (e.g., click on "Commencer l'épreuve")
   */
  public prime(): void {
    if (typeof window === "undefined") return;

    try {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtxClass && (!this.audioCtx || this.audioCtx.state === "closed")) {
        this.audioCtx = new AudioCtxClass();
      }

      if (this.audioCtx && this.audioCtx.state === "suspended") {
        this.audioCtx.resume().catch(() => {});
      }

      // Play an imperceptible 10ms silent oscillator to bless audio privileges in DOM
      if (this.audioCtx) {
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        gain.gain.setValueAtTime(0.0001, this.audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.00001, this.audioCtx.currentTime + 0.05);
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start();
        osc.stop(this.audioCtx.currentTime + 0.05);
      }

      // Prime shared audio element
      if (!this.sharedAudioElement) {
        this.sharedAudioElement = new Audio();
        // Silent 1-pixel wav
        this.sharedAudioElement.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
        this.sharedAudioElement.volume = 1.0;
        this.sharedAudioElement.play().catch(() => {});
      }

      // Prime SpeechSynthesis
      if ("speechSynthesis" in window) {
        window.speechSynthesis.getVoices();
        const dummyUtterance = new SpeechSynthesisUtterance("");
        dummyUtterance.volume = 0;
        window.speechSynthesis.speak(dummyUtterance);
        window.speechSynthesis.cancel();
      }

      this.isPrimed = true;
    } catch (e) {
      console.warn("Audio priming handled:", e);
    }
  }

  /**
   * Plays the official TCF double attention chime (880Hz / 1174Hz)
   */
  public playTCFAttentionChime(): Promise<void> {
    return new Promise((resolve) => {
      try {
        const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
        if (!AudioCtxClass) {
          resolve();
          return;
        }

        if (!this.audioCtx || this.audioCtx.state === "closed") {
          this.audioCtx = new AudioCtxClass();
        }

        if (this.audioCtx.state === "suspended") {
          this.audioCtx.resume().catch(() => {});
        }

        const ctx = this.audioCtx;
        const now = ctx.currentTime;

        const osc1 = ctx.createOscillator();
        const gain1 = ctx.createGain();
        osc1.type = "sine";
        osc1.frequency.setValueAtTime(880, now);
        gain1.gain.setValueAtTime(0.18, now);
        gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        osc1.connect(gain1);
        gain1.connect(ctx.destination);

        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.type = "sine";
        osc2.frequency.setValueAtTime(1174.66, now + 0.16);
        gain2.gain.setValueAtTime(0.22, now + 0.16);
        gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
        osc2.connect(gain2);
        gain2.connect(ctx.destination);

        osc1.start(now);
        osc1.stop(now + 0.35);

        osc2.start(now + 0.16);
        osc2.stop(now + 0.65);

        setTimeout(() => {
          resolve();
        }, 550);
      } catch {
        resolve();
      }
    });
  }

  /**
   * Plays binary WAV data using primed Web Audio API (immune to autoplay restrictions)
   * with real-time synchronized playback progress reporting and automatic fallback to HTMLAudioElement.
   */
  public async playAudioData(
    base64Wav: string,
    callbacks: {
      onStart?: (duration: number) => void;
      onProgress?: (currentTime: number, duration: number) => void;
      onEnded?: () => void;
      onError?: (err: any) => void;
    } = {}
  ): Promise<void> {
    this.stopAll();

    try {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtxClass && (!this.audioCtx || this.audioCtx.state === "closed")) {
        this.audioCtx = new AudioCtxClass();
      }

      if (this.audioCtx && this.audioCtx.state === "suspended") {
        await this.audioCtx.resume();
      }

      if (this.audioCtx && this.audioCtx.state !== "closed") {
        const binaryString = window.atob(base64Wav);
        const len = binaryString.length;
        const bytes = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }

        const audioBuffer = await this.audioCtx.decodeAudioData(bytes.buffer.slice(0));
        const duration = audioBuffer.duration;
        const startTime = this.audioCtx.currentTime;

        const source = this.audioCtx.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(this.audioCtx.destination);
        this.currentBufferSource = source;

        callbacks.onStart?.(duration);
        callbacks.onProgress?.(0, duration);

        if (this.progressTimer) {
          clearInterval(this.progressTimer);
        }

        this.progressTimer = setInterval(() => {
          if (!this.audioCtx || !this.currentBufferSource) {
            if (this.progressTimer) {
              clearInterval(this.progressTimer);
              this.progressTimer = null;
            }
            return;
          }
          const elapsed = Math.min(duration, Math.max(0, this.audioCtx.currentTime - startTime));
          callbacks.onProgress?.(elapsed, duration);
        }, 80);

        source.onended = () => {
          if (this.progressTimer) {
            clearInterval(this.progressTimer);
            this.progressTimer = null;
          }
          if (this.currentBufferSource === source) {
            this.currentBufferSource = null;
          }
          callbacks.onProgress?.(duration, duration);
          callbacks.onEnded?.();
        };

        source.start(0);
        return;
      }
    } catch (decodeErr) {
      console.warn("Web Audio decode error, falling back to HTMLAudioElement:", decodeErr);
    }

    // HTMLAudioElement fallback
    try {
      const audio = this.getAudioElement();
      audio.pause();
      audio.src = `data:audio/wav;base64,${base64Wav}`;

      audio.onloadedmetadata = () => {
        callbacks.onStart?.(audio.duration || 1);
      };
      audio.ontimeupdate = () => {
        callbacks.onProgress?.(audio.currentTime, audio.duration || 1);
      };
      audio.onplay = () => callbacks.onStart?.(audio.duration || 1);
      audio.onended = () => {
        callbacks.onProgress?.(audio.duration || 1, audio.duration || 1);
        callbacks.onEnded?.();
      };
      audio.onerror = (e) => callbacks.onError?.(e);

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => callbacks.onError?.(err));
      }
    } catch (err) {
      callbacks.onError?.(err);
    }
  }

  /**
   * Gets or initializes the persistent HTMLAudioElement
   */
  public getAudioElement(): HTMLAudioElement {
    if (!this.sharedAudioElement) {
      this.sharedAudioElement = new Audio();
    }
    return this.sharedAudioElement;
  }

  /**
   * Cancels any ongoing audio playback and speech synthesis
   */
  public stopAll(): void {
    if (this.progressTimer) {
      clearInterval(this.progressTimer);
      this.progressTimer = null;
    }

    if (this.currentBufferSource) {
      try {
        this.currentBufferSource.stop();
        this.currentBufferSource.disconnect();
      } catch (e) {
        // ignore
      }
      this.currentBufferSource = null;
    }

    if (this.sharedAudioElement) {
      try {
        this.sharedAudioElement.pause();
        this.sharedAudioElement.currentTime = 0;
      } catch (e) {
        // ignore
      }
    }

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {
        // ignore
      }
    }
  }

  /**
   * Speaks text using the best available French voice
   */
  public speakText(
    text: string,
    options: {
      onStart?: () => void;
      onEnd?: () => void;
      onError?: (err: any) => void;
    } = {}
  ): void {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      if (options.onError) options.onError(new Error("Synthèse vocale indisponible"));
      return;
    }

    try {
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "fr-FR";
      utterance.rate = 0.95;
      utterance.pitch = 1.0;

      const voices = window.speechSynthesis.getVoices();
      const bestVoice = voices.find(
        (v) =>
          (v.name.includes("Google") || v.name.includes("Natural") || v.name.includes("Amélie") || v.name.includes("Thomas")) &&
          (v.lang.startsWith("fr") || v.lang.includes("FR") || v.lang.includes("CA"))
      ) || voices.find(
        (v) => v.lang.startsWith("fr") || v.lang.includes("FR") || v.lang.includes("CA")
      ) || voices[0];

      if (bestVoice) {
        utterance.voice = bestVoice;
      }

      utterance.onstart = () => {
        if (options.onStart) options.onStart();
      };

      utterance.onend = () => {
        if (options.onEnd) options.onEnd();
      };

      utterance.onerror = (e) => {
        if (options.onError) options.onError(e);
      };

      window.speechSynthesis.speak(utterance);
    } catch (err) {
      if (options.onError) options.onError(err);
    }
  }
}

export const audioAutoplayManager = new AudioAutoplayManager();
