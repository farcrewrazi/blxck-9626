import Link from "next/link";
import { HeroBlocks } from "@/components/landing/HeroBlocks";
import { HeroCta } from "@/components/landing/HeroCta";
import { StatStrip, TickerStrip, TopScores } from "@/components/landing/ScoreBoards";
import { ArenaSection } from "@/components/landing/ArenaSection";
import { BattleSection } from "@/components/landing/BattleSection";

const KEY_HINTS: Array<[string, string]> = [
  ["← →", "MOVE"],
  ["↑ / X", "ROTATE"],
  ["SPACE", "HARD DROP"],
  ["C", "HOLD"],
  ["ESC", "PAUSE"],
];

export default function Home() {
  return (
    <main className="bg-arcade-stage relative min-h-dvh overflow-x-clip">
      <div className="crt-scanlines animate-scanline-shimmer pointer-events-none fixed inset-0 z-40 opacity-40" aria-hidden />
      <div className="crt-vignette pointer-events-none fixed inset-0 z-40" aria-hidden />

      <header className="absolute inset-x-0 top-0 z-30">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
          <span className="font-display text-[10px] tracking-arcade text-[color:var(--text-hi)]">
            BLXCK<span className="text-[color:var(--accent-2)]">{"//"}</span>
            <span className="text-[color:var(--accent)]">9626</span>
          </span>
          <nav className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/leaderboard"
              className="rounded-md border border-transparent px-3 py-2 text-[10px] font-semibold tracking-hud text-[color:var(--text-mid)] transition-colors hover:border-[color:var(--panel-border)] hover:text-[color:var(--accent)]"
            >
              LEADERBOARD
            </Link>
            <span
              className="flex cursor-not-allowed items-center gap-2 rounded-md border border-[color:var(--panel-border)] px-3 py-2 text-[10px] font-semibold tracking-hud text-[color:var(--text-low)]"
              title="Accounts arrive with the network"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--accent-3)]" aria-hidden />
              LOGIN
            </span>
          </nav>
        </div>
      </header>

      <section className="relative flex min-h-dvh flex-col">
        <HeroBlocks />
        <div className="bg-arcade-grid animate-grid-drift pointer-events-none absolute inset-0" aria-hidden />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: "radial-gradient(52% 44% at 50% 42%, var(--scrim), transparent 78%)",
          }}
          aria-hidden
        />

        <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-4 pb-8 pt-28 text-center">
          <div className="relative px-6 py-10 sm:px-12">
            <span className="board-corner board-corner-tl" aria-hidden />
            <span className="board-corner board-corner-tr" aria-hidden />
            <span className="board-corner board-corner-bl" aria-hidden />
            <span className="board-corner board-corner-br" aria-hidden />

            <p className="mb-6 text-[9px] font-semibold tracking-hud text-[color:var(--text-low)]">
              FREE PLAY · NO ACCOUNT · KEYBOARD READY
            </p>

            <h1 className="font-display chroma-title animate-title-hum text-[clamp(24px,5.4vw,54px)] leading-none text-[color:var(--text-hi)]">
              BLXCK<span className="text-[color:var(--accent-2)]">{"//"}</span>
              <span className="text-[color:var(--accent)]">9626</span>
            </h1>

            <p className="font-display text-glow-accent mt-7 text-[11px] tracking-arcade text-[color:var(--accent)] sm:text-sm">
              DROP. STACK. SURVIVE.
            </p>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[color:var(--text-mid)]">
              The arcade classic, rebooted for 2026. Five arenas, six soundtracks,
              one stack that never dies.
            </p>

            <div className="mt-9">
              <HeroCta />
            </div>

            <p className="animate-coin-blink mt-7 text-[9px] font-semibold tracking-hud text-[color:var(--accent-3)]">
              INSERT PLAYER 1 — PRESS PLAY
            </p>
          </div>
        </div>

        <StatStrip />
      </section>

      <TickerStrip />

      <ArenaSection />

      <div className="mx-auto h-px w-full max-w-6xl bg-gradient-to-r from-transparent via-[color:var(--panel-border)] to-transparent" aria-hidden />

      <BattleSection />

      <div className="mx-auto h-px w-full max-w-6xl bg-gradient-to-r from-transparent via-[color:var(--panel-border)] to-transparent" aria-hidden />

      <TopScores />

      <footer className="relative border-t border-[color:var(--hud-inset-border)] bg-[color:var(--hud-inset)]">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-4 py-10 sm:px-6">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {KEY_HINTS.map(([key, action]) => (
              <span key={key} className="flex items-center gap-2">
                <span className="kbd-key">{key}</span>
                <span className="text-[9px] tracking-hud text-[color:var(--text-low)]">{action}</span>
              </span>
            ))}
          </div>
          <div className="flex flex-col items-center gap-2 text-center">
            <p className="font-display text-[9px] tracking-arcade text-[color:var(--text-mid)]">
              THE STACK NEVER DIES.
            </p>
            <p className="text-[10px] tracking-hud text-[color:var(--text-low)]">
              BLXCK//9626 © 1996–2026 · GUEST PLAY WELCOME · SCORES STAY ON THIS RIG UNTIL THE NET ARRIVES
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
