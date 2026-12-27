import React, { useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
} from 'firebase/auth';
import { AlertCircle, CheckCircle2, Loader2, Lock, Mail } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { useAuth } from '../contexts/AuthContext';
import { auth } from '../lib/firebase';

type AuthTab = 'email-signin' | 'email-signup' | 'forgot';

function formatAuthError(err: unknown, kn: boolean): string {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code || '')
      : '';

  if (code.includes('email-already-in-use')) {
    return kn ? 'ಈ ಇಮೇಲ್ ಈಗಾಗಲೇ ನೋಂದಾಯಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಸೈನ್ ಇನ್ ಮಾಡಿ.' : 'An account with this email already exists. Please sign in instead.';
  }
  if (code.includes('invalid-credential') || code.includes('wrong-password') || code.includes('user-not-found')) {
    return kn ? 'ಇಮೇಲ್ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಸರಿಯಿಲ್ಲ.' : 'Incorrect email or password. Please check and try again.';
  }
  if (code.includes('weak-password')) {
    return kn ? 'ದಯವಿಟ್ಟು ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳ ಬಲವಾದ ಪಾಸ್‌ವರ್ಡ್ ಆಯ್ಕೆಮಾಡಿ.' : 'Please choose a password with at least 6 characters.';
  }
  if (code.includes('invalid-email')) {
    return kn ? 'ದಯವಿಟ್ಟು ಸರಿಯಾದ ಇಮೇಲ್ ವಿಳಾಸ ನಮೂದಿಸಿ.' : 'Please enter a valid email address.';
  }
  if (code.includes('operation-not-allowed')) {
    return kn
      ? 'ಈ ಸೈನ್-ಇನ್ ವಿಧಾನ ಇನ್ನೂ Firebase Console ನಲ್ಲಿ ಆನ್ ಆಗಿಲ್ಲ. ಈಗಲೇ ಕೆಳಗಿನ "Continue with Google" ಬಳಸಿ, ಅಥವಾ Firebase Console → Authentication → Sign-in method ನಲ್ಲಿ Email/Password ಆನ್ ಮಾಡಿ.'
      : 'Email/Password sign-in is not turned on yet in Firebase Console. You can use "Continue with Google" right now, or enable Email/Password under Authentication → Sign-in method.';
  }
  if (code.includes('popup-closed-by-user')) {
    return kn ? 'Google ಸೈನ್-ಇನ್ ವಿಂಡೋ ಮುಚ್ಚಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.' : 'Google sign-in window was closed before completing. Please try again.';
  }
  if (code.includes('popup-blocked')) {
    return kn
      ? 'ನಿಮ್ಮ ಬ್ರೌಸರ್ Google ಸೈನ್-ಇನ್ ಪಾಪ್-ಅಪ್ ಅನ್ನು ತಡೆದಿದೆ. ದಯವಿಟ್ಟು ಪಾಪ್-ಅಪ್‌ಗಳಿಗೆ ಅನುಮತಿ ನೀಡಿ ಅಥವಾ ಈ ಅಪ್ಲಿಕೇಶನ್ ಅನ್ನು ಪ್ರತ್ಯೇಕ ಬ್ರೌಸರ್ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ.'
      : 'Your browser blocked the Google sign-in popup. Please allow popups or open the app in a full browser tab and try again.';
  }
  if (code.includes('unauthorized-domain')) {
    return kn
      ? 'ಈ ವೆಬ್ ವಿಳಾಸವನ್ನು Firebase Authentication ನ Authorized domains ಪಟ್ಟಿಯಲ್ಲಿ ಇನ್ನೂ ಸೇರಿಸಲಾಗಿಲ್ಲ.'
      : 'This app URL is not listed under Authorized domains in Firebase Authentication yet.';
  }
  if (code.includes('cancelled-popup-request')) {
    return kn ? 'Google ಸೈನ್-ಇನ್ ವಿನಂತಿಯನ್ನು ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.' : 'Google sign-in was cancelled. Please tap the button once to try again.';
  }
  if (code.includes('account-exists-with-different-credential')) {
    return kn ? 'ಈ ಇಮೇಲ್‌ನೊಂದಿಗೆ ಬೇರೆ ಸೈನ್-ಇನ್ ವಿಧಾನದಲ್ಲಿ ಖಾತೆ ಇದೆ.' : 'An account already exists with this email using a different sign-in method.';
  }
  if (code.includes('network-request-failed')) {
    return kn ? 'ನೆಟ್‌ವರ್ಕ್ ದೋಷ ಉಂಟಾಗಿದೆ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಇಂಟರ್‌ನೆಟ್ ಸಂಪರ್ಕವನ್ನು ಪರಿಶೀಲಿಸಿ.' : 'Network error. Please check your internet connection and try again.';
  }
  if (code.includes('too-many-requests')) {
    return kn ? 'ಹಲವು ಪ್ರಯತ್ನಗಳಾಗಿವೆ. ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.' : 'Too many attempts. Please wait a few minutes and try again.';
  }
  return err instanceof Error && err.message
    ? err.message
    : kn
      ? 'ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'
      : 'Something went wrong. Please try again.';
}

