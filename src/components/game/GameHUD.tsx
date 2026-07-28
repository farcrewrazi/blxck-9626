"use client";

import type { Engine } from "@/game/engine";
import type { GameConfig, GameState, Piece } from "@/game/types";
import { GameBoard } from "@/components/game/GameBoard";
import { HoldPanel } from "@/components/game/HoldPanel";
import { NextPanel } from "@/components/game/NextPanel";
import { ScoreDisplay } from "@/components/game/ScoreDisplay";
import { LevelDisplay } from "@/components/game/LevelDisplay";
import { ComboDisplay } from "@/components/game/ComboDisplay";
import { StageDisplay } from "@/components/game/StageDisplay";
import { TimerValue } from "@/components/game/TimerDisplay";
import { StatusBar } from "@/components/game/StatusBar";
import { TouchControls } from "@/components/game/TouchControls";
import { Panel } from "@/components/ui/Panel";
import { PiecePreview } from "@/components/game/PiecePreview";
import { padScore } from "@/lib/labels";
import { getSettings } from "@/lib/audio/settings";
import { setMusicMuted } from "@/lib/audio/music";
import { useTheme } from "@/lib/theme/ThemeProvider";

type GameHUDProps = {
  state: GameState;
  config: GameConfig;
  ghost: Piece;
  highScore: number;
  boardKey: number;
  engine: Engine;
  onPause: () => void;
};

const PARTICLES: Array<{
  left: number;
  top: number;
  size: number;
  delay: number;
  duration: number;
  color: string;
}> = [
  { left: 6, top: 82, size: 2, delay: 0, duration: 23, color: "rgba(34, 211, 238, 0.38)" },
  { left: 14, top: 64, size: 1.5, delay: 4, duration: 27, color: "rgba(234, 242, 255, 0.28)" },
  { left: 22, top: 90, size: 2, delay: 9, duration: 21, color: "rgba(34, 211, 238, 0.3)" },
  { left: 31, top: 72, size: 1.5, delay: 2, duration: 26, color: "rgba(168, 85, 247, 0.26)" },
  { left: 41, top: 88, size: 2, delay: 12, duration: 24, color: "rgba(34, 211, 238, 0.32)" },
  { left: 50, top: 60, size: 1.5, delay: 6, duration: 28, color: "rgba(234, 242, 255, 0.22)" },
  { left: 58, top: 84, size: 2, delay: 15, duration: 22, color: "rgba(34, 211, 238, 0.34)" },
  { left: 66, top: 70, size: 1.5, delay: 1, duration: 25, color: "rgba(255, 79, 216, 0.2)" },
  { left: 74, top: 92, size: 2, delay: 8, duration: 23, color: "rgba(34, 211, 238, 0.3)" },
  { left: 82, top: 66, size: 1.5, delay: 11, duration: 27, color: "rgba(234, 242, 255, 0.25)" },
  { left: 90, top: 86, size: 2, delay: 5, duration: 24, color: "rgba(34, 211, 238, 0.36)" },
  { left: 96, top: 74, size: 1.5, delay: 14, duration: 26, color: "rgba(168, 85, 247, 0.24)" },
];

