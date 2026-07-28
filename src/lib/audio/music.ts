import * as Tone from "tone";
import type { SoundtrackId } from "@/game/types";
import { loadAudioSettings, saveAudioSettings, type AudioSettings } from "@/lib/audio/settings";

type TrackDef = {
  bpm: number;
  root: string;
  scale: string[];
  bassWave: OscillatorType;
  leadWave: OscillatorType;
  swing: number;
  delayTime: string;
  delayFeedback: number;
};

const TRACKS: Record<SoundtrackId, TrackDef> = {
  "8-bit-classic": {
    bpm: 140,
    root: "C3",
    scale: ["C", "D", "E", "G", "A"],
    bassWave: "square",
    leadWave: "square",
    swing: 0,
    delayTime: "8n",
    delayFeedback: 0.3,
  },
  synthwave: {
    bpm: 118,
    root: "A2",
    scale: ["A", "C", "D", "E", "G"],
    bassWave: "sawtooth",
    leadWave: "triangle",
    swing: 0.1,
    delayTime: "4n.",
    delayFeedback: 0.4,
  },
  breakbeat: {
    bpm: 165,
    root: "G2",
    scale: ["G", "A", "Bb", "D", "E"],
    bassWave: "sawtooth",
    leadWave: "square",
    swing: 0.05,
    delayTime: "16n",
    delayFeedback: 0.25,
  },
  "lo-fi-arcade": {
    bpm: 84,
    root: "B2",
    scale: ["B", "C", "D", "E", "F", "G", "A"],
    bassWave: "triangle",
    leadWave: "sine",
    swing: 0.22,
    delayTime: "4n",
    delayFeedback: 0.45,
  },
  "drum-bass": {
    bpm: 174,
    root: "F2",
    scale: ["F", "Ab", "Bb", "B", "C", "Eb"],
    bassWave: "sawtooth",
    leadWave: "sawtooth",
    swing: 0,
    delayTime: "8n.",
    delayFeedback: 0.2,
  },
  "cyber-ambient": {
    bpm: 96,
    root: "E2",
    scale: ["E", "F", "G", "B", "C"],
    bassWave: "sine",
    leadWave: "triangle",
    swing: 0.15,
    delayTime: "2n",
    delayFeedback: 0.55,
  },
};

let settings: AudioSettings = { musicVolume: 0.7, sfxVolume: 0.9, muted: false };
let initialized = false;
let currentTrack: SoundtrackId | null = null;
let currentIntensity = 0;
let playing = false;
let previewTimeout: ReturnType<typeof setTimeout> | null = null;

let masterVol: Tone.Volume | null = null;
let layerAGain: Tone.Gain | null = null;
let layerBGain: Tone.Gain | null = null;
let layerCGain: Tone.Gain | null = null;

let bassSynth: Tone.MonoSynth | null = null;
let kickSynth: Tone.MembraneSynth | null = null;
let hatSynth: Tone.NoiseSynth | null = null;
let leadSynth: Tone.Synth | null = null;
let delay: Tone.FeedbackDelay | null = null;
let reverb: Tone.Reverb | null = null;

let bassLoop: Tone.Loop | null = null;
let drumLoop: Tone.Loop | null = null;
let leadLoop: Tone.Loop | null = null;
let fillLoop: Tone.Loop | null = null;

let barCount = 0;

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function chance(p: number): boolean {
  return Math.random() < p;
}

function noteFromScale(track: TrackDef, octaveOffset: number): string {
  const degree = pick(track.scale);
  const rootNote = track.root.replace(/\d/, "");
  const rootOct = parseInt(track.root.replace(/\D/g, "")) + octaveOffset;
  return `${degree === rootNote ? rootNote : degree}${rootOct}`;
}

export function initMusic(): void {
  if (initialized) return;
  settings = loadAudioSettings();
  initialized = true;
}

function effectiveVolume(): number {
  if (settings.muted) return -Infinity;
  return Tone.gainToDb(settings.musicVolume);
}

