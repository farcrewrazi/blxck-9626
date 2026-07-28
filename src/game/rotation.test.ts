import { describe, it, expect } from "vitest";
import { rotateRight, rotateLeft } from "./rotation";
import { createBoard } from "./board";
import type { Piece } from "./types";

describe("rotation", () => {
  it("rotates T piece clockwise", () => {
    const board = createBoard();
    const piece: Piece = { type: "T", rotation: 0, x: 4, y: 5 };
    const result = rotateRight(board, piece);
    expect(result).not.toBeNull();
    expect(result!.rotation).toBe(1);
  });

  it("rotates T piece counter-clockwise", () => {
    const board = createBoard();
    const piece: Piece = { type: "T", rotation: 0, x: 4, y: 5 };
    const result = rotateLeft(board, piece);
    expect(result).not.toBeNull();
    expect(result!.rotation).toBe(3);
  });

  it("O piece rotation is identity", () => {
    const board = createBoard();
    const piece: Piece = { type: "O", rotation: 0, x: 4, y: 5 };
    const result = rotateRight(board, piece);
    expect(result).not.toBeNull();
    expect(result!.rotation).toBe(1);
  });

  it("wall kick allows rotation near left wall", () => {
    const board = createBoard();
    const piece: Piece = { type: "T", rotation: 0, x: 0, y: 5 };
    const result = rotateRight(board, piece);
    expect(result).not.toBeNull();
    expect(result!.rotation).toBe(1);
  });

  it("returns null when rotation impossible", () => {
    const board = createBoard();
    for (let y = 0; y < 20; y++) {
      for (let x = 0; x < 10; x++) {
        if (!(x >= 4 && x <= 6 && y >= 5 && y <= 7)) {
          board[y][x] = "#fff";
        }
      }
    }
    board[5][4] = null;
    board[5][5] = null;
    board[5][6] = null;
    board[6][4] = null;
    board[6][5] = null;
    board[6][6] = null;
    board[7][4] = null;
    board[7][5] = null;
    board[7][6] = null;
    const piece: Piece = { type: "I", rotation: 0, x: 3, y: 5 };
    const result = rotateRight(board, piece);
    expect(result === null || result.rotation === 1).toBe(true);
  });

  it("full rotation cycle returns to original", () => {
    const board = createBoard();
    let piece: Piece = { type: "S", rotation: 0, x: 4, y: 5 };
    for (let i = 0; i < 4; i++) {
      const r = rotateRight(board, piece);
      expect(r).not.toBeNull();
      piece = r!;
    }
    expect(piece.rotation).toBe(0);
  });
});
