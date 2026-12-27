import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    let display = error.message || 'An unexpected issue occurred.';
    try {
      const parsed = JSON.parse(error.message) as { error?: string };
      if (parsed?.error) display = parsed.error;
    } catch {
      // plain error message
    }
    return { hasError: true, message: display };
  }

  componentDidCatch(error: Error) {
    console.error('CyberShield UI error boundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-6">
          <div className="max-w-md w-full cs-card bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 p-8 text-center space-y-4">
            <AlertTriangle className="h-10 w-10 text-amber-600 dark:text-amber-400 mx-auto" aria-hidden="true" />
            <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              Something went wrong
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-sm font-medium cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Reload CyberShield
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
