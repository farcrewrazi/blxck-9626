"use client";

import { useMemo } from "react";
import type { PieceType } from "@/game/types";
import { PIECE_COLORS } from "@/game/pieces";
import { useAccessibility } from "@/lib/accessibility";

export const COLORBLIND_PALETTE: Record<PieceType, string> = {
  I: "#56b4e9",
  O: "#f0e442",
  T: "#cc79a7",
  S: "#009e73",
  Z: "#d55e00",
  J: "#0072b2",
  L: "#e69f00",
};

export const CLASSIC_TO_TYPE = Object.fromEntries(
  (Object.keys(PIECE_COLORS) as PieceType[]).map((type) => [PIECE_COLORS[type], type])
) as Record<string, PieceType>;

export function usePiecePalette(): Record<PieceType, string> {
  const { palette } = useAccessibility();
  return palette === "colorblind" ? COLORBLIND_PALETTE : PIECE_COLORS;
}

export function useCellColorMapper(): (storedColor: string) => string {
  const { palette } = useAccessibility();
  return useMemo(() => {
    if (palette !== "colorblind") return (color: string) => color;
    return (color: string) => {
      const type = CLASSIC_TO_TYPE[color];
      return type ? COLORBLIND_PALETTE[type] : color;
    };
  }, [palette]);
}
