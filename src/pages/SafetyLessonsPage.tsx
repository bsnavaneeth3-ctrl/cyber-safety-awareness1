import { useEffect, useState } from 'react';
import { CheckCircle2, Circle, RotateCcw } from 'lucide-react';
import { AudioButton } from '../components/AudioButton';
import { useApp } from '../contexts/AppContext';
import { SAFETY_LESSONS } from '../data/lessonsData';

const STORAGE_KEY = 'cybershield_lesson_checks';

function loadCheckedSteps(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, boolean>;
  } catch {
    return {};
  }
}

export function SafetyLessonsPage() {
  const { language } = useApp();
  const [checked, setChecked] = useState<Record<string, boolean>>(loadCheckedSteps);
  const [selectedId, setSelectedId] = useState<string>(SAFETY_LESSONS[0].id);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
    } catch {
      // ignore storage errors
    }
  }, [checked]);

  const totalSteps = SAFETY_LESSONS.reduce((sum, l) => sum + l.steps.length, 0);
  const completedSteps = SAFETY_LESSONS.reduce(
    (sum, l) => sum + l.steps.filter((s) => checked[s.id]).length,
    0,
  );
  const progressPct = totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;

  const activeLesson = SAFETY_LESSONS.find((l) => l.id === selectedId) ?? SAFETY_LESSONS[0];

  const toggleStep = (stepId: string) => {
    setChecked((prev) => ({ ...prev, [stepId]: !prev[stepId] }));
  };

  const resetLesson = (lessonId: string) => {
    const lesson = SAFETY_LESSONS.find((l) => l.id === lessonId);
    if (!lesson) return;
    setChecked((prev) => {
      const next = { ...prev };
      lesson.steps.forEach((s) => delete next[s.id]);
      return next;
    });
  };

  const lessonAudioText = `${activeLesson.title[language]}. ${activeLesson.summary[language]}. ${
    language === 'kn' ? 'ಮುಖ್ಯ ಸಲಹೆ: ' : 'Key takeaway: '
  }${activeLesson.keyTakeaway[language]}. ${activeLesson.steps
    .map((s, idx) => `${idx + 1}. ${s.label[language]}. ${s.detail[language]}`)
    .join(' ')}`;

  return (
    <div className="space-y-8 cs-spacing">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-sm font-medium text-teal-800 dark:text-teal-300">
            {language === 'kn' ? '5 ಪ್ರಾಯೋಗಿಕ ಪಾಠಗಳು' : '5 practical checklists'}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            {language === 'kn' ? 'ಸುರಕ್ಷತಾ ಪಾಠಗಳು' : 'Safety Lessons'}
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed cs-prose">
            {language === 'kn'
              ? 'ಪ್ರತಿ ಪಾಠದ ಹಂತಗಳನ್ನು ಓದಿ, ಕೇಳಿ ಮತ್ತು ನೀವು ಪಾಲಿಸುವ ಅಭ್ಯಾಸಗಳಿಗೆ ಟಿಕ್ ಮಾಡಿ.'
              : 'Work through each step at your own pace. Your checklist progress stays saved in this browser.'}
          </p>
        </div>

        <div className="cs-card bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 px-5 py-3.5 shrink-0 min-w-[210px]">
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span className="text-slate-600 dark:text-slate-400">
              {language === 'kn' ? 'ಪ್ರಗತಿ' : 'Checklist progress'}
            </span>
            <span className="font-semibold font-mono-data text-teal-800 dark:text-teal-300">
              {completedSteps}/{totalSteps}
            </span>
          </div>
          <div className="mt-2 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-teal-600 dark:bg-teal-400 transition-transform duration-300 origin-left"
              style={{ transform: `scaleX(${progressPct / 100})` }}
            />
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Lesson Selector List */}
        <aside className="lg:col-span-4 space-y-2.5" aria-label={language === 'kn' ? 'ಪಾಠಗಳ ಪಟ್ಟಿ' : 'Lesson list'}>
          {SAFETY_LESSONS.map((lesson) => {
            const doneCount = lesson.steps.filter((s) => checked[s.id]).length;
            const isSelected = lesson.id === activeLesson.id;
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => setSelectedId(lesson.id)}
                className={`w-full text-left cs-card p-4 transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-teal-50 dark:bg-teal-950/50 border-teal-300 dark:border-teal-700'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  <span>
                    {lesson.number} · {lesson.duration[language]}
                  </span>
                  <span className={doneCount === lesson.steps.length ? 'text-emerald-700 dark:text-emerald-300 font-semibold' : ''}>
                    {doneCount}/{lesson.steps.length}
                  </span>
                </div>
                <p className="mt-1.5 text-sm sm:text-base font-semibold text-slate-900 dark:text-white leading-snug">
                  {lesson.title[language]}
                </p>
              </button>
            );
          })}
        </aside>

        {/* Active Lesson Panel */}
        <article className="lg:col-span-8 cs-card bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                {language === 'kn' ? `ಪಾಠ ${activeLesson.number}` : `Lesson ${activeLesson.number}`} · {activeLesson.duration[language]}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                {activeLesson.title[language]}
              </h2>
            </div>
            <AudioButton id={`lesson-${activeLesson.id}`} text={lessonAudioText} />
          </div>

          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed cs-prose">
            {activeLesson.summary[language]}
          </p>

          <div className="rounded-xl bg-teal-50/80 dark:bg-teal-950/40 border border-teal-100 dark:border-teal-900/60 p-4">
            <p className="text-xs font-semibold text-teal-800 dark:text-teal-300 mb-1">
              {language === 'kn' ? 'ನೆನಪಿಡಬೇಕಾದ ಮುಖ್ಯ ಅಂಶ' : 'Key takeaway'}
            </p>
            <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
              {activeLesson.keyTakeaway[language]}
            </p>
          </div>

          <div className="space-y-3 pt-1">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                {language === 'kn' ? 'ಹಂತ-ಹಂತದ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ' : 'Step-by-step checklist'}
              </h3>
              <button
                type="button"
                onClick={() => resetLesson(activeLesson.id)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{language === 'kn' ? 'ಮರುಹೊಂದಿಸಿ' : 'Clear checks'}</span>
              </button>
            </div>

            <ul className="divide-y divide-slate-100 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
              {activeLesson.steps.map((step) => {
                const isDone = Boolean(checked[step.id]);
                return (
                  <li key={step.id}>
                    <button
                      type="button"
                      onClick={() => toggleStep(step.id)}
                      aria-pressed={isDone}
                      className={`w-full flex items-start gap-3.5 p-4 text-left transition-colors cursor-pointer ${
                        isDone
                          ? 'bg-emerald-50/60 dark:bg-emerald-950/20'
                          : 'bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      {isDone ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                      ) : (
                        <Circle className="h-5 w-5 text-slate-400 dark:text-slate-500 shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                      <div className="space-y-1">
                        <p
                          className={`text-sm sm:text-base font-medium ${
                            isDone
                              ? 'text-emerald-900 dark:text-emerald-200 line-through decoration-emerald-600/50'
                              : 'text-slate-900 dark:text-white'
                          }`}
                        >
                          {step.label[language]}
                        </p>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {step.detail[language]}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </article>
      </div>
    </div>
  );
}
