"use client";

import type { Cell, Piece } from "@/game/types";
import { BOARD_WIDTH, BOARD_HEIGHT } from "@/game/types";
import { getCells, PIECE_COLORS } from "@/game/pieces";

type GameBoardProps = {
  board: Cell[][];
  activePiece: Piece;
  ghostPiece: Piece;
};

export function GameBoard({ board, activePiece, ghostPiece }: GameBoardProps) {
  const activeCells = new Set(
    getCells(activePiece).map((c) => `${c.x},${c.y}`)
  );
  const ghostCells = new Set(
    getCells(ghostPiece).map((c) => `${c.x},${c.y}`)
  );
  const activeColor = PIECE_COLORS[activePiece.type];

  return (
    <div
      className="relative grid border border-neutral-700 bg-black/80"
      style={{
        gridTemplateColumns: `repeat(${BOARD_WIDTH}, 1fr)`,
        gridTemplateRows: `repeat(${BOARD_HEIGHT}, 1fr)`,
        aspectRatio: `${BOARD_WIDTH} / ${BOARD_HEIGHT}`,
        height: "min(78vh, calc((100vw - 280px) * 0.5))",
      }}
    >
      {board.map((row, y) =>
        row.map((cell, x) => {
          const key = `${x},${y}`;
          const isActive = activeCells.has(key);
          const isGhost = ghostCells.has(key) && !isActive;
          return (
            <div
              key={key}
              className="border border-neutral-900/50"
              style={{
                backgroundColor: isActive
                  ? activeColor
                  : cell ?? (isGhost ? `${activeColor}33` : "transparent"),
                boxShadow: isActive ? `inset 0 0 4px ${activeColor}` : undefined,
              }}
            />
          );
        })
      )}
    </div>
  );
}
