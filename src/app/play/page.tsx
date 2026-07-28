import Link from "next/link";

export default function PlayPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6">
      <h1 className="font-display text-xl text-arcade-cyan">QUICK START</h1>
      <Link
        href="/game/solo"
        className="rounded border border-arcade-green px-8 py-3 font-display text-sm text-arcade-green transition hover:bg-arcade-green hover:text-black"
      >
        DROP IN
      </Link>
    </main>
  );
}
