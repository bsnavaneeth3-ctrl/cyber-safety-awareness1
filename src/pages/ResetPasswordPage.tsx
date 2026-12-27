import React, { useEffect, useState } from 'react';
import { confirmPasswordReset, verifyPasswordResetCode } from 'firebase/auth';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { auth } from '../lib/firebase';

export function ResetPasswordPage() {
  const { language, resetOobCode, clearResetOobCode, navigate } = useApp();
  const kn = language === 'kn';

  const [checking, setChecking] = useState(Boolean(resetOobCode));
  const [accountEmail, setAccountEmail] = useState<string | null>(null);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!resetOobCode) {
      setChecking(false);
      setError(
        kn
          ? 'ಮಾನ್ಯವಾದ ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸುವ ಲಿಂಕ್ ಕಂಡುಬಂದಿಲ್ಲ.'
          : 'No active password reset link was found. Please request a new reset email from the Sign In page.',
      );
      return;
    }

    let cancelled = false;
    verifyPasswordResetCode(auth, resetOobCode)
      .then((email) => {
        if (!cancelled) {
          setAccountEmail(email);
          setError(null);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError(
            kn
              ? 'ಈ ಮರುಹೊಂದಿಸುವ ಲಿಂಕ್ ಅವಧಿ ಮೀರಿದೆ ಅಥವಾ ಈಗಾಗಲೇ ಬಳಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಹೊಸ ಲಿಂಕ್ ಪಡೆಯಿರಿ.'
              : 'This password reset link has expired or was already used. Please request a fresh link.',
          );
        }
      })
      .finally(() => {
        if (!cancelled) setChecking(false);
      });

    return () => {
      cancelled = true;
    };
  }, [resetOobCode, kn]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetOobCode) return;
    if (newPassword.length < 6) {
      setError(kn ? 'ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳಿರಬೇಕು.' : 'Your new password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError(kn ? 'ಎರಡು ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ಹೊಂದಾಣಿಕೆಯಾಗುತ್ತಿಲ್ಲ.' : 'The two passwords do not match.');
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      await confirmPasswordReset(auth, resetOobCode, newPassword);
      clearResetOobCode();
      setDone(true);
    } catch {
      setError(
        kn
          ? 'ಪಾಸ್‌ವರ್ಡ್ ನವೀಕರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಹೊಸ ಮರುಹೊಂದಿಸುವ ಲಿಂಕ್ ಕೇಳಿ.'
          : 'Could not update your password. Please request a new reset link.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto space-y-6">
      <header className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          {kn ? 'ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ಹೊಂದಿಸಿ' : 'Set a new password'}
        </h1>
        {accountEmail && (
          <p className="text-sm text-slate-600 dark:text-slate-300">{accountEmail}</p>
        )}
      </header>

      <div className="cs-card bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-5">
        {checking ? (
          <div className="flex items-center justify-center gap-3 py-8 text-sm text-slate-600 dark:text-slate-300">
            <Loader2 className="h-5 w-5 animate-spin text-teal-700" aria-hidden="true" />
            <span>{kn ? 'ಲಿಂಕ್ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...' : 'Checking your reset link...'}</span>
          </div>
        ) : done ? (
          <div className="space-y-4 text-center">
            <CheckCircle2 className="h-10 w-10 text-emerald-700 dark:text-emerald-400 mx-auto" aria-hidden="true" />
            <p className="text-base font-semibold text-slate-900 dark:text-white">
              {kn ? 'ಪಾಸ್‌ವರ್ಡ್ ನವೀಕರಿಸಲಾಗಿದೆ!' : 'Password updated successfully!'}
            </p>
            <button
              type="button"
              onClick={() => navigate('auth')}
              className="w-full px-5 py-3 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold cursor-pointer"
            >
              {kn ? 'ಸೈನ್ ಇನ್ ಮಾಡಿ' : 'Go to Sign In'}
            </button>
          </div>
        ) : error && !accountEmail ? (
          <div className="space-y-4">
            <div className="rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 p-4 flex items-start gap-2.5 text-sm text-red-900 dark:text-red-200">
              <AlertCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{error}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                clearResetOobCode();
                navigate('auth');
              }}
              className="w-full px-5 py-3 rounded-lg bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950 text-sm font-semibold cursor-pointer"
            >
              {kn ? 'ಸೈನ್ ಇನ್ ಪುಟಕ್ಕೆ ಹೋಗಿ' : 'Return to Sign In'}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div
                role="alert"
                className="rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 p-3.5 text-sm text-red-900 dark:text-red-200"
              >
                {error}
              </div>
            )}
            <div className="space-y-1.5">
              <label htmlFor="new-pw" className="text-sm font-medium text-slate-800 dark:text-slate-200">
                {kn ? 'ಹೊಸ ಪಾಸ್‌ವರ್ಡ್' : 'New password'}
              </label>
              <input
                id="new-pw"
                type="password"
                required
                minLength={6}
                autoComplete="new-password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-teal-600 focus:outline-none min-h-11"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="confirm-pw" className="text-sm font-medium text-slate-800 dark:text-slate-200">
                {kn ? 'ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ' : 'Confirm new password'}
              </label>
              <input
                id="confirm-pw"
                type="password"
                required
                minLength={6}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-teal-600 focus:outline-none min-h-11"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-teal-700 hover:bg-teal-800 disabled:opacity-60 text-white text-sm font-semibold cursor-pointer min-h-11"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              <span>{kn ? 'ಪಾಸ್‌ವರ್ಡ್ ಉಳಿಸಿ' : 'Update password'}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
