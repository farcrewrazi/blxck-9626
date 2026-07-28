export type AudioSettings = {
  musicVolume: number;
  sfxVolume: number;
  muted: boolean;
};

const STORAGE_KEY = "blxck-audio-settings";

const DEFAULTS: AudioSettings = {
  musicVolume: 0.7,
  sfxVolume: 0.9,
  muted: false,
};

export function loadAudioSettings(): AudioSettings {
  if (typeof window === "undefined") return { ...DEFAULTS };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULTS };
    const parsed = JSON.parse(raw) as Partial<AudioSettings>;
    return { ...DEFAULTS, ...parsed };
  } catch {
    return { ...DEFAULTS };
  }
}

export function saveAudioSettings(settings: AudioSettings): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {}
}
