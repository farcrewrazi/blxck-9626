"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArcadeButton } from "@/components/ui/ArcadeButton";
import { Win95TitleBar } from "@/components/ui/Win95TitleBar";
import { useAccessibility } from "@/lib/accessibility";
import { getAudioSettings, updateAudioSettings } from "@/lib/audio/sfx";
import { syncMusicSettings } from "@/lib/audio/music";

type PauseModalProps = {
  onResume: () => void;
  onRestart: () => void;
  onQuit: () => void;
};

const CONTROLS: Array<[string, string]> = [
  ["← →", "MOVE"],
  ["↓", "SOFT DROP"],
  ["SPACE", "ROTATE →"],
  ["↑ / X", "ROTATE →"],
  ["Z", "ROTATE ←"],
  ["C", "HOLD"],
];

function PrefToggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="group flex w-full items-center justify-between gap-3 rounded-md px-2 py-2 transition-colors hover:bg-[color:var(--well)]"
    >
      <span className="text-[11px] font-medium tracking-hud text-[color:var(--text-mid)] group-hover:text-[color:var(--text-hi)]">
        {label}
      </span>
      <span
        className={`relative h-4 w-8 shrink-0 rounded-full border transition-colors duration-200 ${
          checked
            ? "border-[color:var(--accent-border)] bg-[color:var(--accent-soft)]"
            : "border-[color:var(--hud-inset-border)] bg-[color:var(--well)]"
        }`}
        style={checked ? { boxShadow: "0 0 8px var(--accent-glow)" } : undefined}
      >
        <span
          className={`absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full transition-all duration-200 ${
            checked ? "left-[17px] bg-[color:var(--accent)]" : "left-[3px] bg-[color:var(--text-low)]"
          }`}
        />
      </span>
    </button>
  );
}

function VolumeSlider({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex w-full items-center justify-between gap-3 px-2 py-2">
      <span className="text-[11px] font-medium tracking-hud text-[color:var(--text-mid)]">{label}</span>
      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(value * 100)}
        onChange={(e) => onChange(Number(e.target.value) / 100)}
        className="h-1 w-24 cursor-pointer appearance-none rounded-full bg-[color:var(--well)] accent-[color:var(--accent)]"
        aria-label={label}
      />
    </div>
  );
}

export function PauseModal({ onResume, onRestart, onQuit }: PauseModalProps) {
  const [showSettings, setShowSettings] = useState(false);
  const prefs = useAccessibility();
  const [audio, setAudio] = useState(() => getAudioSettings());

  const patchAudio = (patch: Partial<typeof audio>) => {
    const next = { ...audio, ...patch };
    setAudio(next);
    updateAudioSettings(patch);
    syncMusicSettings();
  };

  return (
    <motion.div
      className="modal-scrim fixed inset-0 z-50 flex items-center justify-center bg-[color:var(--scrim)] p-4 backdrop-blur-lg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      role="dialog"
      aria-modal="true"
      aria-label="Game paused"
    >
      <div
        className="modal-aura animate-soft-breathe pointer-events-none absolute h-72 w-72 rounded-full blur-3xl"
        style={{ backgroundColor: "var(--accent-soft)" }}
        aria-hidden
      />
      <motion.div
        className="glass-panel modal-depth modal-card w-full max-w-xs overflow-hidden"
        initial={{ opacity: 0, y: 14, scale: 0.97, filter: "blur(6px)" }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: 10, scale: 0.98, filter: "blur(4px)" }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        <Win95TitleBar title="PAUSED" />
        <div className="modal-body p-6">
        <p className="panel-title text-center">Session Suspended</p>
        <h2 className="font-display text-glow-accent animate-pulse-glow mt-2 text-center text-xl tracking-arcade text-[color:var(--accent)]">
          PAUSED
        </h2>

        <div className="mt-6 flex flex-col gap-2.5">
          <ArcadeButton variant="primary" size="lg" onClick={onResume} autoFocus>
            RESUME
          </ArcadeButton>
          <ArcadeButton onClick={onRestart}>RESTART</ArcadeButton>
          <ArcadeButton onClick={() => setShowSettings((s) => !s)}>
            {showSettings ? "HIDE SETTINGS" : "SETTINGS"}
          </ArcadeButton>
          <ArcadeButton variant="danger" onClick={onQuit}>
            QUIT
          </ArcadeButton>
        </div>

        {showSettings && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            <div className="mt-4 rounded-md border border-[color:var(--hud-inset-border)] bg-[color:var(--hud-inset)] p-2">
              <p className="panel-title px-2 pb-1 pt-1">Audio</p>
              <PrefToggle
                label="MUSIC"
                checked={!audio.musicMuted}
                onChange={(v) => patchAudio({ musicMuted: !v })}
              />
              <VolumeSlider
                label="MUSIC VOL"
                value={audio.musicVolume}
                onChange={(v) => patchAudio({ musicVolume: v })}
              />
              <VolumeSlider
                label="SFX"
                value={audio.sfxVolume}
                onChange={(v) => patchAudio({ sfxVolume: v })}
              />
              <PrefToggle
                label="MUTE ALL"
                checked={audio.muted}
                onChange={(v) => patchAudio({ muted: v })}
              />
            </div>
            <div className="mt-2 rounded-md border border-[color:var(--hud-inset-border)] bg-[color:var(--hud-inset)] p-2">
              <p className="panel-title px-2 pb-1 pt-1">Accessibility</p>
              <PrefToggle
                label="REDUCE MOTION"
                checked={prefs.motion === "reduced"}
                onChange={(v) => prefs.setPref("motion", v ? "reduced" : "full")}
              />
              <PrefToggle
                label="HIGH CONTRAST"
                checked={prefs.contrast === "high"}
                onChange={(v) => prefs.setPref("contrast", v ? "high" : "standard")}
              />
              <PrefToggle
                label="LARGE TEXT"
                checked={prefs.text === "large"}
                onChange={(v) => prefs.setPref("text", v ? "large" : "standard")}
              />
              <PrefToggle
                label="COLORBLIND PALETTE"
                checked={prefs.palette === "colorblind"}
                onChange={(v) => prefs.setPref("palette", v ? "colorblind" : "classic")}
              />
            </div>
          </motion.div>
        )}

        <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-1.5 border-t border-[color:var(--hud-inset-border)] pt-4">
          {CONTROLS.map(([key, action]) => (
            <div key={action} className="flex items-center justify-between gap-2">
              <span className="kbd-key">{key}</span>
              <span className="text-[9px] tracking-hud text-[color:var(--text-low)]">{action}</span>
            </div>
          ))}
        </div>

        <p className="mt-4 flex items-center justify-center gap-2 text-[10px] tracking-hud text-[color:var(--text-low)]">
          <span className="kbd-key">ESC</span> TO RESUME
        </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
