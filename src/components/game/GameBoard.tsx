"use client";

import { useEffect, useRef, useState } from "react";
import type { Cell, Piece } from "@/game/types";
import { BOARD_WIDTH, BOARD_HEIGHT } from "@/game/types";
import { getCells } from "@/game/pieces";
import { useCellColorMapper, usePiecePalette } from "@/lib/piecePalette";

type GameBoardProps = {
  board: Cell[][];
  activePiece: Piece;
  ghostPiece: Piece;
  level: number;
  lines: number;
  combo: number;
  paused: boolean;
  className?: string;
};

const DEFAULT_SIZE =
  "h-[min(56dvh,calc((100vw-40px)*0.5))] sm:h-[min(62dvh,calc((100vw-330px)*0.5))] lg:h-[min(74vh,calc((100vw-452px)*0.5))]";

const CLEAR_LABELS: Record<number, string> = {
  1: "SINGLE",
  2: "DOUBLE",
  3: "TRIPLE",
  4: "TETRIS",
};

type Callout = {
  id: number;
  label: string;
  combo: number;
  tetris: boolean;
};

function toKeys(piece: Piece): Set<string> {
  return new Set(getCells(piece).map((c) => `${c.x},${c.y}`));
}

function stackIsDangerous(board: Cell[][]): boolean {
  for (let y = 0; y < 4; y++) {
    if (board[y].some((cell) => cell !== null)) return true;
  }
  return false;
}

function clearedRowIndices(board: Cell[][], lockedPiece: Piece): number[] {
  const fill = board.map((row) => row.filter((c) => c !== null).length);
  for (const c of getCells(lockedPiece)) {
    if (c.y >= 0 && c.y < BOARD_HEIGHT && c.x >= 0 && c.x < BOARD_WIDTH) {
      fill[c.y] += 1;
    }
  }
  const rows: number[] = [];
  fill.forEach((count, y) => {
    if (count >= BOARD_WIDTH) rows.push(y);
  });
  return rows;
}

