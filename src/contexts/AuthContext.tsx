import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signOut as firebaseSignOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';
import type { Language, UserProfileDoc } from '../types';

interface AuthContextValue {
  user: User | null;
  profile: UserProfileDoc | null;
  authReady: boolean;
  profileLoading: boolean;
  profileError: string | null;
  ensureProfile: (targetUser: User, preferredDisplayName?: string, lang?: Language, seniorMode?: boolean) => Promise<void>;
  updateDisplayName: (nextName: string) => Promise<void>;
  syncPreferencesToProfile: (lang: Language, seniorMode: boolean) => Promise<void>;
  refreshProfile: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function sanitizeDisplayName(raw: string | null | undefined, fallbackUser: User): string {
  const trimmed = (raw || '').trim().slice(0, 80);
  if (trimmed.length >= 1) return trimmed;
  if (fallbackUser.displayName && fallbackUser.displayName.trim()) {
    return fallbackUser.displayName.trim().slice(0, 80);
  }
  if (fallbackUser.email) {
    return fallbackUser.email.split('@')[0].slice(0, 80) || 'Member';
  }
  return 'CyberShield Member';
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfileDoc | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);

  const ensureProfile = useCallback(
    async (targetUser: User, preferredDisplayName?: string, lang: Language = 'en', seniorMode = false) => {
      const path = `users/${targetUser.uid}`;
      const docRef = doc(db, 'users', targetUser.uid);
      setProfileLoading(true);
      setProfileError(null);

      try {
        const snap = await getDoc(docRef);
        if (snap.exists()) {
          setProfile(snap.data() as UserProfileDoc);
          return;
        }

        const safeName = sanitizeDisplayName(preferredDisplayName, targetUser);
        const newDocData = {
          ownerId: targetUser.uid,
          displayName: safeName,
          preferredLang: lang,
          seniorMode,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };

        await setDoc(docRef, newDocData);
        const refreshed = await getDoc(docRef);
        if (refreshed.exists()) {
          setProfile(refreshed.data() as UserProfileDoc);
        }
      } catch (err) {
        setProfileError('Could not load or create your private profile right now.');
        try {
          handleFirestoreError(err, OperationType.WRITE, path);
        } catch {
          // Keep user-facing message without crashing the whole auth shell
        }
      } finally {
        setProfileLoading(false);
      }
    },
    [],
  );

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);

      if (!nextUser) {
        setProfile(null);
        setProfileError(null);
        return;
      }

      const savedLang = (localStorage.getItem('cybershield_lang') === 'kn' ? 'kn' : 'en') as Language;
      const savedSenior = localStorage.getItem('cybershield_senior') === 'true';
      await ensureProfile(nextUser, nextUser.displayName ?? undefined, savedLang, savedSenior);
    });

    return unsubscribe;
  }, [ensureProfile]);

  const refreshProfile = useCallback(async () => {
    const current = auth.currentUser;
    if (!current) return;
    await ensureProfile(current);
  }, [ensureProfile]);

  const updateDisplayName = useCallback(async (nextName: string) => {
    const current = auth.currentUser;
    if (!current) throw new Error('Please sign in first.');

    const trimmed = nextName.trim();
    if (trimmed.length < 1 || trimmed.length > 80) {
      throw new Error('Display name must be between 1 and 80 characters.');
    }

    const docRef = doc(db, 'users', current.uid);
    const path = `users/${current.uid}`;

    try {
      await updateDoc(docRef, {
        displayName: trimmed,
        updatedAt: serverTimestamp(),
      });
      await updateProfile(current, { displayName: trimmed });
      const snap = await getDoc(docRef);
      if (snap.exists()) {
        setProfile(snap.data() as UserProfileDoc);
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    }
  }, []);

  const syncPreferencesToProfile = useCallback(async (lang: Language, seniorMode: boolean) => {
    const current = auth.currentUser;
    if (!current) return;
    const docRef = doc(db, 'users', current.uid);
    try {
      await updateDoc(docRef, {
        preferredLang: lang,
        seniorMode,
        updatedAt: serverTimestamp(),
      });
      setProfile((prev) => (prev ? { ...prev, preferredLang: lang, seniorMode } : prev));
    } catch {
      // Quiet best-effort preference sync; UI preference already saved locally
    }
  }, []);

  const signOut = useCallback(async () => {
    await firebaseSignOut(auth);
    setUser(null);
    setProfile(null);
    setProfileError(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        authReady,
        profileLoading,
        profileError,
        ensureProfile,
        updateDisplayName,
        syncPreferencesToProfile,
        refreshProfile,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
