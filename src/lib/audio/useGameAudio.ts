"use client";

import { useEffect, useRef } from "react";
import type { GameState } from "@/game/types";
import type { SoundtrackId } from "@/game/types";
import { initAudio, playSfx } from "@/lib/audio/sfx";
import { startMusic, stopMusic, setMusicIntensity } from "@/lib/audio/music";

type UseGameAudioOpts = {
  state: GameState | null;
  soundtrack: SoundtrackId;
  active: boolean;
};

export function useGameAudio({ state, soundtrack, active }: UseGameAudioOpts) {
  const prevRef = useRef({
    score: 0,
    lines: 0,
    level: 1,
    combo: -1,
    status: "ready" as GameState["status"],
    pieceY: 0,
    pieceType: "" as string,
  });
  const startedRef = useRef(false);

  useEffect(() => {
    if (!active) return;
    initAudio();
  }, [active]);

  useEffect(() => {
    if (!active || !state) return;
    if (state.status === "playing" && !startedRef.current) {
      startedRef.current = true;
      startMusic(soundtrack);
    }
    if (state.status === "game-over" && startedRef.current) {
      startedRef.current = false;
      stopMusic();
    }
    return () => {
      if (!active && startedRef.current) {
        startedRef.current = false;
        stopMusic();
      }
    };
  }, [active, state, soundtrack]);

  useEffect(() => {
    if (!active || !state || state.status !== "playing") return;
    const prev = prevRef.current;
    const cur = {
      score: state.score,
      lines: state.lines,
      level: state.level,
      combo: state.combo,
      status: state.status,
      pieceY: state.activePiece.y,
      pieceType: state.activePiece.type,
    };

    if (cur.level !== prev.level && cur.level > prev.level) {
      playSfx("levelUp");
      setMusicIntensity(cur.level, false);
    }

    if (cur.lines > prev.lines) {
      const cleared = cur.lines - prev.lines;
      if (cleared >= 4) {
        playSfx("quadClear");
      } else {
        playSfx("lineClear");
      }
      if (cur.combo >= 2) {
        playSfx("combo");
      }
    }

    if (cur.pieceType !== prev.pieceType && prev.pieceType !== "") {
      playSfx("land");
    }

    prevRef.current = cur;
  }, [state, active]);

  useEffect(() => {
    if (state && state.status === "game-over") {
      playSfx("gameOver");
    }
  }, [state]);

  useEffect(() => {
    return () => {
      if (startedRef.current) {
        startedRef.current = false;
        stopMusic();
      }
    };
  }, []);
}
