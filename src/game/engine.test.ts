import { describe, it, expect } from "vitest";
import { createEngine } from "./engine";
import type { GameConfig } from "./types";

const defaultConfig: GameConfig = {
  mode: "solo",
  theme: "arcade-96",
  soundtrack: "synthwave",
  stage: "neon-arcade",
  difficulty: "normal",
};

describe("engine", () => {
  it("starts in ready state", () => {
    const engine = createEngine(defaultConfig);
    expect(engine.getState().status).toBe("ready");
  });

  it("transitions to playing on start", () => {
    const engine = createEngine(defaultConfig);
    engine.start();
    expect(engine.getState().status).toBe("playing");
  });

  it("moves piece left and right", () => {
    const engine = createEngine(defaultConfig);
    engine.start();
    const initialX = engine.getState().activePiece.x;
    engine.moveRight();
    expect(engine.getState().activePiece.x).toBe(initialX + 1);
    engine.moveLeft();
    expect(engine.getState().activePiece.x).toBe(initialX);
  });

  it("hard drop locks piece and spawns next", () => {
    const engine = createEngine(defaultConfig);
    engine.start();
    engine.hardDrop();
    const state = engine.getState();
    expect(state.score).toBeGreaterThan(0);
    expect(state.activePiece.y).toBeLessThan(5);
  });

  it("hold swaps piece", () => {
    const engine = createEngine(defaultConfig);
    engine.start();
    const original = engine.getState().activePiece.type;
    engine.hold();
    expect(engine.getState().heldPiece?.type).toBe(original);
    expect(engine.getState().canHold).toBe(false);
  });

  it("cannot hold twice without dropping", () => {
    const engine = createEngine(defaultConfig);
    engine.start();
    engine.hold();
    const afterFirst = engine.getState().activePiece.type;
    engine.hold();
    expect(engine.getState().activePiece.type).toBe(afterFirst);
  });

  it("pauses and resumes", () => {
    const engine = createEngine(defaultConfig);
    engine.start();
    engine.pause();
    expect(engine.getState().status).toBe("paused");
    engine.resume();
    expect(engine.getState().status).toBe("playing");
  });

  it("tick does nothing when paused", () => {
    const engine = createEngine(defaultConfig);
    engine.start();
    engine.pause();
    const y = engine.getState().activePiece.y;
    engine.tick(1000);
    expect(engine.getState().activePiece.y).toBe(y);
  });

  it("gravity moves piece down over time", () => {
    const engine = createEngine(defaultConfig);
    engine.start();
    const y = engine.getState().activePiece.y;
    engine.tick(2000);
    expect(engine.getState().activePiece.y).toBeGreaterThan(y);
  });

  it("completes a full game to game-over via hard drops", () => {
    const engine = createEngine(defaultConfig);
    engine.start();
    for (let i = 0; i < 200; i++) {
      engine.hardDrop();
      if (engine.getState().status === "game-over") break;
    }
    expect(engine.getState().status).toBe("game-over");
    expect(engine.getState().endedAt).not.toBeNull();
  });
});
