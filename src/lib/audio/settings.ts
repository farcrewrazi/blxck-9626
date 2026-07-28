export type AudioSettings = {
  musicVolume: number;
  sfxVolume: number;
  musicMuted: boolean;
  muted: boolean;
};

const STORAGE_KEY = "blxck-audio-settings";

const DEFAULTS: AudioSettings = {
  musicVolume: 0.7,
  sfxVolume: 0.9,
  musicMuted: false,
  muted: false,
};

let cache: AudioSettings | null = null;

export function getSettings(): AudioSettings {
  if (cache) return { ...cache };
  if (typeof window === "undefined") return { ...DEFAULTS };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      cache = { ...DEFAULTS };
      return { ...cache };
    }
    const parsed = JSON.parse(raw) as Partial<AudioSettings>;
    cache = { ...DEFAULTS, ...parsed };
    return { ...cache };
  } catch {
    cache = { ...DEFAULTS };
    return { ...cache };
  }
}

export function patchSettings(patch: Partial<AudioSettings>): AudioSettings {
  const next = { ...getSettings(), ...patch };
  cache = next;
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
  }
  return { ...next };
}
