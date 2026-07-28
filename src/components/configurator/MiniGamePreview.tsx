"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { createEngine } from "@/game/engine";
import { collides, getGhostPosition } from "@/game/collision";
import { getCells } from "@/game/pieces";
import { BOARD_HEIGHT, BOARD_WIDTH } from "@/game/types";
import type { Cell, GameConfig, GameState, Piece, PieceType } from "@/game/types";
import { CLASSIC_TO_TYPE } from "@/lib/piecePalette";
import { SOUNDTRACK_VISUALS, STAGE_VISUALS, THEME_VISUALS } from "@/lib/visuals";
import { DIFFICULTY_LABELS, MODE_LABELS, SOUNDTRACK_LABELS, STAGE_LABELS, THEME_LABELS, padScore } from "@/lib/labels";

type MiniGamePreviewProps = {
  config: GameConfig;
  compact?: boolean;
};

function pickPlan(board: Cell[][], type: PieceType): { rot: number; x: number } {
  const candidates: Array<{ rot: number; x: number; y: number }> = [];
  for (let rot = 0; rot < 4; rot++) {
    for (let x = 0; x < BOARD_WIDTH; x++) {
      const p: Piece = { type, rotation: rot, x, y: 0 };
      if (collides(board, p)) continue;
      candidates.push({ rot, x, y: getGhostPosition(board, p).y });
    }
  }
  if (candidates.length === 0) return { rot: 0, x: 4 };
  candidates.sort((a, b) => b.y - a.y);
  const top = candidates.slice(0, Math.min(4, candidates.length));
  const choice = top[Math.floor(Math.random() * top.length)];
  return { rot: choice.rot, x: choice.x };
}

