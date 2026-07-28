"use client";

import { useMemo } from "react";
import type { CSSProperties } from "react";
import type { PieceType } from "@/game/types";
import { getShape, PIECE_COLORS } from "@/game/pieces";

const TYPES: PieceType[] = ["I", "O", "T", "S", "Z", "J", "L"];

function createSeededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type FallingPiece = {
  type: PieceType;
  left: number;
  cell: number;
  duration: number;
  delay: number;
  drift: number;
  spin: number;
  opacity: number;
  blur: boolean;
};

export function HeroBlocks({ count = 18 }: { count?: number }) {
  const pieces = useMemo<FallingPiece[]>(() => {
    const rand = createSeededRandom(0x9626);
    return Array.from({ length: count }, (_, i) => {
      const blur = i % 5 === 0;
      return {
        type: TYPES[Math.floor(rand() * TYPES.length)],
        left: rand() * 96,
        cell: blur ? 20 + rand() * 12 : 9 + rand() * 9,
        duration: 13 + rand() * 15,
        delay: -rand() * 27,
        drift: -60 + rand() * 120,
        spin: -110 + rand() * 220,
        opacity: blur ? 0.07 + rand() * 0.05 : 0.12 + rand() * 0.22,
        blur,
      };
    });
  }, [count]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {pieces.map((p, i) => {
        const shape = getShape(p.type, 0);
        const color = PIECE_COLORS[p.type];
        return (
          <div
            key={i}
            className="animate-hero-fall absolute top-0 will-change-transform"
            style={
              {
                left: `${p.left}%`,
                opacity: p.opacity,
                filter: p.blur ? "blur(2.5px)" : undefined,
                animationDelay: `${p.delay}s`,
                "--fall-duration": `${p.duration}s`,
                "--fall-drift": `${p.drift}px`,
                "--fall-spin": `${p.spin}deg`,
              } as CSSProperties
            }
          >
            <div
              className="grid"
              style={{ gridTemplateColumns: `repeat(${shape[0].length}, ${p.cell}px)`, gap: 1 }}
            >
              {shape.flat().map((c, j) => (
                <span
                  key={j}
                  style={
                    c
                      ? {
                          width: p.cell,
                          height: p.cell,
                          backgroundColor: color,
                          boxShadow: `0 0 ${p.blur ? 18 : 8}px ${color}55, inset 0 1px 0 rgba(255,255,255,0.35)`,
                        }
                      : { width: p.cell, height: p.cell }
                  }
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
