"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export const SEED_SCORES: Array<{ name: string; score: number }> = [
  { name: "PIXELGHOST", score: 892500 },
  { name: "NEO96", score: 821200 },
  { name: "STACKQUEEN", score: 775900 },
  { name: "CYBERBOY", score: 49102 },
  { name: "DROPMASTER", score: 48430 },
];

export function useLocalBest(): number {
  const [best, setBest] = useState(0);
  useEffect(() => {
    setBest(Number(localStorage.getItem("personal-best") ?? "0") || 0);
  }, []);
  return best;
}

export function StatStrip() {
  const [online, setOnline] = useState(12482);
  const best = useLocalBest();
  const highScore = Math.max(982400, best);

  useEffect(() => {
    const id = setInterval(() => {
      setOnline((v) => {
        const next = v + Math.floor(Math.random() * 61) - 28;
        return Math.min(12820, Math.max(12180, next));
      });
    }, 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative z-10 mx-auto mb-6 flex w-full max-w-3xl items-stretch justify-center divide-x divide-[color:var(--hud-inset-border)] rounded-panel border border-[color:var(--panel-border)] bg-[color:var(--hud-inset)] backdrop-blur-sm">
      <div className="flex flex-1 flex-col items-center gap-1 px-3 py-3.5 sm:px-6">
        <span className="flex items-center gap-1.5 text-[8px] font-semibold tracking-hud text-[color:var(--text-low)]">
          <span className="shadow-glow-accent-4 h-1.5 w-1.5 animate-pulse rounded-full bg-[color:var(--accent-4)]" aria-hidden />
          PLAYERS ONLINE
        </span>
        <span className="hud-value text-sm font-bold tabular-nums text-[color:var(--accent-4)] sm:text-base">
          {online.toLocaleString("en-US")}
        </span>
      </div>
      <div className="flex flex-1 flex-col items-center gap-1 px-3 py-3.5 sm:px-6">
        <span className="text-[8px] font-semibold tracking-hud text-[color:var(--text-low)]">
          HIGH SCORE
        </span>
        <span className="hud-value text-sm font-bold tabular-nums text-[color:var(--accent-3)] sm:text-base">
          {highScore.toLocaleString("en-US")}
          {best > 982400 && (
            <span className="ml-1.5 align-middle text-[8px] tracking-hud text-[color:var(--accent)]">YOU</span>
          )}
        </span>
      </div>
      <div className="hidden flex-1 flex-col items-center gap-1 px-3 py-3.5 sm:flex sm:px-6">
        <span className="text-[8px] font-semibold tracking-hud text-[color:var(--text-low)]">
          CREDITS
        </span>
        <span className="hud-value text-sm font-bold tabular-nums text-[color:var(--text-hi)] sm:text-base">
          FREE PLAY
        </span>
      </div>
    </div>
  );
}

export function TickerStrip() {
  const items = [
    ...SEED_SCORES.map((s, i) => `${String(i + 1).padStart(2, "0")} ${s.name} ${s.score.toLocaleString("en-US")}`),
    "DROP. STACK. SURVIVE.",
    "THE STACK NEVER DIES.",
    "NO ACCOUNT. NO LOADING. JUST DROP.",
  ];
  const line = items.join("  ///  ");

  return (
    <div className="marquee-fade relative z-10 overflow-hidden border-y border-[color:var(--hud-inset-border)] bg-[color:var(--hud-inset)] py-2.5">
      <div className="animate-marquee flex w-max" style={{ "--marquee-duration": "46s" } as CSSProperties}>
        {[0, 1].map((n) => (
          <span
            key={n}
            aria-hidden={n === 1}
            className="font-display whitespace-nowrap pr-16 text-[9px] tracking-arcade text-[color:var(--text-low)]"
          >
            {line}
            {"  ///  "}
          </span>
        ))}
      </div>
    </div>
  );
}

export function TopScores() {
  const best = useLocalBest();

  const rows = [...SEED_SCORES, ...(best > 0 ? [{ name: "YOU", score: best, you: true }] : [])]
    .sort((a, b) => b.score - a.score)
    .map((row, i) => ({ ...row, rank: i + 1 }));

  return (
    <section className="relative mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="mb-8 flex flex-wrap items-end justify-between gap-4"
      >
        <div>
          <p className="panel-title mb-2">HALL OF FAME</p>
          <h2 className="font-display text-lg tracking-arcade text-[color:var(--text-hi)] sm:text-2xl">
            GLOBAL <span className="text-[color:var(--accent-3)]">HIGH</span> SCORES
          </h2>
        </div>
        <span className="rounded-sm border border-[color:var(--accent-3)] px-2 py-1 text-[8px] font-semibold tracking-hud text-[color:var(--accent-3)]">
          SEED BOARD // LIVE NET INCOMING
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="overflow-hidden rounded-panel border border-[color:var(--panel-border)] bg-[color:var(--panel-bg)]"
      >
        {rows.map((row) => {
          const you = "you" in row && row.you;
          return (
            <div
              key={row.name}
              className={`flex items-center gap-3 border-b border-[color:var(--hud-inset-border)] px-4 py-3.5 transition-colors last:border-b-0 sm:gap-5 sm:px-6 ${
                you
                  ? "shadow-glow-accent border-l-2 border-l-[color:var(--accent)] bg-[color:var(--accent-soft)]"
                  : "hover:bg-[color:var(--well)]"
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
                {you && (
                  <span className="ml-2 rounded-sm border border-[color:var(--accent-border)] px-1 py-0.5 align-middle text-[7px] tracking-hud text-[color:var(--accent)]">
                    PLAYER 1
                  </span>
                )}
              </span>
              <span className="hud-value text-sm font-bold tabular-nums sm:text-base">
                {row.score.toLocaleString("en-US")}
              </span>
            </div>
          );
        })}
        {best === 0 && (
          <div className="flex items-center gap-3 border-t border-[color:var(--hud-inset-border)] px-4 py-3.5 sm:px-6">
            <span className="font-display w-8 text-[10px] text-[color:var(--text-low)]">--</span>
            <span className="flex-1 text-sm font-semibold tracking-arcade text-[color:var(--text-low)]">
              YOU
              <span className="animate-blink ml-1 text-[color:var(--accent)]">_</span>
            </span>
            <Link
              href="/game/solo-now"
              className="text-[10px] font-bold tracking-hud text-[color:var(--accent-4)] transition-colors hover:text-[color:var(--accent)]"
            >
              PLAY TO ENTER &gt;
            </Link>
          </div>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.15 }}
        className="mt-6 flex justify-end"
      >
        <Link
          href="/leaderboard"
          className="group flex items-center gap-2 text-[11px] font-semibold tracking-hud text-[color:var(--text-mid)] transition-colors hover:text-[color:var(--accent)]"
        >
          FULL LEADERBOARD
          <span className="transition-transform duration-200 group-hover:translate-x-1">&gt;</span>
        </Link>
      </motion.div>
    </section>
  );
}
