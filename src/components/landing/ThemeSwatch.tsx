"use client";

import type { CSSProperties } from "react";
import type { PieceType, ThemeId } from "@/game/types";
import { SWATCH_STACK, THEME_VISUALS, type ThemeFx } from "@/lib/visuals";

const LETTER_TO_TYPE: Record<string, PieceType> = {
  I: "I",
  O: "O",
  T: "T",
  S: "S",
  Z: "Z",
  J: "J",
  L: "L",
};

function cellShadow(fx: ThemeFx, color: string): string {
  switch (fx) {
    case "lcd":
      return "inset 0 0 0 1px rgba(15, 56, 15, 0.28)";
    case "bevel":
      return "inset -1px -1px 0 rgba(0, 0, 0, 0.45), inset 1px 1px 0 rgba(255, 255, 255, 0.55)";
    case "sheen":
      return `0 0 6px ${color}44, inset 0 1px 0 rgba(255, 255, 255, 0.5)`;
    case "acid":
      return `0 0 9px ${color}99, inset 0 1px 0 rgba(255, 255, 255, 0.4)`;
    default:
      return `inset 0 1px 0 rgba(255,255,255,0.4), inset 0 -2px 0 rgba(0,0,0,0.44), 0 0 5px ${color}33`;
  }
}

function FxOverlay({ fx }: { fx: ThemeFx }) {
  if (fx === "scanlines") {
    return (
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "repeating-linear-gradient(to bottom, rgba(0, 0, 0, 0.22) 0px, rgba(0, 0, 0, 0.22) 1px, transparent 1px, transparent 3px)",
        }}
        aria-hidden
      />
    );
  }
  if (fx === "lcd") {
    return (
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "linear-gradient(rgba(15, 56, 15, 0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(15, 56, 15, 0.14) 1px, transparent 1px)",
          backgroundSize: "3px 3px",
        }}
        aria-hidden
      />
    );
  }
  if (fx === "sheen") {
    return (
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(115deg, transparent 32%, rgba(255, 255, 255, 0.13) 46%, transparent 58%)",
        }}
        aria-hidden
      />
    );
  }
  if (fx === "acid") {
    return (
      <div
        className="pointer-events-none absolute inset-0"
        style={{ boxShadow: "inset 0 0 20px rgba(234, 255, 0, 0.14)" }}
        aria-hidden
      />
    );
  }
  return null;
}

type ThemeSwatchProps = {
  themeId: ThemeId;
  cell?: number;
  className?: string;
};

export function ThemeSwatch({ themeId, cell = 10, className = "" }: ThemeSwatchProps) {
  const v = THEME_VISUALS[themeId];
  const cols = SWATCH_STACK[0].length;

  return (
    <div
      className={`relative overflow-hidden rounded-md border ${className}`}
      style={
        {
          background: v.boardBg,
          borderColor: `${v.accent}40`,
          "--card-accent": v.accent,
        } as CSSProperties
      }
      role="img"
      aria-label={`${v.label} preview`}
    >
      <div
        className="relative grid p-2"
        style={{
          gridTemplateColumns: `repeat(${cols}, ${cell}px)`,
          gap: 1,
          backgroundImage: `linear-gradient(${v.gridLine} 1px, transparent 1px), linear-gradient(90deg, ${v.gridLine} 1px, transparent 1px)`,
          backgroundSize: `${cell + 1}px ${cell + 1}px`,
          backgroundPosition: "8px 8px",
        }}
      >
        {SWATCH_STACK.flatMap((row, y) =>
          row.split("").map((ch, x) => {
            const type = LETTER_TO_TYPE[ch];
            const color = type ? v.pieces[type] : null;
            return (
              <span
                key={`${x}-${y}`}
                style={
                  color
                    ? {
                        width: cell,
                        height: cell,
                        backgroundColor: color,
                        boxShadow: cellShadow(v.fx, color),
                      }
                    : { width: cell, height: cell }
                }
              />
            );
          })
        )}
        <FxOverlay fx={v.fx} />
      </div>
    </div>
  );
}
