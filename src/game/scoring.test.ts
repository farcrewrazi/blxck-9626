import { describe, it, expect } from "vitest";
import {
  scoreLineClear,
  scoreSoftDrop,
  scoreHardDrop,
  comboBonus,
  backToBackBonus,
  perfectClearBonus,
} from "./scoring";

describe("scoring", () => {
  it("scores single line as 100 × level", () => {
    expect(scoreLineClear(1, 1).baseScore).toBe(100);
    expect(scoreLineClear(1, 5).baseScore).toBe(500);
  });

  it("scores double as 300 × level", () => {
    expect(scoreLineClear(2, 1).baseScore).toBe(300);
    expect(scoreLineClear(2, 3).baseScore).toBe(900);
  });

  it("scores triple as 500 × level", () => {
    expect(scoreLineClear(3, 2).baseScore).toBe(1000);
  });

  it("scores tetris as 800 × level", () => {
    expect(scoreLineClear(4, 1).baseScore).toBe(800);
    expect(scoreLineClear(4, 10).baseScore).toBe(8000);
  });

  it("flags tetris correctly", () => {
    expect(scoreLineClear(4, 1).isTetris).toBe(true);
    expect(scoreLineClear(3, 1).isTetris).toBe(false);
  });

  it("scores soft drop as 1 per cell", () => {
    expect(scoreSoftDrop(5)).toBe(5);
  });

  it("scores hard drop as 2 per cell", () => {
    expect(scoreHardDrop(5)).toBe(10);
  });

  it("returns 0 combo bonus for combo <= 0", () => {
    expect(comboBonus(0, 1)).toBe(0);
    expect(comboBonus(-1, 1)).toBe(0);
  });

  it("calculates combo bonus", () => {
    expect(comboBonus(3, 2)).toBe(300);
  });

  it("calculates back-to-back bonus as 50% of base", () => {
    expect(backToBackBonus(800)).toBe(400);
  });

  it("calculates perfect clear bonus", () => {
    expect(perfectClearBonus(5)).toBe(5000);
  });
});
