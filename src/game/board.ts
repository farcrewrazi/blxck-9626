import type { Cell, Piece } from "./types";
import { BOARD_WIDTH, BOARD_HEIGHT } from "./types";
import { getCells, PIECE_COLORS } from "./pieces";

export function createBoard(): Cell[][] {
  return Array.from({ length: BOARD_HEIGHT }, () =>
    Array.from({ length: BOARD_WIDTH }, () => null as Cell)
  );
}

export function lockPiece(board: Cell[][], piece: Piece): Cell[][] {
  const newBoard = board.map((row) => [...row]);
  const cells = getCells(piece);
  const color = PIECE_COLORS[piece.type];
  for (const { x, y } of cells) {
    if (y >= 0 && y < BOARD_HEIGHT && x >= 0 && x < BOARD_WIDTH) {
      newBoard[y][x] = color;
    }
  }
  return newBoard;
}

export function clearLines(board: Cell[][]): { board: Cell[][]; cleared: number } {
  const remaining = board.filter((row) => row.some((cell) => cell === null));
  const cleared = BOARD_HEIGHT - remaining.length;
  const emptyRows = Array.from({ length: cleared }, () =>
    Array.from({ length: BOARD_WIDTH }, () => null as Cell)
  );
  return { board: [...emptyRows, ...remaining], cleared };
}

export function isBoardEmpty(board: Cell[][]): boolean {
  return board.every((row) => row.every((cell) => cell === null));
}