function disposeNodes(): void {
  bassLoop?.dispose();
  drumLoop?.dispose();
  leadLoop?.dispose();
  fillLoop?.dispose();
  bassSynth?.dispose();
  kickSynth?.dispose();
  hatSynth?.dispose();
  leadSynth?.dispose();
  delay?.dispose();
  reverb?.dispose();
  layerAGain?.dispose();
  layerBGain?.dispose();
  layerCGain?.dispose();
  masterVol?.dispose();

  bassLoop = drumLoop = leadLoop = fillLoop = null;
  bassSynth = kickSynth = hatSynth = leadSynth = null;
  delay = reverb = null;
  layerAGain = layerBGain = layerCGain = null;
  masterVol = null;
}

export function startMusic(trackId: SoundtrackId): void {
  initMusic();
  stopMusic();

  currentTrack = trackId;
  playing = true;
  barCount = 0;

  const track = TRACKS[trackId];
  Tone.getTransport().bpm.value = track.bpm;
  Tone.getTransport().swing = track.swing;
  Tone.getTransport().swingSubdivision = "8n";

  masterVol = new Tone.Volume(effectiveVolume()).toDestination();

  layerAGain = new Tone.Gain(1).connect(masterVol);
  layerBGain = new Tone.Gain(currentIntensity >= 1 ? 0.7 : 0).connect(masterVol);
  layerCGain = new Tone.Gain(currentIntensity >= 2 ? 0.5 : 0).connect(masterVol);

  reverb = new Tone.Reverb({ decay: 2.5, wet: 0.2 }).connect(masterVol);
  delay = new Tone.FeedbackDelay(track.delayTime, track.delayFeedback).connect(reverb);

  bassSynth = new Tone.MonoSynth({
    oscillator: { type: track.bassWave },
    filter: { Q: 2, rolloff: -12 },
    envelope: { attack: 0.02, decay: 0.2, sustain: 0.4, release: 0.3 },
    filterEnvelope: { attack: 0.04, decay: 0.15, sustain: 0.5, release: 0.3, baseFrequency: 200, octaves: 3 },
  }).connect(layerAGain);

  kickSynth = new Tone.MembraneSynth({
    pitchDecay: 0.05,
    octaves: 6,
    envelope: { attack: 0.001, decay: 0.2, sustain: 0, release: 0.1 },
  }).connect(layerBGain);

  hatSynth = new Tone.NoiseSynth({
    noise: { type: "white" },
    envelope: { attack: 0.001, decay: 0.04, sustain: 0, release: 0.02 },
  }).connect(layerBGain);

  leadSynth = new Tone.Synth({
    oscillator: { type: track.leadWave },
    envelope: { attack: 0.01, decay: 0.2, sustain: 0.2, release: 0.4 },
  }).connect(delay);
  delay.connect(layerCGain);

  bassLoop = new Tone.Loop((time) => {
    if (!bassSynth) return;
    barCount++;
    const note = noteFromScale(track, 0);
    const dur = chance(0.3) ? "2n" : "4n";
    bassSynth.triggerAttackRelease(note, dur, time);

    if (chance(0.25)) {
      const ghost = noteFromScale(track, 0);
      bassSynth.triggerAttackRelease(ghost, "8n", time + Tone.Time("8n").toSeconds());
    }
  }, "2n").start(0);

  drumLoop = new Tone.Loop((time) => {
    if (currentIntensity < 1) return;

    if (chance(0.85)) {
      kickSynth?.triggerAttackRelease("C1", "8n", time);
    }

    if (currentIntensity >= 2 && chance(0.7)) {
      hatSynth?.triggerAttackRelease("32n", time + Tone.Time("8n").toSeconds());
    }

    if (currentIntensity >= 3 && chance(0.5)) {
      hatSynth?.triggerAttackRelease("32n", time + Tone.Time("16n").toSeconds());
    }

    if (currentIntensity >= 2 && barCount % 4 === 3 && chance(0.6)) {
      kickSynth?.triggerAttackRelease("C1", "16n", time + Tone.Time("8n.").toSeconds());
    }
  }, "4n").start(0);

  leadLoop = new Tone.Loop((time) => {
    if (currentIntensity < 2 || !leadSynth) return;
    if (!chance(0.55)) return;

    const octOffset = chance(0.2) ? 2 : 1;
    const note = noteFromScale(track, octOffset);
    const dur = pick(["8n", "8n", "4n", "16n"]);
    leadSynth.triggerAttackRelease(note, dur, time);
  }, "4n").start("8n");

  fillLoop = new Tone.Loop((time) => {
    if (currentIntensity < 3 || !leadSynth) return;
    if (!chance(0.4)) return;

    const note = noteFromScale(track, 2);
    leadSynth.triggerAttackRelease(note, "16n", time);

    if (chance(0.3)) {
      const note2 = noteFromScale(track, 1);
      leadSynth.triggerAttackRelease(note2, "16n", time + Tone.Time("16n").toSeconds());
    }
  }, "2n").start("4n");

  Tone.getTransport().start();
}

