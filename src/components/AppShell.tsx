import React, { useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckSquare,
  FileSearch,
  Home,
  Link2,
  Loader2,
  Menu,
  MessageSquare,
  Moon,
  PhoneCall,
  Shield,
  ShieldAlert,
  Square,
  Sun,
  Type,
  User,
  Volume2,
  X,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { useAudio } from '../contexts/AudioContext';
import { useAuth } from '../contexts/AuthContext';
import { HELPLINE_NUMBER, UI } from '../data/uiStrings';
import type { PageId } from '../types';

interface NavEntry {
  id: PageId;
  labelKey: keyof typeof UI.nav;
  icon: React.ComponentType<{ className?: string }>;
  highlight?: 'emergency';
}

const NAV_GROUPS: { titleKey: keyof typeof UI.navGroups; items: NavEntry[] }[] = [
  {
    titleKey: 'learn',
    items: [
      { id: 'home', labelKey: 'home', icon: Home },
      { id: 'scam-types', labelKey: 'scamTypes', icon: ShieldAlert },
      { id: 'lessons', labelKey: 'lessons', icon: BookOpen },
      { id: 'practice', labelKey: 'practice', icon: CheckSquare },
      { id: 'quiz', labelKey: 'quiz', icon: FileSearch },
      { id: 'senior-mode', labelKey: 'seniorMode', icon: Type },
    ],
  },
  {
    titleKey: 'tools',
    items: [
      { id: 'ai-reader', labelKey: 'aiReader', icon: Volume2 },
      { id: 'link-checker', labelKey: 'linkChecker', icon: Link2 },
    ],
  },
  {
    titleKey: 'support',
    items: [
      { id: 'emergency', labelKey: 'emergency', icon: PhoneCall, highlight: 'emergency' },
      { id: 'feedback', labelKey: 'feedback', icon: MessageSquare },
    ],
  },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const { language, setLanguage, seniorMode, toggleSeniorMode, theme, toggleTheme, page, navigate } = useApp();
  const { user, profile, syncPreferencesToProfile } = useAuth();
  const {
    activeId,
    activeLabel,
    activeLanguage,
    status,
    errorMessage,
    lastFailedText,
    lastFailedLang,
    playDeviceVoiceFallback,
    stopAudio,
    clearError,
  } = useAudio();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLangChange = (nextLang: 'en' | 'kn') => {
    setLanguage(nextLang);
    if (user) {
      void syncPreferencesToProfile(nextLang, seniorMode);
    }
  };

  const handleSeniorToggle = () => {
    const nextSenior = !seniorMode;
    toggleSeniorMode();
    if (user) {
      void syncPreferencesToProfile(language, nextSenior);
    }
  };

  const handleNavClick = (nextPage: PageId) => {
    navigate(nextPage);
    setMobileMenuOpen(false);
  };

  const accountTarget: PageId = user ? 'profile' : 'auth';
  const accountLabel = user
    ? profile?.displayName || user.displayName || UI.nav.account[language]
    : UI.nav.signIn[language];

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="px-5 py-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 text-left cursor-pointer group min-w-0"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950 shrink-0">
            <Shield className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap truncate">
            {UI.brandName[language]}
          </span>
        </button>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
          aria-label={UI.controls.close[language]}
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6" aria-label="Main navigation">
        {NAV_GROUPS.map((group) => (
          <div key={group.titleKey}>
            <p className="px-3 mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              {UI.navGroups[group.titleKey][language]}
            </p>
            <ul className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = page === item.id;
                const isEmergency = item.highlight === 'emergency';
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      aria-current={active ? 'page' : undefined}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer text-left min-h-11 ${
                        active
                          ? isEmergency
                            ? 'bg-red-50 text-red-800 dark:bg-red-950/60 dark:text-red-200 border border-red-200 dark:border-red-900'
                            : 'bg-teal-50 text-teal-900 dark:bg-teal-950/60 dark:text-teal-200 border border-teal-200 dark:border-teal-800/80'
                          : isEmergency
                            ? 'text-red-700 hover:bg-red-50 dark:text-red-300 dark:hover:bg-red-950/40 border border-transparent'
                            : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-white border border-transparent'
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">{UI.nav[item.labelKey][language]}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="p-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
        <button
          type="button"
          onClick={() => handleNavClick(accountTarget)}
          aria-current={page === 'profile' || page === 'auth' ? 'page' : undefined}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer min-h-11 ${
            page === 'profile' || page === 'auth'
              ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
              : 'bg-slate-100 text-slate-800 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700'
          }`}
        >
          <User className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{accountLabel}</span>
        </button>

        <a
          href={`tel:${HELPLINE_NUMBER}`}
          className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg bg-red-700 hover:bg-red-800 text-white text-sm font-semibold transition-colors whitespace-nowrap min-h-11"
        >
          <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="font-mono-data">{UI.controls.call1930[language]}</span>
        </a>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-[1px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] h-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 shadow-xl z-10">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Compact Top Utility Bar (<=15% mobile viewport height) */}
        <header className="sticky top-0 z-30 h-14 sm:h-16 px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-3 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden inline-flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 rounded-lg text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer shrink-0"
              aria-label={UI.controls.menu[language]}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <span className="lg:hidden text-[15px] sm:text-base font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0">
              {UI.brandName[language]}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            {/* Synced Language Switcher (English / Kannada) */}
            <div
              className="inline-flex items-center p-0.5 sm:p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => handleLangChange('en')}
                aria-pressed={language === 'en'}
                className={`px-2 sm:px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-8 ${
                  language === 'en'
                    ? 'bg-white text-teal-800 shadow-xs dark:bg-slate-950 dark:text-teal-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => handleLangChange('kn')}
                aria-pressed={language === 'kn'}
                className={`px-2 sm:px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-8 ${
                  language === 'kn'
                    ? 'bg-white text-teal-800 shadow-xs dark:bg-slate-950 dark:text-teal-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                ಕನ್ನಡ
              </button>
            </div>

            {/* Senior Mode quick toggle */}
            <button
              type="button"
              onClick={handleSeniorToggle}
              aria-pressed={seniorMode}
              title={seniorMode ? UI.controls.seniorOn[language] : UI.controls.seniorOff[language]}
              className={`inline-flex items-center justify-center gap-1.5 h-9 w-9 sm:w-auto sm:h-10 sm:px-3 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                seniorMode
                  ? 'bg-teal-700 text-white border-teal-700 dark:bg-teal-500 dark:text-slate-950 dark:border-teal-500'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-200 dark:border-slate-700 dark:hover:bg-slate-800'
              }`}
            >
              <Type className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">
                {seniorMode ? UI.controls.seniorOn[language] : UI.controls.seniorOff[language]}
              </span>
            </button>

            {/* Light / Dark Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? UI.controls.lightMode[language] : UI.controls.darkMode[language]}
              className="inline-flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8 lg:py-10 pb-24">
          {children}
        </main>

        {/* Quiet Footer */}
        <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-600 dark:text-slate-400">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="font-semibold text-slate-800 dark:text-slate-200">{UI.brandName[language]}</span>
              <span aria-hidden="true">·</span>
              <span>
                {language === 'kn'
                  ? 'ಸುರಕ್ಷಿತ, ಗೌಪ್ಯ ಡಿಜಿಟಲ್ ಜಾಗೃತಿ ಮಾರ್ಗದರ್ಶಿ'
                  : 'Calm, privacy-first digital safety guide'}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {language === 'kn'
                  ? 'ರಾಷ್ಟ್ರೀಯ ಸಹಾಯವಾಣಿ: 1930'
                  : 'National helpline: 1930'}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('emergency')}
                className="hover:text-teal-700 dark:hover:text-teal-300 underline-offset-4 hover:underline cursor-pointer"
              >
                {UI.nav.emergency[language]}
              </button>
              <button
                type="button"
                onClick={() => navigate('feedback')}
                className="hover:text-teal-700 dark:hover:text-teal-300 underline-offset-4 hover:underline cursor-pointer"
              >
                {UI.nav.feedback[language]}
              </button>
              <a
                href="https://cybercrime.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-teal-700 dark:hover:text-teal-300 underline-offset-4 hover:underline"
              >
                cybercrime.gov.in
              </a>
            </div>
          </div>
        </footer>
      </div>

      {/* Contextual Active AI Audio Bar (shown ONLY during active playback, loading, or error) */}
      {(status === 'loading' || status === 'playing' || (status === 'error' && errorMessage)) && (
        <div
          role="region"
          aria-live="polite"
          aria-label="Audio playback"
          className="fixed bottom-4 left-4 right-4 lg:left-[17.5rem] lg:right-6 z-40 max-w-2xl mx-auto"
        >
          <div
            className={`cs-card shadow-lg px-4 py-3 flex flex-wrap items-center justify-between gap-3 ${
              status === 'error'
                ? 'bg-amber-50 border-amber-300 text-amber-950 dark:bg-amber-950 dark:border-amber-800 dark:text-amber-100'
                : 'bg-slate-900 border-slate-700 text-white dark:bg-slate-100 dark:border-slate-300 dark:text-slate-950'
            }`}
          >
            <div className="flex items-center gap-3 min-w-0 flex-1">
              {status === 'loading' && <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />}
              {status === 'playing' && (
                <div className="flex items-end gap-0.5 h-4 shrink-0" aria-hidden="true">
                  <span className="w-1 h-4 rounded-xs bg-teal-400 dark:bg-teal-700 cs-audio-bar" />
                  <span className="w-1 h-3 rounded-xs bg-teal-400 dark:bg-teal-700 cs-audio-bar [animation-delay:150ms]" />
                  <span className="w-1 h-4 rounded-xs bg-teal-400 dark:bg-teal-700 cs-audio-bar [animation-delay:300ms]" />
                </div>
              )}
              {status === 'error' && <AlertCircle className="h-4 w-4 text-amber-700 dark:text-amber-300 shrink-0" aria-hidden="true" />}

              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold truncate">
                  {status === 'loading' && UI.controls.loadingAudio[activeLanguage]}
                  {status === 'playing' &&
                    `${UI.controls.playing[activeLanguage]} (${activeLanguage === 'kn' ? 'ಕನ್ನಡ' : 'English'})`}
                  {status === 'error' && errorMessage}
                </p>
                {activeLabel && status !== 'error' && (
                  <p className="text-xs opacity-75 truncate">{activeLabel}</p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {status === 'error' && lastFailedText && lastFailedLang && (
                <button
                  type="button"
                  onClick={() =>
                    playDeviceVoiceFallback(activeId || 'fallback', lastFailedText, lastFailedLang, activeLabel ?? undefined)
                  }
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-200 hover:bg-amber-300 text-amber-950 dark:bg-amber-800 dark:hover:bg-amber-700 dark:text-amber-50 cursor-pointer whitespace-nowrap"
                >
                  {UI.controls.browserSpeechFallback[lastFailedLang]}
                </button>
              )}
              <button
                type="button"
                onClick={status === 'error' ? clearError : stopAudio}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap ${
                  status === 'error'
                    ? 'bg-white/80 text-amber-950 hover:bg-white dark:bg-slate-900/60 dark:text-amber-100'
                    : 'bg-white/15 hover:bg-white/25 text-white dark:bg-slate-900/15 dark:hover:bg-slate-900/25 dark:text-slate-950'
                }`}
              >
                {status === 'error' ? (
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Square className="h-3 w-3 fill-current" aria-hidden="true" />
                )}
                <span>{status === 'error' ? UI.controls.close[activeLanguage] : UI.controls.stopAudio[activeLanguage]}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
