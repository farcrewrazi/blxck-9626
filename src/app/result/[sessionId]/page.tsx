"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ScoreDisplay } from "@/components/game/ScoreDisplay";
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

      <div className="glass-panel animate-modal-in relative z-10 w-full max-w-sm p-6 sm:p-8">
        <p className="panel-title text-center">Session Complete</p>
        <h1 className="font-display mt-2 text-center text-2xl tracking-arcade text-arcade-magenta text-glow-magenta">
          GAME OVER
        </h1>

        <div className="mt-6 flex flex-col items-center gap-2 rounded-md border border-arcade-cyan/20 bg-arcade-cyan/[0.04] px-4 py-4 shadow-glow-cyan">
          <span className="panel-title">Final Score</span>
          <ScoreDisplay value={result.score} size="lg" />
          {isPersonalBest && (
            <span className="font-display animate-pulse-glow mt-1 text-[9px] tracking-arcade text-arcade-green text-glow-soft">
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
            className="font-display w-full rounded-md border border-arcade-cyan/60 bg-arcade-cyan/10 px-7 py-3.5 text-center text-xs tracking-arcade text-arcade-cyan transition-colors duration-150 hover:bg-arcade-cyan hover:text-arcade-dark hover:shadow-glow-cyan-strong"
          >
            PLAY AGAIN
          </Link>
          <Link
            href="/play"
            className="font-display w-full rounded-md border border-arcade-line bg-white/[0.03] px-7 py-3.5 text-center text-xs tracking-arcade text-[#9db1d1] transition-colors duration-150 hover:border-arcade-cyan/50 hover:bg-white/[0.06] hover:text-[#eaf2ff]"
          >
            CHANGE MODE
          </Link>
        </div>
      </div>
    </main>
  );
}
