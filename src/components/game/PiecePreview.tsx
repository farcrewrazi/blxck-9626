"use client";

import type { Piece } from "@/game/types";
import { getShape, PIECE_COLORS } from "@/game/pieces";

type PiecePreviewProps = {
  piece: Piece | null;
  label: string;
};

export function PiecePreview({ piece, label }: PiecePreviewProps) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span className="font-display text-[10px] text-neutral-500">{label}</span>
      <div className="flex h-16 w-16 items-center justify-center rounded border border-neutral-800 bg-black/60">
        {piece ? <MiniPiece piece={piece} /> : <span className="text-neutral-700">—</span>}
      </div>
    </div>
  );
}

function MiniPiece({ piece }: { piece: Piece }) {
  const shape = getShape(piece.type, 0);
  const color = PIECE_COLORS[piece.type];
  return (
    <div
      className="grid gap-px"
      style={{ gridTemplateColumns: `repeat(${shape[0].length}, 10px)` }}
    >
      {shape.flat().map((cell, i) => (
        <div
          key={i}
          className="h-[10px] w-[10px]"
          style={{ backgroundColor: cell ? color : "transparent" }}
        />
      ))}
    </div>
  );
}
