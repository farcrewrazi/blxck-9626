import type { PieceType, SoundtrackId, StageId, ThemeId } from "@/game/types";
import { PIECE_COLORS } from "@/game/pieces";
import { SOUNDTRACK_LABELS, STAGE_LABELS, THEME_LABELS } from "@/lib/labels";

export type ThemeFx = "scanlines" | "lcd" | "sheen" | "acid" | "bevel";

export type ThemeVisual = {
  id: ThemeId;
  label: string;
  tagline: string;
  era: string;
  accent: string;
  glow: string;
  boardBg: string;
  gridLine: string;
  cardBg: string;
  pieces: Record<PieceType, string>;
  fx: ThemeFx;
};

export const THEME_VISUALS: Record<ThemeId, ThemeVisual> = {
  "arcade-96": {
    id: "arcade-96",
    label: THEME_LABELS["arcade-96"],
    tagline: "CRT monitor + neon arcade",
    era: "EST. 1996",
    accent: "#22d3ee",
    glow: "rgba(34, 211, 238, 0.35)",
    boardBg: "radial-gradient(120% 90% at 50% 0%, #0d1730 0%, #070c1c 58%, #04060f 100%)",
    gridLine: "rgba(94, 130, 195, 0.14)",
    cardBg: "linear-gradient(165deg, #0c1428 0%, #070b18 55%, #0a0f22 100%)",
    pieces: PIECE_COLORS,
    fx: "scanlines",
  },
  "cyber-2026": {
    id: "cyber-2026",
    label: THEME_LABELS["cyber-2026"],
    tagline: "Glass + holographic blocks",
    era: "EST. 2026",
    accent: "#93c5fd",
    glow: "rgba(147, 197, 253, 0.3)",
    boardBg: "linear-gradient(170deg, #0a1220 0%, #060a14 60%, #03050a 100%)",
    gridLine: "rgba(147, 197, 253, 0.1)",
    cardBg: "linear-gradient(165deg, #0b1424 0%, #05080f 60%, #08101d 100%)",
    pieces: {
      I: "#7dd3fc",
      O: "#e2e8f0",
      T: "#c4b5fd",
      S: "#6ee7b7",
      Z: "#fda4af",
      J: "#93c5fd",
      L: "#fdba74",
    },
    fx: "sheen",
  },
  gameboy: {
    id: "gameboy",
    label: THEME_LABELS["gameboy"],
    tagline: "Green monochrome LCD",
    era: "EST. 1989",
    accent: "#306230",
    glow: "rgba(139, 172, 15, 0.3)",
    boardBg: "linear-gradient(175deg, #9bbc0f 0%, #8bac0f 70%, #7a9a0d 100%)",
    gridLine: "rgba(15, 56, 15, 0.16)",
    cardBg: "linear-gradient(165deg, #a8c616 0%, #8bac0f 55%, #9bbc0f 100%)",
    pieces: {
      I: "#306230",
      O: "#0f380f",
      T: "#306230",
      S: "#0f380f",
      Z: "#306230",
      J: "#0f380f",
      L: "#306230",
    },
    fx: "lcd",
  },
  "midnight-rave": {
    id: "midnight-rave",
    label: THEME_LABELS["midnight-rave"],
    tagline: "Black + acid colors",
    era: "EST. 1999",
    accent: "#eaff00",
    glow: "rgba(234, 255, 0, 0.28)",
    boardBg: "radial-gradient(130% 100% at 50% 100%, #101005 0%, #050505 55%, #000000 100%)",
    gridLine: "rgba(234, 255, 0, 0.09)",
    cardBg: "linear-gradient(165deg, #0c0c04 0%, #000000 60%, #0a0a02 100%)",
    pieces: {
      I: "#00fff5",
      O: "#eaff00",
      T: "#ff00e5",
      S: "#00ff66",
      Z: "#ff3d00",
      J: "#2979ff",
      L: "#ff9100",
    },
    fx: "acid",
  },
  win95: {
    id: "win95",
    label: THEME_LABELS["win95"],
    tagline: "Desktop UI nostalgia",
    era: "EST. 1995",
    accent: "#1084d0",
    glow: "rgba(16, 132, 208, 0.3)",
    boardBg: "linear-gradient(180deg, #008080 0%, #006868 100%)",
    gridLine: "rgba(0, 40, 40, 0.28)",
    cardBg: "linear-gradient(165deg, #008a8a 0%, #007070 55%, #008080 100%)",
    pieces: {
      I: "#00a2e8",
      O: "#fff200",
      T: "#b97ddb",
      S: "#22b14c",
      Z: "#ed1c24",
      J: "#3f48cc",
      L: "#ff7f27",
    },
    fx: "bevel",
  },
};

export const THEME_ORDER: ThemeId[] = [
  "arcade-96",
  "cyber-2026",
  "gameboy",
  "midnight-rave",
  "win95",
];