export function GameBoard({
  board,
  activePiece,
  ghostPiece,
  level,
  lines,
  combo,
  paused,
  className = DEFAULT_SIZE,
}: GameBoardProps) {
  const palette = usePiecePalette();
  const mapCellColor = useCellColorMapper();

  const activeCells = toKeys(activePiece);
  const ghostCells = toKeys(ghostPiece);
  const activeColor = palette[activePiece.type];
  const danger = stackIsDangerous(board);

  const prevBoardRef = useRef(board);
  const prevActiveRef = useRef(activePiece);
  const prevLinesRef = useRef(lines);
  const prevLevelRef = useRef(level);
  const [shakeKey, setShakeKey] = useState(0);
  const [flash, setFlash] = useState<{ id: number; rows: number[]; tetris: boolean } | null>(null);
  const [callout, setCallout] = useState<Callout | null>(null);
  const [levelBanner, setLevelBanner] = useState<{ id: number; level: number } | null>(null);

  useEffect(() => {
    const prevBoard = prevBoardRef.current;
    const lockedPiece = prevActiveRef.current;
    const locked = prevBoard !== board;
    prevBoardRef.current = board;
    prevActiveRef.current = activePiece;
    if (!locked) return;

    setShakeKey((k) => k + 1);

    const diff = lines - prevLinesRef.current;
    prevLinesRef.current = lines;
    if (diff > 0) {
      const tetris = diff >= 4;
      setFlash({ id: Date.now(), rows: clearedRowIndices(prevBoard, lockedPiece), tetris });
      setCallout({ id: Date.now(), label: CLEAR_LABELS[diff] ?? "CLEAR", combo, tetris });
    }
  }, [board, activePiece, lines, combo]);

  useEffect(() => {
    if (level === prevLevelRef.current) return;
    prevLevelRef.current = level;
    setLevelBanner({ id: Date.now(), level });
  }, [level]);

  useEffect(() => {
    if (!flash) return;
    const t = setTimeout(() => setFlash(null), 340);
    return () => clearTimeout(t);
  }, [flash]);

  useEffect(() => {
    if (!callout) return;
    const t = setTimeout(() => setCallout(null), 1050);
    return () => clearTimeout(t);
  }, [callout]);

  useEffect(() => {
    if (!levelBanner) return;
    const t = setTimeout(() => setLevelBanner(null), 1450);
    return () => clearTimeout(t);
  }, [levelBanner]);

  return (
    <div
      className={`relative rounded-md bg-[#070c18] p-px shadow-board ${
        danger ? "outline outline-1 outline-arcade-red/40" : ""
      } ${className}`}
      style={{ aspectRatio: `${BOARD_WIDTH} / ${BOARD_HEIGHT}` }}
      role="img"
      aria-label="Game board"
    >
      <div
        key={shakeKey}
        className={`h-full w-full ${shakeKey > 0 ? "animate-lock-shake" : ""}`}
      >
        <div
          className="grid h-full w-full overflow-hidden rounded-[5px]"
          style={{
            gridTemplateColumns: `repeat(${BOARD_WIDTH}, 1fr)`,
            gridTemplateRows: `repeat(${BOARD_HEIGHT}, 1fr)`,
            gap: "1px",
            backgroundColor: "rgba(94, 130, 195, 0.07)",
          }}
        >
          {board.map((row, y) =>
            row.map((cell, x) => {
              const key = `${x},${y}`;
              const isActive = activeCells.has(key) && !paused;
              const isGhost = !isActive && !cell && ghostCells.has(key);

              if (isActive) {
                return (
                  <div
                    key={key}
                    className="board-cell-locked rounded-cell"
                    style={{
                      backgroundColor: activeColor,
                      boxShadow: `0 0 10px ${activeColor}66, inset 0 2px 0 rgba(255,255,255,0.5), inset 0 -2px 0 rgba(0,0,0,0.42)`,
                    }}
                  />
                );
              }
              if (isGhost) {
                return (
                  <div
                    key={key}
                    className="rounded-cell"
                    style={{
                      backgroundColor: `${activeColor}10`,
                      boxShadow: `inset 0 0 0 1.5px ${activeColor}4d`,
                    }}
                  />
                );
              }
              if (cell) {
                return (
                  <div
                    key={key}
                    className="board-cell-locked rounded-cell"
                    style={{
                      backgroundColor: mapCellColor(cell),
                      boxShadow:
                        "inset 0 2px 0 rgba(255,255,255,0.3), inset 0 -2px 0 rgba(0,0,0,0.42)",
                    }}
                  />
                );
              }
              return <div key={key} className="rounded-cell bg-[#070c18]" />;
            })
          )}
        </div>

        <div className="crt-scanlines pointer-events-none absolute inset-0 rounded-md opacity-60" aria-hidden />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 rounded-t-md bg-gradient-to-b from-white/[0.05] to-transparent"
          style={{ height: "20%" }}
          aria-hidden
        />
      </div>

        {danger && (
          <div
            className="animate-danger-pulse pointer-events-none absolute inset-0 rounded-md"
            style={{ boxShadow: "inset 0 0 34px rgba(248, 113, 113, 0.35)" }}
            aria-hidden
          />
        )}

        {flash && (
          <div key={flash.id} className="pointer-events-none absolute inset-0" aria-hidden>
            {flash.rows.map((y) => (
              <div
                key={y}
                className="animate-row-flash absolute inset-x-0"
                style={{
                  top: `${(y / BOARD_HEIGHT) * 100}%`,
                  height: `${100 / BOARD_HEIGHT}%`,
                  background: flash.tetris
                    ? "linear-gradient(90deg, transparent, rgba(255,79,216,0.5) 22%, rgba(255,236,250,0.68) 50%, rgba(255,79,216,0.5) 78%, transparent)"
                    : "linear-gradient(90deg, transparent, rgba(34,211,238,0.45) 22%, rgba(224,242,254,0.65) 50%, rgba(34,211,238,0.45) 78%, transparent)",
                  boxShadow: flash.tetris
                    ? "0 0 12px rgba(255,79,216,0.35)"
                    : "0 0 10px rgba(34,211,238,0.3)",
                }}
              />
            ))}
            {flash.tetris && (
              <div
                className="animate-row-flash absolute inset-0 rounded-md"
                style={{ background: "rgba(255,79,216,0.08)" }}
              />
            )}
          </div>
        )}

        {callout && (
          <div
            key={callout.id}
            className="pointer-events-none absolute inset-x-0 top-[40%] flex flex-col items-center gap-1.5"
            aria-live="polite"
          >
            <span
              className={`animate-callout-rise font-display text-[11px] tracking-arcade ${
                callout.tetris ? "text-arcade-magenta" : "text-arcade-cyan"
              }`}
              style={{
                textShadow: callout.tetris
                  ? "0 0 12px rgba(255,79,216,0.45)"
                  : "0 0 12px rgba(34,211,238,0.45)",
              }}
            >
              {callout.label}
            </span>
            {callout.combo >= 1 && (
              <span
                className="animate-callout-rise font-display text-[9px] text-arcade-magenta"
                style={{ textShadow: "0 0 10px rgba(255,79,216,0.4)" }}
              >
                COMBO ×{callout.combo}
              </span>
            )}
          </div>
        )}

        {levelBanner && (
          <div
            key={levelBanner.id}
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3"
            aria-live="polite"
          >
            <span className="animate-level-banner font-display text-base tracking-arcade text-arcade-green text-glow-soft">
              LEVEL UP
            </span>
            <span
              className="animate-level-banner font-display text-2xl text-arcade-green text-glow-green"
              style={{ animationDelay: "0.08s" }}
            >
              {String(levelBanner.level).padStart(2, "0")}
            </span>
          </div>
        )}
    </div>
  );
}
