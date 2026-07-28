"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ScoreDisplay } from "@/components/game/ScoreDisplay";
import { Win95TitleBar } from "@/components/ui/Win95TitleBar";
import { formatClock } from "@/lib/labels";

type ResultData = {
  score: number;
  lines: number;
  level: number;
  maxCombo: number;
  durationMs: number;
  isPersonalBest?: boolean;
};

export default function ResultPage() {
  const params = useParams();
  const router = useRouter();
  const [result, setResult] = useState<ResultData | null>(null);
  const [isPersonalBest, setIsPersonalBest] = useState(false);

  useEffect(() => {
    const sessionId = params.sessionId as string;
    const raw = sessionStorage.getItem(`result-${sessionId}`);
    if (!raw) {
      router.push("/play");
      return;
    }
    const data: ResultData = JSON.parse(raw);
    setResult(data);

    if (typeof data.isPersonalBest === "boolean") {
      setIsPersonalBest(data.isPersonalBest);
    } else {
      const best = Number(localStorage.getItem("personal-best") ?? "0");
      if (data.score > best) {
        localStorage.setItem("personal-best", String(data.score));
        setIsPersonalBest(true);
      }
    }
  }, [params, router]);

  if (!result) return null;

  const stats: Array<[string, string]> = [
    ["LINES", String(result.lines)],
    ["LEVEL", String(result.level).padStart(2, "0")],
    ["MAX COMBO", `×${Math.max(0, result.maxCombo)}`],
    ["TIME", formatClock(result.durationMs)],
  ];

  return (
    <main className="bg-arcade-stage relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-4 py-8">
      <div className="bg-arcade-grid animate-grid-drift pointer-events-none absolute inset-0" aria-hidden />
      <div className="crt-scanlines pointer-events-none fixed inset-0 z-40 opacity-50" aria-hidden />
      <div className="crt-vignette pointer-events-none fixed inset-0 z-40" aria-hidden />

      <div className="glass-panel animate-modal-in relative z-10 w-full max-w-sm overflow-hidden">
        <Win95TitleBar title="RESULTS" />
        <div className="p-6 sm:p-8">
          <p className="panel-title text-center">Session Complete</p>
          <h1 className="font-display text-glow-accent-2 mt-2 text-center text-2xl tracking-arcade text-[color:var(--accent-2)]">
            GAME OVER
          </h1>

          <div
            className="mt-6 flex flex-col items-center gap-2 rounded-md border border-[color:var(--accent-border)] bg-[color:var(--accent-soft)] px-4 py-4"
            style={{ boxShadow: "0 0 14px var(--accent-glow)" }}
          >
            <span className="panel-title">Final Score</span>
            <ScoreDisplay value={result.score} size="lg" />
            {isPersonalBest && (
              <span className="font-display text-glow-accent animate-pulse-glow mt-1 text-[9px] tracking-arcade text-[color:var(--accent-4)]">
                NEW PERSONAL BEST
              </span>
            )}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
            {stats.map(([label, value]) => (
              <div key={label} className="flex items-baseline justify-between gap-2">
                <span className="text-[9px] tracking-hud text-[color:var(--text-low)]">{label}</span>
                <span className="hud-value font-display text-[11px]">{value}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-2.5">
            <Link
              href="/game/solo"
              className="arcade-btn arcade-btn-primary font-display w-full rounded-md border border-[color:var(--accent-border)] bg-[color:var(--accent-soft)] px-7 py-3.5 text-center text-xs tracking-arcade text-[color:var(--accent)] transition-colors duration-150 hover:bg-[color:var(--accent)] hover:text-[color:var(--on-accent)]"
            >
              PLAY AGAIN
            </Link>
            <Link
              href="/play"
              className="arcade-btn font-display w-full rounded-md border border-[color:var(--panel-border)] bg-[color:var(--well)] px-7 py-3.5 text-center text-xs tracking-arcade text-[color:var(--text-mid)] transition-colors duration-150 hover:border-[color:var(--accent-border)] hover:text-[color:var(--text-hi)]"
            >
              CHANGE MODE
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
