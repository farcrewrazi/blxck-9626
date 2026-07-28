import * as Tone from "tone";
import type { SoundtrackId } from "@/game/types";
import { getSettings, patchSettings } from "@/lib/audio/settings";
import {
  TRACKS,
  STEPS_PER_BAR,
  effectiveTier,
  type IntensityTier,
  type MelodyEvent,
  type TrackDef,
} from "@/lib/audio/theory";

let initialized = false;
let currentTrack: SoundtrackId | null = null;
let currentTier: IntensityTier = 0;
let playing = false;
let step = 0;
let previewTimeout: ReturnType<typeof setTimeout> | null = null;
let melodyMap: Map<number, MelodyEvent> = new Map();

let masterVol: Tone.Volume | null = null;
let bassGain: Tone.Gain | null = null;
let padGain: Tone.Gain | null = null;
let drumGain: Tone.Gain | null = null;
let leadGain: Tone.Gain | null = null;
let fxGain: Tone.Gain | null = null;

let bassSynth: Tone.MonoSynth | null = null;
let padSynth: Tone.PolySynth | null = null;
let kickSynth: Tone.MembraneSynth | null = null;
let snareSynth: Tone.NoiseSynth | null = null;
let hatSynth: Tone.NoiseSynth | null = null;
let openHatSynth: Tone.NoiseSynth | null = null;
let leadSynth: Tone.Synth | null = null;
let delay: Tone.FeedbackDelay | null = null;
let reverb: Tone.Reverb | null = null;

let loop: Tone.Loop | null = null;

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function chance(p: number): boolean {
  return Math.random() < p;
}

function stepsToSeconds(steps: number): number {
  return steps * Tone.Time("16n").toSeconds();
}

const BASS_LEVELS = [0.55, 0.62, 0.78, 0.88];
const PAD_LEVELS = [0.5, 0.32, 0, 0];
const DRUM_LEVELS = [0, 0.55, 0.72, 0.88];
const LEAD_LEVELS = [0, 0.22, 0.6, 0.72];
const FX_LEVELS = [0, 0, 0, 0.5];

export function initMusic(): void {
  if (initialized) return;
  getSettings();
  initialized = true;
}

function effectiveVolume(): number {
  const s = getSettings();
  if (s.muted || s.musicMuted) return -Infinity;
  return Tone.gainToDb(s.musicVolume);
}

function applyMaster(): void {
  if (masterVol) {
    masterVol.volume.value = effectiveVolume();
  }
}

function rampTo(gain: Tone.Gain | null, target: number, now: number, ramp: number): void {
  if (!gain) return;
  gain.gain.cancelScheduledValues(now);
  if (ramp <= 0) {
    gain.gain.value = target;
    return;
  }
  gain.gain.setValueAtTime(gain.gain.value, now);
  gain.gain.linearRampToValueAtTime(target, now + ramp);
}

function applyTierGains(tier: IntensityTier, ramp: number): void {
  const now = Tone.now();
  rampTo(bassGain, BASS_LEVELS[tier], now, ramp);
  rampTo(padGain, PAD_LEVELS[tier], now, ramp);
  rampTo(drumGain, DRUM_LEVELS[tier], now, ramp);
  rampTo(leadGain, LEAD_LEVELS[tier], now, ramp);
  rampTo(fxGain, FX_LEVELS[tier], now, ramp);
}

function disposeNodes(): void {
  loop?.dispose();
  bassSynth?.dispose();
  padSynth?.dispose();
  kickSynth?.dispose();
  snareSynth?.dispose();
  hatSynth?.dispose();
  openHatSynth?.dispose();
  leadSynth?.dispose();
  delay?.dispose();
  reverb?.dispose();
  bassGain?.dispose();
  padGain?.dispose();
  drumGain?.dispose();
  leadGain?.dispose();
  fxGain?.dispose();
  masterVol?.dispose();

  loop = null;
  bassSynth = padSynth = null;
  kickSynth = snareSynth = hatSynth = openHatSynth = null;
  leadSynth = null;
  delay = reverb = null;
  bassGain = padGain = drumGain = leadGain = fxGain = null;
  masterVol = null;
}

function scheduleStep(time: number): void {
  if (!currentTrack) return;
  const track: TrackDef = TRACKS[currentTrack];
  const total = track.bars * STEPS_PER_BAR;
  const s = step % total;
  step = (step + 1) % total;

  const bar = Math.floor(s / STEPS_PER_BAR);
  const inBar = s % STEPS_PER_BAR;
  const chord = track.chords[bar];
  const tier = currentTier;

  const bassSteps = tier >= 2 ? track.bass.full : track.bass.sparse;
  if (bassSynth && bassSteps.includes(inBar)) {
    const useFifth = track.bass.fifth && bassSteps.indexOf(inBar) % 2 === 1;
    const note = useFifth ? chord.fifth : chord.bass;
    bassSynth.triggerAttackRelease(note, tier >= 2 ? 0.16 : 0.3, time);
  }

  if (padSynth && tier <= 1 && inBar === 0) {
    padSynth.triggerAttackRelease(chord.tones, "1n", time);
  }

  if (leadSynth && tier >= 2) {
    const ev = melodyMap.get(s);
    if (ev) {
      leadSynth.triggerAttackRelease(ev.note, stepsToSeconds(ev.dur), time);
    } else if (tier >= 3 && inBar % 4 === 2 && chance(0.45)) {
      leadSynth.triggerAttackRelease(pick(chord.tones), stepsToSeconds(1), time);
    }
  }

  if (tier >= 1) {
    const d = track.drums;
    if (kickSynth && d.kick.includes(inBar)) {
      kickSynth.triggerAttackRelease("C1", "8n", time);
    }
    if (snareSynth && d.snare.includes(inBar)) {
      snareSynth.triggerAttackRelease("16n", time);
    }
    if (hatSynth && d.hat.includes(inBar)) {
      hatSynth.triggerAttackRelease("32n", time, tier >= 2 ? 0.5 : 0.35);
    }
    if (hatSynth && tier >= 2 && inBar % 2 === 1 && !d.hat.includes(inBar) && chance(0.55)) {
      hatSynth.triggerAttackRelease("32n", time, 0.18);
    }
  }

  if (openHatSynth && tier >= 3 && track.drums.openHat.includes(inBar)) {
    openHatSynth.triggerAttackRelease("16n", time, 0.4);
  }
}

