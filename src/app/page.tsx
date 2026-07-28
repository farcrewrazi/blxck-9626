import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8">
      <h1 className="font-display text-3xl text-arcade-cyan">BLXCK//9626</h1>
      <p className="text-lg text-neutral-400">DROP. STACK. SURVIVE.</p>
      <Link
        href="/play"
        className="rounded border border-arcade-purple px-8 py-3 font-display text-sm text-arcade-purple transition hover:bg-arcade-purple hover:text-black"
      >
        PLAY NOW
      </Link>
    </main>
  );
}
