"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

type ResultData = {
  score: number;
  lines: number;
  level: number;
  maxCombo: number;
  durationMs: number;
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

    const best = Number(localStorage.getItem("personal-best") ?? "0");
    if (data.score > best) {
      localStorage.setItem("personal-best", String(data.score));
      setIsPersonalBest(true);
    }
  }, [params, router]);

  if (!result) return null;

  const minutes = Math.floor(result.durationMs / 60000);
  const seconds = Math.floor((result.durationMs % 60000) / 1000);
  const timeStr = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6">
      <h1 className="font-display text-2xl text-arcade-purple">GAME OVER</h1>

      <span className="font-display text-4xl text-arcade-cyan">
        {result.score.toLocaleString()}
      </span>

      {isPersonalBest && (
        <span className="font-display text-xs text-arcade-green animate-pulse">
          NEW PERSONAL BEST
        </span>
      )}

      <div className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm">
        <span className="text-neutral-500">LINES</span>
        <span className="text-right text-neutral-200">{result.lines}</span>
        <span className="text-neutral-500">LEVEL</span>
        <span className="text-right text-neutral-200">{result.level}</span>
        <span className="text-neutral-500">MAX COMBO</span>
        <span className="text-right text-neutral-200">{result.maxCombo}</span>
        <span className="text-neutral-500">TIME</span>
        <span className="text-right text-neutral-200">{timeStr}</span>
      </div>

      <div className="flex flex-col gap-3 pt-4">
        <Link
          href="/game/solo"
          className="rounded border border-arcade-green px-8 py-3 text-center font-display text-xs text-arcade-green transition hover:bg-arcade-green hover:text-black"
        >
          PLAY AGAIN
        </Link>
        <Link
          href="/play"
          className="rounded border border-neutral-600 px-8 py-3 text-center font-display text-xs text-neutral-400 transition hover:border-neutral-400 hover:text-neutral-200"
        >
          CHANGE MODE
        </Link>
      </div>
    </main>
  );
}