export function stopMusic(): void {
  if (previewTimeout) {
    clearTimeout(previewTimeout);
    previewTimeout = null;
  }
  Tone.getTransport().stop();
  Tone.getTransport().cancel();
  disposeNodes();
  playing = false;
  currentTrack = null;
  currentIntensity = 0;
  barCount = 0;
}

export function setMusicIntensity(level: number, danger: boolean): void {
  let intensity: number;
  if (level <= 3) intensity = 0;
  else if (level <= 7) intensity = 1;
  else if (level <= 12) intensity = 2;
  else intensity = 3;

  if (danger) intensity = Math.min(3, intensity + 1);
  if (intensity === currentIntensity) return;
  currentIntensity = intensity;

  const now = Tone.now();
  if (layerBGain) {
    const target = intensity >= 1 ? Math.min(1, 0.5 + intensity * 0.15) : 0;
    layerBGain.gain.cancelScheduledValues(now);
    layerBGain.gain.setValueAtTime(layerBGain.gain.value, now);
    layerBGain.gain.linearRampToValueAtTime(target, now + 1.5);
  }
  if (layerCGain) {
    const target = intensity >= 2 ? Math.min(0.8, 0.3 + (intensity - 1) * 0.2) : 0;
    layerCGain.gain.cancelScheduledValues(now);
    layerCGain.gain.setValueAtTime(layerCGain.gain.value, now);
    layerCGain.gain.linearRampToValueAtTime(target, now + 1.5);
  }
}

export function setMusicVolume(vol: number): void {
  settings.musicVolume = vol;
  saveAudioSettings(settings);
  if (masterVol) {
    masterVol.volume.value = effectiveVolume();
  }
}

export function setMusicMuted(muted: boolean): void {
  settings.muted = muted;
  saveAudioSettings(settings);
  if (masterVol) {
    masterVol.volume.value = effectiveVolume();
  }
}

export function isMusicPlaying(): boolean {
  return playing;
}

export function getCurrentTrack(): SoundtrackId | null {
  return currentTrack;
}

export function previewTrack(trackId: SoundtrackId): void {
  initMusic();
  const wasPlaying = playing;
  const prevTrack = currentTrack;
  const prevIntensity = currentIntensity;

  stopMusic();
  currentIntensity = 2;
  startMusic(trackId);

  previewTimeout = setTimeout(() => {
    if (currentTrack === trackId && playing) {
      stopMusic();
      if (wasPlaying && prevTrack) {
        currentIntensity = prevIntensity;
        startMusic(prevTrack);
      }
    }
    previewTimeout = null;
  }, 5000);
}

export function stopPreview(): void {
  if (previewTimeout) {
    clearTimeout(previewTimeout);
    previewTimeout = null;
  }
  stopMusic();
}
