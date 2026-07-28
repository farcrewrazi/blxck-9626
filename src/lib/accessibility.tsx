"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type MotionPref = "full" | "reduced";
export type ContrastPref = "standard" | "high";
export type TextPref = "standard" | "large";
export type PalettePref = "classic" | "colorblind";

export type AccessibilityPrefs = {
  motion: MotionPref;
  contrast: ContrastPref;
  text: TextPref;
  palette: PalettePref;
};

const DEFAULTS: AccessibilityPrefs = {
  motion: "full",
  contrast: "standard",
  text: "standard",
  palette: "classic",
};

const STORAGE_KEY = "blxck-accessibility";

type AccessibilityContextValue = AccessibilityPrefs & {
  setPref: <K extends keyof AccessibilityPrefs>(key: K, value: AccessibilityPrefs[K]) => void;
};

const AccessibilityContext = createContext<AccessibilityContextValue>({
  ...DEFAULTS,
  setPref: () => {},
});

function applyAttributes(prefs: AccessibilityPrefs) {
  const root = document.documentElement;
  root.dataset.motion = prefs.motion;
  root.dataset.contrast = prefs.contrast;
  root.dataset.text = prefs.text;
  root.dataset.palette = prefs.palette;
}

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<AccessibilityPrefs>(DEFAULTS);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = { ...DEFAULTS, ...(JSON.parse(raw) as Partial<AccessibilityPrefs>) };
        setPrefs(parsed);
        applyAttributes(parsed);
      }
    } catch {
      applyAttributes(DEFAULTS);
    }
  }, []);

  const setPref = useCallback(
    <K extends keyof AccessibilityPrefs>(key: K, value: AccessibilityPrefs[K]) => {
      setPrefs((prev) => {
        const next = { ...prev, [key]: value };
        applyAttributes(next);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          applyAttributes(next);
        }
        return next;
      });
    },
    []
  );

  return (
    <AccessibilityContext.Provider value={{ ...prefs, setPref }}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  return useContext(AccessibilityContext);
}