export function AuthPage() {
  const { language, seniorMode, navigate } = useApp();
  const { user, ensureProfile } = useAuth();
  const kn = language === 'kn';

  const [tab, setTab] = useState<AuthTab>('email-signin');
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      navigate('home');
    }
  }, [user, navigate]);

  const switchTab = (next: AuthTab) => {
    setTab(next);
    setError(null);
    setNotice(null);
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError(null);
    setNotice(null);
    try {
      const provider = new GoogleAuthProvider();
      const cred = await signInWithPopup(auth, provider);
      await ensureProfile(cred.user, cred.user.displayName ?? undefined, language, seniorMode);
      navigate('home');
    } catch (err) {
      setError(formatAuthError(err, kn));
    } finally {
      setLoading(false);
    }
  };

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError(kn ? 'ದಯವಿಟ್ಟು ಇಮೇಲ್ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ.' : 'Please enter both your email and password.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      navigate('home');
    } catch (err) {
      setError(formatAuthError(err, kn));
    } finally {
      setLoading(false);
    }
  };

  const handleEmailSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!displayName.trim() || !email.trim() || password.length < 6) {
      setError(
        kn
          ? 'ದಯವಿಟ್ಟು ಹೆಸರು, ಸರಿಯಾದ ಇಮೇಲ್ ಮತ್ತು ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ.'
          : 'Please enter your display name, a valid email, and a password with at least 6 characters.',
      );
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
      const cleanName = displayName.trim().slice(0, 80);
      await updateProfile(cred.user, { displayName: cleanName });
      await ensureProfile(cred.user, cleanName, language, seniorMode);
      navigate('home');
    } catch (err) {
      setError(formatAuthError(err, kn));
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError(kn ? 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಖಾತೆಯ ಇಮೇಲ್ ನಮೂದಿಸಿ.' : 'Please enter your account email address.');
      return;
    }
    setLoading(true);
    setError(null);
    setNotice(null);
    try {
      await sendPasswordResetEmail(auth, email.trim(), {
        url: window.location.origin,
      });
      setNotice(
        kn
          ? 'ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸುವ ಲಿಂಕ್ ಅನ್ನು ನಿಮ್ಮ ಇಮೇಲ್‌ಗೆ ಕಳುಹಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಇನ್‌ಬಾಕ್ಸ್ ಪರಿಶೀಲಿಸಿ.'
          : 'If an account exists for that email, a password reset link has been sent. Please check your inbox and spam folder.',
      );
    } catch (err) {
      setError(formatAuthError(err, kn));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto space-y-6 cs-spacing">
      <header className="space-y-2 text-center">
        <p className="text-sm font-medium text-teal-800 dark:text-teal-300 inline-flex items-center gap-1.5">
          <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{kn ? 'ಖಾಸಗಿ ಖಾತೆ' : 'Private first-party account'}</span>
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          {tab === 'email-signup'
            ? kn
              ? 'ಖಾತೆ ರಚಿಸಿ'
              : 'Create account'
            : tab === 'forgot'
              ? kn
                ? 'ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸಿ'
                : 'Reset your password'
              : kn
                ? 'ಸೈಬರ್‌ಶೀಲ್ಡ್‌ಗೆ ಸೈನ್ ಇನ್'
                : 'Sign in to CyberShield'}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {kn
            ? 'ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಸಂಪೂರ್ಣವಾಗಿ ಖಾಸಗಿಯಾಗಿದ್ದು, ನಿಮಗೆ ಮಾತ್ರ ಕಾಣಿಸುತ್ತದೆ.'
            : 'Your profile is created automatically and stays strictly private to your account.'}
        </p>
      </header>

      <div className="cs-card bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6">
        {/* Ready-to-use Google Sign-In */}
        {tab !== 'forgot' && (
          <div className="space-y-4">
            <button
              type="button"
              disabled={loading}
              onClick={() => void handleGoogleSignIn()}
              className="w-full inline-flex items-center justify-center gap-3 px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white hover:bg-slate-50 dark:bg-slate-950 dark:hover:bg-slate-800 text-slate-900 dark:text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60 min-h-11"
            >
              <svg className="h-4.5 w-4.5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              <span>{kn ? 'Google ಮೂಲಕ ಮುಂದುವರಿಯಿರಿ' : 'Continue with Google'}</span>
            </button>

            <div className="relative flex items-center justify-center">
              <div className="border-t border-slate-200 dark:border-slate-700 w-full" />
              <span className="bg-white dark:bg-slate-900 px-3 text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
                {kn ? 'ಅಥವಾ ಇಮೇಲ್ ಬಳಸಿ' : 'or use email'}
              </span>
              <div className="border-t border-slate-200 dark:border-slate-700 w-full" />
            </div>
          </div>
        )}

        {/* Mode Tabs */}
        {tab !== 'forgot' && (
          <div
            className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
            role="tablist"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'email-signin'}
              onClick={() => switchTab('email-signin')}
              className={`px-2 py-2 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap ${
                tab === 'email-signin'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {kn ? 'ಸೈನ್ ಇನ್' : 'Sign In'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'email-signup'}
              onClick={() => switchTab('email-signup')}
              className={`px-2 py-2 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap ${
                tab === 'email-signup'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {kn ? 'ನೋಂದಣಿ' : 'Register'}
            </button>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 p-3.5 flex items-start gap-2.5 text-sm text-red-900 dark:text-red-200"
          >
            <AlertCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        {notice && (
          <div
            role="status"
            className="rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 p-3.5 flex items-start gap-2.5 text-sm text-emerald-900 dark:text-emerald-200"
          >
            <CheckCircle2 className="h-4.5 w-4.5 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{notice}</span>
          </div>
        )}

        {/* Email Sign In */}
        {tab === 'email-signin' && (
          <form onSubmit={handleEmailSignIn} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="auth-email" className="text-sm font-medium text-slate-800 dark:text-slate-200">
                {kn ? 'ಇಮೇಲ್ ವಿಳಾಸ' : 'Email address'}
              </label>
              <div className="relative">
                <Mail className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <input
                  id="auth-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-teal-600 focus:outline-none min-h-11"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="auth-password" className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  {kn ? 'ಪಾಸ್‌ವರ್ಡ್' : 'Password'}
                </label>
                <button
                  type="button"
                  onClick={() => switchTab('forgot')}
                  className="text-xs font-medium text-teal-700 hover:underline dark:text-teal-400 cursor-pointer"
                >
                  {kn ? 'ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿರಾ?' : 'Forgot password?'}
                </button>
              </div>
              <input
                id="auth-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-teal-600 focus:outline-none min-h-11"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-teal-700 hover:bg-teal-800 disabled:opacity-60 text-white dark:bg-teal-500 dark:hover:bg-teal-400 dark:text-slate-950 text-sm font-semibold cursor-pointer min-h-11"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              <span>{kn ? 'ಸೈನ್ ಇನ್' : 'Sign in'}</span>
            </button>
          </form>
        )}

        {/* Email Sign Up */}
        {tab === 'email-signup' && (
          <form onSubmit={handleEmailSignUp} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="signup-name" className="text-sm font-medium text-slate-800 dark:text-slate-200">
                {kn ? 'ನಿಮ್ಮ ಹೆಸರು' : 'Display name'}
              </label>
              <input
                id="signup-name"
                type="text"
                required
                maxLength={80}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder={kn ? 'ಉದಾ: ಅನಿತಾ ರಾವ್' : 'e.g. Anita Rao'}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-teal-600 focus:outline-none min-h-11"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="signup-email" className="text-sm font-medium text-slate-800 dark:text-slate-200">
                {kn ? 'ಇಮೇಲ್ ವಿಳಾಸ' : 'Email address'}
              </label>
              <input
                id="signup-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-teal-600 focus:outline-none min-h-11"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="signup-password" className="text-sm font-medium text-slate-800 dark:text-slate-200">
                {kn ? 'ಪಾಸ್‌ವರ್ಡ್ (ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳು)' : 'Password (min. 6 characters)'}
              </label>
              <input
                id="signup-password"
                type="password"
                required
                minLength={6}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-teal-600 focus:outline-none min-h-11"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-teal-700 hover:bg-teal-800 disabled:opacity-60 text-white dark:bg-teal-500 dark:hover:bg-teal-400 dark:text-slate-950 text-sm font-semibold cursor-pointer min-h-11"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              <span>{kn ? 'ಖಾತೆ ರಚಿಸಿ' : 'Create account'}</span>
            </button>
          </form>
        )}

        {/* Forgot Password */}
        {tab === 'forgot' && (
          <form onSubmit={handleForgotPassword} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="reset-email" className="text-sm font-medium text-slate-800 dark:text-slate-200">
                {kn ? 'ನಿಮ್ಮ ಖಾತೆಯ ಇಮೇಲ್' : 'Account email address'}
              </label>
              <input
                id="reset-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-teal-600 focus:outline-none min-h-11"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-teal-700 hover:bg-teal-800 disabled:opacity-60 text-white dark:bg-teal-500 dark:hover:bg-teal-400 dark:text-slate-950 text-sm font-semibold cursor-pointer min-h-11"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              <span>{kn ? 'ಮರುಹೊಂದಿಸುವ ಲಿಂಕ್ ಕಳುಹಿಸಿ' : 'Send reset link'}</span>
            </button>
            <button
              type="button"
              onClick={() => switchTab('email-signin')}
              className="w-full text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer pt-1"
            >
              {kn ? 'ಸೈನ್ ಇನ್‌ಗೆ ಹಿಂತಿರುಗಿ' : 'Back to Sign In'}
            </button>
          </form>
        )}
      </div>

      <div className="text-center space-y-2">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="text-sm font-medium text-teal-700 hover:text-teal-900 dark:text-teal-400 dark:hover:text-teal-200 underline-offset-4 hover:underline cursor-pointer"
        >
          {kn ? 'ಸೈನ್ ಇನ್ ಇಲ್ಲದೆ ಸುರಕ್ಷತಾ ಮಾರ್ಗದರ್ಶಿಗಳನ್ನು ತೆರೆಯಿರಿ' : 'Continue to safety guides without signing in'}
        </button>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {kn
            ? 'ಸೈನ್ ಇನ್ ವಿವರಗಳನ್ನು ಈ ಅಧಿಕೃತ ಖಾತೆ ಪುಟದಲ್ಲಿ ಮಾತ್ರ ನಮೂದಿಸಿ.'
            : 'CyberShield only asks for sign-in credentials on this official account screen.'}
        </p>
      </div>
    </div>
  );
}
