import React, { useState } from 'react';
import { CheckCircle2, Star } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

const MAX_LENGTH = 600;

export function FeedbackPage() {
  const { language } = useApp();
  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [suggestion, setSuggestion] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating < 1 || rating > 5) {
      setError(
        language === 'kn'
          ? 'ದಯವಿಟ್ಟು ಸಲ್ಲಿಸುವ ಮೊದಲು 1 ರಿಂದ 5 ನಕ್ಷತ್ರಗಳ ರೇಟಿಂಗ್ ಆಯ್ಕೆಮಾಡಿ.'
          : 'Please select a star rating from 1 to 5 before submitting.',
      );
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const resetForm = () => {
    setRating(0);
    setSuggestion('');
    setSubmitted(false);
    setError(null);
  };

  return (
    <div className="max-w-2xl space-y-8 cs-spacing">
      <header className="space-y-2.5">
        <p className="text-sm font-medium text-teal-800 dark:text-teal-300">
          {language === 'kn' ? 'ಡೆಮೊ ಅಭಿಪ್ರಾಯ ಫಾರ್ಮ್' : 'Demo-only feedback form'}
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
          {language === 'kn' ? 'ನಿಮ್ಮ ಅಭಿಪ್ರಾಯ' : 'Feedback'}
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed cs-prose">
          {language === 'kn'
            ? 'ಸೈಬರ್‌ಶೀಲ್ಡ್ ಅನ್ನು ಇನ್ನಷ್ಟು ಉಪಯುಕ್ತವಾಗಿಸಲು ನಿಮ್ಮ ರೇಟಿಂಗ್ ಮತ್ತು ಸಲಹೆ ನೀಡಿ. ಇದು ಕೇವಲ ಡೆಮೊ ಫಾರ್ಮ್—ಯಾವುದೇ ಮಾಹಿತಿಯನ್ನು ಬಾಹ್ಯವಾಗಿ ಕಳುಹಿಸಲಾಗುವುದಿಲ್ಲ.'
            : 'Rate your experience and share an optional idea to improve CyberShield. This form is demo-only: responses are shown as a confirmation here and are not sent or saved externally.'}
        </p>
      </header>

      {submitted ? (
        <div className="cs-card bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-3 text-emerald-800 dark:text-emerald-300">
            <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
            <h2 className="text-xl font-semibold">
              {language === 'kn' ? 'ಧನ್ಯವಾದಗಳು! (ಡೆಮೊ ದೃಢೀಕರಣ)' : 'Thank you for your feedback!'}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
            {language === 'kn'
              ? `ನಿಮ್ಮ ${rating}/5 ರೇಟಿಂಗ್ ಸ್ವೀಕರಿಸಲಾಗಿದೆ. ಇದು ಡೆಮೊ-ಮಾತ್ರ ಫಾರ್ಮ್ ಆಗಿರುವುದರಿಂದ ಯಾವುದೇ ಡೇಟಾವನ್ನು ಸಂಗ್ರಹಿಸಲಾಗಿಲ್ಲ ಅಥವಾ ಇಮೇಲ್ ಮಾಡಲಾಗಿಲ್ಲ.`
              : `Your ${rating}/5 rating was recorded for this preview. Because this form is demo-only, nothing was stored externally or emailed.`}
          </p>
          <button
            type="button"
            onClick={resetForm}
            className="px-4 py-2.5 rounded-lg bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 dark:bg-slate-900 dark:text-white dark:border-slate-700 dark:hover:bg-slate-800 text-sm font-medium cursor-pointer"
          >
            {language === 'kn' ? 'ಮತ್ತೊಂದು ಅಭಿಪ್ರಾಯ ನೀಡಿ' : 'Send another response'}
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="cs-card bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6"
        >
          <fieldset className="space-y-3">
            <legend className="text-sm font-semibold text-slate-900 dark:text-white">
              {language === 'kn' ? 'ನಿಮ್ಮ ಅನುಭವಕ್ಕೆ ಎಷ್ಟು ನಕ್ಷತ್ರಗಳು? (1–5)' : 'How helpful was CyberShield? (1–5 stars)'}
            </legend>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((value) => {
                const active = value <= (hoverRating || rating);
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => {
                      setRating(value);
                      setError(null);
                    }}
                    onMouseEnter={() => setHoverRating(value)}
                    onMouseLeave={() => setHoverRating(0)}
                    aria-label={`${value} ${value === 1 ? 'star' : 'stars'}`}
                    aria-pressed={rating === value}
                    className="p-2 rounded-lg hover:bg-amber-50 dark:hover:bg-slate-800 cursor-pointer transition-colors min-h-12 min-w-12 flex items-center justify-center"
                  >
                    <Star
                      className={`h-7 w-7 transition-colors ${
                        active
                          ? 'fill-amber-500 text-amber-500'
                          : 'text-slate-300 dark:text-slate-600'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
              {rating > 0 && (
                <span className="ml-2 text-sm font-semibold font-mono-data text-slate-700 dark:text-slate-300">
                  {rating}/5
                </span>
              )}
            </div>
          </fieldset>

          <div className="space-y-2">
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor="feedback-suggestion" className="text-sm font-semibold text-slate-900 dark:text-white">
                {language === 'kn' ? 'ಸಲಹೆ (ಐಚ್ಛಿಕ)' : 'Suggestion (optional)'}
              </label>
              <span className="text-xs font-mono-data text-slate-500 dark:text-slate-400">
                {suggestion.length}/{MAX_LENGTH}
              </span>
            </div>
            <textarea
              id="feedback-suggestion"
              rows={5}
              maxLength={MAX_LENGTH}
              value={suggestion}
              onChange={(e) => setSuggestion(e.target.value.slice(0, MAX_LENGTH))}
              placeholder={
                language === 'kn'
                  ? 'ನಿಮ್ಮ ಸಲಹೆ ಬರೆಯಿರಿ. ದಯವಿಟ್ಟು OTP, PIN, ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ ವೈಯಕ್ತಿಕ ಫೋನ್ ಸಂಖ್ಯೆ ಹಾಕಬೇಡಿ.'
                  : 'Share a thought on how to improve these guides. Never enter OTPs, PINs, passwords, or private account details.'
              }
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-3 text-sm sm:text-base text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-teal-600 focus:outline-none resize-y"
            />
          </div>

          {error && (
            <p role="alert" className="text-sm font-medium text-red-700 dark:text-red-400">
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {language === 'kn'
                ? 'ಡೆಮೊ-ಮಾತ್ರ · ಯಾವುದೇ ಬಾಹ್ಯ ಸಂಗ್ರಹಣೆ ಇಲ್ಲ'
                : 'Demo-only · No personal data is stored or sent'}
            </p>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white dark:bg-teal-500 dark:hover:bg-teal-400 dark:text-slate-950 text-sm font-semibold cursor-pointer min-h-11"
            >
              {language === 'kn' ? 'ಅಭಿಪ್ರಾಯ ಸಲ್ಲಿಸಿ' : 'Submit feedback'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
