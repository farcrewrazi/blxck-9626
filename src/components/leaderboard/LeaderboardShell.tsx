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
                ? "shadow-glow-accent border-[color:var(--accent-border)] bg-[color:var(--accent-soft)] text-[color:var(--accent)]"
                : "border-[color:var(--panel-border)] text-[color:var(--text-low)]"
            }`}
          >
            {tab}
            {i > 0 && <span className="ml-1.5 text-[7px] text-[color:var(--accent-3)]">SOON</span>}
          </span>
        ))}
      </div>
      <div className="mb-5 flex flex-wrap items-center gap-1.5">
        {MODES.map((mode, i) => (
          <span
            key={mode}
            className={`rounded-md border px-3 py-1.5 text-[8px] font-bold tracking-hud ${
              i === 0
                ? "border-[color:var(--hud-inset-border)] bg-[color:var(--well)] text-[color:var(--text-hi)]"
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
              className={`flex items-center gap-3 border-b border-[color:var(--hud-inset-border)] px-4 py-3.5 last:border-b-0 sm:gap-5 sm:px-6 ${
                you ? "border-l-2 border-l-[color:var(--accent)] bg-[color:var(--accent-soft)]" : ""
              }`}
            >
              <span
                className={`font-display w-8 text-[10px] tabular-nums ${
                  row.rank <= 3 ? "text-[color:var(--accent-3)]" : "text-[color:var(--text-low)]"
                }`}
              >
                {String(row.rank).padStart(2, "0")}
              </span>
              <span
                className={`flex-1 truncate text-sm font-semibold tracking-arcade ${
                  you ? "text-glow-accent text-[color:var(--accent)]" : "text-[color:var(--text-hi)]"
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

      <div className="mt-6 rounded-panel border border-[color:var(--accent-3)] bg-[color:var(--well)] p-5 text-center">
        <p className="font-display text-[9px] tracking-arcade text-[color:var(--accent-3)]">
          LIVE SYNC // CONNECTING<span className="animate-blink">_</span>
        </p>
        <p className="mx-auto mt-3 max-w-sm text-[11px] leading-relaxed text-[color:var(--text-mid)]">
          Global rankings go live with the network. Until then, this rig keeps your
          personal best — and the seeds show what you are up against.
        </p>
        <Link
          href="/game/solo-now"
          className="arcade-btn arcade-btn-primary font-display shadow-glow-accent-4 mt-5 inline-block rounded-md border-2 border-[color:var(--accent-4)] bg-[color:var(--accent-soft)] px-8 py-3 text-[10px] tracking-arcade text-[color:var(--accent-4)] transition-colors hover:bg-[color:var(--accent-4)] hover:text-[color:var(--on-accent)]"
        >
          [ PLAY NOW ]
        </Link>
      </div>
    </div>
  );
}
