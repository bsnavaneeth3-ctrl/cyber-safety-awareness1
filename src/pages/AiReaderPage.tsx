import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Volume2,
} from 'lucide-react';
import { AudioButton } from '../components/AudioButton';
import { SafeImage } from '../components/SafeImage';
import { useApp } from '../contexts/AppContext';
import { useAudio } from '../contexts/AudioContext';
import type { AiExplanationResult, Language } from '../types';

const AI_READER_IMAGE = '/src/assets/images/visual_ai_reader_1798292197626.jpg';
const MAX_CHARS = 3500;

const SAMPLES = [
  {
    id: 'kyc',
    label: { en: 'Sample: Fake KYC SMS', kn: 'ಉದಾಹರಣೆ: ನಕಲಿ KYC SMS' },
    text: {
      en: 'Dear Customer, your SampleBank account KYC has expired today. Your net banking will be stopped within 3 hours. Update immediately at http://samplebank-kyc-verify.xyz to avoid account block.',
      kn: 'ಆತ್ಮೀಯ ಗ್ರಾಹಕರೇ, ನಿಮ್ಮ SampleBank ಖಾತೆಯ KYC ಇಂದು ಮುಗಿದಿದೆ. 3 ಗಂಟೆಗಳಲ್ಲಿ ಆನ್‌ಲೈನ್ ಬ್ಯಾಂಕಿಂಗ್ ನಿಲ್ಲುತ್ತದೆ. ಖಾತೆ ಬಂದ್ ಆಗದಂತೆ ತಕ್ಷಣ http://samplebank-kyc-verify.xyz ನಲ್ಲಿ ನವೀಕರಿಸಿ.',
    },
  },
  {
    id: 'job',
    label: { en: 'Sample: Daily Task Offer', kn: 'ಉದಾಹರಣೆ: ದಿನದ ಕೆಲಸದ ಆಫರ್' },
    text: {
      en: 'Hello! Part-time work from home: earn Rs. 3500 daily by rating 5 travel hotels. Zero experience needed. Message us on WhatsApp and pay Rs. 1500 registration deposit to activate payouts.',
      kn: 'ನಮಸ್ಕಾರ! ಮನೆಯಿಂದಲೇ ಪಾರ್ಟ್-ಟೈಮ್ ಕೆಲಸ: 5 ಹೋಟೆಲ್‌ಗಳಿಗೆ ರೇಟಿಂಗ್ ನೀಡಿ ದಿನಕ್ಕೆ ರೂ. 3500 ಗಳಿಸಿ. ಪಾವತಿ ಪಡೆಯಲು WhatsApp ನಲ್ಲಿ ಸಂಪರ್ಕಿಸಿ ರೂ. 1500 ನೋಂದಣಿ ಶುಲ್ಕ ಕಟ್ಟಿ.',
    },
  },
  {
    id: 'clinic',
    label: { en: 'Sample: Clinic Reminder', kn: 'ಉದಾಹರಣೆ: ಕ್ಲಿನಿಕ್ ನೆನಪು' },
    text: {
      en: 'Reminder: Your routine appointment at Greenview Clinic is tomorrow at 11:00 AM. No online payment or link click is needed. Call reception using the phone number on your printed slip to reschedule.',
      kn: 'ನೆನಪು: ಗ್ರೀನ್‌ವ್ಯೂ ಕ್ಲಿನಿಕ್‌ನಲ್ಲಿ ನಿಮ್ಮ ತಪಾಸಣೆ ನಾಳೆ ಬೆಳಿಗ್ಗೆ 11:00 ಗಂಟೆಗೆ ಇದೆ. ಯಾವುದೇ ಆನ್‌ಲೈನ್ ಪಾವತಿ ಅಥವಾ ಲಿಂಕ್ ಒತ್ತುವ ಅಗತ್ಯವಿಲ್ಲ. ಬದಲಾಯಿಸಲು ನಿಮ್ಮ ರಸೀದಿಯಲ್ಲಿರುವ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ.',
    },
  },
];

