"use client";

import type { CSSProperties } from "react";
import type { PieceType, ThemeId } from "@/game/types";
import { SWATCH_STACK, THEME_VISUALS } from "@/lib/visuals";
import { cellShadow, fxOverlaySpec } from "@/lib/theme/cellStyle";

const LETTER_TO_TYPE: Record<string, PieceType> = {
  I: "I",
  O: "O",
  T: "T",
  S: "S",
  Z: "Z",
  J: "J",
  L: "L",
};

function FxOverlay({ themeId }: { themeId: ThemeId }) {
  const spec = fxOverlaySpec(THEME_VISUALS[themeId].fx);
  if (!spec) return null;
  return <div className="pointer-events-none absolute inset-0" style={spec} aria-hidden />;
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
                        boxShadow: cellShadow(v.fx, color, 1),
                      }
                    : { width: cell, height: cell }
                }
              />
            );
          })
        )}
        <FxOverlay themeId={themeId} />
      </div>
    </div>
  );
}
