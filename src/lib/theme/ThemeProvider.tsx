"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { ThemeId } from "@/game/types";
import { applyThemeTokens } from "@/lib/theme/tokens";

type ThemeContextValue = {
  theme: ThemeId;
  setTheme: (id: ThemeId) => void;
};

const ThemeContext = createContext<ThemeContextValue>({
  theme: "arcade-96",
  setTheme: () => {},
});

const STORAGE_KEY = "blxck-theme";

export function ThemeProvider({ children, initial }: { children: ReactNode; initial?: ThemeId }) {
  const [theme, setThemeState] = useState<ThemeId>(initial ?? "arcade-96");

  useEffect(() => {
    if (!initial) {
      try {
        const stored = localStorage.getItem(STORAGE_KEY) as ThemeId | null;
        if (stored) setThemeState(stored);
      } catch {}
    }
  }, [initial]);

  useEffect(() => {
    applyThemeTokens(theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {}
  }, [theme]);

  const setTheme = useCallback((id: ThemeId) => {
    setThemeState(id);
  }, []);

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
