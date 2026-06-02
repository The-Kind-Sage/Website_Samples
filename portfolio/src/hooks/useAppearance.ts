import { useState, useEffect, useCallback } from 'react';
import type { THEMES } from '../constants/portfolio';

export type ThemeKey = keyof typeof THEMES;

export interface AppearanceState {
  theme: ThemeKey;
  fontIndex: number;
  isDark: boolean;
}

const STORAGE_KEY = 'portfolio-appearance';

const DEFAULTS: AppearanceState = {
  theme: 'cosmic',
  fontIndex: 1,
  isDark: true,
};

function loadAppearance(): AppearanceState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...DEFAULTS, ...parsed };
    }
  } catch {
    // ignore
  }
  return DEFAULTS;
}

function saveAppearance(state: AppearanceState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

/**
 * Shared appearance state — persisted to localStorage so both the
 * public portfolio and the admin /appearance page stay in sync.
 */
export function useAppearance() {
  const [appearance, setAppearance] = useState<AppearanceState>(loadAppearance);

  // Broadcast changes to other tabs / windows
  useEffect(() => {
    const handler = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          setAppearance({ ...DEFAULTS, ...JSON.parse(e.newValue) });
        } catch {
          // ignore
        }
      }
    };
    window.addEventListener('storage', handler);
    return () => window.removeEventListener('storage', handler);
  }, []);

  // Persist every change
  useEffect(() => {
    saveAppearance(appearance);
  }, [appearance]);

  const setTheme = useCallback((theme: ThemeKey) => {
    setAppearance((prev) => ({ ...prev, theme }));
  }, []);

  const setFontIndex = useCallback((fontIndex: number) => {
    setAppearance((prev) => ({ ...prev, fontIndex }));
  }, []);

  const setIsDark = useCallback((isDark: boolean) => {
    setAppearance((prev) => ({ ...prev, isDark }));
  }, []);

  const toggleDark = useCallback(() => {
    setAppearance((prev) => ({ ...prev, isDark: !prev.isDark }));
  }, []);

  return {
    ...appearance,
    setTheme,
    setFontIndex,
    setIsDark,
    toggleDark,
  };
}
