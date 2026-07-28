export type ClearResult = {
  baseScore: number;
  isTetris: boolean;
};

export function scoreLineClear(linesCleared: number, level: number): ClearResult {
  const table: Record<number, number> = { 1: 100, 2: 300, 3: 500, 4: 800 };
  const base = table[linesCleared] ?? 0;
  return { baseScore: base * level, isTetris: linesCleared === 4 };
}

export function scoreSoftDrop(cells: number): number {
  return cells;
}

export function scoreHardDrop(cells: number): number {
  return cells * 2;
}

export function comboBonus(combo: number, level: number): number {
  if (combo <= 0) return 0;
  return 50 * combo * level;
}

export function backToBackBonus(baseScore: number): number {
  return Math.floor(baseScore * 0.5);
}

export function perfectClearBonus(level: number): number {
  return 1000 * level;
}
