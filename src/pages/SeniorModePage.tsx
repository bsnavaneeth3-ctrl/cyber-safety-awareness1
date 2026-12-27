import { Check, Languages, Moon, PhoneCall, Sun, Type } from 'lucide-react';
import { AudioButton } from '../components/AudioButton';
import { SafeImage } from '../components/SafeImage';
import { useApp } from '../contexts/AppContext';
import { useAuth } from '../contexts/AuthContext';
import { HELPLINE_NUMBER, UI } from '../data/uiStrings';

const SENIOR_IMAGE = '/src/assets/images/visual_senior_mode_1798292198750.jpg';

const REMINDERS = [
  {
    en: 'Pause before tapping. Real banks never threaten to block your account in an hour via SMS.',
    kn: 'ಒತ್ತುವ ಮೊದಲು ನಿಲ್ಲಿ. ನಿಜವಾದ ಬ್ಯಾಂಕುಗಳು SMS ಮೂಲಕ ಒಂದು ಗಂಟೆಯಲ್ಲಿ ಖಾತೆ ಬಂದ್ ಮಾಡುವ ಬೆದರಿಕೆ ಹಾಕುವುದಿಲ್ಲ.',
  },
  {
    en: 'Never share your OTP, UPI PIN, or ATM PIN—not even if the caller sounds polite or official.',
    kn: 'ನಿಮ್ಮ OTP, UPI PIN ಅಥವಾ ATM PIN ಅನ್ನು ಯಾರಿಗೂ ಹೇಳಬೇಡಿ—ಕರೆ ಮಾಡುವವರು ವಿನಯದಿಂದ ಮಾತನಾಡಿದರೂ ಬೇಡ.',
  },
  {
    en: 'You never need to scan a QR code or enter a PIN just to receive money.',
    kn: 'ಹಣ ಪಡೆಯಲು ನೀವು ಎಂದಿಗೂ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡುವ ಅಥವಾ PIN ಹಾಕುವ ಅಗತ್ಯವಿಲ್ಲ.',
  },
  {
    en: 'If something feels scary or confusing, disconnect the call and ask a trusted family member.',
    kn: 'ಏನಾದರೂ ಭಯ ಅಥವಾ ಗೊಂದಲ ಎನಿಸಿದರೆ, ಕರೆ ಕಟ್ ಮಾಡಿ ವಿಶ್ವಾಸಾರ್ಹ ಕುಟುಂಬಸ್ಥರನ್ನು ಕೇಳಿ.',
  },
];

