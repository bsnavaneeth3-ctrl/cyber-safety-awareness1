import { useState } from 'react';
import { Shield } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function SafeImage({ src, alt, fallbackTitle, className = '' }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-teal-50 via-slate-100 to-slate-200 dark:from-slate-800 dark:via-slate-900 dark:to-teal-950/60 text-teal-800 dark:text-teal-300 p-6 ${className}`}
      >
        <Shield className="h-10 w-10 opacity-75" aria-hidden="true" />
        <span className="text-sm font-medium text-center text-slate-700 dark:text-slate-200">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
