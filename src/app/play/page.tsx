import Link from "next/link";

const HINTS: Array<[string, string]> = [
  ["← →", "MOVE"],
  ["↑", "ROTATE"],
  ["SPACE", "ROTATE"],
  ["C", "HOLD"],
];

export default function PlayPage() {
  return (
    <main className="bg-arcade-stage relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-4">
      <div className="bg-arcade-grid animate-grid-drift pointer-events-none absolute inset-0" aria-hidden />
      <div className="crt-scanlines pointer-events-none fixed inset-0 z-40 opacity-50" aria-hidden />
      <div className="crt-vignette pointer-events-none fixed inset-0 z-40" aria-hidden />

      <div className="glass-panel animate-modal-in relative z-10 flex w-full max-w-xs flex-col items-center gap-5 p-8">
        <p className="panel-title">Quick Start</p>
        <h1 className="font-display text-center text-sm leading-relaxed tracking-arcade text-arcade-cyan text-glow-cyan">
          READY
          <span className="animate-blink">_</span>
        </h1>

        <Link
          href="/game/solo"
          className="font-display w-full rounded-md border border-arcade-green/60 bg-arcade-green/10 px-8 py-3.5 text-center text-xs tracking-arcade text-arcade-green transition-colors duration-150 hover:bg-arcade-green hover:text-arcade-dark hover:shadow-glow-green"
        >
          DROP IN
        </Link>

        <div className="grid w-full grid-cols-2 gap-x-4 gap-y-1.5 border-t border-white/[0.06] pt-4">
          {HINTS.map(([key, action]) => (
            <div key={action} className="flex items-center justify-between gap-2">
              <span className="kbd-key">{key}</span>
              <span className="text-[9px] tracking-hud text-[color:var(--text-low)]">{action}</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