export function AiReaderPage() {
  const { language } = useApp();
  const { stopAudio, primeAudio, playAiAudio } = useAudio();

  const [inputText, setInputText] = useState('');
  const [outputLang, setOutputLang] = useState<Language>(language);
  const [autoRead, setAutoRead] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AiExplanationResult | null>(null);
  const [resultLang, setResultLang] = useState<Language>(language);

  useEffect(() => {
    setOutputLang(language);
  }, [language]);

  const effectiveLang: Language = outputLang;

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputText.trim();
    if (trimmed.length < 5) {
      setError(
        language === 'kn'
          ? 'ದಯವಿಟ್ಟು ಕನಿಷ್ಠ ಒಂದು ಚಿಕ್ಕ ವಾಕ್ಯವನ್ನು ಇಲ್ಲಿ ಅಂಟಿಸಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.'
          : 'Please paste or type at least a short sentence so we can explain it.',
      );
      return;
    }

    stopAudio();
    if (autoRead) {
      primeAudio();
    }
    setLoading(true);
    setError(null);
    setResult(null);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 25000);

    try {
      const response = await fetch('/api/ai/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: trimmed.slice(0, MAX_CHARS),
          language: effectiveLang,
        }),
        signal: controller.signal,
      });

      const data = (await response.json().catch(() => ({}))) as {
        result?: AiExplanationResult;
        error?: string;
        language?: Language;
      };

      if (!response.ok || !data.result) {
        setError(
          data.error ||
            (language === 'kn'
              ? 'ಈಗ ವಿವರಣೆ ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'
              : 'Could not analyze this message right now. Please try again in a moment.'),
        );
        return;
      }

      const resolvedLang = data.language ?? effectiveLang;
      setResult(data.result);
      setResultLang(resolvedLang);

      if (autoRead && data.result.spokenScript) {
        void playAiAudio(
          `ai-reader-result-${resolvedLang}`,
          data.result.spokenScript,
          resolvedLang,
          resolvedLang === 'kn' ? 'AI ವಿವರಣೆ' : 'AI Reader explanation',
        );
      }
    } catch (err) {
      const timedOut = err instanceof Error && err.name === 'AbortError';
      setError(
        timedOut
          ? language === 'kn'
            ? 'ವಿಶ್ಲೇಷಣೆಗೆ ಹೆಚ್ಚು ಸಮಯ ತೆಗೆದುಕೊಂಡಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'
            : 'Analysis took too long to respond. Please tap the button to try again.'
          : language === 'kn'
            ? 'ಸರ್ವರ್ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಇಂಟರ್‌ನೆಟ್ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'
            : 'Could not reach the AI Reader service. Please check your connection and try again.',
      );
    } finally {
      window.clearTimeout(timeoutId);
      setLoading(false);
    }
  };

  const handleReset = () => {
    stopAudio();
    setInputText('');
    setResult(null);
    setError(null);
  };

  const riskBadgeStyle =
    result?.riskLevel === 'high_caution'
      ? 'bg-red-50 border-red-200 text-red-900 dark:bg-red-950/40 dark:border-red-900 dark:text-red-200'
      : result?.riskLevel === 'needs_caution'
        ? 'bg-amber-50 border-amber-200 text-amber-950 dark:bg-amber-950/40 dark:border-amber-900 dark:text-amber-200'
        : 'bg-emerald-50 border-emerald-200 text-emerald-950 dark:bg-emerald-950/30 dark:border-emerald-900 dark:text-emerald-200';

  const RiskIcon =
    result?.riskLevel === 'high_caution'
      ? ShieldAlert
      : result?.riskLevel === 'needs_caution'
        ? AlertTriangle
        : ShieldCheck;

  return (
    <div className="space-y-8 cs-spacing">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-8 flex flex-col justify-center space-y-3">
          <p className="text-sm font-medium text-teal-800 dark:text-teal-300">
            {language === 'kn' ? 'ಸರಳ ವಿವರಣೆ ಮತ್ತು AI ಧ್ವನಿ ಓದು' : 'Plain-language AI explanation & audio'}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            {language === 'kn' ? 'AI ಓದುಗ' : 'AI Reader'}
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl cs-prose">
            {language === 'kn'
              ? 'ಅರ್ಥವಾಗದ SMS, WhatsApp ಅಥವಾ ಇಮೇಲ್ ಪಠ್ಯವನ್ನು ಇಲ್ಲಿ ಅಂಟಿಸಿ. ಸೈಬರ್‌ಶೀಲ್ಡ್ ಇಂಗ್ಲಿಷ್ ಅಥವಾ ಕನ್ನಡದಲ್ಲಿ ಶಾಂತವಾಗಿ ವಿವರಿಸಿ ಜೋರಾಗಿ ಓದಿ ಹೇಳುತ್ತದೆ.'
              : 'Paste a confusing message or notice to get a calm explanation, possible scam red flags, and natural AI read-aloud audio in English or Kannada.'}
          </p>
        </div>

        <div className="lg:col-span-4">
          <div className="cs-card overflow-hidden border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 h-full min-h-[160px] max-h-[210px]">
            <SafeImage
              src={AI_READER_IMAGE}
              alt={language === 'kn' ? 'ಸ್ಮಾರ್ಟ್‌ಫೋನ್ ಪಕ್ಕದಲ್ಲಿ ಓದುವ ಕನ್ನಡಕ' : 'Reading glasses beside a smartphone on a calm desk'}
              fallbackTitle={language === 'kn' ? 'AI ಓದುಗ' : 'AI Reader'}
              className="w-full h-full"
            />
          </div>
        </div>
      </section>

      {/* Safety reminder banner */}
      <div className="cs-card bg-amber-50/70 dark:bg-amber-950/25 border-amber-200 dark:border-amber-900/70 px-5 py-3.5 flex items-start gap-3">
        <AlertTriangle className="h-4.5 w-4.5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-sm text-amber-950 dark:text-amber-100 leading-relaxed">
          {language === 'kn'
            ? 'ದಯವಿಟ್ಟು ಇಲ್ಲಿ OTP, PIN, ಪಾಸ್‌ವರ್ಡ್, CVV ಅಥವಾ ಬ್ಯಾಂಕ್ ಖಾತೆ ಸಂಖ್ಯೆಗಳನ್ನು ಅಂಟಿಸಬೇಡಿ.'
            : 'Never paste OTPs, UPI/ATM PINs, passwords, CVVs, or private bank account numbers here. Remove personal details first.'}
        </p>
      </div>

      {/* Input Form */}
      <form
        onSubmit={handleAnalyze}
        className="cs-card bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <label htmlFor="ai-reader-input" className="text-sm font-semibold text-slate-900 dark:text-white">
            {language === 'kn' ? 'ಸಂದೇಶವನ್ನು ಇಲ್ಲಿ ಅಂಟಿಸಿ' : 'Paste the message you want explained'}
          </label>
          <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 self-start">
            <button
              type="button"
              onClick={() => setOutputLang('en')}
              aria-pressed={outputLang === 'en'}
              className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                outputLang === 'en'
                  ? 'bg-white text-teal-800 shadow-xs dark:bg-slate-950 dark:text-teal-300'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Explain in English
            </button>
            <button
              type="button"
              onClick={() => setOutputLang('kn')}
              aria-pressed={outputLang === 'kn'}
              className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                outputLang === 'kn'
                  ? 'bg-white text-teal-800 shadow-xs dark:bg-slate-950 dark:text-teal-300'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              ಕನ್ನಡದಲ್ಲಿ ವಿವರಿಸಿ
            </button>
          </div>
        </div>

        <textarea
          id="ai-reader-input"
          rows={6}
          maxLength={MAX_CHARS}
          value={inputText}
          onChange={(e) => setInputText(e.target.value.slice(0, MAX_CHARS))}
          placeholder={
            language === 'kn'
              ? 'ಉದಾಹರಣೆಗೆ: ಅಪರಿಚಿತ SMS ಅಥವಾ WhatsApp ಸಂದೇಶವನ್ನು ಇಲ್ಲಿ ಅಂಟಿಸಿ...'
              : 'Example: Paste an unfamiliar SMS, WhatsApp text, or email notice here...'
          }
          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-3 text-sm sm:text-base text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-teal-600 focus:outline-none resize-y"
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {SAMPLES.map((sample) => (
              <button
                key={sample.id}
                type="button"
                onClick={() => {
                  setInputText(sample.text[language]);
                  setError(null);
                  setResult(null);
                }}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200 cursor-pointer"
              >
                {sample.label[language]}
              </button>
            ))}
          </div>
          <span className="text-xs font-mono-data text-slate-500 dark:text-slate-400">
            {inputText.length}/{MAX_CHARS}
          </span>
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-teal-700 hover:bg-teal-800 disabled:opacity-60 text-white dark:bg-teal-500 dark:hover:bg-teal-400 dark:text-slate-950 text-sm font-semibold cursor-pointer min-h-11"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>
              {loading
                ? language === 'kn'
                  ? 'ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...'
                  : 'Analyzing...'
                : autoRead
                  ? language === 'kn'
                    ? 'ವಿವರಿಸಿ ಮತ್ತು ಓದಿ ಹೇಳಿ'
                    : 'Explain & read aloud'
                  : language === 'kn'
                    ? 'ಸಂದೇಶವನ್ನು ವಿವರಿಸಿ'
                    : 'Explain this message'}
            </span>
          </button>

          <label className="inline-flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200 cursor-pointer select-none px-2 py-2 min-h-11">
            <input
              type="checkbox"
              checked={autoRead}
              onChange={(e) => setAutoRead(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-600 accent-teal-700 cursor-pointer"
            />
            <span>{language === 'kn' ? 'ತಾನೇ ಓದಿ ಹೇಳಿ' : 'Auto-read aloud'}</span>
          </label>

          {(inputText || result || error) && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer min-h-11"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{language === 'kn' ? 'ತೆರವುಗೊಳಿಸಿ' : 'Clear'}</span>
            </button>
          )}
        </div>
      </form>

      {/* Error State */}
      {error && (
        <div
          role="alert"
          className="cs-card bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-900 p-5 flex items-start gap-3 text-red-900 dark:text-red-200"
        >
          <ShieldAlert className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm sm:text-base leading-relaxed">{error}</p>
        </div>
      )}

      {/* Result State */}
      {result && (
        <section
          aria-live="polite"
          className="cs-card bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-sm font-semibold self-start ${riskBadgeStyle}`}>
              <RiskIcon className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
              <span>{result.riskLabel}</span>
            </div>

            <AudioButton
              id={`ai-reader-result-${resultLang}`}
              text={result.spokenScript}
              overrideLanguage={resultLang}
              label={resultLang === 'kn' ? 'AI ವಿವರಣೆ ಕೇಳಿ' : 'Read explanation aloud'}
              variant="primary"
            />
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              {resultLang === 'kn' ? 'ಸರಳ ವಿವರಣೆ' : 'Plain-language summary'}
            </h2>
            <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed cs-prose">
              {result.summary}
            </p>
          </div>

          {result.redFlags.length > 0 && (
            <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              <h3 className="flex items-center gap-2 text-base font-semibold text-amber-800 dark:text-amber-300">
                <AlertTriangle className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                <span>{resultLang === 'kn' ? 'ಗಮನಿಸಬೇಕಾದ ಎಚ್ಚರಿಕೆಯ ಚಿಹ್ನೆಗಳು' : 'Possible warning signs'}</span>
              </h3>
              <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                {result.redFlags.map((flag, i) => (
                  <li key={i}>{flag}</li>
                ))}
              </ul>
            </div>
          )}

          {result.safeSteps.length > 0 && (
            <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              <h3 className="flex items-center gap-2 text-base font-semibold text-emerald-800 dark:text-emerald-300">
                <CheckCircle2 className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                <span>{resultLang === 'kn' ? 'ಸುರಕ್ಷಿತ ಮುಂದಿನ ಹೆಜ್ಜೆಗಳು' : 'Safer next steps'}</span>
              </h3>
              <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                {result.safeSteps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ul>
            </div>
          )}

          <p className="text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
            {result.disclaimer}
          </p>
        </section>
      )}
    </div>
  );
}
