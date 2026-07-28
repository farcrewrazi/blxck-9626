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

const SOFT_DROP_REPEAT_MS = 50;

export function bindInput(engine: Engine, onPauseToggle?: () => void): () => void {
  let softDropInterval: ReturnType<typeof setInterval> | null = null;

  function startSoftDrop() {
    if (softDropInterval) return;
    engine.softDrop();
    softDropInterval = setInterval(() => engine.softDrop(), SOFT_DROP_REPEAT_MS);
  }

  function stopSoftDrop() {
    if (softDropInterval) {
      clearInterval(softDropInterval);
      softDropInterval = null;
    }
  }

  function handleKeyDown(e: KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      startSoftDrop();
      return;
    }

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

  function handleKeyUp(e: KeyboardEvent) {
    if (e.key === "ArrowDown") stopSoftDrop();
  }

  window.addEventListener("keydown", handleKeyDown);
  window.addEventListener("keyup", handleKeyUp);
  return () => {
    stopSoftDrop();
    window.removeEventListener("keydown", handleKeyDown);
    window.removeEventListener("keyup", handleKeyUp);
  };
}
