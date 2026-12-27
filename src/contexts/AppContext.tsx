import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { Language, PageId } from '../types';

export type ThemeMode = 'light' | 'dark';

interface AppContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  seniorMode: boolean;
  setSeniorMode: (enabled: boolean) => void;
  toggleSeniorMode: () => void;
  theme: ThemeMode;
  setTheme: (mode: ThemeMode) => void;
  toggleTheme: () => void;
  page: PageId;
  navigate: (nextPage: PageId) => void;
  resetOobCode: string | null;
  clearResetOobCode: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const STORAGE_KEYS = {
  lang: 'cybershield_lang',
  senior: 'cybershield_senior',
  theme: 'cybershield_theme',
};

function readInitialLang(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.lang);
    return saved === 'kn' ? 'kn' : 'en';
  } catch {
    return 'en';
  }
}

function readInitialSenior(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEYS.senior) === 'true';
  } catch {
    return false;
  }
}

function readInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore storage errors
  }
  return 'light';
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(readInitialLang);
  const [seniorMode, setSeniorModeState] = useState<boolean>(readInitialSenior);
  const [theme, setThemeState] = useState<ThemeMode>(readInitialTheme);

  const initialResetCode = (() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const mode = params.get('mode');
      const code = params.get('oobCode');
      return mode === 'resetPassword' && code ? code : null;
    } catch {
      return null;
    }
  })();

  const [resetOobCode, setResetOobCode] = useState<string | null>(initialResetCode);
  const [page, setPage] = useState<PageId>(initialResetCode ? 'reset-password' : 'auth');

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('senior-mode', seniorMode);
    try {
      localStorage.setItem(STORAGE_KEYS.senior, String(seniorMode));
    } catch {
      // ignore
    }
  }, [seniorMode]);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language === 'kn' ? 'kn' : 'en';
    root.classList.toggle('lang-kn', language === 'kn');
    try {
      localStorage.setItem(STORAGE_KEYS.lang, language);
    } catch {
      // ignore
    }
  }, [language]);

  const setLanguage = useCallback((lang: Language) => setLanguageState(lang), []);
  const setSeniorMode = useCallback((enabled: boolean) => setSeniorModeState(enabled), []);
  const toggleSeniorMode = useCallback(() => setSeniorModeState((prev) => !prev), []);
  const setTheme = useCallback((mode: ThemeMode) => setThemeState(mode), []);
  const toggleTheme = useCallback(() => setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark')), []);

  const navigate = useCallback((nextPage: PageId) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const clearResetOobCode = useCallback(() => {
    setResetOobCode(null);
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('mode');
      url.searchParams.delete('oobCode');
      url.searchParams.delete('apiKey');
      url.searchParams.delete('lang');
      window.history.replaceState({}, '', url.pathname + url.search);
    } catch {
      // ignore
    }
  }, []);

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        seniorMode,
        setSeniorMode,
        toggleSeniorMode,
        theme,
        setTheme,
        toggleTheme,
        page,
        navigate,
        resetOobCode,
        clearResetOobCode,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
