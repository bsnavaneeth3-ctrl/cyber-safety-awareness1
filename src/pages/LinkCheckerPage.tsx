import { EyeOff } from 'lucide-react';
import { LinkDetectorCard } from '../components/LinkDetectorCard';
import { useApp } from '../contexts/AppContext';

export function LinkCheckerPage() {
  const { language } = useApp();

  return (
    <div className="space-y-8 cs-spacing">
      <header className="space-y-3">
        <p className="text-sm font-medium text-teal-800 dark:text-teal-300 inline-flex items-center gap-1.5">
          <EyeOff className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            {language === 'kn'
              ? 'ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ ಪರಿಶೀಲನೆ · ಲಿಂಕ್ ಅನ್ನು ಎಂದಿಗೂ ತೆರೆಯುವುದಿಲ್ಲ'
              : 'Checked locally · Never opens or visits the link'}
          </span>
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
          {language === 'kn' ? 'ಸುರಕ್ಷಿತ ಲಿಂಕ್ ಪರೀಕ್ಷಕ' : 'Safe Link Checker'}
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed cs-prose">
          {language === 'kn'
            ? 'ಯಾವುದೇ SMS ಅಥವಾ WhatsApp ಲಿಂಕ್ ಅನ್ನು ಇಲ್ಲಿ ಅಂಟಿಸಿ. ಇದು ಅಸುರಕ್ಷಿತ ಚಿಹ್ನೆಗಳು ಮತ್ತು ನಕಲಿ ಅಥವಾ ಹೋಲುವ ಡೊಮೇನ್‌ಗಳನ್ನು ತಕ್ಷಣ ಪತ್ತೆಹಚ್ಚುತ್ತದೆ — ಲಿಂಕ್ ಅನ್ನು ಎಂದಿಗೂ ತೆರೆಯದೆ.'
            : 'Paste any link to check it right away for warning signs and whether it matches known official websites or looks like a fake copy—all locally, without ever opening or fetching the link.'}
        </p>
      </header>

      <LinkDetectorCard audioIdPrefix="link-checker-page" showAiReaderShortcut={true} />

      <section className="cs-card bg-slate-100/80 dark:bg-slate-900 border-slate-200 dark:border-slate-800 p-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed space-y-1.5">
        <p className="font-semibold text-slate-900 dark:text-white">
          {language === 'kn' ? 'ಈ ಪರೀಕ್ಷೆಯ ಮಿತಿಗಳು' : 'Important limits of local link checking'}
        </p>
        <p>
          {language === 'kn'
            ? 'ಗೌಪ್ಯತೆ ಮತ್ತು ಸುರಕ್ಷತೆಗಾಗಿ ಈ ಸಾಧನವು ಯಾವುದೇ ಲಿಂಕ್‌ಗೆ ಭೇಟಿ ನೀಡುವುದಿಲ್ಲ. ಹೊಸ ನಕಲಿ ವೆಬ್‌ಸೈಟ್‌ಗಳು ಸಾಮಾನ್ಯವಾಗಿ ಕಾಣಿಸಬಹುದು ಮತ್ತು ನಮ್ಮ ಅಧಿಕೃತ ಪಟ್ಟಿಯಲ್ಲಿ ಎಲ್ಲಾ ಸಂಸ್ಥೆಗಳೂ ಇರುವುದಿಲ್ಲ. ಆದ್ದರಿಂದ ಯಾವ ಸಾಧನವೂ ಲಿಂಕ್ 100% ಸುರಕ್ಷಿತ ಎಂದು ಖಚಿತಪಡಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.'
            : 'Because CyberShield never opens or fetches the link you paste, it cannot inspect what sits on the actual webpage. Newly created scam sites can look normal at first glance, and our official list only covers major Indian and global services—so treat "No obvious warning signs" cautiously, never as a guarantee of safety.'}
        </p>
      </section>
    </div>
  );
}
