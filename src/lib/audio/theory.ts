import type { Cell, SoundtrackId } from "@/game/types";

export type IntensityTier = 0 | 1 | 2 | 3;

export const STEPS_PER_BAR = 16;
export const DANGER_ROWS = 5;

export type ChordDef = {
  bass: string;
  fifth: string;
  tones: string[];
};

export type MelodyEvent = {
  step: number;
  note: string;
  dur: number;
};

export type BassStyle = {
  sparse: number[];
  full: number[];
  fifth: boolean;
};

export type DrumPattern = {
  kick: number[];
  snare: number[];
  hat: number[];
  openHat: number[];
};

export type TrackDef = {
  bpm: number;
  swing: number;
  bassWave: OscillatorType;
  leadWave: OscillatorType;
  padWave: OscillatorType;
  delayTime: string;
  delayFeedback: number;
  reverbWet: number;
  scale: string[];
  bars: number;
  chords: ChordDef[];
  melody: MelodyEvent[];
  bass: BassStyle;
  drums: DrumPattern;
};

export function pitchClass(note: string): string {
  return note.replace(/\d+$/, "");
}

export function intensityTierForLevel(level: number): IntensityTier {
  if (level <= 3) return 0;
  if (level <= 7) return 1;
  if (level <= 12) return 2;
  return 3;
}

export function effectiveTier(level: number, danger: boolean): IntensityTier {
  const tier = intensityTierForLevel(level) + (danger ? 1 : 0);
  return (tier > 3 ? 3 : tier) as IntensityTier;
}

export function isDangerStack(board: Cell[][]): boolean {
  const rows = Math.min(DANGER_ROWS, board.length);
  for (let y = 0; y < rows; y++) {
    if (board[y].some((cell) => cell !== null)) return true;
  }
  return false;
}

const EIGHTH = 2;
const QUARTER = 4;
const DOTTED_QUARTER = 6;
const HALF = 8;
const BAR = STEPS_PER_BAR;

