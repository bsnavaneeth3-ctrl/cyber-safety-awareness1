import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Lock, LogOut, User } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { useAuth } from '../contexts/AuthContext';
import { UI } from '../data/uiStrings';

export function ProfilePage() {
  const { language, seniorMode, navigate } = useApp();
  const { user, profile, authReady, profileLoading, profileError, updateDisplayName, signOut } = useAuth();
  const kn = language === 'kn';

  const [nameInput, setNameInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  useEffect(() => {
    if (profile?.displayName) {
      setNameInput(profile.displayName);
    } else if (user?.displayName) {
      setNameInput(user.displayName);
    }
  }, [profile?.displayName, user?.displayName]);

  if (!authReady) {
    return (
      <div className="flex items-center justify-center py-20 gap-3 text-slate-600 dark:text-slate-300">
        <Loader2 className="h-5 w-5 animate-spin text-teal-700" aria-hidden="true" />
        <span className="text-sm">{kn ? 'ಖಾತೆ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...' : 'Checking your account...'}</span>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-md mx-auto cs-card bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 p-8 text-center space-y-5">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-800 dark:bg-teal-950 dark:text-teal-300 mx-auto">
          <Lock className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            {kn ? 'ಖಾಸಗಿ ಖಾತೆ ಪುಟ' : 'Private Account Page'}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {kn
              ? 'ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಪ್ರೊಫೈಲ್ ನೋಡಲು ಮತ್ತು ಹೆಸರು ನವೀಕರಿಸಲು ದಯವಿಟ್ಟು ಸೈನ್ ಇನ್ ಮಾಡಿ.'
              : 'Please sign in to view and update your strictly private CyberShield profile.'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('auth')}
          className="w-full px-5 py-3 rounded-lg bg-teal-700 hover:bg-teal-800 text-white dark:bg-teal-500 dark:hover:bg-teal-400 dark:text-slate-950 text-sm font-semibold cursor-pointer min-h-11"
        >
          {UI.nav.signIn[language]}
        </button>
      </div>
    );
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (trimmed.length < 1 || trimmed.length > 80) {
      setSaveError(
        kn
          ? 'ದಯವಿಟ್ಟು 1 ರಿಂದ 80 ಅಕ್ಷರಗಳ ನಡುವಿನ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.'
          : 'Display name must be between 1 and 80 characters.',
      );
      return;
    }

    setSaving(true);
    setSaveError(null);
    setSaveSuccess(false);
    try {
      await updateDisplayName(trimmed);
      setSaveSuccess(true);
    } catch {
      setSaveError(
        kn
          ? 'ನಿಮ್ಮ ಹೆಸರನ್ನು ಈಗ ನವೀಕರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'
          : 'Could not update your display name right now. Please try again.',
      );
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('auth');
  };

  return (
    <div className="max-w-2xl space-y-8 cs-spacing">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-sm font-medium text-teal-800 dark:text-teal-300 inline-flex items-center gap-1.5">
            <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{kn ? 'ನಿಮಗೆ ಮಾತ್ರ ಖಾಸಗಿಯಾಗಿರುವ ಪ್ರೊಫೈಲ್' : 'Strictly private profile'}</span>
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            {kn ? 'ನನ್ನ ಖಾತೆ' : 'My Account'}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => void handleSignOut()}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer self-start min-h-10"
        >
          <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{UI.controls.signOut[language]}</span>
        </button>
      </header>

      <section className="cs-card bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-4 pb-5 border-b border-slate-100 dark:border-slate-800">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-800 dark:bg-teal-950/70 dark:text-teal-300 shrink-0">
            <User className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-lg font-semibold text-slate-900 dark:text-white truncate">
              {profile?.displayName || user.displayName || (kn ? 'ಸೈಬರ್‌ಶೀಲ್ಡ್ ಸದಸ್ಯರು' : 'CyberShield Member')}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400 truncate">
              {user.email || user.phoneNumber || ''}
            </p>
          </div>
        </div>

        {profileLoading && (
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>{kn ? 'ಪ್ರೊಫೈಲ್ ಲೋಡ್ ಆಗುತ್ತಿದೆ...' : 'Loading your private profile...'}</span>
          </div>
        )}

        {profileError && (
          <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 p-4 flex items-start gap-2.5 text-sm text-amber-950 dark:text-amber-200">
            <AlertCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{profileError}</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-1.5">
            <div className="flex items-baseline justify-between">
              <label htmlFor="profile-display-name" className="text-sm font-semibold text-slate-900 dark:text-white">
                {kn ? 'ಪ್ರದರ್ಶನ ಹೆಸರು' : 'Display name'}
              </label>
              <span className="text-xs font-mono-data text-slate-500 dark:text-slate-400">
                {nameInput.length}/80
              </span>
            </div>
            <input
              id="profile-display-name"
              type="text"
              required
              maxLength={80}
              value={nameInput}
              onChange={(e) => {
                setNameInput(e.target.value.slice(0, 80));
                setSaveSuccess(false);
                setSaveError(null);
              }}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-3 text-sm sm:text-base text-slate-900 dark:text-white focus:border-teal-600 focus:outline-none min-h-11"
            />
          </div>

          {saveError && (
            <p role="alert" className="text-sm font-medium text-red-700 dark:text-red-400">
              {saveError}
            </p>
          )}
          {saveSuccess && (
            <p role="status" className="inline-flex items-center gap-2 text-sm font-medium text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{kn ? 'ನಿಮ್ಮ ಹೆಸರನ್ನು ಉಳಿಸಲಾಗಿದೆ.' : 'Display name saved.'}</span>
            </p>
          )}

          <div>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-teal-700 hover:bg-teal-800 disabled:opacity-60 text-white dark:bg-teal-500 dark:hover:bg-teal-400 dark:text-slate-950 text-sm font-semibold cursor-pointer min-h-11"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              <span>{saving ? UI.controls.saving[language] : UI.controls.save[language]}</span>
            </button>
          </div>
        </form>

        <div className="pt-5 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {kn ? 'ಆಯ್ದ ಭಾಷೆ' : 'Preferred language'}
            </p>
            <p className="font-medium text-slate-900 dark:text-white mt-0.5">
              {language === 'kn' ? 'ಕನ್ನಡ (Kannada)' : 'English'}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {kn ? 'ಹಿರಿಯರ ಮೋಡ್' : 'Senior Mode'}
            </p>
            <p className="font-medium text-slate-900 dark:text-white mt-0.5">
              {seniorMode ? (kn ? 'ಚಾಲನೆಯಲ್ಲಿದೆ' : 'Enabled') : kn ? 'ಆಫ್ ಆಗಿದೆ' : 'Standard size'}
            </p>
          </div>
        </div>
      </section>

      <section className="cs-card bg-slate-100/80 dark:bg-slate-900 border-slate-200 dark:border-slate-800 p-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        {kn
          ? 'ಗೌಪ್ಯತೆ ರಕ್ಷಣೆ: ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ದಾಖಲೆಯನ್ನು ನಿಮ್ಮ ಖಾತೆಗೆ ಮಾತ್ರ ಸೀಮಿತಗೊಳಿಸಲಾಗಿದೆ. ಇತರ ಬಳಕೆದಾರರು ಇದನ್ನು ಓದಲು ಅಥವಾ ಬದಲಾಯಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.'
          : 'Privacy protection: Your profile document is locked strictly to your own account ID. Other users cannot list, read, or edit your profile.'}
      </section>
    </div>
  );
}
