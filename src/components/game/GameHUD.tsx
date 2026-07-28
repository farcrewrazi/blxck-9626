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

type GameHUDProps = {
  state: GameState;
  config: GameConfig;
  ghost: Piece;
  highScore: number;
  boardKey: number;
  engine: Engine;
  onPause: () => void;
};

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

  return (
    <main className="bg-arcade-stage relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-2 py-3 sm:px-4">
      <div className="bg-arcade-grid animate-grid-drift pointer-events-none absolute inset-0" aria-hidden />
      <div className="crt-scanlines pointer-events-none fixed inset-0 z-40 opacity-50" aria-hidden />
      <div className="crt-vignette pointer-events-none fixed inset-0 z-40" aria-hidden />

      <div className="relative z-10 flex w-full max-w-4xl flex-col gap-2 rounded-xl border border-white/[0.05] bg-white/[0.015] p-2 sm:gap-2.5 sm:p-3">
        <header className="flex items-center justify-between gap-3 rounded-md border border-white/[0.05] bg-black/30 px-3 py-2">
          <span className="font-display hidden text-[8px] tracking-arcade text-arcade-magenta/80 sm:block">
            PLAYER 1
          </span>
          <div className="flex flex-col items-center gap-1">
            <span className="panel-title">High Score</span>
            <span className="font-display text-[11px] leading-none text-arcade-amber text-glow-soft tabular-nums">
              {padScore(highScore)}
            </span>
          </div>
          <button
            type="button"
            onClick={onPause}
            aria-label={paused ? "Resume game" : "Pause game"}
            className="font-display rounded-md border border-arcade-line px-2.5 py-1.5 text-[9px] text-[color:var(--text-mid)] transition-colors duration-150 hover:border-arcade-cyan/60 hover:text-arcade-cyan hover:shadow-glow-cyan"
          >
            {paused ? "▶" : "II"}
          </button>
        </header>

        <div className="flex items-stretch justify-center gap-2 sm:gap-2.5">
          <div className="hidden w-32 flex-col gap-2 sm:flex lg:w-40">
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
              className="animate-soft-breathe pointer-events-none absolute -inset-8 rounded-full bg-arcade-cyan/[0.06] blur-3xl"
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
            />
          </div>

          <div className="hidden w-32 flex-col gap-2 sm:flex lg:w-40">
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
            <span className="font-display text-[11px] leading-tight text-arcade-green">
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