export function MiniGamePreview({ config, compact = false }: MiniGamePreviewProps) {
  const [state, setState] = useState<GameState | null>(null);
  const configRef = useRef(config);
  configRef.current = config;

  const { mode, difficulty } = config;

  useEffect(() => {
    const engine = createEngine({ ...configRef.current });
    engine.start();

    let raf = 0;
    let last = 0;
    let lastPiece: Piece | null = null;
    let targetRot = 0;
    let targetX = 4;
    let cooldownUntil = 0;
    let actionAcc = 0;
    let rotateFails = 0;
    let overAt = 0;

    const loop = (t: number) => {
      if (!last) last = t;
      const dt = Math.min(t - last, 64);
      last = t;

      let s = engine.getState();
      if (s.status === "game-over") {
        if (!overAt) overAt = t;
        else if (t - overAt > 1200) {
          engine.start();
          overAt = 0;
          lastPiece = null;
        }
        setState({ ...engine.getState() });
        raf = requestAnimationFrame(loop);
        return;
      }

      engine.tick(dt);
      s = engine.getState();

      const p = s.activePiece;
      if (p !== lastPiece && s.status === "playing") {
        lastPiece = p;
        const plan = pickPlan(s.board, p.type);
        targetRot = plan.rot;
        targetX = plan.x;
        rotateFails = 0;
        actionAcc = 0;
        cooldownUntil = t + 260;
      }

      if (t >= cooldownUntil && s.status === "playing") {
        actionAcc += dt;
        while (actionAcc > 110) {
          actionAcc -= 110;
          const cur = engine.getState().activePiece;
          if (cur.rotation % 4 !== ((targetRot % 4) + 4) % 4) {
            const before = cur.rotation;
            engine.rotateCW();
            rotateFails = engine.getState().activePiece.rotation === before ? rotateFails + 1 : 0;
            if (rotateFails > 4) {
              targetRot = engine.getState().activePiece.rotation;
              rotateFails = 0;
            }
          } else if (cur.x !== targetX) {
            const before = cur.x;
            if (cur.x < targetX) engine.moveRight();
            else engine.moveLeft();
            if (engine.getState().activePiece.x === before) targetX = before;
          } else {
            engine.hardDrop();
            cooldownUntil = t + 320;
            break;
          }
        }
      }

      setState({ ...engine.getState() });
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [mode, difficulty]);

  const theme = THEME_VISUALS[config.theme];
  const stage = STAGE_VISUALS[config.stage];
  const track = SOUNDTRACK_VISUALS[config.soundtrack];
  const cell = compact ? 7 : 11;

  const colorFor = (stored: string): string => {
    const type = CLASSIC_TO_TYPE[stored];
    return type ? theme.pieces[type] : stored;
  };

  const overlay = new Map<string, "active" | "ghost">();
  const activeType: PieceType | null = state && state.status !== "game-over" ? state.activePiece.type : null;
  if (state && state.status === "playing") {
    getCells(state.activePiece).forEach((c) => overlay.set(`${c.x},${c.y}`, "active"));
  }

  const cells: ReactNode[] = [];
  for (let y = 0; y < BOARD_HEIGHT; y++) {
    for (let x = 0; x < BOARD_WIDTH; x++) {
      const stored = state?.board[y][x] ?? null;
      const key = `${x},${y}`;
      const isActive = overlay.get(key) === "active";

      let style: CSSProperties = { width: cell, height: cell };
      if (isActive && activeType) {
        const color = theme.pieces[activeType];
        style = {
          ...style,
          backgroundColor: color,
          boxShadow: `0 0 7px ${color}88, inset 0 1px 0 rgba(255,255,255,0.45)`,
        };
      } else if (stored) {
        const color = colorFor(stored);
        style = {
          ...style,
          backgroundColor: color,
          boxShadow:
            theme.fx === "bevel"
              ? "inset -1px -1px 0 rgba(0,0,0,0.45), inset 1px 1px 0 rgba(255,255,255,0.5)"
              : `inset 0 1px 0 rgba(255,255,255,0.35), inset 0 -1px 0 rgba(0,0,0,0.4), 0 0 4px ${color}2e`,
        };
      }
      cells.push(<span key={key} style={style} />);
    }
  }

  const eqBars = [0, 1, 2, 3, 4];
  const eqSpeed = 60 / track.bpm;

  const boardEl = (
    <div
      className="relative shrink-0 overflow-hidden rounded-md border"
      style={{
        background: theme.boardBg,
        borderColor: `${theme.accent}55`,
        boxShadow: `0 0 22px ${theme.glow}, inset 0 0 18px rgba(0,0,0,0.5)`,
      }}
    >
      <div
        className="relative grid p-1.5"
        style={{
          gridTemplateColumns: `repeat(${BOARD_WIDTH}, ${cell}px)`,
          gap: 1,
          backgroundImage: `linear-gradient(${theme.gridLine} 1px, transparent 1px), linear-gradient(90deg, ${theme.gridLine} 1px, transparent 1px)`,
          backgroundSize: `${cell + 1}px ${cell + 1}px`,
          backgroundPosition: "6px 6px",
        }}
      >
        {cells}
      </div>
      {(theme.fx === "scanlines" || theme.fx === "lcd") && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              theme.fx === "scanlines"
                ? "repeating-linear-gradient(to bottom, rgba(0,0,0,0.24) 0px, rgba(0,0,0,0.24) 1px, transparent 1px, transparent 3px)"
                : "linear-gradient(rgba(15,56,15,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(15,56,15,0.16) 1px, transparent 1px)",
            backgroundSize: theme.fx === "lcd" ? "3px 3px" : undefined,
          }}
          aria-hidden
        />
      )}
      {state?.status === "game-over" && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/60">
          <span className="font-display animate-blink text-[7px] tracking-arcade" style={{ color: theme.accent }}>
            REBOOTING
          </span>
        </div>
      )}
    </div>
  );

  const hudEl = (
    <div className={`flex ${compact ? "flex-col gap-2" : "w-full items-end justify-between gap-3"}`}>
      <div className={`flex ${compact ? "flex-col gap-1.5" : "items-end gap-4"}`}>
        <div className={compact ? "" : "text-right"}>
          <p className="text-[7px] font-semibold tracking-hud text-[color:var(--text-low)]">SCORE</p>
          <p
            className="hud-value font-bold tabular-nums leading-tight"
            style={{ fontSize: compact ? 11 : 15, color: theme.accent }}
          >
            {padScore(state?.score ?? 0, 7)}
          </p>
        </div>
        <div className={`flex gap-3 ${compact ? "" : "text-right"}`}>
          <div>
            <p className="text-[7px] font-semibold tracking-hud text-[color:var(--text-low)]">LVL</p>
            <p className="hud-value text-[11px] font-bold tabular-nums leading-tight">{state?.level ?? 1}</p>
          </div>
          <div>
            <p className="text-[7px] font-semibold tracking-hud text-[color:var(--text-low)]">LINES</p>
            <p className="hud-value text-[11px] font-bold tabular-nums leading-tight">{state?.lines ?? 0}</p>
          </div>
        </div>
      </div>
      <div className="flex h-4 items-end gap-[2px]" aria-hidden>
        {eqBars.map((i) => (
          <span
            key={i}
            className="animate-eq w-[3px] origin-bottom rounded-sm"
            style={{
              height: "100%",
              backgroundColor: track.accent,
              animationDuration: `${(eqSpeed * (1.6 + (i % 3) * 0.5)).toFixed(2)}s`,
              animationDelay: `${(i * 0.13).toFixed(2)}s`,
            }}
          />
        ))}
      </div>
    </div>
  );

  return (
    <div
      className={`relative overflow-hidden rounded-panel border border-[color:var(--panel-border)] ${
        compact ? "inline-flex items-center gap-3 p-2.5" : "w-full p-4"
      }`}
      style={{ background: stage.bg, boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}
    >
      {!compact && (
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 text-[8px] font-semibold tracking-hud text-[color:var(--text-mid)]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-arcade-red shadow-glow-red" aria-hidden />
            LIVE PREVIEW
          </span>
          <span
            className="rounded-sm border px-1.5 py-0.5 text-[7px] font-semibold tracking-hud"
            style={{ borderColor: `${theme.accent}55`, color: theme.accent }}
          >
            {MODE_LABELS[config.mode].toUpperCase()} · {DIFFICULTY_LABELS[config.difficulty].toUpperCase()}
          </span>
        </div>
      )}

      {compact ? (
        <>
          {boardEl}
          {hudEl}
        </>
      ) : (
        <>
          <div className="flex justify-center">{boardEl}</div>
          <div className="mt-3">{hudEl}</div>
          <p className="mt-3 border-t border-white/[0.07] pt-2.5 text-center text-[8px] tracking-hud text-[color:var(--text-low)]">
            {THEME_LABELS[config.theme].toUpperCase()} · {SOUNDTRACK_LABELS[config.soundtrack].toUpperCase()} ·{" "}
            {STAGE_LABELS[config.stage].toUpperCase()}
          </p>
        </>
      )}
    </div>
  );
}
