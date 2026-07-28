import type { GameConfig, GameState, Piece, PieceType } from "./types";
import { createBoard, lockPiece, clearLines, isBoardEmpty } from "./board";
import { collides, canMove, getGhostPosition } from "./collision";
import { rotateRight, rotateLeft } from "./rotation";
import { spawnPiece, generateBag } from "./pieces";
import { getGravityMs, LINES_PER_LEVEL, MAX_LEVEL } from "./config/difficulty";
import {
  scoreLineClear,
  scoreSoftDrop,
  scoreHardDrop,
  comboBonus,
  backToBackBonus,
  perfectClearBonus,
} from "./scoring";

export type Engine = {
  getState(): GameState;
  getConfig(): GameConfig;
  moveLeft(): void;
  moveRight(): void;
  softDrop(): void;
  hardDrop(): void;
  rotateCW(): void;
  rotateCCW(): void;
  hold(): void;
  pause(): void;
  resume(): void;
  start(): void;
  tick(deltaMs: number): void;
  getGhost(): Piece;
};

export function createEngine(config: GameConfig): Engine {
  let bag: PieceType[] = [];
  let nextQueue: Piece[] = [];
  let backToBack = false;
  let gravityAccumulator = 0;

  function refillBag(): void {
    if (bag.length === 0) bag = generateBag();
  }

  function nextFromBag(): Piece {
    refillBag();
    const type = bag.shift()!;
    return spawnPiece(type);
  }

  function fillQueue(): void {
    while (nextQueue.length < 5) {
      nextQueue.push(nextFromBag());
    }
    state.nextPieces = [...nextQueue];
  }

  let state: GameState = {
    board: createBoard(),
    activePiece: spawnPiece("T"),
    nextPieces: [],
    heldPiece: null,
    canHold: true,
    score: 0,
    level: 1,
    lines: 0,
    combo: -1,
    maxCombo: 0,
    status: "ready",
    startedAt: 0,
    endedAt: null,
  };

  function spawnNext(): void {
    fillQueue();
    const next = nextQueue.shift()!;
    fillQueue();
    state.activePiece = next;
    state.canHold = true;
    if (collides(state.board, state.activePiece)) {
      state.status = "game-over";
      state.endedAt = Date.now();
    }
  }

  function lock(): void {
    state.board = lockPiece(state.board, state.activePiece);
    const { board, cleared } = clearLines(state.board);
    state.board = board;

    if (cleared > 0) {
      state.combo += 1;
      if (state.combo > state.maxCombo) state.maxCombo = state.combo;

      const { baseScore, isTetris } = scoreLineClear(cleared, state.level);
      let total = baseScore;

      if (isTetris && backToBack) {
        total += backToBackBonus(baseScore);
      }
      backToBack = isTetris;

      total += comboBonus(state.combo, state.level);

      if (isBoardEmpty(state.board)) {
        total += perfectClearBonus(state.level);
      }

      state.score += total;
      state.lines += cleared;
      state.level = Math.min(
        MAX_LEVEL,
        Math.floor(state.lines / LINES_PER_LEVEL) + 1
      );
    } else {
      state.combo = -1;
      backToBack = false;
    }

    spawnNext();
  }

  const engine: Engine = {
    getState: () => state,
    getConfig: () => config,

    start() {
      bag = [];
      nextQueue = [];
      backToBack = false;
      gravityAccumulator = 0;
      state = {
        board: createBoard(),
        activePiece: spawnPiece("T"),
        nextPieces: [],
        heldPiece: null,
        canHold: true,
        score: 0,
        level: 1,
        lines: 0,
        combo: -1,
        maxCombo: 0,
        status: "playing",
        startedAt: Date.now(),
        endedAt: null,
      };
      spawnNext();
    },

    tick(deltaMs: number) {
      if (state.status !== "playing") return;
      const gravityMs = getGravityMs(state.level, config.difficulty);
      gravityAccumulator += deltaMs;
      while (gravityAccumulator >= gravityMs) {
        gravityAccumulator -= gravityMs;
        if (canMove(state.board, state.activePiece, 0, 1)) {
          state.activePiece = { ...state.activePiece, y: state.activePiece.y + 1 };
        } else {
          lock();
          break;
        }
      }
    },

    moveLeft() {
      if (state.status !== "playing") return;
      if (canMove(state.board, state.activePiece, -1, 0)) {
        state.activePiece = { ...state.activePiece, x: state.activePiece.x - 1 };
      }
    },

    moveRight() {
      if (state.status !== "playing") return;
      if (canMove(state.board, state.activePiece, 1, 0)) {
        state.activePiece = { ...state.activePiece, x: state.activePiece.x + 1 };
      }
    },

    softDrop() {
      if (state.status !== "playing") return;
      if (canMove(state.board, state.activePiece, 0, 1)) {
        state.activePiece = { ...state.activePiece, y: state.activePiece.y + 1 };
        state.score += scoreSoftDrop(1);
      } else {
        lock();
      }
    },

    hardDrop() {
      if (state.status !== "playing") return;
      let cells = 0;
      while (canMove(state.board, state.activePiece, 0, 1)) {
        state.activePiece = { ...state.activePiece, y: state.activePiece.y + 1 };
        cells++;
      }
      state.score += scoreHardDrop(cells);
      lock();
    },

    rotateCW() {
      if (state.status !== "playing") return;
      const result = rotateRight(state.board, state.activePiece);
      if (result) state.activePiece = result;
    },

    rotateCCW() {
      if (state.status !== "playing") return;
      const result = rotateLeft(state.board, state.activePiece);
      if (result) state.activePiece = result;
    },

    hold() {
      if (state.status !== "playing" || !state.canHold) return;
      const current = state.activePiece;
      if (state.heldPiece) {
        const held = state.heldPiece;
        state.heldPiece = { type: current.type, rotation: 0, x: current.x, y: current.y };
        state.activePiece = spawnPiece(held.type);
      } else {
        state.heldPiece = { type: current.type, rotation: 0, x: current.x, y: current.y };
        spawnNext();
      }
      state.canHold = false;
    },

    pause() {
      if (state.status === "playing") state.status = "paused";
    },

    resume() {
      if (state.status === "paused") state.status = "playing";
    },

    getGhost() {
      return getGhostPosition(state.board, state.activePiece);
    },
  };

  return engine;
}