export type StageVisual = {
  id: StageId;
  label: string;
  mood: string;
  accent: string;
  bg: string;
};

export const STAGE_VISUALS: Record<StageId, StageVisual> = {
  "bedroom-1996": {
    id: "bedroom-1996",
    label: STAGE_LABELS["bedroom-1996"],
    mood: "Lamplight, poster walls, 2AM",
    accent: "#fbbf24",
    bg: "radial-gradient(90% 70% at 20% 12%, rgba(251, 191, 36, 0.22), transparent 60%), linear-gradient(170deg, #1c1420 0%, #120d18 60%, #0a0710 100%)",
  },
  "neon-arcade": {
    id: "neon-arcade",
    label: STAGE_LABELS["neon-arcade"],
    mood: "Buzzing tubes, quarter heat",
    accent: "#22d3ee",
    bg: "radial-gradient(80% 60% at 78% 10%, rgba(255, 79, 216, 0.16), transparent 62%), radial-gradient(90% 70% at 16% 88%, rgba(34, 211, 238, 0.16), transparent 60%), linear-gradient(170deg, #0a1122 0%, #060a16 100%)",
  },
  "midnight-tokyo": {
    id: "midnight-tokyo",
    label: STAGE_LABELS["midnight-tokyo"],
    mood: "Rain on neon, last train gone",
    accent: "#f87171",
    bg: "radial-gradient(85% 65% at 82% 88%, rgba(248, 113, 113, 0.17), transparent 60%), radial-gradient(70% 55% at 12% 14%, rgba(168, 85, 247, 0.15), transparent 62%), linear-gradient(170deg, #130a1e 0%, #0a0612 100%)",
  },
  "cyber-city": {
    id: "cyber-city",
    label: STAGE_LABELS["cyber-city"],
    mood: "Skyline wired to the grid",
    accent: "#60a5fa",
    bg: "radial-gradient(90% 70% at 50% 108%, rgba(96, 165, 250, 0.2), transparent 62%), linear-gradient(170deg, #081120 0%, #04070e 100%)",
  },
  "the-grid": {
    id: "the-grid",
    label: STAGE_LABELS["the-grid"],
    mood: "Pure signal. No noise.",
    accent: "#4ade80",
    bg: "radial-gradient(90% 70% at 50% 40%, rgba(74, 222, 128, 0.12), transparent 62%), linear-gradient(170deg, #04100a 0%, #020604 100%)",
  },
};

export const STAGE_ORDER: StageId[] = [
  "bedroom-1996",
  "neon-arcade",
  "midnight-tokyo",
  "cyber-city",
  "the-grid",
];

export type SoundtrackVisual = {
  id: SoundtrackId;
  label: string;
  mood: string;
  duration: string;
  bpm: number;
  accent: string;
  side: "A" | "B";
};

export const SOUNDTRACK_VISUALS: Record<SoundtrackId, SoundtrackVisual> = {
  "8-bit-classic": {
    id: "8-bit-classic",
    label: SOUNDTRACK_LABELS["8-bit-classic"],
    mood: "Nostalgic / playful",
    duration: "02:58",
    bpm: 140,
    accent: "#4ade80",
    side: "A",
  },
  synthwave: {
    id: "synthwave",
    label: SOUNDTRACK_LABELS["synthwave"],
    mood: "Retro futuristic",
    duration: "03:42",
    bpm: 118,
    accent: "#ff4fd8",
    side: "A",
  },
  breakbeat: {
    id: "breakbeat",
    label: SOUNDTRACK_LABELS["breakbeat"],
    mood: "Energetic",
    duration: "04:05",
    bpm: 165,
    accent: "#22d3ee",
    side: "A",
  },
  "lo-fi-arcade": {
    id: "lo-fi-arcade",
    label: SOUNDTRACK_LABELS["lo-fi-arcade"],
    mood: "Relaxed",
    duration: "03:16",
    bpm: 84,
    accent: "#fbbf24",
    side: "B",
  },
  "drum-bass": {
    id: "drum-bass",
    label: SOUNDTRACK_LABELS["drum-bass"],
    mood: "Intense",
    duration: "05:02",
    bpm: 174,
    accent: "#f87171",
    side: "B",
  },
  "cyber-ambient": {
    id: "cyber-ambient",
    label: SOUNDTRACK_LABELS["cyber-ambient"],
    mood: "Futuristic",
    duration: "06:24",
    bpm: 96,
    accent: "#a855f7",
    side: "B",
  },
};

export const SOUNDTRACK_ORDER: SoundtrackId[] = [
  "8-bit-classic",
  "synthwave",
  "breakbeat",
  "lo-fi-arcade",
  "drum-bass",
  "cyber-ambient",
];

export const SWATCH_STACK: string[] = [
  "........",
  "........",
  "..Z.....",
  ".ZZ..T..",
  ".Z..TTT.",
  "L...T.S.",
  "LL.JJ.SS",
  "OLJJIOOS",
];
