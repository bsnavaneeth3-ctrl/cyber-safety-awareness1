import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  ClipboardPaste,
  HelpCircle,
  Link2,
  RotateCcw,
  SearchCheck,
  ShieldAlert,
  ShieldCheck,
  Volume2,
} from 'lucide-react';
import { AudioButton } from './AudioButton';
import { useApp } from '../contexts/AppContext';
import { inspectUrlLocally } from '../lib/linkChecker';
import type { LinkCheckResult } from '../types';

const SAMPLE_LINKS = [
  {
    label: { en: 'Official portal', kn: 'ಅಧಿಕೃತ ತಾಣ' },
    url: 'https://cybercrime.gov.in',
  },
  {
    label: { en: 'Fake bank link', kn: 'ನಕಲಿ ಬ್ಯಾಂಕ್ ಲಿಂಕ್' },
    url: 'https://hdfcbank.com.kyc-verify.xyz/login',
  },
  {
    label: { en: 'Lookalike spelling', kn: 'ತಪ್ಪಾದ ಅಕ್ಷರದ ನಕಲಿ' },
    url: 'https://amaz0n-prize.com',
  },
  {
    label: { en: 'Shortened link', kn: 'ಚಿಕ್ಕ ಲಿಂಕ್' },
    url: 'https://bit.ly/3example-prize',
  },
];

interface LinkDetectorCardProps {
  audioIdPrefix?: string;
  showAiReaderShortcut?: boolean;
  heading?: { en: string; kn: string };
  subheading?: { en: string; kn: string };
}

