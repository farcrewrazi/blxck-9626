import { describe, it, expect } from "vitest";
import type { Cell, SoundtrackId } from "@/game/types";
import { BOARD_HEIGHT, BOARD_WIDTH } from "@/game/types";
import {
  TRACKS,
  STEPS_PER_BAR,
  intensityTierForLevel,
  effectiveTier,
  isDangerStack,
  pitchClass,
} from "./theory";

const TRACK_IDS = Object.keys(TRACKS) as SoundtrackId[];

function emptyBoard(): Cell[][] {
  return Array.from({ length: BOARD_HEIGHT }, () =>
    Array.from({ length: BOARD_WIDTH }, () => null as Cell)
  );
}

describe("intensityTierForLevel", () => {
  it("maps levels to blueprint tiers", () => {
    expect(intensityTierForLevel(1)).toBe(0);
    expect(intensityTierForLevel(3)).toBe(0);
    expect(intensityTierForLevel(4)).toBe(1);
    expect(intensityTierForLevel(7)).toBe(1);
    expect(intensityTierForLevel(8)).toBe(2);
    expect(intensityTierForLevel(12)).toBe(2);
    expect(intensityTierForLevel(13)).toBe(3);
    expect(intensityTierForLevel(20)).toBe(3);
  });
});

describe("effectiveTier", () => {
  it("raises the tier by one in the danger zone, capped at 3", () => {
    expect(effectiveTier(1, false)).toBe(0);
    expect(effectiveTier(1, true)).toBe(1);
    expect(effectiveTier(4, true)).toBe(2);
    expect(effectiveTier(8, true)).toBe(3);
    expect(effectiveTier(13, true)).toBe(3);
    expect(effectiveTier(13, false)).toBe(3);
  });
});

describe("isDangerStack", () => {
  it("is false for an empty board", () => {
    expect(isDangerStack(emptyBoard())).toBe(false);
  });

  it("is false when the stack is only near the bottom", () => {
    const board = emptyBoard();
    board[BOARD_HEIGHT - 1][4] = "#fff";
    board[BOARD_HEIGHT - 2][4] = "#fff";
    expect(isDangerStack(board)).toBe(false);
  });

  it("is true once a cell reaches the top rows", () => {
    const board = emptyBoard();
    board[4][2] = "#fff";
    expect(isDangerStack(board)).toBe(true);
  });

  it("is false just below the danger threshold", () => {
    const board = emptyBoard();
    board[5][2] = "#fff";
    expect(isDangerStack(board)).toBe(false);
  });
});

describe("track structure", () => {
  it("has one chord per bar and steps in range", () => {
    for (const id of TRACK_IDS) {
      const t = TRACKS[id];
      expect(t.chords.length, `${id} chords`).toBe(t.bars);

      const total = t.bars * STEPS_PER_BAR;
      for (const ev of t.melody) {
        expect(ev.step, `${id} melody step`).toBeGreaterThanOrEqual(0);
        expect(ev.step, `${id} melody step`).toBeLessThan(total);
        expect(ev.dur, `${id} melody dur`).toBeGreaterThan(0);
      }

      for (const steps of [t.bass.sparse, t.bass.full, t.drums.kick, t.drums.snare, t.drums.hat, t.drums.openHat]) {
        for (const s of steps) {
          expect(s, `${id} drum/bass step`).toBeGreaterThanOrEqual(0);
          expect(s, `${id} drum/bass step`).toBeLessThan(STEPS_PER_BAR);
        }
      }
    }
  });

  it("keeps every note inside the track scale", () => {
    for (const id of TRACK_IDS) {
      const t = TRACKS[id];
      for (const ev of t.melody) {
        expect(t.scale, `${id} melody note ${ev.note}`).toContain(pitchClass(ev.note));
      }
      for (const chord of t.chords) {
        expect(t.scale, `${id} bass ${chord.bass}`).toContain(pitchClass(chord.bass));
        expect(t.scale, `${id} fifth ${chord.fifth}`).toContain(pitchClass(chord.fifth));
        for (const tone of chord.tones) {
          expect(t.scale, `${id} tone ${tone}`).toContain(pitchClass(tone));
        }
      }
    }
  });

  it("has no overlapping melody notes", () => {
    for (const id of TRACK_IDS) {
      const t = TRACKS[id];
      const sorted = [...t.melody].sort((a, b) => a.step - b.step);
      for (let i = 1; i < sorted.length; i++) {
        const prev = sorted[i - 1];
        expect(sorted[i].step, `${id} overlap at step ${prev.step}`).toBeGreaterThanOrEqual(
          prev.step + prev.dur
        );
      }
    }
  });
});

describe("8-bit-classic (Korobeiniki in E minor)", () => {
  const t = TRACKS["8-bit-classic"];

  it("runs the classic minor progression", () => {
    expect(t.bars).toBe(8);
    expect(t.chords.map((c) => pitchClass(c.bass))).toEqual(["E", "E", "D", "G", "A", "E", "D", "E"]);
  });

  it("lands chord tones on bar downbeats", () => {
    for (const ev of t.melody) {
      if (ev.step % STEPS_PER_BAR !== 0) continue;
      const bar = Math.floor(ev.step / STEPS_PER_BAR);
      const tones = t.chords[bar].tones.map(pitchClass);
      expect(tones, `downbeat ${ev.note} over bar ${bar + 1}`).toContain(pitchClass(ev.note));
    }
  });

  it("opens on the iconic pickup figure", () => {
    const first = t.melody.slice(0, 3).map((ev) => ev.note);
    expect(first).toEqual(["B4", "F#4", "G4"]);
  });
});
