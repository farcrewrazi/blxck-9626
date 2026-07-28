import type { Metadata } from "next";
import Link from "next/link";
import { LeaderboardShell } from "@/components/leaderboard/LeaderboardShell";

export const metadata: Metadata = {
  title: "Leaderboard — BLXCK//9626",
  description: "Global high scores. Live ranking arrives with the network.",
};

export default function LeaderboardPage() {
  return (
    <main className="bg-arcade-stage relative min-h-dvh overflow-x-clip">
      <div className="bg-arcade-grid animate-grid-drift pointer-events-none fixed inset-0" aria-hidden />
      <div className="crt-scanlines pointer-events-none fixed inset-0 z-40 opacity-30" aria-hidden />

      <div className="relative z-10 mx-auto w-full max-w-3xl px-4 pb-20 sm:px-6">
        <header className="flex items-center justify-between py-6">
          <Link
            href="/"
            className="group flex items-center gap-2 text-[10px] font-semibold tracking-hud text-[color:var(--text-mid)] transition-colors hover:text-[color:var(--accent)]"
          >
            <span className="transition-transform duration-200 group-hover:-translate-x-1">&lt;</span>
            ARCADE
          </Link>
          <Link
            href="/play"
            className="arcade-btn font-display rounded-md border border-[color:var(--accent-border)] px-4 py-2.5 text-[9px] tracking-arcade text-[color:var(--accent)] transition-colors hover:bg-[color:var(--accent)] hover:text-[color:var(--on-accent)]"
          >
            CONFIGURE
          </Link>
        </header>

        <div className="mb-8 text-center">
          <p className="panel-title mb-2">HALL OF FAME</p>
          <h1 className="font-display chroma-title text-xl tracking-arcade text-[color:var(--text-hi)] sm:text-3xl">
            LEADER<span className="text-[color:var(--accent-3)]">BOARD</span>
          </h1>
        </div>

        <LeaderboardShell />
      </div>
    </main>
  );
}
