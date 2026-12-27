import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Mail, MessageSquare, Phone, RotateCcw, ShieldCheck } from 'lucide-react';
import { AudioButton } from '../components/AudioButton';
import { useApp } from '../contexts/AppContext';
import { PRACTICE_SCENARIOS } from '../data/practiceData';
import type { PracticeScenario } from '../types';

const CHANNEL_ICONS: Record<PracticeScenario['channel'], React.ComponentType<{ className?: string }>> = {
  sms: MessageSquare,
  whatsapp: MessageSquare,
  call: Phone,
  email: Mail,
};

export function ScamPracticePage() {
  const { language } = useApp();
  const [answers, setAnswers] = useState<Record<string, 'suspicious' | 'safer'>>({});

  const answeredCount = Object.keys(answers).length;
  const score = PRACTICE_SCENARIOS.reduce((sum, s) => {
    return sum + (answers[s.id] === s.verdict ? 1 : 0);
  }, 0);

  const choose = (id: string, choice: 'suspicious' | 'safer') => {
    setAnswers((prev) => ({ ...prev, [id]: choice }));
  };

  return (
    <div className="space-y-8 cs-spacing">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-sm font-medium text-teal-800 dark:text-teal-300">
            {language === 'kn' ? '6 ಕಾಲ್ಪನಿಕ ಅಭ್ಯಾಸ ಸನ್ನಿವೇಶಗಳು' : '6 fictional scenarios'}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            {language === 'kn' ? 'ವಂಚನೆ ಅಭ್ಯಾಸ' : 'Scam Practice'}
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed cs-prose">
            {language === 'kn'
              ? 'ಪ್ರತಿ ಸಂದೇಶವನ್ನು ಓದಿ ಅಥವಾ ಕೇಳಿ, ಅದು "ಅನುಮಾನಾಸ್ಪದ" ಅಥವಾ "ಸುರಕ್ಷಿತವಾಗಿ ಕಾಣುತ್ತಿದೆ" ಎಂದು ಆಯ್ಕೆ ಮಾಡಿ. ಎಲ್ಲಾ ಉದಾಹರಣೆಗಳು ಕಾಲ್ಪನಿಕವಾಗಿವೆ.'
              : 'Read or listen to each fictional example, decide whether it looks suspicious or safer, and see the reasoning right away.'}
          </p>
        </div>

        <div className="cs-card bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 px-5 py-3.5 flex items-center gap-4 shrink-0">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {language === 'kn' ? 'ನಿಮ್ಮ ಅಂಕ' : 'Your score'}
            </p>
            <p className="text-2xl font-bold font-mono-data text-slate-900 dark:text-white">
              {score}/{PRACTICE_SCENARIOS.length}
            </p>
          </div>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{language === 'kn' ? 'ಮತ್ತೆ ಮಾಡಿ' : 'Reset'}</span>
            </button>
          )}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {PRACTICE_SCENARIOS.map((item, idx) => {
          const Icon = CHANNEL_ICONS[item.channel];
          const chosen = answers[item.id];
          const isCorrect = chosen === item.verdict;
          const narration = `${item.senderLabel[language]}. ${item.message[language]}${
            chosen ? `. ${item.explanation[language]}` : ''
          }`;

          return (
            <article
              key={item.id}
              className="cs-card bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 p-6 space-y-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums inline-flex items-center gap-1.5">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {String(idx + 1).padStart(2, '0')} · {item.channel.toUpperCase()} · {item.senderLabel[language]}
                    </span>
                  </p>
                </div>
                <AudioButton id={`practice-${item.id}`} text={narration} variant="compact" />
              </div>

              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-4">
                <p className="text-sm sm:text-base text-slate-800 dark:text-slate-100 leading-relaxed cs-prose">
                  “{item.message[language]}”
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => choose(item.id, 'suspicious')}
                  aria-pressed={chosen === 'suspicious'}
                  className={`inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold border transition-colors cursor-pointer min-h-11 ${
                    chosen === 'suspicious'
                      ? 'bg-amber-700 text-white border-amber-700 dark:bg-amber-500 dark:text-slate-950 dark:border-amber-500'
                      : 'bg-white text-amber-800 border-amber-200 hover:bg-amber-50 dark:bg-slate-900 dark:text-amber-300 dark:border-amber-800 dark:hover:bg-amber-950/40'
                  }`}
                >
                  <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{language === 'kn' ? 'ಅನುಮಾನಾಸ್ಪದ' : 'Suspicious'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => choose(item.id, 'safer')}
                  aria-pressed={chosen === 'safer'}
                  className={`inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold border transition-colors cursor-pointer min-h-11 ${
                    chosen === 'safer'
                      ? 'bg-emerald-700 text-white border-emerald-700 dark:bg-emerald-500 dark:text-slate-950 dark:border-emerald-500'
                      : 'bg-white text-emerald-800 border-emerald-200 hover:bg-emerald-50 dark:bg-slate-900 dark:text-emerald-300 dark:border-emerald-800 dark:hover:bg-emerald-950/40'
                  }`}
                >
                  <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{language === 'kn' ? 'ಸುರಕ್ಷಿತ' : 'Looks safer'}</span>
                </button>
              </div>

              {chosen && (
                <div
                  className={`rounded-xl p-4 space-y-2.5 border ${
                    isCorrect
                      ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950 dark:bg-emerald-950/30 dark:border-emerald-900 dark:text-emerald-100'
                      : 'bg-amber-50/80 border-amber-200 text-amber-950 dark:bg-amber-950/30 dark:border-amber-900 dark:text-amber-100'
                  }`}
                >
                  <p className="text-sm font-semibold flex items-center gap-2">
                    {isCorrect ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-amber-700 dark:text-amber-400 shrink-0" aria-hidden="true" />
                    )}
                    <span>
                      {isCorrect
                        ? language === 'kn'
                          ? 'ಸರಿಯಾದ ಉತ್ತರ!'
                          : 'Good eye!'
                        : language === 'kn'
                          ? 'ಪುನಃ ಗಮನಿಸಿ'
                          : 'Worth a closer look'}
                      {' · '}
                      {item.verdict === 'suspicious'
                        ? language === 'kn'
                          ? 'ಅನುಮಾನಾಸ್ಪದ'
                          : 'Suspicious'
                        : language === 'kn'
                          ? 'ಸುರಕ್ಷಿತವಾಗಿ ಕಾಣುತ್ತಿದೆ'
                          : 'Looks safer'}
                    </span>
                  </p>
                  <p className="text-sm leading-relaxed">{item.explanation[language]}</p>
                  <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1 opacity-90">
                    {item.clues[language].map((clue, i) => (
                      <li key={i}>{clue}</li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {answeredCount === PRACTICE_SCENARIOS.length && (
        <div className="cs-card bg-teal-50 dark:bg-teal-950/40 border-teal-200 dark:border-teal-800 p-6 text-center space-y-2">
          <p className="text-lg font-bold text-slate-900 dark:text-white font-mono-data">
            {language === 'kn'
              ? `ನೀವು 6 ರಲ್ಲಿ ${score} ಸರಿ ಗುರುತಿಸಿದ್ದೀರಿ`
              : `You spotted ${score} out of ${PRACTICE_SCENARIOS.length} correctly`}
          </p>
          <p className="text-sm text-slate-700 dark:text-slate-300">
            {language === 'kn'
              ? 'ಇನ್ನಷ್ಟು ಅಭ್ಯಾಸಕ್ಕಾಗಿ 20 ಪ್ರಶ್ನೆಗಳ ಸುರಕ್ಷತಾ ರಸಪ್ರಶ್ನೆಯನ್ನು ಪ್ರಯತ್ನಿಸಿ.'
              : 'Ready for more practice? Try the 20-question Safety Quiz next.'}
          </p>
        </div>
      )}
    </div>
  );
}
