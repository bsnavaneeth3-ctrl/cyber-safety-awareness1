import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import type { Language } from '../types';

export type AudioStatus = 'idle' | 'loading' | 'playing' | 'error';

interface AudioContextValue {
  activeId: string | null;
  activeLabel: string | null;
  activeLanguage: Language;
  status: AudioStatus;
  errorMessage: string | null;
  lastFailedText: string | null;
  lastFailedLang: Language | null;
  primeAudio: () => void;
  playAiAudio: (id: string, text: string, language: Language, label?: string) => Promise<void>;
  playDeviceVoiceFallback: (id: string, text: string, language: Language, label?: string) => void;
  stopAudio: () => void;
  clearError: () => void;
}

const AudioContext = createContext<AudioContextValue | null>(null);

// Tiny silent WAV (44 bytes + 2 bytes silence) used to unlock mobile audio inside user gestures
const SILENT_WAV_DATA_URL =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [activeLabel, setActiveLabel] = useState<string | null>(null);
  const [activeLanguage, setActiveLanguage] = useState<Language>('en');
  const [status, setStatus] = useState<AudioStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastFailedText, setLastFailedText] = useState<string | null>(null);
  const [lastFailedLang, setLastFailedLang] = useState<Language | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const cacheRef = useRef<Map<string, string>>(new Map());
  const requestSeqRef = useRef<number>(0);

  const getOrCreateAudio = useCallback(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.preload = 'auto';
    }
    return audioRef.current;
  }, []);

  // Call synchronously inside a click/submit handler so mobile browsers allow playback after async fetches
  const primeAudio = useCallback(() => {
    try {
      const audio = getOrCreateAudio();
      if (audio.paused && !audio.src) {
        audio.src = SILENT_WAV_DATA_URL;
        const p = audio.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            audio.pause();
            audio.currentTime = 0;
          }).catch(() => {
            // ignore unlock failure
          });
        }
      }
    } catch {
      // ignore
    }
  }, [getOrCreateAudio]);

  const stopInternal = useCallback(() => {
    requestSeqRef.current += 1;
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current.pause();
      try {
        audioRef.current.currentTime = 0;
      } catch {
        // ignore if source not ready
      }
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
  }, []);

  const stopAudio = useCallback(() => {
    stopInternal();
    setStatus('idle');
    setActiveId(null);
    setActiveLabel(null);
  }, [stopInternal]);

  const clearError = useCallback(() => {
    setErrorMessage(null);
    setLastFailedText(null);
    setLastFailedLang(null);
    if (status === 'error') {
      setStatus('idle');
      setActiveId(null);
    }
  }, [status]);

  useEffect(() => {
    return () => {
      stopInternal();
      cacheRef.current.forEach((url) => URL.revokeObjectURL(url));
      cacheRef.current.clear();
    };
  }, [stopInternal]);

  const playUrl = useCallback(
    (objectUrl: string, id: string, text: string, language: Language, label: string | null, seq: number) => {
      const audio = getOrCreateAudio();
      audio.onended = () => {
        if (requestSeqRef.current === seq) {
          setStatus('idle');
          setActiveId(null);
          setActiveLabel(null);
        }
      };

      audio.onerror = () => {
        if (requestSeqRef.current === seq) {
          setStatus('error');
          setLastFailedText(text);
          setLastFailedLang(language);
          setErrorMessage(
            language === 'kn'
              ? 'ಈ ಸಾಧನದಲ್ಲಿ AI ಧ್ವನಿ ಪ್ಲೇ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.'
              : 'Could not play the generated audio on this device.',
          );
        }
      };

      audio.src = objectUrl;
      audio.currentTime = 0;
      setActiveId(id);
      setActiveLanguage(language);
      setActiveLabel(label);
      setStatus('playing');

      audio.play().catch(() => {
        if (requestSeqRef.current === seq) {
          setStatus('error');
          setLastFailedText(text);
          setLastFailedLang(language);
          setErrorMessage(
            language === 'kn'
              ? 'ಧ್ವನಿ ಪ್ರಾರಂಭಿಸಲು ದಯವಿಟ್ಟು "ಓದಿ ಹೇಳಿ" ಬಟನ್ ಅನ್ನು ಮತ್ತೊಮ್ಮೆ ಒತ್ತಿರಿ.'
              : 'Tap "Read explanation aloud" once more to start playback.',
          );
        }
      });
    },
    [getOrCreateAudio],
  );

  const playAiAudio = useCallback(
    async (id: string, text: string, language: Language, label?: string) => {
      // Toggle stop if user clicks the currently active button
      if (activeId === id && (status === 'playing' || status === 'loading')) {
        stopAudio();
        return;
      }

      stopInternal();
      primeAudio();
      const seq = requestSeqRef.current;
      const trimmed = text.trim().slice(0, 1800);
      if (!trimmed) return;

      const cacheKey = `${language}::${trimmed}`;
      setErrorMessage(null);
      setLastFailedText(null);
      setLastFailedLang(null);
      setActiveId(id);
      setActiveLanguage(language);
      setActiveLabel(label ?? null);

      const cachedUrl = cacheRef.current.get(cacheKey);
      if (cachedUrl) {
        playUrl(cachedUrl, id, trimmed, language, label ?? null, seq);
        return;
      }

      setStatus('loading');
      const controller = new AbortController();
      abortRef.current = controller;
      const timeoutId = window.setTimeout(() => controller.abort(), 25000);

      try {
        const res = await fetch('/api/ai/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: trimmed, language }),
          signal: controller.signal,
        });

        const payload = (await res.json().catch(() => ({}))) as {
          audioBase64?: string;
          mimeType?: string;
          error?: string;
        };

        if (requestSeqRef.current !== seq) return;

        if (!res.ok || !payload.audioBase64) {
          setStatus('error');
          setLastFailedText(trimmed);
          setLastFailedLang(language);
          setErrorMessage(
            payload.error ||
              (language === 'kn'
                ? 'AI ಧ್ವನಿ ಈಗ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'
                : 'AI audio is temporarily unavailable. Please try again.'),
          );
          return;
        }

        const binaryStr = atob(payload.audioBase64);
        const bytes = new Uint8Array(binaryStr.length);
        for (let i = 0; i < binaryStr.length; i++) {
          bytes[i] = binaryStr.charCodeAt(i);
        }
        const blob = new Blob([bytes], { type: payload.mimeType || 'audio/wav' });
        const objectUrl = URL.createObjectURL(blob);
        cacheRef.current.set(cacheKey, objectUrl);

        playUrl(objectUrl, id, trimmed, language, label ?? null, seq);
      } catch (err) {
        if (requestSeqRef.current !== seq) return;
        const timedOut = err instanceof Error && err.name === 'AbortError';
        setStatus('error');
        setLastFailedText(trimmed);
        setLastFailedLang(language);
        setErrorMessage(
          timedOut
            ? language === 'kn'
              ? 'AI ಧ್ವನಿ ಸಿದ್ಧವಾಗಲು ಹೆಚ್ಚು ಸಮಯ ತೆಗೆದುಕೊಂಡಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'
              : 'AI audio took too long to respond. Please try again.'
            : language === 'kn'
              ? 'ನೆಟ್‌ವರ್ಕ್ ತೊಂದರೆಯಿಂದ AI ಧ್ವನಿ ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.'
              : 'Could not reach the AI audio service. Please check your connection.',
        );
      } finally {
        window.clearTimeout(timeoutId);
        if (abortRef.current === controller) {
          abortRef.current = null;
        }
      }
    },
    [activeId, status, stopAudio, stopInternal, primeAudio, playUrl],
  );

  const playDeviceVoiceFallback = useCallback(
    (id: string, text: string, language: Language, label?: string) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        setErrorMessage(
          language === 'kn'
            ? 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಸಾಧನದ ಧ್ವನಿ ಬೆಂಬಲವಿಲ್ಲ.'
            : 'Device speech playback is not supported in this browser.',
        );
        return;
      }

      stopInternal();
      const seq = requestSeqRef.current;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'kn' ? 'kn-IN' : 'en-IN';
      utterance.rate = 0.92;

      const voices = window.speechSynthesis.getVoices();
      const targetPrefix = language === 'kn' ? 'kn' : 'en';
      const matchingVoice =
        voices.find((v) => v.lang.toLowerCase().startsWith(targetPrefix === 'kn' ? 'kn-in' : 'en-in')) ||
        voices.find((v) => v.lang.toLowerCase().startsWith(targetPrefix));
      if (matchingVoice) utterance.voice = matchingVoice;

      utterance.onend = () => {
        if (requestSeqRef.current === seq) {
          setStatus('idle');
          setActiveId(null);
          setActiveLabel(null);
        }
      };

      utterance.onerror = () => {
        if (requestSeqRef.current === seq) {
          setStatus('idle');
          setActiveId(null);
          setActiveLabel(null);
        }
      };

      setErrorMessage(null);
      setLastFailedText(null);
      setLastFailedLang(null);
      setActiveId(id);
      setActiveLanguage(language);
      setActiveLabel(label ?? null);
      setStatus('playing');
      window.speechSynthesis.speak(utterance);
    },
    [stopInternal],
  );

  return (
    <AudioContext.Provider
      value={{
        activeId,
        activeLabel,
        activeLanguage,
        status,
        errorMessage,
        lastFailedText,
        lastFailedLang,
        primeAudio,
        playAiAudio,
        playDeviceVoiceFallback,
        stopAudio,
        clearError,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const ctx = useContext(AudioContext);
  if (!ctx) throw new Error('useAudio must be used inside AudioProvider');
  return ctx;
}
