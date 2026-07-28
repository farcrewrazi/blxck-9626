import type { Difficulty } from "../types";

export const gravity = (level: number): number =>
  Math.pow(0.8 - (level - 1) * 0.007, level - 1);

export const MAX_LEVEL = 20;
export const LINES_PER_LEVEL = 10;

export type DifficultyModifier = {
  startLevel: number;
  speedMultiplier: number;
};

export const DIFFICULTY_MODIFIERS: Record<Difficulty, DifficultyModifier> = {
  chill: { startLevel: 1, speedMultiplier: 0.8 },
  normal: { startLevel: 1, speedMultiplier: 1.0 },
  hard: { startLevel: 5, speedMultiplier: 1.25 },
  insane: { startLevel: 10, speedMultiplier: 1.5 },
};

export const getGravityMs = (level: number, difficulty: Difficulty): number => {
  const clampedLevel = Math.min(level, MAX_LEVEL);
  const secondsPerCell = gravity(clampedLevel);
  const modifier = DIFFICULTY_MODIFIERS[difficulty];
  return (secondsPerCell / modifier.speedMultiplier) * 1000;
};
