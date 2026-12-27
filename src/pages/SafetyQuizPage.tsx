import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { AudioButton } from '../components/AudioButton';
import { useApp } from '../contexts/AppContext';
import { QUIZ_QUESTIONS } from '../data/quizData';
import { UI } from '../data/uiStrings';

export function SafetyQuizPage() {
  const { language } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const total = QUIZ_QUESTIONS.length;
  const current = QUIZ_QUESTIONS[currentIndex];
  const answeredCount = Object.keys(selectedAnswers).length;
  const score = QUIZ_QUESTIONS.reduce(
    (sum, q) => sum + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0),
    0,
  );

  const chooseOption = (qId: number, optionIndex: number) => {
    if (submitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optionIndex }));
  };

  const handleRestart = () => {
    setSelectedAnswers({});
    setCurrentIndex(0);
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const progressPct = Math.round(((currentIndex + 1) / total) * 100);

  if (submitted) {
    const summaryMessage =
      score >= 17
        ? language === 'kn'
          ? 'ಅದ್ಭುತ! ನೀವು ಆನ್‌ಲೈನ್ ಸುರಕ್ಷತಾ ಅಭ್ಯಾಸಗಳಲ್ಲಿ ಬಹಳ ಜಾಗೃತರಾಗಿದ್ದೀರಿ.'
          : 'Excellent awareness! You have strong everyday digital safety habits.'
        : score >= 12
          ? language === 'kn'
            ? 'ಚೆನ್ನಾಗಿದೆ! ಕೆಳಗಿನ ವಿವರಣೆಗಳನ್ನು ನೋಡಿ ಇನ್ನಷ್ಟು ಬಲಪಡಿಸಿಕೊಳ್ಳಿ.'
            : 'Good effort! Review the missed questions below to feel even more confident.'
          : language === 'kn'
            ? 'ಒಳ್ಳೆಯ ಪ್ರಾರಂಭ! ಪ್ರತಿ ವಿವರಣೆಯನ್ನು ಓದಿ ಅಥವಾ ಆಲಿಸಿ, ಮತ್ತೆ ಅಭ್ಯಾಸ ಮಾಡಿ.'
            : 'A great first step. Read or listen to each explanation below and try again anytime.';

    return (
      <div className="space-y-8 cs-spacing">
        <section className="cs-card bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <p className="text-sm font-medium text-teal-800 dark:text-teal-300">
              {language === 'kn' ? 'ರಸಪ್ರಶ್ನೆ ಫಲಿತಾಂಶ' : 'Quiz completed'}
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold font-mono-data text-slate-900 dark:text-white">
              {score} / {total}
            </h1>
            <p className="text-base text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
              {summaryMessage}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <AudioButton
              id="quiz-score-audio"
              text={`${language === 'kn' ? `ನಿಮ್ಮ ಅಂಕ ${total} ರಲ್ಲಿ ${score}.` : `Your score is ${score} out of ${total}.`} ${summaryMessage}`}
            />
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white dark:bg-teal-500 dark:hover:bg-teal-400 dark:text-slate-950 text-sm font-semibold cursor-pointer min-h-10"
            >
              <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{language === 'kn' ? 'ಮತ್ತೆ ತೆಗೆದುಕೊಳ್ಳಿ' : 'Retake quiz'}</span>
            </button>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {language === 'kn' ? 'ಪ್ರತಿ ಪ್ರಶ್ನೆಯ ವಿವರಣೆ' : 'Per-question review'}
          </h2>
          <div className="space-y-4">
            {QUIZ_QUESTIONS.map((q) => {
              const userChoice = selectedAnswers[q.id];
              const isCorrect = userChoice === q.correctIndex;
              return (
                <article
                  key={q.id}
                  className="cs-card bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                        Q{q.id} · {q.topic[language]}
                      </p>
                      <h3 className="text-base font-semibold text-slate-900 dark:text-white leading-snug">
                        {q.question[language]}
                      </h3>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap shrink-0 ${
                        isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                      <span>
                        {isCorrect
                          ? language === 'kn'
                            ? 'ಸರಿ'
                            : 'Correct'
                          : language === 'kn'
                            ? 'ಪುನಃ ನೋಡಿ'
                            : 'Review'}
                      </span>
                    </span>
                  </div>

                  <div className="text-sm space-y-1 text-slate-700 dark:text-slate-300">
                    {userChoice !== undefined && !isCorrect && (
                      <p>
                        <span className="font-medium text-slate-500 dark:text-slate-400">
                          {language === 'kn' ? 'ನಿಮ್ಮ ಆಯ್ಕೆ: ' : 'Your answer: '}
                        </span>
                        {q.options[language][userChoice]}
                      </p>
                    )}
                    <p>
                      <span className="font-semibold text-emerald-800 dark:text-emerald-300">
                        {language === 'kn' ? 'ಸುರಕ್ಷಿತ ಉತ್ತರ: ' : 'Safer answer: '}
                      </span>
                      {q.options[language][q.correctIndex]}
                    </p>
                    <p className="pt-1 text-slate-600 dark:text-slate-300 leading-relaxed">
                      {q.explanation[language]}
                    </p>
                  </div>

                  <div className="pt-1">
                    <AudioButton
                      id={`quiz-review-${q.id}`}
                      text={`${q.question[language]} ${language === 'kn' ? 'ಸರಿಯಾದ ಉತ್ತರ: ' : 'Safer answer: '}${q.options[language][q.correctIndex]}. ${q.explanation[language]}`}
                      variant="compact"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  const questionAudio = `${current.question[language]}. ${current.options[language]
    .map((opt, idx) => `${idx + 1}: ${opt}`)
    .join('. ')}`;

  return (
    <div className="space-y-8 cs-spacing">
      <header className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-sm font-medium text-teal-800 dark:text-teal-300 tabular-nums">
            {language === 'kn'
              ? `ಪ್ರಶ್ನೆ ${currentIndex + 1} / ${total} · ಉತ್ತರಿಸಿದವು: ${answeredCount}`
              : `Question ${currentIndex + 1} of ${total} · Answered: ${answeredCount}`}
          </p>
          <span className="text-xs font-mono-data text-slate-500 dark:text-slate-400">
            {progressPct}%
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
          {language === 'kn' ? 'ಸುರಕ್ಷತಾ ರಸಪ್ರಶ್ನೆ' : 'Safety Quiz'}
        </h1>
        <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-teal-600 dark:bg-teal-400 transition-transform duration-300 origin-left"
            style={{ transform: `scaleX(${progressPct / 100})` }}
          />
        </div>
      </header>

      <article className="cs-card bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {current.topic[language]}
            </p>
            <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white leading-snug">
              {current.question[language]}
            </h2>
          </div>
          <AudioButton id={`quiz-q-${current.id}`} text={questionAudio} />
        </div>

        <div className="space-y-3" role="radiogroup" aria-label={current.question[language]}>
          {current.options[language].map((option, optIdx) => {
            const selected = selectedAnswers[current.id] === optIdx;
            return (
              <button
                key={optIdx}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => chooseOption(current.id, optIdx)}
                className={`w-full text-left flex items-start gap-3.5 p-4 rounded-xl border transition-colors cursor-pointer min-h-12 ${
                  selected
                    ? 'bg-teal-50 border-teal-600 text-teal-950 dark:bg-teal-950/60 dark:border-teal-400 dark:text-teal-50'
                    : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-800 dark:bg-slate-900 dark:border-slate-700 dark:hover:bg-slate-800/70 dark:text-slate-100'
                }`}
              >
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold shrink-0 mt-0.5 font-mono-data ${
                    selected
                      ? 'bg-teal-700 text-white dark:bg-teal-400 dark:text-slate-950'
                      : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {String.fromCharCode(65 + optIdx)}
                </span>
                <span className="text-sm sm:text-base leading-relaxed">{option}</span>
              </button>
            );
          })}
        </div>

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
            disabled={currentIndex === 0}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer min-h-10"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{UI.controls.previous[language]}</span>
          </button>

          <div className="flex items-center gap-3">
            {currentIndex < total - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIndex((i) => Math.min(total - 1, i + 1))}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white dark:bg-teal-500 dark:hover:bg-teal-400 dark:text-slate-950 text-sm font-semibold cursor-pointer min-h-10"
              >
                <span>{UI.controls.next[language]}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setSubmitted(true);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-slate-950 text-sm font-semibold cursor-pointer min-h-10"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{language === 'kn' ? 'ಫಲಿತಾಂಶ ನೋಡಿ' : 'Finish & review'}</span>
              </button>
            )}
          </div>
        </div>
      </article>

      {/* Question Jumper Grid */}
      <section className="cs-card bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 p-5 space-y-3">
        <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>{language === 'kn' ? 'ಯಾವುದೇ ಪ್ರಶ್ನೆಗೆ ನೇರವಾಗಿ ಹೋಗಿ' : 'Jump to any question'}</span>
          {answeredCount === total && (
            <button
              type="button"
              onClick={() => {
                setSubmitted(true);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-teal-700 dark:text-teal-300 font-semibold hover:underline cursor-pointer"
            >
              {language === 'kn' ? 'ಎಲ್ಲಾ ಉತ್ತರಗಳನ್ನು ಸಲ್ಲಿಸಿ' : 'Submit all answers'}
            </button>
          )}
        </div>
        <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
          {QUIZ_QUESTIONS.map((q, idx) => {
            const isCurrent = idx === currentIndex;
            const isAnswered = selectedAnswers[q.id] !== undefined;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`h-10 rounded-lg text-xs font-semibold font-mono-data border transition-colors cursor-pointer ${
                  isCurrent
                    ? 'bg-teal-700 text-white border-teal-700 dark:bg-teal-500 dark:text-slate-950 dark:border-teal-500'
                    : isAnswered
                      ? 'bg-teal-50 text-teal-900 border-teal-200 dark:bg-teal-950/60 dark:text-teal-200 dark:border-teal-800'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:border-slate-700 dark:hover:bg-slate-800'
                }`}
              >
                {q.id}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
