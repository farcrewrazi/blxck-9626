"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { createEngine, type Engine } from "@/game/engine";
import { bindInput } from "@/game/input";
import type { GameState } from "@/game/types";
import { loadGameConfig } from "@/lib/gameConfig";
import { GameHUD } from "@/components/game/GameHUD";
import { PauseModal } from "@/components/game/PauseModal";
import { GameOverModal } from "@/components/game/GameOverModal";
import { ReadyOverlay, CONTROLS_SEEN_KEY } from "@/components/game/ReadyOverlay";
import { useGameAudio } from "@/lib/audio/useGameAudio";
import { useTheme } from "@/lib/theme/ThemeProvider";

type GameOverSummary = {
  sessionId: string;
  score: number;
  lines: number;
  level: number;
  maxCombo: number;
  durationMs: number;
  isPersonalBest: boolean;
};

function readPersonalBest(): number {
  if (typeof window === "undefined") return 0;
  return Number(localStorage.getItem("personal-best") ?? "0") || 0;
}

export default function GamePage() {
  const router = useRouter();
  const { setTheme } = useTheme();
  const engineRef = useRef<Engine | null>(null);
  const [state, setState] = useState<GameState | null>(null);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState<GameOverSummary | null>(null);
  const [boardKey, setBoardKey] = useState(0);
  const rafRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);
  const gameOverHandledRef = useRef(false);

  const togglePause = useCallback(() => {
    const engine = engineRef.current;
    if (!engine) return;
    const s = engine.getState();
    if (s.status === "playing") engine.pause();
    else if (s.status === "paused") engine.resume();
  }, []);

  const begin = useCallback(() => {
    engineRef.current?.start();
  }, []);

  useEffect(() => {
    setHighScore(readPersonalBest());
  }, []);

  useEffect(() => {
    const config = loadGameConfig();
    setTheme(config.theme);
    const engine = createEngine({ ...config, mode: "solo" });
    engineRef.current = engine;
    let controlsSeen = false;
    try {
      controlsSeen = localStorage.getItem(CONTROLS_SEEN_KEY) === "1";
    } catch {}
    if (controlsSeen) engine.start();
    setState({ ...engine.getState() });

    const unbind = bindInput(engine, togglePause);

    function loop(time: number) {
      if (lastTimeRef.current === 0) lastTimeRef.current = time;
      const delta = time - lastTimeRef.current;
      lastTimeRef.current = time;

      engine.tick(delta);
      const s = engine.getState();
      setState({ ...s });

      if (s.status === "game-over" && !gameOverHandledRef.current) {
        gameOverHandledRef.current = true;
        const durationMs = (s.endedAt ?? Date.now()) - s.startedAt;
        const previousBest = readPersonalBest();
        const isPersonalBest = s.score > previousBest;
        if (isPersonalBest) {
          localStorage.setItem("personal-best", String(s.score));
        }
        const sessionId = `solo-${Date.now()}`;
        sessionStorage.setItem(
          `result-${sessionId}`,
          JSON.stringify({
            score: s.score,
            lines: s.lines,
            level: s.level,
            maxCombo: s.maxCombo,
            durationMs,
            isPersonalBest,
          })
        );
        setHighScore(Math.max(previousBest, s.score));
        setGameOver({
          sessionId,
          score: s.score,
          lines: s.lines,
          level: s.level,
          maxCombo: s.maxCombo,
          durationMs,
          isPersonalBest,
        });
      }

      rafRef.current = requestAnimationFrame(loop);
    }

    rafRef.current = requestAnimationFrame(loop);

    return () => {
      unbind();
      cancelAnimationFrame(rafRef.current);
    };
  }, [togglePause, setTheme]);

  const restart = useCallback(() => {
    const engine = engineRef.current;
    if (!engine) return;
    engine.start();
    gameOverHandledRef.current = false;
    setGameOver(null);
    setBoardKey((k) => k + 1);
  }, []);

  const quitToMenu = useCallback(() => {
    router.push("/");
  }, [router]);

  const config = engineRef.current?.getConfig() ?? null;
  useGameAudio({ state, soundtrack: config?.soundtrack ?? "breakbeat", active: !!state });

  if (!state) return null;

  const engine = engineRef.current!;
  const ghost = engine.getGhost();
  const paused = state.status === "paused";

  return (
    <>
      <GameHUD
        state={state}
        config={engine.getConfig()}
        ghost={ghost}
        highScore={highScore}
        boardKey={boardKey}
        engine={engine}
        onPause={togglePause}
      />

      <AnimatePresence>
        {state.status === "ready" && (
          <ReadyOverlay config={engine.getConfig()} onStart={begin} />
        )}

        {paused && !gameOver && (
          <PauseModal
            onResume={togglePause}
            onRestart={restart}
            onQuit={quitToMenu}
          />
        )}

        {gameOver && (
          <GameOverModal
            score={gameOver.score}
            lines={gameOver.lines}
            level={gameOver.level}
            maxCombo={gameOver.maxCombo}
            durationMs={gameOver.durationMs}
            isPersonalBest={gameOver.isPersonalBest}
            onPlayAgain={restart}
            onViewResults={() => router.push(`/result/${gameOver.sessionId}`)}
            onMainMenu={quitToMenu}
          />
        )}
      </AnimatePresence>
    </>
  );
}
