"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SEED_SCORES } from "@/components/landing/ScoreBoards";

const TABS = ["TODAY", "THIS WEEK", "ALL TIME", "FRIENDS"] as const;
const MODES = ["SOLO", "VS CPU", "MULTIPLAYER"] as const;

export function LeaderboardShell() {
  const [best, setBest] = useState(0);

  useEffect(() => {
    setBest(Number(localStorage.getItem("personal-best") ?? "0") || 0);
  }, []);

  const rows = [...SEED_SCORES, ...(best > 0 ? [{ name: "YOU", score: best, you: true }] : [])]
    .sort((a, b) => b.score - a.score)
    .map((row, i) => ({ ...row, rank: i + 1 }));

  return (
    <div>
      <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
        {TABS.map((tab, i) => (
          <span
            key={tab}
            className={`rounded-md border px-3 py-2 text-[9px] font-bold tracking-hud ${
              i === 0
                ? "border-arcade-cyan/60 bg-arcade-cyan/[0.07] text-arcade-cyan shadow-glow-cyan"
                : "border-[color:var(--panel-border)] text-[color:var(--text-low)]"
            }`}
          >
            {tab}
            {i > 0 && <span className="ml-1.5 text-[7px] text-arcade-amber">SOON</span>}
          </span>
        ))}
      </div>
      <div className="mb-5 flex flex-wrap items-center gap-1.5">
        {MODES.map((mode, i) => (
          <span
            key={mode}
            className={`rounded-md border px-3 py-1.5 text-[8px] font-bold tracking-hud ${
              i === 0
                ? "border-white/[0.14] bg-white/[0.04] text-[color:var(--text-hi)]"
                : "border-[color:var(--panel-border)] text-[color:var(--text-low)]"
            }`}
          >
            {mode}
          </span>
        ))}
      </div>

      <div className="overflow-hidden rounded-panel border border-[color:var(--panel-border)] bg-[color:var(--panel-bg)]">
        {rows.map((row) => {
          const you = "you" in row && row.you;
          return (
            <div
              key={row.name}
              className={`flex items-center gap-3 border-b border-white/[0.05] px-4 py-3.5 last:border-b-0 sm:gap-5 sm:px-6 ${
                you ? "border-l-2 border-l-arcade-cyan bg-arcade-cyan/[0.06]" : ""
              }`}
            >
              <span
                className={`font-display w-8 text-[10px] tabular-nums ${
                  row.rank <= 3 ? "text-arcade-amber" : "text-[color:var(--text-low)]"
                }`}
              >
                {String(row.rank).padStart(2, "0")}
              </span>
              <span
                className={`flex-1 truncate text-sm font-semibold tracking-arcade ${
                  you ? "text-arcade-cyan text-glow-cyan" : "text-[color:var(--text-hi)]"
                }`}
              >
                {row.name}
              </span>
              <span className="hud-value text-sm font-bold tabular-nums sm:text-base">
                {row.score.toLocaleString("en-US")}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-6 rounded-panel border border-arcade-amber/30 bg-arcade-amber/[0.04] p-5 text-center">
        <p className="font-display text-[9px] tracking-arcade text-arcade-amber">
          LIVE SYNC // CONNECTING<span className="animate-blink">_</span>
        </p>
        <p className="mx-auto mt-3 max-w-sm text-[11px] leading-relaxed text-[color:var(--text-mid)]">
          Global rankings go live with the network. Until then, this rig keeps your
          personal best — and the seeds show what you are up against.
        </p>
        <Link
          href="/game/solo-now"
          className="font-display mt-5 inline-block rounded-md border-2 border-arcade-green bg-arcade-green/15 px-8 py-3 text-[10px] tracking-arcade text-arcade-green shadow-glow-green transition-colors hover:bg-arcade-green hover:text-arcade-dark"
        >
          [ PLAY NOW ]
        </Link>
      </div>
    </div>
  );
}