function teardown(): void {
  if (previewTimeout) {
    clearTimeout(previewTimeout);
    previewTimeout = null;
  }
  Tone.getTransport().stop();
  Tone.getTransport().cancel();
  disposeNodes();
  playing = false;
  currentTrack = null;
  step = 0;
  melodyMap = new Map();
}

export function startMusic(trackId: SoundtrackId): void {
  initMusic();
  teardown();
  void Tone.start();

  currentTrack = trackId;
  playing = true;
  step = 0;

  const track = TRACKS[trackId];
  melodyMap = new Map(track.melody.map((ev) => [ev.step, ev]));

  Tone.getTransport().bpm.value = track.bpm;
  Tone.getTransport().swing = track.swing;
  Tone.getTransport().swingSubdivision = "8n";

  masterVol = new Tone.Volume(effectiveVolume()).toDestination();

  bassGain = new Tone.Gain(BASS_LEVELS[currentTier]).connect(masterVol);
  padGain = new Tone.Gain(PAD_LEVELS[currentTier]).connect(masterVol);
  drumGain = new Tone.Gain(DRUM_LEVELS[currentTier]).connect(masterVol);
  leadGain = new Tone.Gain(LEAD_LEVELS[currentTier]).connect(masterVol);
  fxGain = new Tone.Gain(FX_LEVELS[currentTier]).connect(masterVol);

  reverb = new Tone.Reverb({ decay: 2.5, wet: track.reverbWet }).connect(padGain);
  delay = new Tone.FeedbackDelay(track.delayTime, track.delayFeedback).connect(leadGain);

  bassSynth = new Tone.MonoSynth({
    oscillator: { type: track.bassWave },
    filter: { Q: 2, rolloff: -12 },
    envelope: { attack: 0.01, decay: 0.2, sustain: 0.5, release: 0.25 },
    filterEnvelope: { attack: 0.03, decay: 0.15, sustain: 0.5, release: 0.3, baseFrequency: 220, octaves: 3 },
  }).connect(bassGain);
  bassSynth.volume.value = -6;

  padSynth = new Tone.PolySynth(Tone.Synth, {
    oscillator: { type: track.padWave },
    envelope: { attack: 0.4, decay: 0.3, sustain: 0.6, release: 1.2 },
  }).connect(reverb);
  padSynth.volume.value = -14;

  kickSynth = new Tone.MembraneSynth({
    pitchDecay: 0.05,
    octaves: 6,
    envelope: { attack: 0.001, decay: 0.22, sustain: 0, release: 0.1 },
  }).connect(drumGain);
  kickSynth.volume.value = -4;

  snareSynth = new Tone.NoiseSynth({
    noise: { type: "pink" },
    envelope: { attack: 0.001, decay: 0.13, sustain: 0, release: 0.06 },
  }).connect(drumGain);
  snareSynth.volume.value = -12;

  hatSynth = new Tone.NoiseSynth({
    noise: { type: "white" },
    envelope: { attack: 0.001, decay: 0.04, sustain: 0, release: 0.02 },
  }).connect(drumGain);
  hatSynth.volume.value = -18;

  openHatSynth = new Tone.NoiseSynth({
    noise: { type: "white" },
    envelope: { attack: 0.001, decay: 0.28, sustain: 0, release: 0.12 },
  }).connect(fxGain);
  openHatSynth.volume.value = -16;

  leadSynth = new Tone.Synth({
    oscillator: { type: track.leadWave },
    envelope: { attack: 0.01, decay: 0.18, sustain: 0.35, release: 0.35 },
  });
  leadSynth.connect(leadGain);
  leadSynth.connect(delay);
  leadSynth.volume.value = -10;

  loop = new Tone.Loop((time) => scheduleStep(time), "16n").start(0);

  Tone.getTransport().start();
}

export function stopMusic(): void {
  teardown();
  currentTier = 0;
}

export function setMusicIntensity(level: number, danger: boolean): void {
  const tier = effectiveTier(level, danger);
  if (tier === currentTier) return;
  currentTier = tier;
  applyTierGains(tier, 1.5);
}

export function setMusicVolume(vol: number): void {
  patchSettings({ musicVolume: vol });
  applyMaster();
}

export function setMusicMuted(muted: boolean): void {
  patchSettings({ musicMuted: muted });
  applyMaster();
}

export function syncMusicSettings(): void {
  applyMaster();
}

export function unlockMusic(): void {
  void Tone.start();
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
  const prevTier = currentTier;

  stopMusic();
  currentTier = 2;
  startMusic(trackId);

  previewTimeout = setTimeout(() => {
    if (currentTrack === trackId && playing) {
      stopMusic();
      if (wasPlaying && prevTrack) {
        currentTier = prevTier;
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
