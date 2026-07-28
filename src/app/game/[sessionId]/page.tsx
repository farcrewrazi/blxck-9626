"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { createEngine, type Engine } from "@/game/engine";
import { bindInput } from "@/game/input";
import type { GameState, GameConfig } from "@/game/types";
import { GameBoard } from "@/components/game/GameBoard";
import { PiecePreview } from "@/components/game/PiecePreview";
import { ScoreCounter } from "@/components/game/ScoreCounter";

const defaultConfig: GameConfig = {
  mode: "solo",
  theme: "arcade-96",
  soundtrack: "synthwave",
  stage: "neon-arcade",
  difficulty: "normal",
};

export default function GamePage() {
  const router = useRouter();
  const engineRef = useRef<Engine | null>(null);
  const [state, setState] = useState<GameState | null>(null);
  const [paused, setPaused] = useState(false);
  const rafRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);

  const togglePause = useCallback(() => {
    const engine = engineRef.current;
    if (!engine) return;
    const s = engine.getState();
    if (s.status === "playing") {
      engine.pause();
      setPaused(true);
    } else if (s.status === "paused") {
      engine.resume();
      setPaused(false);
    }
  }, []);

  useEffect(() => {
    const engine = createEngine(defaultConfig);
    engineRef.current = engine;
    engine.start();
    setState({ ...engine.getState() });

    const unbind = bindInput(engine, togglePause);

    function loop(time: number) {
      if (lastTimeRef.current === 0) lastTimeRef.current = time;
      const delta = time - lastTimeRef.current;
      lastTimeRef.current = time;

      engine.tick(delta);
      const s = engine.getState();
      setState({ ...s });

      if (s.status === "game-over") {
        const sessionId = `solo-${Date.now()}`;
        sessionStorage.setItem(
          `result-${sessionId}`,
          JSON.stringify({
            score: s.score,
            lines: s.lines,
            level: s.level,
            maxCombo: s.maxCombo,
            durationMs: (s.endedAt ?? Date.now()) - s.startedAt,
          })
        );
        router.push(`/result/${sessionId}`);
        return;
      }

      rafRef.current = requestAnimationFrame(loop);
    }

    rafRef.current = requestAnimationFrame(loop);

    return () => {
      unbind();
      cancelAnimationFrame(rafRef.current);
    };
  }, [router, togglePause]);

  if (!state) return null;

  const engine = engineRef.current!;
  const ghost = engine.getGhost();

  return (
    <main className="flex min-h-screen items-center justify-center gap-6 p-4">
      <div className="flex flex-col gap-4">
        <PiecePreview piece={state.heldPiece} label="HOLD" />
        <ScoreCounter value={state.score} label="SCORE" />
        <div className="flex flex-col items-center">
          <span className="font-display text-[10px] text-neutral-500">LINES</span>
          <span className="font-display text-sm text-neutral-300">{state.lines}</span>
        </div>
      </div>

      <div className="relative">
        <GameBoard
          board={state.board}
          activePiece={state.activePiece}
          ghostPiece={ghost}
        />
        {paused && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/80">
            <span className="font-display text-xl text-arcade-purple">PAUSED</span>
            <button
              onClick={togglePause}
              className="rounded border border-arcade-cyan px-6 py-2 font-display text-xs text-arcade-cyan hover:bg-arcade-cyan hover:text-black"
            >
              RESUME
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-4">
        {state.nextPieces.slice(0, 3).map((p, i) => (
          <PiecePreview key={i} piece={p} label={i === 0 ? "NEXT" : ""} />
        ))}
        <div className="flex flex-col items-center">
          <span className="font-display text-[10px] text-neutral-500">LEVEL</span>
          <span className="font-display text-sm text-arcade-green">{state.level}</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="font-display text-[10px] text-neutral-500">COMBO</span>
          <span className="font-display text-sm text-arcade-purple">
            {state.combo > 0 ? `×${state.combo}` : "—"}
          </span>
        </div>
      </div>
    </main>
  );
}
