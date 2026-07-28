import type { Cell, Piece } from "./types";
import { BOARD_WIDTH, BOARD_HEIGHT } from "./types";
import { getCells } from "./pieces";

export function collides(board: Cell[][], piece: Piece): boolean {
  const cells = getCells(piece);
  for (const { x, y } of cells) {
    if (x < 0 || x >= BOARD_WIDTH || y >= BOARD_HEIGHT) return true;
    if (y < 0) continue;
    if (board[y][x] !== null) return true;
  }
  return false;
}

export function canMove(board: Cell[][], piece: Piece, dx: number, dy: number): boolean {
  const moved: Piece = { ...piece, x: piece.x + dx, y: piece.y + dy };
  return !collides(board, moved);
}

export function getGhostPosition(board: Cell[][], piece: Piece): Piece {
  let ghost = { ...piece };
  while (canMove(board, ghost, 0, 1)) {
    ghost = { ...ghost, y: ghost.y + 1 };
  }
  return ghost;
}

export function isTopOut(board: Cell[][], piece: Piece): boolean {
  return collides(board, piece);
}
