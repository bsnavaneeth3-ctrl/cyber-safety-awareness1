import { ExternalLink, PhoneCall, ShieldAlert } from 'lucide-react';
import { AudioButton } from '../components/AudioButton';
import { SafeImage } from '../components/SafeImage';
import { useApp } from '../contexts/AppContext';
import { CYBERCRIME_PORTAL_URL, HELPLINE_NUMBER, UI } from '../data/uiStrings';

const EMERGENCY_IMAGE = '/src/assets/images/visual_emergency_help_1798292198638.jpg';

const STEPS = [
  {
    number: '01',
    title: {
      en: 'Stop talking to the sender & disconnect',
      kn: 'ಕಳುಹಿಸಿದವರೊಂದಿಗೆ ಮಾತನಾಡುವುದನ್ನು ತಕ್ಷಣ ನಿಲ್ಲಿಸಿ',
    },
    body: {
      en: 'Hang up immediately, stop replying to messages, and do not make any further "verification" payments. If you installed a screen-sharing app, turn off mobile data and Wi-Fi right away and uninstall it.',
      kn: 'ತಕ್ಷಣ ಕರೆ ಕಟ್ ಮಾಡಿ, ಸಂದೇಶಗಳಿಗೆ ಉತ್ತರಿಸಬೇಡಿ ಮತ್ತು ಯಾವುದೇ ಹೆಚ್ಚುವರಿ ಪಾವತಿ ಮಾಡಬೇಡಿ. ಸ್ಕ್ರೀನ್ ಶೇರಿಂಗ್ ಆ್ಯಪ್ ಹಾಕಿದ್ದರೆ ಇಂಟರ್‌ನೆಟ್ ಆಫ್ ಮಾಡಿ ತಕ್ಷಣ ಅಳಿಸಿ.',
    },
  },
  {
    number: '02',
    title: {
      en: 'Call your bank immediately to block cards or UPI',
      kn: 'ಕಾರ್ಡ್ ಅಥವಾ UPI ಬ್ಲಾಕ್ ಮಾಡಲು ತಕ್ಷಣ ನಿಮ್ಮ ಬ್ಯಾಂಕ್‌ಗೆ ಕರೆ ಮಾಡಿ',
    },
    body: {
      en: 'Use the official phone number printed on the back of your bank card or inside your official bank app. Ask them to temporarily freeze the affected card, UPI ID, or netbanking account.',
      kn: 'ನಿಮ್ಮ ಕಾರ್ಡ್ ಹಿಂದೆ ಅಥವಾ ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಆ್ಯಪ್‌ನಲ್ಲಿರುವ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ. ಕಾರ್ಡ್, UPI ಅಥವಾ ಆನ್‌ಲೈನ್ ಬ್ಯಾಂಕಿಂಗ್ ತಾತ್ಕಾಲಿಕವಾಗಿ ತಡೆಯಲು ತಿಳಿಸಿ.',
    },
  },
  {
    number: '03',
    title: {
      en: 'Call 1930 and report at cybercrime.gov.in',
      kn: '1930 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು cybercrime.gov.in ನಲ್ಲಿ ದೂರು ನೀಡಿ',
    },
    body: {
      en: 'Quick reporting helps authorities trace and freeze suspicious transfers before they move further. Note down the date, time, transaction reference number, and sender phone number—never share your PIN or OTP.',
      kn: 'ವೇಗವಾಗಿ ದೂರು ನೀಡುವುದರಿಂದ ಹಣವನ್ನು ತಡೆಯುವ ಸಾಧ್ಯತೆ ಹೆಚ್ಚುತ್ತದೆ. ದಿನಾಂಕ, ಸಮಯ, ವ್ಯವಹಾರದ ರೆಫರೆನ್ಸ್ ಸಂಖ್ಯೆ ಮತ್ತು ಕಳುಹಿಸಿದವರ ಸಂಖ್ಯೆ ಬರೆದಿಟ್ಟುಕೊಳ್ಳಿ—PIN ಅಥವಾ OTP ಯಾರಿಗೂ ಹೇಳಬೇಡಿ.',
    },
  },
  {
    number: '04',
    title: {
      en: 'Reset passwords & tell a trusted family member',
      kn: 'ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಯಿಸಿ ಮತ್ತು ಕುಟುಂಬಸ್ಥರಿಗೆ ತಿಳಿಸಿ',
    },
    body: {
      en: 'Once your device is clean, change passwords for your email, banking, and messaging apps from a safe device, and check that two-step verification is turned on. Do not feel embarrassed—scams happen to careful people every day.',
      kn: 'ಸುರಕ್ಷಿತ ಸಾಧನದಿಂದ ನಿಮ್ಮ ಇಮೇಲ್, ಬ್ಯಾಂಕ್ ಮತ್ತು ಸಂದೇಶ ಆ್ಯಪ್‌ಗಳ ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಯಿಸಿ. ಸಂಕೋಚ ಪಡಬೇಡಿ—ತಕ್ಷಣ ಕುಟುಂಬಸ್ಥರ ಸಹಾಯ ಪಡೆಯಿರಿ.',
    },
  },
];

