export type Cell = string | null;

export type PieceType = "I" | "O" | "T" | "S" | "Z" | "J" | "L";

export type Piece = {
  type: PieceType;
  rotation: number;
  x: number;
  y: number;
};

export type GameStatus = "ready" | "playing" | "paused" | "game-over";

export type GameState = {
  board: Cell[][];
  activePiece: Piece;
  nextPieces: Piece[];
  heldPiece: Piece | null;
  canHold: boolean;
  score: number;
  level: number;
  lines: number;
  combo: number;
  maxCombo: number;
  status: GameStatus;
  startedAt: number;
  endedAt: number | null;
};

export type ThemeId = "arcade-96" | "cyber-2026" | "gameboy" | "midnight-rave" | "win95";

export type SoundtrackId = "8-bit-classic" | "synthwave" | "breakbeat" | "lo-fi-arcade" | "drum-bass" | "cyber-ambient";

export type StageId = "bedroom-1996" | "neon-arcade" | "midnight-tokyo" | "cyber-city" | "the-grid";

export type Difficulty = "chill" | "normal" | "hard" | "insane";

export type GameMode = "solo" | "cpu" | "multiplayer";

export type GameConfig = {
  mode: GameMode;
  theme: ThemeId;
  soundtrack: SoundtrackId;
  stage: StageId;
  difficulty: Difficulty;
};

export const BOARD_WIDTH = 10;
export const BOARD_HEIGHT = 20;
