import { Loader2, Square, Volume2 } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { useAudio } from '../contexts/AudioContext';
import { UI } from '../data/uiStrings';
import type { Language } from '../types';

interface AudioButtonProps {
  id: string;
  text: string;
  label?: string;
  overrideLanguage?: Language;
  variant?: 'default' | 'compact' | 'primary';
  className?: string;
}

export function AudioButton({
  id,
  text,
  label,
  overrideLanguage,
  variant = 'default',
  className = '',
}: AudioButtonProps) {
  const { language } = useApp();
  const { activeId, status, playAiAudio } = useAudio();

  const targetLang = overrideLanguage ?? language;
  const isCurrent = activeId === id;
  const isLoading = isCurrent && status === 'loading';
  const isPlaying = isCurrent && status === 'playing';

  const buttonText = isLoading
    ? UI.controls.loadingAudio[targetLang]
    : isPlaying
      ? UI.controls.stopAudio[targetLang]
      : label ?? UI.controls.listen[targetLang];

  const baseStyles =
    variant === 'primary'
      ? 'bg-teal-700 hover:bg-teal-800 text-white dark:bg-teal-500 dark:hover:bg-teal-400 dark:text-slate-950 border border-transparent'
      : variant === 'compact'
        ? 'bg-slate-100 hover:bg-teal-50 text-slate-800 hover:text-teal-800 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-100 border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs'
        : 'bg-white hover:bg-teal-50 text-teal-800 border border-teal-200 hover:border-teal-300 dark:bg-slate-900 dark:hover:bg-slate-800 dark:text-teal-300 dark:border-teal-800/80';

  const sizeStyles = variant === 'compact' ? 'min-h-9' : 'px-4 py-2 text-sm min-h-10';

  return (
    <button
      type="button"
      onClick={() => void playAiAudio(id, text, targetLang, label ?? text.slice(0, 42))}
      aria-label={isPlaying ? UI.controls.stopAudio[targetLang] : buttonText}
      aria-pressed={isPlaying}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-medium whitespace-nowrap shrink-0 cursor-pointer cs-btn-primary ${sizeStyles} ${baseStyles} ${
        isPlaying ? 'ring-2 ring-teal-500/40' : ''
      } ${className}`}
    >
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
      ) : isPlaying ? (
        <Square className="h-3.5 w-3.5 fill-current shrink-0" aria-hidden="true" />
      ) : (
        <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
      <span>{buttonText}</span>
    </button>
  );
}