export function EmergencyHelpPage() {
  const { language } = useApp();

  const audioScript = STEPS.map((s) => `${s.number}. ${s.title[language]}. ${s.body[language]}`).join(' ');

  return (
    <div className="space-y-8 cs-spacing">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
          <div className="space-y-2.5">
            <p className="text-sm font-semibold text-red-700 dark:text-red-400 inline-flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{language === 'kn' ? 'ತುರ್ತು ಕ್ರಮ ಮಾರ್ಗದರ್ಶಿ' : 'Urgent response guide'}</span>
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              {language === 'kn' ? 'ತುರ್ತು ಸಹಾಯ' : 'Emergency Help'}
            </h1>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed cs-prose">
              {language === 'kn'
                ? 'ಹಣ ಕಳೆದುಹೋದರೆ ಅಥವಾ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ ಹಂಚಿಕೊಂಡಿದ್ದರೆ ಗಾಬರಿಯಾಗಬೇಡಿ. ಕೆಳಗಿನ 4 ಹಂತಗಳನ್ನು ಶಾಂತವಾಗಿ ಮತ್ತು ವೇಗವಾಗಿ ಪಾಲಿಸಿ.'
                : 'If money was taken or your account may be at risk, act calmly and quickly using the four steps below.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`tel:${HELPLINE_NUMBER}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-red-700 hover:bg-red-800 text-white text-sm sm:text-base font-semibold whitespace-nowrap min-h-12"
            >
              <PhoneCall className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
              <span className="font-mono-data">{UI.controls.call1930[language]}</span>
            </a>
            <a
              href={CYBERCRIME_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 dark:bg-slate-900 dark:hover:bg-slate-800 dark:text-white dark:border-slate-700 text-sm font-semibold whitespace-nowrap min-h-12"
            >
              <span>cybercrime.gov.in</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <AudioButton
              id="emergency-steps-audio"
              text={audioScript}
              label={language === 'kn' ? '4 ಹಂತಗಳನ್ನು ಕೇಳಿ' : 'Listen to 4 steps'}
            />
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="cs-card overflow-hidden border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 h-full min-h-[220px]">
            <SafeImage
              src={EMERGENCY_IMAGE}
              alt={
                language === 'kn'
                  ? 'ಶಾಂತ ಮೇಜಿನ ಮೇಲೆ ಇಟ್ಟಿರುವ ಫೋನ್, ನೋಟ್‌ಬುಕ್ ಮತ್ತು ಪೆನ್'
                  : 'A smartphone beside a neat notebook and pen for recording incident details calmly'
              }
              fallbackTitle={UI.nav.emergency[language]}
              className="w-full h-full"
            />
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {STEPS.map((step) => (
          <article
            key={step.number}
            className="cs-card bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 p-6 space-y-3"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="text-sm font-bold font-mono-data text-red-700 dark:text-red-400">
                {language === 'kn' ? `ಹಂತ ${step.number}` : `Step ${step.number}`}
              </span>
              <AudioButton
                id={`emergency-${step.number}`}
                text={`${step.title[language]}. ${step.body[language]}`}
                variant="compact"
              />
            </div>
            <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white leading-snug">
              {step.title[language]}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed cs-prose">
              {step.body[language]}
            </p>
          </article>
        ))}
      </section>

      <section className="cs-card bg-slate-100/80 dark:bg-slate-900 border-slate-200 dark:border-slate-800 p-6 space-y-2">
        <h2 className="text-base font-semibold text-slate-900 dark:text-white">
          {language === 'kn'
            ? 'ದೂರು ನೀಡುವಾಗ ಸಿದ್ಧವಾಗಿಟ್ಟುಕೊಳ್ಳಬಹುದಾದ ಸುರಕ್ಷಿತ ವಿವರಗಳು'
            : 'Helpful non-secret details to write down before calling 1930'}
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {language === 'kn'
            ? 'ದಿನಾಂಕ ಮತ್ತು ಸಮಯ · ಕಳೆದುಹೋದ ಮೊತ್ತ · SMS/UPI ರೆಫರೆನ್ಸ್ ಸಂಖ್ಯೆ · ಕರೆ ಮಾಡಿದವರ ಸಂಖ್ಯೆ ಅಥವಾ ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳು. (ಎಂದಿಗೂ ನಿಮ್ಮ OTP, PIN ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಬರೆದಿಟ್ಟುಕೊಳ್ಳಬೇಡಿ ಅಥವಾ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.)'
            : 'Date and time · approximate amount · transaction reference number from SMS/app · caller phone number or screenshots. Never share your OTP, ATM/UPI PIN, CVV, or login password.'}
        </p>
      </section>
    </div>
  );
}
