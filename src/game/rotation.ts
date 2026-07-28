import type { Cell, Piece, PieceType } from "./types";
import { collides } from "./collision";

type KickTable = Record<string, [number, number][]>;

const JLSTZ_KICKS: KickTable = {
  "0>1": [[0, 0], [-1, 0], [-1, 1], [0, -2], [-1, -2]],
  "1>0": [[0, 0], [1, 0], [1, -1], [0, 2], [1, 2]],
  "1>2": [[0, 0], [1, 0], [1, -1], [0, 2], [1, 2]],
  "2>1": [[0, 0], [-1, 0], [-1, 1], [0, -2], [-1, -2]],
  "2>3": [[0, 0], [1, 0], [1, 1], [0, -2], [1, -2]],
  "3>2": [[0, 0], [-1, 0], [-1, -1], [0, 2], [-1, 2]],
  "3>0": [[0, 0], [-1, 0], [-1, -1], [0, 2], [-1, 2]],
  "0>3": [[0, 0], [1, 0], [1, 1], [0, -2], [1, -2]],
};

const I_KICKS: KickTable = {
  "0>1": [[0, 0], [-2, 0], [1, 0], [-2, -1], [1, 2]],
  "1>0": [[0, 0], [2, 0], [-1, 0], [2, 1], [-1, -2]],
  "1>2": [[0, 0], [-1, 0], [2, 0], [-1, 2], [2, -1]],
  "2>1": [[0, 0], [1, 0], [-2, 0], [1, -2], [-2, 1]],
  "2>3": [[0, 0], [2, 0], [-1, 0], [2, 1], [-1, -2]],
  "3>2": [[0, 0], [-2, 0], [1, 0], [-2, -1], [1, 2]],
  "3>0": [[0, 0], [1, 0], [-2, 0], [1, -2], [-2, 1]],
  "0>3": [[0, 0], [-1, 0], [2, 0], [-1, 2], [2, -1]],
};

function getKickTable(type: PieceType): KickTable {
  return type === "I" ? I_KICKS : type === "O" ? {} : JLSTZ_KICKS;
}

export function rotateRight(board: Cell[][], piece: Piece): Piece | null {
  return tryRotate(board, piece, 1);
}

export function rotateLeft(board: Cell[][], piece: Piece): Piece | null {
  return tryRotate(board, piece, -1);
}

function tryRotate(board: Cell[][], piece: Piece, direction: 1 | -1): Piece | null {
  const from = piece.rotation;
  const to = (piece.rotation + direction + 4) % 4;
  const rotated: Piece = { ...piece, rotation: to };

  if (piece.type === "O") return rotated;

  const kickKey = `${from}>${to}`;
  const kicks = getKickTable(piece.type)[kickKey];

  if (!kicks) {
    if (!collides(board, rotated)) return rotated;
    return null;
  }

  for (const [kx, ky] of kicks) {
    const kicked: Piece = { ...rotated, x: rotated.x + kx, y: rotated.y - ky };
    if (!collides(board, kicked)) return kicked;
  }

  return null;
}