export const TRACKS: Record<SoundtrackId, TrackDef> = {
  "8-bit-classic": {
    bpm: 149,
    swing: 0,
    bassWave: "square",
    leadWave: "square",
    padWave: "triangle",
    delayTime: "8n",
    delayFeedback: 0.3,
    reverbWet: 0.12,
    scale: ["E", "F#", "G", "A", "B", "C", "D"],
    bars: 8,
    chords: [
      { bass: "E2", fifth: "B2", tones: ["E3", "G3", "B3"] },
      { bass: "E2", fifth: "B2", tones: ["E3", "G3", "B3"] },
      { bass: "D2", fifth: "A2", tones: ["D3", "F#3", "A3"] },
      { bass: "G2", fifth: "D3", tones: ["G3", "B3", "D4"] },
      { bass: "A2", fifth: "E3", tones: ["A3", "C4", "E4"] },
      { bass: "E2", fifth: "B2", tones: ["E3", "G3", "B3"] },
      { bass: "D2", fifth: "A2", tones: ["D3", "F#3", "A3"] },
      { bass: "E2", fifth: "B2", tones: ["E3", "G3", "B3"] },
    ],
    melody: [
      { step: 0 * BAR + 0, note: "B4", dur: QUARTER },
      { step: 0 * BAR + 4, note: "F#4", dur: EIGHTH },
      { step: 0 * BAR + 6, note: "G4", dur: EIGHTH },
      { step: 0 * BAR + 8, note: "A4", dur: QUARTER },
      { step: 0 * BAR + 12, note: "G4", dur: EIGHTH },
      { step: 0 * BAR + 14, note: "F#4", dur: EIGHTH },
      { step: 1 * BAR + 0, note: "E4", dur: QUARTER },
      { step: 1 * BAR + 4, note: "E4", dur: EIGHTH },
      { step: 1 * BAR + 6, note: "G4", dur: EIGHTH },
      { step: 1 * BAR + 8, note: "B4", dur: QUARTER },
      { step: 1 * BAR + 12, note: "A4", dur: EIGHTH },
      { step: 1 * BAR + 14, note: "G4", dur: EIGHTH },
      { step: 2 * BAR + 0, note: "F#4", dur: DOTTED_QUARTER },
      { step: 2 * BAR + 6, note: "G4", dur: EIGHTH },
      { step: 2 * BAR + 8, note: "A4", dur: QUARTER },
      { step: 2 * BAR + 12, note: "B4", dur: QUARTER },
      { step: 3 * BAR + 0, note: "G4", dur: QUARTER },
      { step: 3 * BAR + 4, note: "E4", dur: QUARTER },
      { step: 3 * BAR + 8, note: "E4", dur: QUARTER },
      { step: 4 * BAR + 2, note: "A4", dur: QUARTER },
      { step: 4 * BAR + 6, note: "C5", dur: EIGHTH },
      { step: 4 * BAR + 8, note: "E5", dur: QUARTER },
      { step: 4 * BAR + 12, note: "D5", dur: EIGHTH },
      { step: 4 * BAR + 14, note: "C5", dur: EIGHTH },
      { step: 5 * BAR + 0, note: "B4", dur: DOTTED_QUARTER },
      { step: 5 * BAR + 6, note: "G4", dur: EIGHTH },
      { step: 5 * BAR + 8, note: "B4", dur: QUARTER },
      { step: 5 * BAR + 12, note: "A4", dur: EIGHTH },
      { step: 5 * BAR + 14, note: "G4", dur: EIGHTH },
      { step: 6 * BAR + 0, note: "F#4", dur: QUARTER },
      { step: 6 * BAR + 4, note: "F#4", dur: EIGHTH },
      { step: 6 * BAR + 6, note: "G4", dur: EIGHTH },
      { step: 6 * BAR + 8, note: "A4", dur: QUARTER },
      { step: 6 * BAR + 12, note: "B4", dur: QUARTER },
      { step: 7 * BAR + 0, note: "G4", dur: QUARTER },
      { step: 7 * BAR + 4, note: "E4", dur: QUARTER },
      { step: 7 * BAR + 8, note: "E4", dur: QUARTER },
    ],
    bass: { sparse: [0, 4, 8, 12], full: [0, 2, 4, 6, 8, 10, 12, 14], fifth: false },
    drums: { kick: [0, 8], snare: [4, 12], hat: [0, 2, 4, 6, 8, 10, 12, 14], openHat: [14] },
  },

  synthwave: {
    bpm: 118,
    swing: 0.1,
    bassWave: "sawtooth",
    leadWave: "sawtooth",
    padWave: "triangle",
    delayTime: "4n.",
    delayFeedback: 0.4,
    reverbWet: 0.3,
    scale: ["A", "B", "C", "D", "E", "F", "G"],
    bars: 4,
    chords: [
      { bass: "A2", fifth: "E3", tones: ["A3", "C4", "E4"] },
      { bass: "F2", fifth: "C3", tones: ["F3", "A3", "C4"] },
      { bass: "C2", fifth: "G2", tones: ["C3", "E3", "G3"] },
      { bass: "G2", fifth: "D3", tones: ["G3", "B3", "D4"] },
    ],
    melody: [
      { step: 0 * BAR + 0, note: "E4", dur: QUARTER },
      { step: 0 * BAR + 4, note: "C4", dur: EIGHTH },
      { step: 0 * BAR + 6, note: "E4", dur: EIGHTH },
      { step: 0 * BAR + 8, note: "A4", dur: HALF },
      { step: 1 * BAR + 0, note: "F4", dur: QUARTER },
      { step: 1 * BAR + 4, note: "C4", dur: EIGHTH },
      { step: 1 * BAR + 6, note: "F4", dur: EIGHTH },
      { step: 1 * BAR + 8, note: "A4", dur: HALF },
      { step: 2 * BAR + 0, note: "G4", dur: QUARTER },
      { step: 2 * BAR + 4, note: "E4", dur: EIGHTH },
      { step: 2 * BAR + 6, note: "G4", dur: EIGHTH },
      { step: 2 * BAR + 8, note: "C5", dur: HALF },
      { step: 3 * BAR + 0, note: "D4", dur: QUARTER },
      { step: 3 * BAR + 4, note: "B3", dur: EIGHTH },
      { step: 3 * BAR + 6, note: "D4", dur: EIGHTH },
      { step: 3 * BAR + 8, note: "G4", dur: HALF },
    ],
    bass: { sparse: [0, 4, 8, 12], full: [0, 2, 4, 6, 8, 10, 12, 14], fifth: false },
    drums: { kick: [0, 8], snare: [4, 12], hat: [2, 6, 10, 14], openHat: [14] },
  },

  breakbeat: {
    bpm: 165,
    swing: 0.05,
    bassWave: "sawtooth",
    leadWave: "square",
    padWave: "sawtooth",
    delayTime: "16n",
    delayFeedback: 0.25,
    reverbWet: 0.15,
    scale: ["G", "A", "Bb", "C", "D", "Eb", "F"],
    bars: 4,
    chords: [
      { bass: "G2", fifth: "D3", tones: ["G3", "Bb3", "D4"] },
      { bass: "G2", fifth: "D3", tones: ["G3", "Bb3", "D4"] },
      { bass: "Eb2", fifth: "Bb2", tones: ["Eb3", "G3", "Bb3"] },
      { bass: "F2", fifth: "C3", tones: ["F3", "A3", "C4"] },
    ],
    melody: [
      { step: 0 * BAR + 2, note: "G4", dur: EIGHTH },
      { step: 0 * BAR + 6, note: "Bb4", dur: EIGHTH },
      { step: 0 * BAR + 10, note: "D5", dur: EIGHTH },
      { step: 0 * BAR + 14, note: "Bb4", dur: EIGHTH },
      { step: 1 * BAR + 2, note: "G4", dur: EIGHTH },
      { step: 1 * BAR + 6, note: "Bb4", dur: EIGHTH },
      { step: 1 * BAR + 10, note: "D5", dur: QUARTER },
      { step: 2 * BAR + 2, note: "G4", dur: EIGHTH },
      { step: 2 * BAR + 6, note: "Bb4", dur: EIGHTH },
      { step: 2 * BAR + 10, note: "G4", dur: EIGHTH },
      { step: 2 * BAR + 14, note: "Bb4", dur: EIGHTH },
      { step: 3 * BAR + 2, note: "A4", dur: EIGHTH },
      { step: 3 * BAR + 6, note: "C5", dur: EIGHTH },
      { step: 3 * BAR + 10, note: "A4", dur: EIGHTH },
      { step: 3 * BAR + 12, note: "F4", dur: QUARTER },
    ],
    bass: { sparse: [0, 8], full: [0, 3, 6, 8, 11, 14], fifth: false },
    drums: { kick: [0, 10], snare: [4, 12], hat: [0, 2, 4, 6, 8, 10, 12, 14], openHat: [7, 15] },
  },

  "lo-fi-arcade": {
    bpm: 84,
    swing: 0.22,
    bassWave: "triangle",
    leadWave: "sine",
    padWave: "triangle",
    delayTime: "4n",
    delayFeedback: 0.45,
    reverbWet: 0.35,
    scale: ["C", "D", "E", "F", "G", "A", "B"],
    bars: 4,
    chords: [
      { bass: "C2", fifth: "G2", tones: ["C3", "E3", "G3", "B3"] },
      { bass: "A2", fifth: "E3", tones: ["A3", "C4", "E4", "G4"] },
      { bass: "F2", fifth: "C3", tones: ["F3", "A3", "C4", "E4"] },
      { bass: "G2", fifth: "D3", tones: ["G3", "B3", "D4", "F4"] },
    ],
    melody: [
      { step: 0 * BAR + 2, note: "G4", dur: QUARTER },
      { step: 0 * BAR + 8, note: "E4", dur: QUARTER },
      { step: 0 * BAR + 12, note: "C4", dur: QUARTER },
      { step: 1 * BAR + 2, note: "C5", dur: QUARTER },
      { step: 1 * BAR + 8, note: "A4", dur: QUARTER },
      { step: 1 * BAR + 12, note: "E4", dur: QUARTER },
      { step: 2 * BAR + 2, note: "A4", dur: QUARTER },
      { step: 2 * BAR + 8, note: "F4", dur: QUARTER },
      { step: 2 * BAR + 12, note: "C5", dur: QUARTER },
      { step: 3 * BAR + 2, note: "B4", dur: QUARTER },
      { step: 3 * BAR + 8, note: "G4", dur: QUARTER },
      { step: 3 * BAR + 12, note: "B4", dur: QUARTER },
    ],
    bass: { sparse: [0, 8], full: [0, 4, 8, 12], fifth: true },
    drums: { kick: [0, 7], snare: [4, 12], hat: [0, 2, 4, 6, 8, 10, 12, 14], openHat: [] },
  },

  "drum-bass": {
    bpm: 174,
    swing: 0,
    bassWave: "sawtooth",
    leadWave: "sawtooth",
    padWave: "sawtooth",
    delayTime: "8n.",
    delayFeedback: 0.2,
    reverbWet: 0.15,
    scale: ["F", "G", "Ab", "Bb", "C", "Db", "Eb"],
    bars: 4,
    chords: [
      { bass: "F2", fifth: "C3", tones: ["F3", "Ab3", "C4"] },
      { bass: "F2", fifth: "C3", tones: ["F3", "Ab3", "C4"] },
      { bass: "Db2", fifth: "Ab2", tones: ["Db3", "F3", "Ab3"] },
      { bass: "Eb2", fifth: "Bb2", tones: ["Eb3", "G3", "Bb3"] },
    ],
    melody: [
      { step: 0 * BAR + 0, note: "F4", dur: EIGHTH },
      { step: 0 * BAR + 2, note: "Ab4", dur: EIGHTH },
      { step: 0 * BAR + 4, note: "C5", dur: EIGHTH },
      { step: 0 * BAR + 6, note: "F5", dur: EIGHTH },
      { step: 0 * BAR + 8, note: "F4", dur: EIGHTH },
      { step: 0 * BAR + 10, note: "Ab4", dur: EIGHTH },
      { step: 0 * BAR + 12, note: "C5", dur: EIGHTH },
      { step: 0 * BAR + 14, note: "F5", dur: EIGHTH },
      { step: 1 * BAR + 0, note: "F5", dur: EIGHTH },
      { step: 1 * BAR + 2, note: "C5", dur: EIGHTH },
      { step: 1 * BAR + 4, note: "Ab4", dur: EIGHTH },
      { step: 1 * BAR + 6, note: "F4", dur: EIGHTH },
      { step: 1 * BAR + 8, note: "F5", dur: EIGHTH },
      { step: 1 * BAR + 10, note: "C5", dur: EIGHTH },
      { step: 1 * BAR + 12, note: "Ab4", dur: EIGHTH },
      { step: 1 * BAR + 14, note: "F4", dur: EIGHTH },
      { step: 2 * BAR + 0, note: "F4", dur: EIGHTH },
      { step: 2 * BAR + 2, note: "Ab4", dur: EIGHTH },
      { step: 2 * BAR + 4, note: "Db5", dur: EIGHTH },
      { step: 2 * BAR + 6, note: "F5", dur: EIGHTH },
      { step: 2 * BAR + 8, note: "F4", dur: EIGHTH },
      { step: 2 * BAR + 10, note: "Ab4", dur: EIGHTH },
      { step: 2 * BAR + 12, note: "Db5", dur: EIGHTH },
      { step: 2 * BAR + 14, note: "F5", dur: EIGHTH },
      { step: 3 * BAR + 0, note: "G4", dur: EIGHTH },
      { step: 3 * BAR + 2, note: "Bb4", dur: EIGHTH },
      { step: 3 * BAR + 4, note: "Eb5", dur: EIGHTH },
      { step: 3 * BAR + 6, note: "Bb4", dur: EIGHTH },
      { step: 3 * BAR + 8, note: "G4", dur: EIGHTH },
      { step: 3 * BAR + 10, note: "Bb4", dur: EIGHTH },
      { step: 3 * BAR + 12, note: "Eb5", dur: EIGHTH },
      { step: 3 * BAR + 14, note: "Bb4", dur: EIGHTH },
    ],
    bass: { sparse: [0, 8], full: [0, 3, 6, 8, 11, 14], fifth: false },
    drums: { kick: [0, 10], snare: [4, 12], hat: [0, 2, 4, 6, 8, 10, 12, 14], openHat: [6, 14] },
  },

  "cyber-ambient": {
    bpm: 96,
    swing: 0.15,
    bassWave: "sine",
    leadWave: "triangle",
    padWave: "sine",
    delayTime: "2n",
    delayFeedback: 0.55,
    reverbWet: 0.5,
    scale: ["D", "E", "F", "G", "A", "Bb", "C"],
    bars: 4,
    chords: [
      { bass: "D2", fifth: "A2", tones: ["D3", "F3", "A3", "C4"] },
      { bass: "D2", fifth: "A2", tones: ["D3", "F3", "A3", "C4"] },
      { bass: "Bb2", fifth: "F3", tones: ["Bb3", "D4", "F4"] },
      { bass: "C2", fifth: "G2", tones: ["C3", "E3", "G3"] },
    ],
    melody: [
      { step: 0 * BAR + 0, note: "D5", dur: DOTTED_QUARTER * 2 },
      { step: 0 * BAR + 12, note: "F5", dur: QUARTER },
      { step: 1 * BAR + 0, note: "E5", dur: DOTTED_QUARTER * 2 },
      { step: 1 * BAR + 12, note: "D5", dur: QUARTER },
      { step: 2 * BAR + 0, note: "F5", dur: DOTTED_QUARTER * 2 },
      { step: 2 * BAR + 12, note: "D5", dur: QUARTER },
      { step: 3 * BAR + 0, note: "E5", dur: DOTTED_QUARTER * 2 },
      { step: 3 * BAR + 12, note: "G5", dur: QUARTER },
    ],
    bass: { sparse: [0], full: [0, 8], fifth: false },
    drums: { kick: [0, 8], snare: [12], hat: [4, 12], openHat: [14] },
  },
};
