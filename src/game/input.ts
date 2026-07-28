import type { Engine } from "./engine";

export type InputAction =
  | "move-left"
  | "move-right"
  | "soft-drop"
  | "hard-drop"
  | "rotate-cw"
  | "rotate-ccw"
  | "hold"
  | "pause";

const KEY_MAP: Record<string, InputAction> = {
  ArrowLeft: "move-left",
  ArrowRight: "move-right",
  ArrowDown: "soft-drop",
  " ": "rotate-cw",
  ArrowUp: "rotate-cw",
  x: "rotate-cw",
  X: "rotate-cw",
  z: "rotate-ccw",
  Z: "rotate-ccw",
  c: "hold",
  C: "hold",
  Escape: "pause",
};

export function bindInput(engine: Engine, onPauseToggle?: () => void): () => void {
  function handleKeyDown(e: KeyboardEvent) {
    const action = KEY_MAP[e.key];
    if (!action) return;
    e.preventDefault();

    switch (action) {
      case "move-left":
        engine.moveLeft();
        break;
      case "move-right":
        engine.moveRight();
        break;
      case "soft-drop":
        engine.softDrop();
        break;
      case "hard-drop":
        engine.hardDrop();
        break;
      case "rotate-cw":
        engine.rotateCW();
        break;
      case "rotate-ccw":
        engine.rotateCCW();
        break;
      case "hold":
        engine.hold();
        break;
      case "pause":
        onPauseToggle?.();
        break;
    }
  }

  window.addEventListener("keydown", handleKeyDown);
  return () => window.removeEventListener("keydown", handleKeyDown);
}
