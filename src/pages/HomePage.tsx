import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckSquare,
  Copy,
  FileSearch,
  Link2,
  PhoneCall,
  ShieldCheck,
  Volume2,
} from 'lucide-react';
import { AudioButton } from '../components/AudioButton';
import { LinkDetectorCard } from '../components/LinkDetectorCard';
import { SafeImage } from '../components/SafeImage';
import { useApp } from '../contexts/AppContext';
import { useAuth } from '../contexts/AuthContext';
import { CYBERCRIME_PORTAL_URL, HELPLINE_NUMBER, UI } from '../data/uiStrings';
import type { PageId } from '../types';

const HERO_IMAGE = '/src/assets/images/hero_cybershield_1798292198949.jpg';

export function HomePage() {
  const { language, navigate } = useApp();
  const { user, profile } = useAuth();
  const [copied, setCopied] = useState(false);

  const handleCopy1930 = () => {
    try {
      void navigator.clipboard.writeText(HELPLINE_NUMBER);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const quickLinks: {
    page: PageId;
    title: { en: string; kn: string };
    desc: { en: string; kn: string };
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      page: 'lessons',
      title: { en: 'Safety Lessons', kn: 'ಸುರಕ್ಷತಾ ಪಾಠಗಳು' },
      desc: {
        en: '5 practical guides with step-by-step checklists for daily phone safety.',
        kn: 'ದಿನನಿತ್ಯದ ಫೋನ್ ಸುರಕ್ಷತೆಗಾಗಿ 5 ಪ್ರಾಯೋಗಿಕ ಪಾಠಗಳು ಮತ್ತು ಪರಿಶೀಲನಾ ಪಟ್ಟಿಗಳು.',
      },
      icon: BookOpen,
    },
    {
      page: 'practice',
      title: { en: 'Scam Practice', kn: 'ವಂಚನೆ ಅಭ್ಯಾಸ' },
      desc: {
        en: 'Spot red flags across 6 fictional message scenarios and see explanations.',
        kn: '6 ಕಾಲ್ಪನಿಕ ಸಂದೇಶಗಳನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ ಎಚ್ಚರಿಕೆಯ ಚಿಹ್ನೆಗಳನ್ನು ಗುರುತಿಸಿ.',
      },
      icon: CheckSquare,
    },
    {
      page: 'ai-reader',
      title: { en: 'AI Reader & Audio', kn: 'AI ಓದುಗ ಮತ್ತು ಧ್ವನಿ' },
      desc: {
        en: 'Paste a confusing message to get a calm explanation and listen aloud.',
        kn: 'ಗೊಂದಲಮಯ ಸಂದೇಶವನ್ನು ಅಂಟಿಸಿ ಶಾಂತ ವಿವರಣೆ ಪಡೆಯಿರಿ ಮತ್ತು ಜೋರಾಗಿ ಕೇಳಿ.',
      },
      icon: Volume2,
    },
    {
      page: 'link-checker',
      title: { en: 'Safe Link Checker', kn: 'ಸುರಕ್ಷಿತ ಲಿಂಕ್ ಪರೀಕ್ಷಕ' },
      desc: {
        en: 'Inspect suspicious web links locally without ever opening or visiting them.',
        kn: 'ಯಾವುದೇ ಲಿಂಕ್ ಅನ್ನು ತೆರೆಯದೆ ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ ಸುರಕ್ಷಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ.',
      },
      icon: Link2,
    },
    {
      page: 'quiz',
      title: { en: '20-Question Safety Quiz', kn: '20 ಪ್ರಶ್ನೆಗಳ ರಸಪ್ರಶ್ನೆ' },
      desc: {
        en: 'Test your digital safety knowledge with clear feedback after finishing.',
        kn: 'ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಸುರಕ್ಷತಾ ಜ್ಞಾನವನ್ನು ಪರೀಕ್ಷಿಸಿ ಮತ್ತು ಪ್ರತಿ ಉತ್ತರದ ವಿವರಣೆ ನೋಡಿ.',
      },
      icon: FileSearch,
    },
    {
      page: 'emergency',
      title: { en: 'Emergency Help', kn: 'ತುರ್ತು ಸಹಾಯ' },
      desc: {
        en: '4 urgent action steps if money or personal data may be at risk.',
        kn: 'ಹಣ ಅಥವಾ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ ಅಪಾಯದಲ್ಲಿದ್ದರೆ ಅನುಸರಿಸಬೇಕಾದ 4 ತುರ್ತು ಕ್ರಮಗಳು.',
      },
      icon: PhoneCall,
    },
  ];

  const introAudioText =
    language === 'kn'
      ? 'ಸೈಬರ್‌ಶೀಲ್ಡ್‌ಗೆ ಸ್ವಾಗತ. ಇದು ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಕನ್ನಡದಲ್ಲಿ ಸುಲಭವಾಗಿ ಅರ್ಥವಾಗುವ ಡಿಜಿಟಲ್ ಸುರಕ್ಷತಾ ಮಾರ್ಗದರ್ಶಿ. ಆನ್‌ಲೈನ್ ವಂಚನೆಗಳನ್ನು ಗುರುತಿಸಲು, ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶಗಳನ್ನು AI ಓದುಗದ ಮೂಲಕ ಕೇಳಲು, ಲಿಂಕ್‌ಗಳನ್ನು ತೆರೆಯದೆ ಪರಿಶೀಲಿಸಲು ಮತ್ತು ತುರ್ತು ಸಮಯದಲ್ಲಿ 1930 ಸಹಾಯವಾಣಿಗೆ ಕರೆ ಮಾಡಲು ಈ ಅಪ್ಲಿಕೇಶನ್ ನಿಮಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ. ನೆನಪಿಡಿ: ಸೈಬರ್‌ಶೀಲ್ಡ್ ಎಂದಿಗೂ ನಿಮ್ಮ OTP, PIN ಅಥವಾ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ವರ್ಡ್ ಕೇಳುವುದಿಲ್ಲ.'
      : 'Welcome to CyberShield, a calm bilingual digital safety guide in English and Kannada. Use it to learn how online scams work, practice spotting warning signs, inspect links safely without opening them, and hear plain-language explanations read aloud. If you ever suspect online financial fraud in India, call 1930 right away. Remember, CyberShield never asks for your OTP, PIN, or bank password.';

  const displayName = profile?.displayName || user?.displayName || '';

  return (
    <div className="space-y-10 sm:space-y-12 cs-spacing">
      {/* Instant Link Detector shown first after signing in */}
      {user && (
        <section aria-label={language === 'kn' ? 'ತ್ವರಿತ ಲಿಂಕ್ ಪರೀಕ್ಷಕ' : 'Quick link detector'} className="space-y-4">
          {displayName && (
            <p className="text-sm font-medium text-teal-800 dark:text-teal-300">
              {language === 'kn' ? `ಸ್ವಾಗತ, ${displayName}` : `Welcome back, ${displayName}`}
            </p>
          )}
          <LinkDetectorCard
            audioIdPrefix="home-link-detector"
            heading={{
              en: 'Paste any link to check if it is safe and original',
              kn: 'ಯಾವುದೇ ಲಿಂಕ್ ಸುರಕ್ಷಿತ ಮತ್ತು ಅಸಲಿಯೇ ಎಂದು ತಕ್ಷಣ ಪರೀಕ್ಷಿಸಿ',
            }}
            subheading={{
              en: 'Copy and paste any SMS, WhatsApp, or website link below. It checks instantly on your device without ever opening the link.',
              kn: 'ಯಾವುದೇ SMS, WhatsApp ಅಥವಾ ವೆಬ್‌ಸೈಟ್ ಲಿಂಕ್ ಅನ್ನು ಇಲ್ಲಿ ಅಂಟಿಸಿ. ಲಿಂಕ್ ಅನ್ನು ತೆರೆಯದೆಯೇ ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ ತಕ್ಷಣ ಪರೀಕ್ಷಿಸಲಾಗುತ್ತದೆ.',
            }}
          />
        </section>
      )}

      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
          <div className="space-y-4">
            <p className="text-sm font-medium text-teal-800 dark:text-teal-300">
              {language === 'kn'
                ? 'ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಕನ್ನಡ · ಉಚಿತ ಸಾರ್ವಜನಿಕ ಜಾಗೃತಿ ಮಾರ್ಗದರ್ಶಿ'
                : 'English & Kannada · Privacy-first safety guide'}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15] text-slate-900 dark:text-white">
              {language === 'kn'
                ? 'ಶಾಂತವಾಗಿ ಆನ್‌ಲೈನ್ ವಂಚನೆಗಳನ್ನು ಗುರುತಿಸಿ ಮತ್ತು ಸುರಕ್ಷಿತವಾಗಿರಿ'
                : 'Spot online scams calmly and stay safer every day'}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl cs-prose">
              {language === 'kn'
                ? 'ಮೊದಲ ಬಾರಿ ಸ್ಮಾರ್ಟ್‌ಫೋನ್ ಬಳಸುವವರು ಮತ್ತು ಹಿರಿಯ ನಾಗರಿಕರಿಗಾಗಿ ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ. ಸ್ಪಷ್ಟ ಪಾಠಗಳು, AI ಓದುಗ, ಎರಡೂ ಭಾಷೆಗಳಲ್ಲಿ ಧ್ವನಿ ಓದು ಮತ್ತು ತುರ್ತು 1930 ಮಾರ್ಗದರ್ಶನ.'
                : 'Designed for everyday users, first-time smartphone owners, and older adults. Learn safe habits, check suspicious messages with AI audio in both languages, and know what to do in an emergency.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => navigate('ai-reader')}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-teal-700 hover:bg-teal-800 text-white dark:bg-teal-500 dark:hover:bg-teal-400 dark:text-slate-950 text-sm font-semibold cursor-pointer cs-btn-primary whitespace-nowrap min-h-11"
            >
              <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{language === 'kn' ? 'AI ಓದುಗ ತೆರೆಯಿರಿ' : 'Open AI Reader'}</span>
            </button>
            <AudioButton
              id="home-intro"
              text={introAudioText}
              label={language === 'kn' ? 'ಪರಿಚಯ ಕೇಳಿ' : 'Listen to intro'}
            />
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="cs-card overflow-hidden border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 h-full min-h-[260px] lg:min-h-[340px]">
            <SafeImage
              src={HERO_IMAGE}
              alt={
                language === 'kn'
                  ? 'ತಂದೆ ಮತ್ತು ಮಗಳು ಒಟ್ಟಿಗೆ ಶಾಂತವಾಗಿ ಸ್ಮಾರ್ಟ್‌ಫೋನ್ ಪರಿಶೀಲಿಸುತ್ತಿರುವುದು'
                  : 'An older father and adult daughter calmly reviewing a smartphone together in daylight'
              }
              fallbackTitle={UI.brandName[language]}
              className="w-full h-full"
            />
          </div>
        </div>
      </section>

      {/* Instant Link Detector for guests below hero */}
      {!user && (
        <section aria-label={language === 'kn' ? 'ತ್ವರಿತ ಲಿಂಕ್ ಪರೀಕ್ಷಕ' : 'Quick link detector'}>
          <LinkDetectorCard
            audioIdPrefix="home-link-detector"
            heading={{
              en: 'Paste any link to check if it is safe and original',
              kn: 'ಯಾವುದೇ ಲಿಂಕ್ ಸುರಕ್ಷಿತ ಮತ್ತು ಅಸಲಿಯೇ ಎಂದು ತಕ್ಷಣ ಪರೀಕ್ಷಿಸಿ',
            }}
            subheading={{
              en: 'Copy and paste any SMS, WhatsApp, or website link below. It checks instantly on your device without ever opening the link.',
              kn: 'ಯಾವುದೇ SMS, WhatsApp ಅಥವಾ ವೆಬ್‌ಸೈಟ್ ಲಿಂಕ್ ಅನ್ನು ಇಲ್ಲಿ ಅಂಟಿಸಿ. ಲಿಂಕ್ ಅನ್ನು ತೆರೆಯದೆಯೇ ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ ತಕ್ಷಣ ಪರೀಕ್ಷಿಸಲಾಗುತ್ತದೆ.',
            }}
          />
        </section>
      )}

      {/* Highlighted 1930 Emergency Helpline Card */}
      <section
        aria-label={language === 'kn' ? 'ತುರ್ತು ಸಹಾಯವಾಣಿ 1930' : 'Emergency helpline 1930'}
        className="cs-card bg-red-50/80 dark:bg-red-950/30 border-red-200 dark:border-red-900/70 p-6 sm:p-8"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-red-800 dark:text-red-300 text-sm font-semibold">
              <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {language === 'kn'
                  ? 'ಭಾರತದ ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಅಪರಾಧ ಸಹಾಯವಾಣಿ'
                  : 'India’s National Cybercrime Helpline'}
              </span>
            </div>
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="text-4xl sm:text-5xl font-bold tracking-tight font-mono-data text-red-800 dark:text-red-200">
                {HELPLINE_NUMBER}
              </span>
              <span className="text-sm sm:text-base text-red-900/90 dark:text-red-100/90">
                {language === 'kn'
                  ? 'ಹಣ ಕಳೆದುಹೋದರೆ ಅಥವಾ ಆನ್‌ಲೈನ್ ವಂಚನೆ ನಡೆದರೆ ತಕ್ಷಣ ಕರೆ ಮಾಡಿ.'
                  : 'Lost money or suspect financial fraud? Call right away for faster help.'}
              </span>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300">
              {language === 'kn'
                ? 'ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್: cybercrime.gov.in · ಮೊದಲ ಕೆಲವು ಗಂಟೆಗಳಲ್ಲಿ ವರದಿ ಮಾಡುವುದು ಬಹಳ ಮುಖ್ಯ.'
                : 'Official portal: cybercrime.gov.in · Reporting within the first few hours gives banks the best chance to act.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`tel:${HELPLINE_NUMBER}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-red-700 hover:bg-red-800 text-white text-sm font-semibold whitespace-nowrap min-h-11"
            >
              <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{UI.controls.call1930[language]}</span>
            </a>
            <button
              type="button"
              onClick={handleCopy1930}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-white hover:bg-red-100 text-red-800 border border-red-200 dark:bg-slate-900 dark:hover:bg-red-950/60 dark:text-red-200 dark:border-red-900 text-sm font-medium whitespace-nowrap cursor-pointer min-h-11"
            >
              {copied ? <Check className="h-4 w-4 shrink-0" aria-hidden="true" /> : <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />}
              <span>{copied ? UI.controls.copied[language] : UI.controls.copyNumber[language]}</span>
            </button>
            <a
              href={CYBERCRIME_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-medium text-red-900 dark:text-red-200 hover:underline underline-offset-4 whitespace-nowrap min-h-11"
            >
              <span>cybercrime.gov.in</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Quick Access Grid */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              {language === 'kn' ? 'ಎಲ್ಲಿಂದ ಪ್ರಾರಂಭಿಸಬೇಕು?' : 'Where would you like to start?'}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              {language === 'kn'
                ? 'ಪ್ರತಿ ಪುಟವು ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಕನ್ನಡ ಧ್ವನಿ ಓದುವಿಕೆಯೊಂದಿಗೆ ಲಭ್ಯವಿದೆ.'
                : 'Every guide includes plain-language steps and bilingual AI Read-Aloud support.'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {quickLinks.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => navigate(item.page)}
                className="group cs-card text-left bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-teal-500/70 dark:hover:border-teal-500/70 p-6 flex flex-col justify-between gap-5 cursor-pointer"
              >
                <div className="space-y-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 text-teal-800 dark:bg-teal-950/70 dark:text-teal-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white group-hover:text-teal-800 dark:group-hover:text-teal-300 transition-colors">
                    {item.title[language]}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.desc[language]}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 dark:text-teal-400">
                  <span>{language === 'kn' ? 'ತೆರೆಯಿರಿ' : 'Open'}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Privacy Promise Strip */}
      <section className="cs-card bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-start gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 shrink-0">
          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="space-y-1.5">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            {UI.neverAskTitle[language]}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            {UI.neverAskBody[language]}
          </p>
        </div>
      </section>
    </div>
  );
}
