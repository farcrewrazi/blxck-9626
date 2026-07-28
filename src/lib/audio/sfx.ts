import { loadAudioSettings, saveAudioSettings, type AudioSettings } from "@/lib/audio/settings";

type SfxName =
  | "move"
  | "rotate"
  | "land"
  | "softDrop"
  | "hardDrop"
  | "lineClear"
  | "quadClear"
  | "combo"
  | "levelUp"
  | "gameOver"
  | "buttonClick"
  | "buttonHover";

let ctx: AudioContext | null = null;
let settings: AudioSettings = { musicVolume: 0.7, sfxVolume: 0.9, muted: false };
let initialized = false;

function getCtx(): AudioContext {
  if (!ctx) {
    ctx = new AudioContext();
  }
  if (ctx.state === "suspended") {
    ctx.resume();
  }
  return ctx;
}

export function initAudio(): void {
  if (initialized) return;
  settings = loadAudioSettings();
  initialized = true;
}

export function getAudioSettings(): AudioSettings {
  return { ...settings };
}

export function updateAudioSettings(patch: Partial<AudioSettings>): void {
  settings = { ...settings, ...patch };
  saveAudioSettings(settings);
}

function effectiveSfxVolume(): number {
  if (settings.muted) return 0;
  return settings.sfxVolume;
}

function osc(
  freq: number,
  type: OscillatorType,
  duration: number,
  vol: number,
  startDelay = 0,
  freqEnd?: number
): void {
  const v = vol * effectiveSfxVolume();
  if (v <= 0) return;
  const ac = getCtx();
  const t = ac.currentTime + startDelay;
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (freqEnd !== undefined) {
    o.frequency.exponentialRampToValueAtTime(Math.max(freqEnd, 1), t + duration);
  }
  g.gain.setValueAtTime(v, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + duration);
  o.connect(g);
  g.connect(ac.destination);
  o.start(t);
  o.stop(t + duration + 0.01);
}

function noise(duration: number, vol: number, startDelay = 0): void {
  const v = vol * effectiveSfxVolume();
  if (v <= 0) return;
  const ac = getCtx();
  const t = ac.currentTime + startDelay;
  const bufferSize = Math.floor(ac.sampleRate * duration);
  const buffer = ac.createBuffer(1, bufferSize, ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
  }
  const src = ac.createBufferSource();
  src.buffer = buffer;
  const g = ac.createGain();
  g.gain.setValueAtTime(v, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + duration);
  const filter = ac.createBiquadFilter();
  filter.type = "highpass";
  filter.frequency.value = 800;
  src.connect(filter);
  filter.connect(g);
  g.connect(ac.destination);
  src.start(t);
}

const SFX: Record<SfxName, () => void> = {
  move() {
    osc(220, "square", 0.04, 0.12);
  },
  rotate() {
    osc(330, "square", 0.05, 0.14);
    osc(440, "square", 0.04, 0.1, 0.03);
  },
  land() {
    osc(120, "triangle", 0.08, 0.2);
    noise(0.04, 0.08);
  },
  softDrop() {
    osc(180, "triangle", 0.05, 0.1);
  },
  hardDrop() {
    osc(80, "sawtooth", 0.12, 0.3);
    noise(0.08, 0.15);
    osc(60, "square", 0.15, 0.2, 0.02);
  },
  lineClear() {
    osc(523, "square", 0.08, 0.2);
    osc(659, "square", 0.08, 0.2, 0.06);
    osc(784, "square", 0.12, 0.22, 0.12);
  },
  quadClear() {
    osc(523, "sawtooth", 0.1, 0.25);
    osc(659, "sawtooth", 0.1, 0.25, 0.05);
    osc(784, "sawtooth", 0.1, 0.25, 0.1);
    osc(1047, "sawtooth", 0.2, 0.3, 0.15);
    noise(0.15, 0.12, 0.1);
    osc(60, "square", 0.25, 0.3, 0.05);
  },
  combo() {
    osc(440, "square", 0.06, 0.15);
    osc(554, "square", 0.06, 0.15, 0.05);
    osc(659, "square", 0.1, 0.18, 0.1);
  },
  levelUp() {
    osc(392, "square", 0.1, 0.2);
    osc(523, "square", 0.1, 0.2, 0.08);
    osc(659, "square", 0.1, 0.2, 0.16);
    osc(784, "square", 0.2, 0.25, 0.24);
  },
  gameOver() {
    osc(392, "sawtooth", 0.2, 0.2);
    osc(330, "sawtooth", 0.2, 0.2, 0.18);
    osc(262, "sawtooth", 0.3, 0.22, 0.36);
    osc(196, "sawtooth", 0.5, 0.25, 0.54);
  },
  buttonClick() {
    osc(600, "square", 0.04, 0.12);
    osc(800, "square", 0.03, 0.08, 0.02);
  },
  buttonHover() {
    osc(500, "sine", 0.03, 0.05);
  },
};

export function playSfx(name: SfxName): void {
  if (!initialized) initAudio();
  SFX[name]();
}

export type { SfxName };