export function SeniorModePage() {
  const { language, setLanguage, seniorMode, toggleSeniorMode, theme, setTheme } = useApp();
  const { user, syncPreferencesToProfile } = useAuth();

  const handleToggleSenior = () => {
    const next = !seniorMode;
    toggleSeniorMode();
    if (user) void syncPreferencesToProfile(language, next);
  };

  const handleLang = (nextLang: 'en' | 'kn') => {
    setLanguage(nextLang);
    if (user) void syncPreferencesToProfile(nextLang, seniorMode);
  };

  const remindersSpeech = REMINDERS.map((r, i) => `${i + 1}. ${r[language]}`).join(' ');

  return (
    <div className="space-y-8 cs-spacing">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
          <p className="text-sm font-medium text-teal-800 dark:text-teal-300">
            {language === 'kn' ? 'ಸುಲಭ ಓದುವಿಕೆ ಮತ್ತು ಸ್ಪಷ್ಟತೆ' : 'Easier reading & calmer spacing'}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            {language === 'kn' ? 'ಹಿರಿಯರ ಮೋಡ್' : 'Senior Mode'}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed cs-prose">
            {language === 'kn'
              ? 'ಇಲ್ಲಿನ ದೊಡ್ಡ ಅಕ್ಷರಗಳು, ಸ್ಪಷ್ಟ ಬಟನ್‌ಗಳು ಮತ್ತು ಕನ್ನಡ/ಇಂಗ್ಲಿಷ್ ಧ್ವನಿ ಓದುವಿಕೆ ನಿಮ್ಮ ಫೋನ್ ಬಳಕೆಯನ್ನು ಇನ್ನಷ್ಟು ಆರಾಮದಾಯಕವಾಗಿಸುತ್ತವೆ.'
              : 'Turn on larger text and clearer spacing across every page of CyberShield, pick your preferred language, and listen to simple daily reminders.'}
          </p>

          <div className="pt-2">
            <button
              type="button"
              onClick={handleToggleSenior}
              aria-pressed={seniorMode}
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 py-4 rounded-xl text-base font-semibold transition-colors cursor-pointer min-h-14 ${
                seniorMode
                  ? 'bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-slate-950'
                  : 'bg-teal-700 hover:bg-teal-800 text-white dark:bg-teal-500 dark:hover:bg-teal-400 dark:text-slate-950'
              }`}
            >
              {seniorMode ? <Check className="h-5 w-5 shrink-0" aria-hidden="true" /> : <Type className="h-5 w-5 shrink-0" aria-hidden="true" />}
              <span>
                {seniorMode
                  ? language === 'kn'
                    ? 'ಹಿರಿಯರ ಮೋಡ್ ಚಾಲನೆಯಲ್ಲಿದೆ (ಆಫ್ ಮಾಡಲು ಒತ್ತಿ)'
                    : 'Senior Mode is On (Tap to turn off)'
                  : language === 'kn'
                    ? 'ದೊಡ್ಡ ಅಕ್ಷರಗಳನ್ನು ಆನ್ ಮಾಡಿ'
                    : 'Turn on larger text'}
              </span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="cs-card overflow-hidden border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 h-full min-h-[240px]">
            <SafeImage
              src={SENIOR_IMAGE}
              alt={
                language === 'kn'
                  ? 'ನಗುತ್ತಾ ಆರಾಮವಾಗಿ ಸ್ಮಾರ್ಟ್‌ಫೋನ್ ಹಿಡಿದಿರುವ ಹಿರಿಯ ಮಹಿಳೆ'
                  : 'A smiling senior woman comfortably reading her smartphone in daylight'
              }
              fallbackTitle={UI.nav.seniorMode[language]}
              className="w-full h-full object-top"
            />
          </div>
        </div>
      </section>

      {/* Big Language & Theme Controls */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="cs-card bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900 dark:text-white">
            <Languages className="h-5 w-5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
            <span>{language === 'kn' ? 'ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ' : 'Choose your language'}</span>
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleLang('en')}
              aria-pressed={language === 'en'}
              className={`px-4 py-4 rounded-xl text-base font-semibold border transition-colors cursor-pointer min-h-14 ${
                language === 'en'
                  ? 'bg-teal-700 text-white border-teal-700 dark:bg-teal-500 dark:text-slate-950 dark:border-teal-500'
                  : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => handleLang('kn')}
              aria-pressed={language === 'kn'}
              className={`px-4 py-4 rounded-xl text-base font-semibold border transition-colors cursor-pointer min-h-14 ${
                language === 'kn'
                  ? 'bg-teal-700 text-white border-teal-700 dark:bg-teal-500 dark:text-slate-950 dark:border-teal-500'
                  : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700'
              }`}
            >
              ಕನ್ನಡ
            </button>
          </div>
        </div>

        <div className="cs-card bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            {language === 'kn' ? 'ಪರದೆಯ ಬೆಳಕು' : 'Screen appearance'}
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setTheme('light')}
              aria-pressed={theme === 'light'}
              className={`inline-flex items-center justify-center gap-2 px-4 py-4 rounded-xl text-base font-semibold border transition-colors cursor-pointer min-h-14 ${
                theme === 'light'
                  ? 'bg-teal-700 text-white border-teal-700'
                  : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700'
              }`}
            >
              <Sun className="h-5 w-5" aria-hidden="true" />
              <span>{UI.controls.lightMode[language]}</span>
            </button>
            <button
              type="button"
              onClick={() => setTheme('dark')}
              aria-pressed={theme === 'dark'}
              className={`inline-flex items-center justify-center gap-2 px-4 py-4 rounded-xl text-base font-semibold border transition-colors cursor-pointer min-h-14 ${
                theme === 'dark'
                  ? 'bg-teal-500 text-slate-950 border-teal-500'
                  : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Moon className="h-5 w-5" aria-hidden="true" />
              <span>{UI.controls.darkMode[language]}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Simple Safety Reminders */}
      <section className="cs-card bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            {language === 'kn' ? 'ಸರಳ ಸುರಕ್ಷತಾ ನೆನಪುಗಳು' : 'Simple daily safety reminders'}
          </h2>
          <AudioButton
            id="senior-reminders"
            text={remindersSpeech}
            label={language === 'kn' ? 'ಎಲ್ಲಾ ನೆನಪುಗಳನ್ನು ಕೇಳಿ' : 'Listen to reminders'}
            variant="primary"
          />
        </div>

        <ol className="space-y-4">
          {REMINDERS.map((r, i) => (
            <li
              key={i}
              className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950 font-bold text-sm font-mono-data shrink-0">
                {i + 1}
              </span>
              <p className="text-base sm:text-lg text-slate-800 dark:text-slate-100 leading-relaxed">
                {r[language]}
              </p>
            </li>
          ))}
        </ol>

        <div className="pt-2">
          <a
            href={`tel:${HELPLINE_NUMBER}`}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-red-700 hover:bg-red-800 text-white text-base font-semibold min-h-13"
          >
            <PhoneCall className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{UI.controls.call1930[language]}</span>
          </a>
        </div>
      </section>
    </div>
  );
}
