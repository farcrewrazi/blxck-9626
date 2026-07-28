import type { Metadata } from "next";
import { Suspense } from "react";
import { Configurator } from "@/components/configurator/Configurator";

export const metadata: Metadata = {
  title: "Configure your game — BLXCK//9626",
  description: "Tune your rig: look, sound, mode and stage. Live preview included.",
};

function ConfiguratorFallback() {
  return (
    <main className="bg-arcade-stage flex min-h-dvh items-center justify-center">
      <p className="font-display text-glow-accent animate-blink text-[10px] tracking-arcade text-[color:var(--accent)]">
        LOADING RIG_
      </p>
    </main>
  );
}

export default function PlayPage() {
  return (
    <Suspense fallback={<ConfiguratorFallback />}>
      <Configurator />
    </Suspense>
  );
}
