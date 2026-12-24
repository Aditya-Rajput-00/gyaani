import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type ThemeMode = 'light' | 'dark' | 'light-hc' | 'dark-hc';
export type TextScale = '0.90' | '1.00' | '1.15' | '1.30';

interface PreferencesContextValue {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  textScale: TextScale;
  setTextScale: (scale: TextScale) => void;
}

const THEME_KEY = 'gyaani.theme';
const TEXT_SCALE_KEY = 'gyaani.textScale';

const VALID_THEMES: readonly ThemeMode[] = ['light', 'dark', 'light-hc', 'dark-hc'];
const VALID_SCALES: readonly TextScale[] = ['0.90', '1.00', '1.15', '1.30'];

function readStoredValue<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw && allowed.includes(raw as T) ? (raw as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeStoredValue(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota or privacy-mode errors so UI stays usable.
  }
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>(() =>
    readStoredValue(THEME_KEY, VALID_THEMES, 'light'),
  );
  const [textScale, setTextScale] = useState<TextScale>(() =>
    readStoredValue(TEXT_SCALE_KEY, VALID_SCALES, '1.00'),
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    writeStoredValue(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-text-scale', textScale);
    writeStoredValue(TEXT_SCALE_KEY, textScale);
  }, [textScale]);

  return (
    <PreferencesContext.Provider value={{ theme, setTheme, textScale, setTextScale }}>
      {children}
    </PreferencesContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error('usePreferences must be used within PreferencesProvider');
  }
  return ctx;
}
