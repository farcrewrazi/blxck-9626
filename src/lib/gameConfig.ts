import type { GameConfig, GameMode } from "@/game/types";

export const DEFAULT_GAME_CONFIG: GameConfig = {
  mode: "solo",
  theme: "arcade-96",
  soundtrack: "breakbeat",
  stage: "neon-arcade",
  difficulty: "normal",
};

const STORAGE_KEY = "blxck-game-config";

export function loadGameConfig(): GameConfig {
  if (typeof window === "undefined") return { ...DEFAULT_GAME_CONFIG };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_GAME_CONFIG };
    const parsed = JSON.parse(raw) as Partial<GameConfig>;
    return { ...DEFAULT_GAME_CONFIG, ...parsed };
  } catch {
    return { ...DEFAULT_GAME_CONFIG };
  }
}

export function saveGameConfig(config: GameConfig): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch {
    return;
  }
}

export function createSessionId(mode: GameMode): string {
  return `${mode}-${Date.now().toString(36)}${Math.floor(Math.random() * 36 ** 4).toString(36)}`;
}
