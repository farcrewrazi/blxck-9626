import { describe, it, expect } from "vitest";
import { createBoard, lockPiece, clearLines, isBoardEmpty } from "./board";
import { collides, canMove, getGhostPosition } from "./collision";
import { spawnPiece } from "./pieces";
import type { Piece } from "./types";
import { BOARD_WIDTH, BOARD_HEIGHT } from "./types";

describe("board", () => {
  it("creates a 10×20 empty board", () => {
    const board = createBoard();
    expect(board.length).toBe(BOARD_HEIGHT);
    expect(board[0].length).toBe(BOARD_WIDTH);
    expect(isBoardEmpty(board)).toBe(true);
  });

  it("locks a piece onto the board", () => {
    const board = createBoard();
    const piece: Piece = { type: "O", rotation: 0, x: 0, y: 18 };
    const locked = lockPiece(board, piece);
    expect(locked[18][0]).not.toBeNull();
    expect(locked[18][1]).not.toBeNull();
    expect(locked[19][0]).not.toBeNull();
    expect(locked[19][1]).not.toBeNull();
  });

  it("clears a full line", () => {
    const board = createBoard();
    for (let x = 0; x < BOARD_WIDTH; x++) {
      board[BOARD_HEIGHT - 1][x] = "#fff";
    }
    const { board: cleared, cleared: count } = clearLines(board);
    expect(count).toBe(1);
    expect(isBoardEmpty(cleared)).toBe(true);
  });

  it("clears multiple lines", () => {
    const board = createBoard();
    for (let y = BOARD_HEIGHT - 2; y < BOARD_HEIGHT; y++) {
      for (let x = 0; x < BOARD_WIDTH; x++) {
        board[y][x] = "#fff";
      }
    }
    const { cleared } = clearLines(board);
    expect(cleared).toBe(2);
  });

  it("does not clear partial lines", () => {
    const board = createBoard();
    for (let x = 0; x < BOARD_WIDTH - 1; x++) {
      board[BOARD_HEIGHT - 1][x] = "#fff";
    }
    const { cleared } = clearLines(board);
    expect(cleared).toBe(0);
  });
});

describe("collision", () => {
  it("detects wall collision on left", () => {
    const board = createBoard();
    const piece: Piece = { type: "O", rotation: 0, x: -1, y: 5 };
    expect(collides(board, piece)).toBe(true);
  });

  it("detects wall collision on right", () => {
    const board = createBoard();
    const piece: Piece = { type: "I", rotation: 0, x: 8, y: 5 };
    expect(collides(board, piece)).toBe(true);
  });

  it("detects floor collision", () => {
    const board = createBoard();
    const piece: Piece = { type: "O", rotation: 0, x: 4, y: 19 };
    expect(collides(board, piece)).toBe(true);
  });

  it("allows valid position", () => {
    const board = createBoard();
    const piece = spawnPiece("T");
    expect(collides(board, piece)).toBe(false);
  });

  it("canMove returns false when blocked", () => {
    const board = createBoard();
    const piece: Piece = { type: "O", rotation: 0, x: 0, y: 18 };
    expect(canMove(board, piece, 0, 1)).toBe(false);
  });

  it("ghost piece lands on floor", () => {
    const board = createBoard();
    const piece: Piece = { type: "O", rotation: 0, x: 4, y: 0 };
    const ghost = getGhostPosition(board, piece);
    expect(ghost.y).toBe(18);
  });
});
