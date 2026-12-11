let audioCtx: AudioContext | null = null;
let currentVoice: HTMLAudioElement | null = null;
let activeAnalyser: AnalyserNode | null = null;
let clipTimer: number | null = null;

const SHORT_CLIPS = {
  sekai: {
    src: "/audio/sekai-voice.mp3",
    start: 0.0,
    duration: 1.25,
  },
  henshin: {
    src: "/audio/henshin-voice.mp3",
    start: 1.0,
    duration: 2.0,
  },
} as const;

const FULL_CLIPS = {
  sekai: "/audio/sekai-voice.mp3",
  henshin: "/audio/henshin-voice.mp3",
} as const;

function notifyVoiceState(playing: boolean) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("minoway-voice-state", { detail: { playing } })
    );
  }
}

function getContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (localStorage.getItem("minoway-sfx-muted") === "1") return null;

  const AudioContextClass =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextClass) return null;

  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function getVoiceFrequencyData(target: Uint8Array<ArrayBuffer>): boolean {
  if (!activeAnalyser || !currentVoice || currentVoice.paused) {
    return false;
  }
  activeAnalyser.getByteFrequencyData(target);
  return true;
}

export function stopCurrentVoice() {
  if (clipTimer !== null) {
    window.clearInterval(clipTimer);
    clipTimer = null;
  }
  activeAnalyser = null;
  if (currentVoice) {
    currentVoice.pause();
    currentVoice.currentTime = 0;
    currentVoice = null;
  }
  notifyVoiceState(false);
}

export function isSfxMuted(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem("minoway-sfx-muted") === "1";
}

export function setSfxMuted(muted: boolean) {
  if (typeof window === "undefined") return;
  localStorage.setItem("minoway-sfx-muted", muted ? "1" : "0");
  if (muted) {
    stopCurrentVoice();
  }
  window.dispatchEvent(new CustomEvent("minoway-sfx-change", { detail: muted }));
}

export function toggleSfxMute(): boolean {
  const next = !isSfxMuted();
  setSfxMuted(next);
  if (!next) {
    playTick();
  }
  return next;
}

export function playTick() {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "triangle";
  osc.frequency.setValueAtTime(1150, now);
  osc.frequency.exponentialRampToValueAtTime(420, now + 0.025);

  gain.gain.setValueAtTime(0.045, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.028);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.03);
}

export function playPaletteOpen() {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(520, now);
  osc.frequency.exponentialRampToValueAtTime(880, now + 0.09);

  gain.gain.setValueAtTime(0.05, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.12);
}

export function playSuccessChime() {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const notes = [523.25, 659.25, 783.99, 1046.5];

  notes.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = now + idx * 0.07;

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(0.065, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.36);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + 0.38);
  });
}

function playSynthSekai() {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const notes = [659.25, 987.77, 1318.51];

  notes.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = now + idx * 0.065;

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(0.055, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.48);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + 0.5);
  });
}

function playSynthHenshin() {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  const sweep = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const sweepGain = ctx.createGain();

  sweep.type = "sawtooth";
  sweep.frequency.setValueAtTime(110, now);
  sweep.frequency.exponentialRampToValueAtTime(640, now + 0.24);

  filter.type = "lowpass";
  filter.frequency.setValueAtTime(900, now);
  filter.frequency.exponentialRampToValueAtTime(2800, now + 0.24);

  sweepGain.gain.setValueAtTime(0.06, now);
  sweepGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);

  sweep.connect(filter);
  filter.connect(sweepGain);
  sweepGain.connect(ctx.destination);

  sweep.start(now);
  sweep.stop(now + 0.29);

  const punch = ctx.createOscillator();
  const punchGain = ctx.createGain();
  const lockTime = now + 0.23;

  punch.type = "square";
  punch.frequency.setValueAtTime(220, lockTime);
  punch.frequency.exponentialRampToValueAtTime(65, lockTime + 0.16);

  punchGain.gain.setValueAtTime(0.075, lockTime);
  punchGain.gain.exponentialRampToValueAtTime(0.0001, lockTime + 0.18);

  punch.connect(punchGain);
  punchGain.connect(ctx.destination);

  punch.start(lockTime);
  punch.stop(lockTime + 0.19);
}

function playVoiceAudio(
  options: { src: string; start?: number; duration?: number },
  fallback: () => void
): boolean {
  if (typeof window === "undefined") return false;
  if (localStorage.getItem("minoway-sfx-muted") === "1") return false;

  stopCurrentVoice();

  const baseVolume = 0.85;
  const fadeWindow = 0.18;
  const audio = new Audio(options.src);
  audio.crossOrigin = "anonymous";
  audio.preload = "auto";
  audio.volume = baseVolume;
  currentVoice = audio;

  // Sambungkan ke Web Audio AnalyserNode untuk visualizer spektrum
  const ctx = getContext();
  if (ctx) {
    try {
      const source = ctx.createMediaElementSource(audio);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.78;
      source.connect(analyser);
      analyser.connect(ctx.destination);
      activeAnalyser = analyser;
    } catch {
      activeAnalyser = null;
    }
  }

  audio.onended = () => {
    if (currentVoice === audio) {
      stopCurrentVoice();
    }
  };

  const startPlayback = () => {
    if (currentVoice !== audio) return;
    audio.currentTime = options.start ?? 0;

    audio
      .play()
      .then(() => {
        if (currentVoice !== audio) return;
        notifyVoiceState(true);

        if (typeof options.duration === "number") {
          const duration = options.duration;
          const startedAt = performance.now();
          clipTimer = window.setInterval(() => {
            if (currentVoice !== audio) {
              if (clipTimer !== null) {
                window.clearInterval(clipTimer);
                clipTimer = null;
              }
              return;
            }

            const elapsed = (performance.now() - startedAt) / 1000;
            const remaining = duration - elapsed;

            if (remaining <= 0) {
              stopCurrentVoice();
            } else if (remaining < fadeWindow) {
              audio.volume = Math.max(0, baseVolume * (remaining / fadeWindow));
            }
          }, 20);
        }
      })
      .catch(() => {
        if (currentVoice === audio) {
          stopCurrentVoice();
        }
        fallback();
      });
  };

  if (audio.readyState >= 1) {
    startPlayback();
  } else {
    audio.addEventListener("loadedmetadata", startPlayback, { once: true });
  }

  return true;
}

export function playSekaiChime() {
  playVoiceAudio(SHORT_CLIPS.sekai, playSynthSekai);
}

export function playHenshinEngage() {
  playVoiceAudio(SHORT_CLIPS.henshin, playSynthHenshin);
}

export function toggleCharacterVoice(mode: "sekai" | "henshin"): boolean {
  if (typeof window === "undefined") return false;
  if (localStorage.getItem("minoway-sfx-muted") === "1") return false;

  if (currentVoice && !currentVoice.paused) {
    stopCurrentVoice();
    return false;
  }

  const src = FULL_CLIPS[mode];
  const fallback = mode === "henshin" ? playSynthHenshin : playSynthSekai;
  return playVoiceAudio({ src }, fallback);
}