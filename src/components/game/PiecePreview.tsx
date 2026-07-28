"use client";

import type { PieceType } from "@/game/types";
import { getShape } from "@/game/pieces";
import { usePiecePalette } from "@/lib/piecePalette";

type PiecePreviewProps = {
  type: PieceType | null;
  cellSize?: number;
  dimmed?: boolean;
};

function trimShape(shape: number[][]): number[][] {
  const rows = shape.filter((row) => row.some((c) => c === 1));
  if (rows.length === 0) return shape;
  const colCount = rows[0].length;
  const activeCols: number[] = [];
  for (let col = 0; col < colCount; col++) {
    if (rows.some((row) => row[col] === 1)) activeCols.push(col);
  }
  return rows.map((row) => activeCols.map((col) => row[col]));
}

export function PiecePreview({ type, cellSize = 12, dimmed = false }: PiecePreviewProps) {
  const palette = usePiecePalette();

  if (!type) return null;

  const shape = trimShape(getShape(type, 0));
  const color = palette[type];

  return (
    <div
      className={`grid transition-opacity duration-200 ${dimmed ? "opacity-30 saturate-50" : ""}`}
      style={{
        gridTemplateColumns: `repeat(${shape[0].length}, ${cellSize}px)`,
        gap: "2px",
      }}
      aria-label={`Piece ${type}`}
      role="img"
    >
      {shape.flat().map((cell, i) => (
        <span
          key={i}
          className="rounded-cell"
          style={
            cell
              ? {
                  width: cellSize,
                  height: cellSize,
                  backgroundColor: color,
                  boxShadow: `inset 0 1px 0 rgba(255,255,255,0.4), inset 1px 0 0 rgba(255,255,255,0.12), inset -1px 0 0 rgba(0,0,0,0.26), inset 0 -2px 0 rgba(0,0,0,0.44), 0 0 5px ${color}33`,
                }
              : { width: cellSize, height: cellSize }
          }
        />
      ))}
    </div>
  );
}
