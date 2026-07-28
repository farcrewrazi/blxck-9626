import type { Difficulty, GameMode, SoundtrackId, StageId, ThemeId } from "@/game/types";

export const THEME_LABELS: Record<ThemeId, string> = {
  "arcade-96": "Arcade '96",
  "cyber-2026": "Cyber 2026",
  gameboy: "Game Boy",
  "midnight-rave": "Midnight Rave",
  win95: "Windows 95",
};

export const SOUNDTRACK_LABELS: Record<SoundtrackId, string> = {
  "8-bit-classic": "8-Bit Classic",
  synthwave: "Synthwave Mix",
  breakbeat: "Breakbeat Mix",
  "lo-fi-arcade": "Lo-Fi Arcade",
  "drum-bass": "Drum & Bass",
  "cyber-ambient": "Cyber Ambient",
};

export const STAGE_LABELS: Record<StageId, string> = {
  "bedroom-1996": "Bedroom // 1996",
  "neon-arcade": "Neon Arcade",
  "midnight-tokyo": "Midnight Tokyo",
  "cyber-city": "Cyber City",
  "the-grid": "The Grid",
};

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  chill: "Chill",
  normal: "Normal",
  hard: "Hard",
  insane: "Insane",
};

export const MODE_LABELS: Record<GameMode, string> = {
  solo: "Solo",
  cpu: "VS CPU",
  multiplayer: "Multiplayer",
};

export function formatClock(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function padScore(value: number, width = 8): string {
  return String(Math.max(0, Math.floor(value))).padStart(width, "0");
}