export function LinkDetectorCard({
  audioIdPrefix = 'link-detector',
  showAiReaderShortcut = true,
  heading,
  subheading,
}: LinkDetectorCardProps) {
  const { language, navigate } = useApp();
  const [urlInput, setUrlInput] = useState('');
  const [result, setResult] = useState<LinkCheckResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pasteNotice, setPasteNotice] = useState<string | null>(null);

  const runInspection = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) {
      setError(
        language === 'kn'
          ? 'ದಯವಿಟ್ಟು ಪರಿಶೀಲಿಸಲು ಒಂದು ವೆಬ್ ಲಿಂಕ್ ಅನ್ನು ಅಂಟಿಸಿ.'
          : 'Please paste a web address (URL) to check.',
      );
      setResult(null);
      return;
    }
    setError(null);
    setPasteNotice(null);
    setResult(inspectUrlLocally(trimmed));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runInspection(urlInput);
  };

  const handlePasteEvent = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData('text');
    if (pasted && pasted.trim()) {
      e.preventDefault();
      const cleaned = pasted.trim();
      setUrlInput(cleaned);
      runInspection(cleaned);
    }
  };

  const handleClipboardButton = async () => {
    setError(null);
    setPasteNotice(null);
    try {
      if (!navigator.clipboard?.readText) {
        throw new Error('Clipboard API unavailable');
      }
      const text = await navigator.clipboard.readText();
      if (!text.trim()) {
        setPasteNotice(
          language === 'kn'
            ? 'ಕ್ಲಿಪ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ಯಾವುದೇ ಲಿಂಕ್ ಇಲ್ಲ. ಮೊದಲು ಲಿಂಕ್ ಕಾಪಿ ಮಾಡಿ ನಂತರ ಇಲ್ಲಿ ಅಂಟಿಸಿ.'
            : 'Your clipboard looks empty. Copy a link first, then tap Paste.',
        );
        return;
      }
      const cleaned = text.trim();
      setUrlInput(cleaned);
      runInspection(cleaned);
    } catch {
      setPasteNotice(
        language === 'kn'
          ? 'ಬ್ರೌಸರ್ ಅನುಮತಿ ನೀಡಿಲ್ಲ. ಬಾಕ್ಸ್ ಒಳಗೆ ಒತ್ತಿ ಹಿಡಿದು (Paste) ಅಥವಾ Ctrl+V ಮಾಡಿ.'
          : 'Clipboard access was blocked by the browser. Press and hold inside the box (or press Ctrl+V) to paste.',
      );
    }
  };

  const reset = () => {
    setUrlInput('');
    setResult(null);
    setError(null);
    setPasteNotice(null);
  };

  const safetyAudioText = result
    ? result.verdict === 'needs_caution'
      ? language === 'kn'
        ? 'ಸುರಕ್ಷತಾ ಫಲಿತಾಂಶ: ಈ ಲಿಂಕ್ ಬಗ್ಗೆ ಎಚ್ಚರಿಕೆ ಅಗತ್ಯವಿದೆ.'
        : 'Safety check: This link shows warning signs and needs caution.'
      : language === 'kn'
        ? 'ಸುರಕ್ಷತಾ ಫಲಿತಾಂಶ: ಸ್ಪಷ್ಟ ಎಚ್ಚರಿಕೆಯ ಚಿಹ್ನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ, ಆದರೆ ಯಾವ ಸಾಧನವೂ ನೂರು ಶೇಕಡಾ ಸುರಕ್ಷಿತ ಎಂದು ಖಚಿತಪಡಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.'
        : 'Safety check: No obvious warning signs were found, though no tool can guarantee a link is completely safe.'
    : '';

  const originalityAudioText = result
    ? result.authenticity === 'official_match'
      ? language === 'kn'
        ? `ಮೂಲ ಪರಿಶೀಲನೆ: ಇದು ${result.matchedBrand} ನ ಅಧಿಕೃತ ಡೊಮೇನ್ (${result.expectedOfficialDomain}) ಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ.`
        : `Originality check: This matches the verified official domain for ${result.matchedBrand}, ${result.expectedOfficialDomain}.`
      : result.authenticity === 'lookalike_warning'
        ? language === 'kn'
          ? `ಮೂಲ ಪರಿಶೀಲನೆ: ಎಚ್ಚರಿಕೆ! ಇದು ${result.matchedBrand} ನ ನಕಲಿ ಅಥವಾ ಹೋಲುವ ಲಿಂಕ್ ಆಗಿರಬಹುದು. ನಿಜವಾದ ಅಧಿಕೃತ ವಿಳಾಸ ${result.expectedOfficialDomain} ಆಗಿದೆ.`
          : `Originality check: Warning! This may be a fake or lookalike of ${result.matchedBrand}. The real official domain is ${result.expectedOfficialDomain}.`
        : language === 'kn'
          ? 'ಮೂಲ ಪರಿಶೀಲನೆ: ಈ ವೆಬ್‌ಸೈಟ್ ನಮ್ಮ ಅಧಿಕೃತ ಪಟ್ಟಿಯಲ್ಲಿ ಇಲ್ಲ. ನಂಬುವ ಮೊದಲು ಸ್ವತಃ ಪರಿಶೀಲಿಸಿ.'
          : 'Originality check: This domain is not in our verified official list. Verify who sent it before trusting it.'
    : '';

  const audioSummary = result
    ? `${safetyAudioText} ${originalityAudioText} ${result.findings
        .filter((f) => f.id !== 'lookalike-domain' && f.id !== 'official-match')
        .map((f) => `${f.title[language]}. ${f.detail[language]}`)
        .join(' ')}`
    : '';

  return (
    <div className="space-y-5">
      <form
        onSubmit={handleSubmit}
        className="cs-card bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 p-5 sm:p-7 space-y-5"
      >
        {(heading || subheading) && (
          <div className="space-y-1.5">
            {heading && (
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                {heading[language]}
              </h2>
            )}
            {subheading && (
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                {subheading[language]}
              </p>
            )}
          </div>
        )}

        <div className="space-y-2">
          <label
            htmlFor={`${audioIdPrefix}-input`}
            className="text-sm font-semibold text-slate-900 dark:text-white"
          >
            {language === 'kn'
              ? 'ಯಾವುದೇ ಲಿಂಕ್ ಅಂಟಿಸಿ — ತಕ್ಷಣ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ'
              : 'Paste any link — checks instantly without opening it'}
          </label>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Link2
                className="h-4.5 w-4.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id={`${audioIdPrefix}-input`}
                type="text"
                inputMode="url"
                autoComplete="off"
                spellCheck={false}
                value={urlInput}
                onPaste={handlePasteEvent}
                onChange={(e) => {
                  const val = e.target.value;
                  setUrlInput(val);
                  if (error) setError(null);
                  if (pasteNotice) setPasteNotice(null);
                  if (!val.trim()) setResult(null);
                }}
                placeholder="https://example.com/..."
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 pl-11 pr-4 py-3 text-sm sm:text-base font-mono-data text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-teal-600 focus:outline-none min-h-12"
              />
            </div>

            <button
              type="button"
              onClick={handleClipboardButton}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-sm font-semibold cursor-pointer whitespace-nowrap min-h-12"
            >
              <ClipboardPaste className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{language === 'kn' ? 'ಅಂಟಿಸಿ' : 'Paste'}</span>
            </button>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {language === 'kn'
              ? 'ಗೌಪ್ಯತೆ: ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ ಖಾಸಗಿ ರೀಸೆಟ್ ಟೋಕನ್ ಇರುವ ಲಿಂಕ್‌ಗಳನ್ನು ಅಂಟಿಸಬೇಡಿ.'
              : 'Privacy tip: Never paste private links that contain reset codes, passwords, or personal account tokens.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {SAMPLE_LINKS.map((sample) => (
            <button
              key={sample.url}
              type="button"
              onClick={() => {
                setUrlInput(sample.url);
                runInspection(sample.url);
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200 cursor-pointer"
            >
              {sample.label[language]}
            </button>
          ))}
        </div>

        {error && (
          <p role="alert" className="text-sm font-medium text-red-700 dark:text-red-400">
            {error}
          </p>
        )}

        {pasteNotice && (
          <p role="status" className="text-sm font-medium text-amber-800 dark:text-amber-300">
            {pasteNotice}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-teal-700 hover:bg-teal-800 text-white dark:bg-teal-500 dark:hover:bg-teal-400 dark:text-slate-950 text-sm font-semibold cursor-pointer min-h-11"
          >
            <SearchCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{language === 'kn' ? 'ಲಿಂಕ್ ಪರಿಶೀಲಿಸಿ' : 'Check link'}</span>
          </button>
          {(urlInput || result) && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer min-h-11"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{language === 'kn' ? 'ತೆರವುಗೊಳಿಸಿ' : 'Clear'}</span>
            </button>
          )}
        </div>
      </form>

      {result && (
        <section
          aria-live="polite"
          className="cs-card bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 p-5 sm:p-7 space-y-6"
        >
          {/* Dual Verdicts: Safety + Originality */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* 1. Safety Verdict */}
            <div
              className={`rounded-xl border p-4 sm:p-5 space-y-1.5 ${
                result.verdict === 'needs_caution'
                  ? 'bg-amber-50/90 border-amber-200 text-amber-950 dark:bg-amber-950/40 dark:border-amber-900 dark:text-amber-100'
                  : 'bg-teal-50/90 border-teal-200 text-teal-950 dark:bg-teal-950/40 dark:border-teal-800 dark:text-teal-100'
              }`}
            >
              <p className="text-xs font-medium opacity-80">
                {language === 'kn' ? 'ಸುರಕ್ಷತಾ ಪರಿಶೀಲನೆ' : 'Safety check'}
              </p>
              <div className="flex items-start gap-2.5">
                {result.verdict === 'needs_caution' ? (
                  <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5 text-amber-700 dark:text-amber-300" aria-hidden="true" />
                ) : (
                  <ShieldCheck className="h-5 w-5 shrink-0 mt-0.5 text-teal-700 dark:text-teal-300" aria-hidden="true" />
                )}
                <div className="space-y-0.5">
                  <p className="text-base font-bold">
                    {result.verdict === 'needs_caution'
                      ? language === 'kn'
                        ? 'ಅಸುರಕ್ಷಿತ ಚಿಹ್ನೆಗಳು — ಎಚ್ಚರಿಕೆ ಅಗತ್ಯ'
                        : 'Needs caution — Warning signs found'
                      : language === 'kn'
                        ? 'ಸ್ಪಷ್ಟ ಎಚ್ಚರಿಕೆಯ ಚಿಹ್ನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ'
                        : 'No obvious warning signs'}
                  </p>
                  <p className="text-xs sm:text-sm opacity-90 leading-snug">
                    {result.verdict === 'needs_caution'
                      ? language === 'kn'
                        ? 'ಈ ಲಿಂಕ್ ಅನ್ನು ತೆರೆಯುವ ಅಥವಾ ವಿವರ ನೀಡುವ ಮೊದಲು ನಿಲ್ಲಿರಿ.'
                        : 'Pause before opening this link or entering any details.'
                      : language === 'kn'
                        ? 'ಆದರೂ ಯಾವ ಸಾಧನವೂ 100% ಸುರಕ್ಷಿತ ಎಂದು ಖಚಿತಪಡಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.'
                        : 'Still verify unexpected messages—no tool can guarantee 100% safety.'}
                  </p>
                </div>
              </div>
            </div>

            {/* 2. Originality Verdict */}
            <div
              className={`rounded-xl border p-4 sm:p-5 space-y-1.5 ${
                result.authenticity === 'official_match'
                  ? 'bg-emerald-50/90 border-emerald-200 text-emerald-950 dark:bg-emerald-950/40 dark:border-emerald-900 dark:text-emerald-100'
                  : result.authenticity === 'lookalike_warning'
                    ? 'bg-red-50/90 border-red-200 text-red-950 dark:bg-red-950/40 dark:border-red-900 dark:text-red-100'
                    : 'bg-slate-50 border-slate-200 text-slate-900 dark:bg-slate-800/70 dark:border-slate-700 dark:text-slate-100'
              }`}
            >
              <p className="text-xs font-medium opacity-80">
                {language === 'kn' ? 'ಮೂಲ / ನಕಲಿ ಪರಿಶೀಲನೆ' : 'Original vs. fake check'}
              </p>
              <div className="flex items-start gap-2.5">
                {result.authenticity === 'official_match' ? (
                  <BadgeCheck className="h-5 w-5 shrink-0 mt-0.5 text-emerald-700 dark:text-emerald-300" aria-hidden="true" />
                ) : result.authenticity === 'lookalike_warning' ? (
                  <ShieldAlert className="h-5 w-5 shrink-0 mt-0.5 text-red-700 dark:text-red-300" aria-hidden="true" />
                ) : (
                  <HelpCircle className="h-5 w-5 shrink-0 mt-0.5 text-slate-600 dark:text-slate-300" aria-hidden="true" />
                )}
                <div className="space-y-0.5">
                  <p className="text-base font-bold">
                    {result.authenticity === 'official_match'
                      ? language === 'kn'
                        ? 'ಅಧಿಕೃತ ಡೊಮೇನ್‌ಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ'
                        : 'Matches verified official domain'
                      : result.authenticity === 'lookalike_warning'
                        ? language === 'kn'
                          ? 'ನಕಲಿ / ಹೋಲುವ ಲಿಂಕ್ ಆಗಿರಬಹುದು'
                          : 'Possible fake / lookalike link'
                        : language === 'kn'
                          ? 'ಅಧಿಕೃತ ಪಟ್ಟಿಯಲ್ಲಿ ಪರಿಶೀಲಿಸಲಾಗಿಲ್ಲ'
                          : 'Not in verified official list'}
                  </p>
                  <p className="text-xs sm:text-sm opacity-90 leading-snug">
                    {result.authenticity === 'official_match' && result.matchedBrand
                      ? language === 'kn'
                        ? `${result.matchedBrand} ನ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ಹೆಸರಿಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ.`
                        : `Matches ${result.matchedBrand} (${result.expectedOfficialDomain}).`
                      : result.authenticity === 'lookalike_warning' && result.matchedBrand
                        ? language === 'kn'
                          ? `${result.matchedBrand} ನಂತೆ ಕಾಣಲು ಯತ್ನಿಸಬಹುದು. ನಿಜವಾದ ವಿಳಾಸ: ${result.expectedOfficialDomain}`
                          : `May imitate ${result.matchedBrand}. Real official domain: ${result.expectedOfficialDomain}`
                        : language === 'kn'
                          ? 'ಸಾಮಾನ್ಯ ವೆಬ್‌ಸೈಟ್ ಆಗಿರಬಹುದು ಅಥವಾ ಹೊಸ ನಕಲಿ ತಾಣವಾಗಿರಬಹುದು.'
                          : 'Could be an ordinary site outside our list, or an unverified link.'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Domain Comparison Strip */}
          {result.parsedHost && (
            <div
              className={`grid grid-cols-1 gap-4 rounded-xl border p-4 text-sm ${
                result.expectedOfficialDomain ? 'sm:grid-cols-3' : 'sm:grid-cols-2'
              } ${
                result.authenticity === 'lookalike_warning'
                  ? 'bg-red-50/40 dark:bg-red-950/20 border-red-200/80 dark:border-red-900/70'
                  : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700'
              }`}
            >
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {language === 'kn' ? 'ಅಂಟಿಸಿದ ವೆಬ್‌ಸೈಟ್ ಹೆಸರು' : 'Website name seen'}
                </p>
                <p className="font-mono-data font-semibold text-slate-900 dark:text-white break-all mt-0.5">
                  {result.parsedHost}
                </p>
              </div>
              {result.expectedOfficialDomain && (
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {language === 'kn' ? 'ನಿಜವಾದ ಅಧಿಕೃತ ವಿಳಾಸ' : 'Official domain to compare'}
                  </p>
                  <p className="font-mono-data font-semibold text-emerald-800 dark:text-emerald-300 break-all mt-0.5">
                    {result.expectedOfficialDomain}
                  </p>
                </div>
              )}
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {language === 'kn' ? 'ಸಂಪರ್ಕ ಪ್ರಕಾರ' : 'Prefix / protocol'}
                </p>
                <p className="font-mono-data font-medium text-slate-900 dark:text-white mt-0.5">
                  {result.protocol || '—'}
                </p>
              </div>
            </div>
          )}

          {/* Audio + AI Reader Shortcut */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <AudioButton
              id={`${audioIdPrefix}-audio`}
              text={audioSummary}
              label={language === 'kn' ? 'ಫಲಿತಾಂಶ ಕೇಳಿ' : 'Read result aloud'}
            />
            {showAiReaderShortcut && (
              <button
                type="button"
                onClick={() => navigate('ai-reader')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 hover:text-teal-800 dark:text-teal-300 dark:hover:text-teal-200 cursor-pointer"
              >
                <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {language === 'kn' ? 'ಸಂದೇಶವನ್ನು AI ಓದುಗದಲ್ಲಿ ವಿವರಿಸಿ' : 'Explain full message in AI Reader'}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Detailed Findings */}
          {result.findings.length > 0 ? (
            <div className="space-y-3">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                {language === 'kn' ? 'ಕಂಡುಬಂದ ಅಂಶಗಳು' : 'What our local check noticed'}
              </h3>
              <ul className="space-y-3">
                {result.findings.map((finding) => (
                  <li
                    key={finding.id}
                    className={`rounded-xl border p-4 space-y-1 ${
                      finding.id === 'lookalike-domain'
                        ? 'border-red-200 dark:border-red-900 bg-red-50/50 dark:bg-red-950/20'
                        : finding.id === 'official-match'
                          ? 'border-emerald-200 dark:border-emerald-900 bg-emerald-50/40 dark:bg-emerald-950/20'
                          : 'border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {finding.title[language]}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {finding.detail[language]}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {language === 'kn'
                ? 'ಈ ವೆಬ್ ವಿಳಾಸದ ರಚನೆಯಲ್ಲಿ ಸಾಮಾನ್ಯ ಎಚ್ಚರಿಕೆಯ ಚಿಹ್ನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ. ಆದರೂ, ಕಳುಹಿಸಿದವರು ಪರಿಚಿತರಲ್ಲದಿದ್ದರೆ ಲಿಂಕ್ ಒತ್ತುವ ಮೊದಲು ಅಧಿಕೃತ ಆ್ಯಪ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.'
                : 'No common structural red flags were detected in this text. Still, verify unexpected links by opening the official app or website directly.'}
            </p>
          )}
        </section>
      )}
    </div>
  );
}
