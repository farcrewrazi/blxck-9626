import type { ThemeFx } from "@/lib/visuals";

export function cellShadow(fx: ThemeFx, color: string, bevelPx = 2): string {
  switch (fx) {
    case "lcd":
      return "inset 0 0 0 1px rgba(15, 56, 15, 0.32), inset 0 1px 0 rgba(155, 187, 15, 0.3)";
    case "bevel":
      return `inset ${-bevelPx}px ${-bevelPx}px 0 rgba(0, 0, 0, 0.42), inset ${bevelPx}px ${bevelPx}px 0 rgba(255, 255, 255, 0.55)`;
    case "sheen":
      return `inset 0 1px 0 rgba(255, 255, 255, 0.55), inset 0 0 10px rgba(255, 255, 255, 0.14), 0 0 8px ${color}55`;
    case "acid":
      return `0 0 10px ${color}99, 0 0 3px ${color}cc, inset 0 1px 0 rgba(255, 255, 255, 0.4)`;
    default:
      return `inset 0 1px 0 rgba(255,255,255,0.38), inset 1px 0 0 rgba(255,255,255,0.12), inset -1px 0 0 rgba(0,0,0,0.26), inset 0 -2px 0 rgba(0,0,0,0.44), 0 0 6px ${color}38`;
  }
}

export function activeCellShadow(fx: ThemeFx, color: string, bevelPx = 2): string {
  switch (fx) {
    case "lcd":
      return "inset 0 0 0 1px rgba(15, 56, 15, 0.5), inset 0 1px 0 rgba(155, 187, 15, 0.35)";
    case "bevel":
      return `inset ${-bevelPx}px ${-bevelPx}px 0 rgba(0, 0, 0, 0.42), inset ${bevelPx}px ${bevelPx}px 0 rgba(255, 255, 255, 0.6)`;
    case "sheen":
      return `inset 0 1px 0 rgba(255, 255, 255, 0.65), inset 0 0 12px rgba(255, 255, 255, 0.2), 0 0 12px ${color}77`;
    case "acid":
      return `0 0 14px ${color}bb, 0 0 4px ${color}, inset 0 1px 0 rgba(255, 255, 255, 0.45)`;
    default:
      return `inset 0 1px 0 rgba(255,255,255,0.45), inset 1px 0 0 rgba(255,255,255,0.14), inset -1px 0 0 rgba(0,0,0,0.26), inset 0 -2px 0 rgba(0,0,0,0.44), 0 0 10px ${color}66`;
  }
}

export function ghostCellStyle(fx: ThemeFx, color: string): {
  backgroundColor: string;
  boxShadow: string;
} {
  switch (fx) {
    case "lcd":
      return {
        backgroundColor: "rgba(15, 56, 15, 0.1)",
        boxShadow: "inset 0 0 0 1px rgba(15, 56, 15, 0.42)",
      };
    case "bevel":
      return {
        backgroundColor: "rgba(255, 255, 255, 0.07)",
        boxShadow: "inset 0 0 0 1px rgba(0, 0, 0, 0.4), inset 2px 2px 0 rgba(255, 255, 255, 0.22)",
      };
    case "sheen":
      return {
        backgroundColor: `${color}14`,
        boxShadow: `inset 0 0 0 1px ${color}66`,
      };
    case "acid":
      return {
        backgroundColor: `${color}0f`,
        boxShadow: `inset 0 0 0 1px ${color}70`,
      };
    default:
      return {
        backgroundColor: `${color}0d`,
        boxShadow: `inset 0 0 0 1px ${color}59`,
      };
  }
}

export type FxOverlaySpec = {
  background?: string;
  backgroundSize?: string;
  boxShadow?: string;
} | null;

export function fxOverlaySpec(fx: ThemeFx): FxOverlaySpec {
  switch (fx) {
    case "scanlines":
      return {
        background:
          "repeating-linear-gradient(to bottom, rgba(0, 0, 0, 0.22) 0px, rgba(0, 0, 0, 0.22) 1px, transparent 1px, transparent 3px)",
      };
    case "lcd":
      return {
        background:
          "linear-gradient(rgba(15, 56, 15, 0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(15, 56, 15, 0.14) 1px, transparent 1px)",
        backgroundSize: "3px 3px",
      };
    case "sheen":
      return {
        background:
          "linear-gradient(115deg, transparent 32%, rgba(255, 255, 255, 0.13) 46%, transparent 58%)",
      };
    case "acid":
      return {
        boxShadow: "inset 0 0 20px rgba(234, 255, 0, 0.14)",
      };
    default:
      return null;
  }
}
