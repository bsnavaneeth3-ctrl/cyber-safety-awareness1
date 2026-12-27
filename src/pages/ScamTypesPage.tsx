import { useState } from 'react';
import { AlertTriangle, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { AudioButton } from '../components/AudioButton';
import { useApp } from '../contexts/AppContext';
import { SCAM_TYPES } from '../data/scamTypesData';
import type { ScamTypeItem } from '../types';

type FilterCategory = 'all' | ScamTypeItem['category'];

const CATEGORY_LABELS: Record<FilterCategory, { en: string; kn: string }> = {
  all: { en: 'All 8 Scams', kn: 'ಎಲ್ಲಾ 8 ವಂಚನೆಗಳು' },
  payment: { en: 'Payments & UPI', kn: 'ಪಾವತಿ ಮತ್ತು UPI' },
  messages: { en: 'SMS & Links', kn: 'SMS ಮತ್ತು ಲಿಂಕ್' },
  calls: { en: 'Phone & Video Calls', kn: 'ಫೋನ್ ಮತ್ತು ವಿಡಿಯೋ ಕರೆ' },
  jobs: { en: 'Job Offers', kn: 'ಉದ್ಯೋಗ ಆಫರ್' },
};

export function ScamTypesPage() {
  const { language } = useApp();
  const [filter, setFilter] = useState<FilterCategory>('all');
  const [expandedId, setExpandedId] = useState<string>(SCAM_TYPES[0].id);

  const visibleScams =
    filter === 'all' ? SCAM_TYPES : SCAM_TYPES.filter((item) => item.category === filter);

  return (
    <div className="space-y-8 cs-spacing">
      <header className="space-y-3">
        <p className="text-sm font-medium text-teal-800 dark:text-teal-300">
          {language === 'kn' ? '8 ಸಾಮಾನ್ಯ ಆನ್‌ಲೈನ್ ವಂಚನೆಗಳು' : '8 common frauds explained simply'}
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
          {language === 'kn' ? 'ವಂಚನೆಗಳ ಪ್ರಕಾರಗಳು' : 'Scam Types'}
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed cs-prose">
          {language === 'kn'
            ? 'ಯಾವುದೇ ಸಂದೇಶ ಅಥವಾ ಕರೆ ನಿಜವೋ ಎಂದು ಅನುಮಾನ ಬಂದರೆ ಇಲ್ಲಿರುವ ಎಚ್ಚರಿಕೆಯ ಚಿಹ್ನೆಗಳು ಮತ್ತು ಸುರಕ್ಷಿತ ಪ್ರತಿಕ್ರಿಯೆಗಳನ್ನು ಓದಿ ಅಥವಾ ಆಲಿಸಿ.'
            : 'Learn how everyday frauds try to rush or trick people, what warning signs to look for, and how to respond calmly.'}
        </p>
      </header>

      {/* Interactive Filter Tabs */}
      <div
        className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
        role="tablist"
        aria-label={language === 'kn' ? 'ವಂಚನೆ ವರ್ಗಗಳು' : 'Scam categories'}
      >
        {(Object.keys(CATEGORY_LABELS) as FilterCategory[]).map((key) => {
          const active = filter === key;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(key)}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-9 ${
                active
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {CATEGORY_LABELS[key][language]}
            </button>
          );
        })}
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {visibleScams.map((scam, index) => {
          const isOpen = expandedId === scam.id;
          const narration = `${scam.title[language]}. ${scam.summary[language]}. ${
            language === 'kn' ? 'ಎಚ್ಚರಿಕೆಯ ಚಿಹ್ನೆಗಳು: ' : 'Warning signs: '
          }${scam.warningSigns[language].join('. ')}. ${
            language === 'kn' ? 'ಸುರಕ್ಷಿತ ಪ್ರತಿಕ್ರಿಯೆ: ' : 'Safer response: '
          }${scam.saferResponses[language].join('. ')}. ${scam.exampleNote[language]}`;

          return (
            <article
              key={scam.id}
              className="cs-card bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 p-6 space-y-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                    {String(index + 1).padStart(2, '0')} · {CATEGORY_LABELS[scam.category][language]}
                  </p>
                  <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white leading-snug">
                    {scam.title[language]}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? '' : scam.id)}
                  aria-expanded={isOpen}
                  aria-label={isOpen ? (language === 'kn' ? 'ಕಡಿಮೆ ತೋರಿಸಿ' : 'Collapse details') : (language === 'kn' ? 'ವಿವರ ತೋರಿಸಿ' : 'Expand details')}
                  className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer shrink-0 min-h-10 min-w-10 flex items-center justify-center"
                >
                  {isOpen ? <ChevronUp className="h-5 w-5" aria-hidden="true" /> : <ChevronDown className="h-5 w-5" aria-hidden="true" />}
                </button>
              </div>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed cs-prose">
                {scam.summary[language]}
              </p>

              <p className="text-sm font-medium text-teal-800 dark:text-teal-300 bg-teal-50/80 dark:bg-teal-950/40 rounded-lg px-3.5 py-2.5">
                {scam.exampleNote[language]}
              </p>

              {isOpen && (
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-5">
                  <div className="space-y-2.5">
                    <h3 className="flex items-center gap-2 text-sm font-semibold text-amber-800 dark:text-amber-300">
                      <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{language === 'kn' ? 'ಎಚ್ಚರಿಕೆಯ ಚಿಹ್ನೆಗಳು' : 'Key warning signs'}</span>
                    </h3>
                    <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5 leading-relaxed">
                      {scam.warningSigns[language].map((sign, i) => (
                        <li key={i}>{sign}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="flex items-center gap-2 text-sm font-semibold text-emerald-800 dark:text-emerald-300">
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{language === 'kn' ? 'ಸುರಕ್ಷಿತ ಪ್ರತಿಕ್ರಿಯೆ' : 'Safer responses'}</span>
                    </h3>
                    <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5 leading-relaxed">
                      {scam.saferResponses[language].map((resp, i) => (
                        <li key={i}>{resp}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <AudioButton id={`scam-${scam.id}`} text={narration} variant="compact" />
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? '' : scam.id)}
                  className="text-xs sm:text-sm font-medium text-teal-700 hover:text-teal-900 dark:text-teal-400 dark:hover:text-teal-200 cursor-pointer"
                >
                  {isOpen
                    ? language === 'kn'
                      ? 'ವಿವರ ಮುಚ್ಚಿ'
                      : 'Hide details'
                    : language === 'kn'
                      ? 'ಚಿಹ್ನೆ ಮತ್ತು ಕ್ರಮ ನೋಡಿ'
                      : 'See warning signs & tips'}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