export function GameHUD({
  state,
  config,
  ghost,
  highScore,
  boardKey,
  engine,
  onPause,
}: GameHUDProps) {
  const paused = state.status === "paused";
  const audioSettings = getSettings();
  const musicOn = !audioSettings.musicMuted && !audioSettings.muted;
  const { theme } = useTheme();
  const ambientFx = theme !== "gameboy" && theme !== "win95";
  const scanlines = theme === "arcade-96" || theme === "midnight-rave";

  return (
    <main className="bg-arcade-stage relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-2 py-3 sm:px-4">
      <div className="bg-arcade-grid animate-grid-drift pointer-events-none absolute inset-0" aria-hidden />
      {ambientFx && (
        <div
          className="animate-bg-drift pointer-events-none absolute -inset-[10%]"
          style={{
            background:
              "radial-gradient(46% 38% at 32% 24%, var(--bg-glow-cyan), transparent 70%), radial-gradient(40% 34% at 74% 78%, var(--bg-glow-purple), transparent 70%)",
          }}
          aria-hidden
        />
      )}
      {ambientFx &&
        PARTICLES.map((p, i) => (
          <span
            key={i}
            className="animate-particle-rise pointer-events-none absolute rounded-full"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
            }}
            aria-hidden
          />
        ))}
      {scanlines && (
        <div className="crt-scanlines animate-scanline-shimmer pointer-events-none fixed inset-0 z-40" aria-hidden />
      )}
      {ambientFx && <div className="crt-vignette pointer-events-none fixed inset-0 z-40" aria-hidden />}

      <div className="relative z-10 flex w-full max-w-4xl flex-col gap-2 rounded-xl border border-[color:var(--panel-border)] bg-[color:var(--panel-bg)] p-2 sm:gap-2.5 sm:p-3">
        <header className="chrome-bar flex items-center justify-between gap-3 rounded-md border border-[color:var(--hud-inset-border)] bg-[color:var(--hud-inset)] px-3 py-2">
          <div className="flex items-center gap-2">
            <span
              className="animate-pulse-glow h-1.5 w-1.5 rounded-full bg-[color:var(--accent)]"
              style={{ boxShadow: "0 0 8px var(--accent-glow)" }}
              aria-hidden
            />
            <span className="font-display text-[8px] tracking-arcade text-[color:var(--accent-2)]">
              <span className="hidden sm:inline">PLAYER 1</span>
              <span className="sm:hidden">P1</span>
            </span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="panel-title">High Score</span>
            <span className="font-display text-glow-accent text-[11px] leading-none text-[color:var(--accent)] tabular-nums">
              {padScore(highScore)}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setMusicMuted(!audioSettings.musicMuted)}
              aria-label={musicOn ? "Turn music off" : "Turn music on"}
              aria-pressed={musicOn}
              className={`font-display rounded-md border border-[color:var(--hud-inset-border)] px-2.5 py-1.5 text-[9px] transition-colors duration-150 hover:border-[color:var(--accent-border)] hover:text-[color:var(--accent)] ${
                musicOn ? "text-[color:var(--accent)]" : "text-[color:var(--text-low)] line-through"
              }`}
            >
              ♪
            </button>
            <button
              type="button"
              onClick={onPause}
              aria-label={paused ? "Resume game" : "Pause game"}
              className="font-display rounded-md border border-[color:var(--hud-inset-border)] px-2.5 py-1.5 text-[9px] text-[color:var(--text-mid)] transition-colors duration-150 hover:border-[color:var(--accent-border)] hover:text-[color:var(--accent)]"
            >
              {paused ? "▶" : "II"}
            </button>
          </div>
        </header>

        <div className="flex items-stretch justify-center gap-2 sm:gap-2.5">
          <div className="hidden w-32 flex-col gap-2 sm:flex sm:gap-2.5 lg:w-40">
            <HoldPanel heldPiece={state.heldPiece} canHold={state.canHold} />
            <Panel title="Score" accent="cyan" className="flex-1">
              <div className="flex flex-1 items-center justify-center">
                <ScoreDisplay value={state.score} />
              </div>
            </Panel>
            <Panel title="Session">
              <div className="flex flex-col gap-2.5">
                <div className="flex items-baseline justify-between">
                  <span className="text-[9px] tracking-hud text-[color:var(--text-low)]">LINES</span>
                  <span className="hud-value font-display text-[11px] leading-none">
                    {String(state.lines).padStart(3, "0")}
                  </span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-[9px] tracking-hud text-[color:var(--text-low)]">TIME</span>
                  <TimerValue startedAt={state.startedAt} status={state.status} />
                </div>
              </div>
            </Panel>
          </div>

          <div className="relative flex items-center justify-center">
            <div
              className="animate-soft-breathe pointer-events-none absolute -inset-8 rounded-full blur-3xl"
              style={{ backgroundColor: "var(--board-halo)" }}
              aria-hidden
            />
            <GameBoard
              key={boardKey}
              board={state.board}
              activePiece={state.activePiece}
              ghostPiece={ghost}
              level={state.level}
              lines={state.lines}
              combo={state.combo}
              paused={paused}
              over={state.status === "game-over"}
            />
          </div>

          <div className="hidden w-32 flex-col gap-2 sm:flex sm:gap-2.5 lg:w-40">
            <NextPanel pieces={state.nextPieces} />
            <LevelDisplay level={state.level} lines={state.lines} />
            <ComboDisplay combo={state.combo} maxCombo={state.maxCombo} />
            <StageDisplay stage={config.stage} />
          </div>
        </div>

        <div className="grid grid-cols-[auto_1fr_auto_auto] items-center gap-2 sm:hidden">
          <Panel className="px-2 py-2" bodyClassName="p-0">
            <PiecePreview type={state.heldPiece?.type ?? null} cellSize={7} dimmed={!state.canHold} />
          </Panel>
          <Panel className="py-2" bodyClassName="flex items-center justify-center px-1">
            <ScoreDisplay value={state.score} size="md" />
          </Panel>
          <Panel className="px-3 py-2" bodyClassName="p-0 flex flex-col items-center">
            <span className="text-[8px] tracking-hud text-[color:var(--text-low)]">LVL</span>
            <span className="font-display text-[11px] leading-tight text-[color:var(--accent)]">
              {String(state.level).padStart(2, "0")}
            </span>
          </Panel>
          <Panel className="px-2.5 py-2" bodyClassName="p-0">
            <PiecePreview type={state.nextPieces[0]?.type ?? null} cellSize={7} />
          </Panel>
        </div>

        <div className="flex justify-center">
          <TouchControls
            onMoveLeft={() => engine.moveLeft()}
            onMoveRight={() => engine.moveRight()}
            onSoftDrop={() => engine.softDrop()}
            onHardDrop={() => engine.hardDrop()}
            onRotateCW={() => engine.rotateCW()}
            onRotateCCW={() => engine.rotateCCW()}
            onHold={() => engine.hold()}
          />
        </div>

        <StatusBar config={config} />
      </div>
    </main>
  );
}
