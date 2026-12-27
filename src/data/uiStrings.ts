import type { BilingualText } from '../types';

export const UI = {
  brandName: { en: 'CyberShield', kn: 'ಸೈಬರ್‌ಶೀಲ್ಡ್' },
  brandTag: { en: 'Digital Safety Guide', kn: 'ಡಿಜಿಟಲ್ ಸುರಕ್ಷತಾ ಮಾರ್ಗದರ್ಶಿ' },

  // Navigation groups
  navGroups: {
    learn: { en: 'Learn & Prepare', kn: 'ಕಲಿಯಿರಿ ಮತ್ತು ಸಿದ್ಧರಾಗಿ' },
    tools: { en: 'Safety Tools', kn: 'ಸುರಕ್ಷತಾ ಸಾಧನಗಳು' },
    support: { en: 'Help & Account', kn: 'ಸಹಾಯ ಮತ್ತು ಖಾತೆ' },
  },

  nav: {
    home: { en: 'Home', kn: 'ಮುಖಪುಟ' },
    scamTypes: { en: 'Scam Types', kn: 'ವಂಚನೆಗಳ ಪ್ರಕಾರಗಳು' },
    lessons: { en: 'Safety Lessons', kn: 'ಸುರಕ್ಷತಾ ಪಾಠಗಳು' },
    practice: { en: 'Scam Practice', kn: 'ವಂಚನೆ ಅಭ್ಯಾಸ' },
    quiz: { en: 'Safety Quiz', kn: 'ಸುರಕ್ಷತಾ ರಸಪ್ರಶ್ನೆ' },
    seniorMode: { en: 'Senior Mode', kn: 'ಹಿರಿಯರ ಮೋಡ್' },
    aiReader: { en: 'AI Reader', kn: 'AI ಓದುಗ' },
    linkChecker: { en: 'Safe Link Checker', kn: 'ಸುರಕ್ಷಿತ ಲಿಂಕ್ ಪರೀಕ್ಷಕ' },
    emergency: { en: 'Emergency Help', kn: 'ತುರ್ತು ಸಹಾಯ' },
    feedback: { en: 'Feedback', kn: 'ಅಭಿಪ್ರಾಯ' },
    account: { en: 'Account', kn: 'ಖಾತೆ' },
    signIn: { en: 'Sign In', kn: 'ಸೈನ್ ಇನ್' },
  },

  // Common controls
  controls: {
    seniorOn: { en: 'Senior Mode On', kn: 'ಹಿರಿಯರ ಮೋಡ್ ಚಾಲನೆ' },
    seniorOff: { en: 'Senior Mode', kn: 'ಹಿರಿಯರ ಮೋಡ್' },
    darkMode: { en: 'Dark', kn: 'ಕತ್ತಲೆ' },
    lightMode: { en: 'Light', kn: 'ಬೆಳಕು' },
    listen: { en: 'Read Aloud', kn: 'ಜೋರಾಗಿ ಓದಿ' },
    loadingAudio: { en: 'Preparing audio...', kn: 'ಧ್ವನಿ ಸಿದ್ಧವಾಗುತ್ತಿದೆ...' },
    stopAudio: { en: 'Stop', kn: 'ನಿಲ್ಲಿಸಿ' },
    playing: { en: 'Playing AI Audio', kn: 'AI ಧ್ವನಿ ಪ್ಲೇ ಆಗುತ್ತಿದೆ' },
    browserSpeechFallback: { en: 'Try device voice', kn: 'ಸಾಧನದ ಧ್ವನಿ ಬಳಸಿ' },
    call1930: { en: 'Call 1930', kn: '1930 ಗೆ ಕರೆ ಮಾಡಿ' },
    copied: { en: 'Copied', kn: 'ನಕಲಿಸಲಾಗಿದೆ' },
    copyNumber: { en: 'Copy number', kn: 'ಸಂಖ್ಯೆ ನಕಲಿಸಿ' },
    menu: { en: 'Menu', kn: 'ಮೆನು' },
    close: { en: 'Close', kn: 'ಮುಚ್ಚಿ' },
    reset: { en: 'Reset', kn: 'ಮರುಹೊಂದಿಸಿ' },
    next: { en: 'Next', kn: 'ಮುಂದೆ' },
    previous: { en: 'Back', kn: 'ಹಿಂದೆ' },
    submit: { en: 'Submit', kn: 'ಸಲ್ಲಿಸಿ' },
    save: { en: 'Save', kn: 'ಉಳಿಸಿ' },
    saving: { en: 'Saving...', kn: 'ಉಳಿಸಲಾಗುತ್ತಿದೆ...' },
    signOut: { en: 'Sign Out', kn: 'ಸೈನ್ ಔಟ್' },
  },

  // Safety Promise
  neverAskTitle: {
    en: 'Our privacy promise: CyberShield never asks for secrets',
    kn: 'ನಮ್ಮ ಗೌಪ್ಯತಾ ಭರವಸೆ: ಸೈಬರ್‌ಶೀಲ್ಡ್ ಎಂದಿಗೂ ರಹಸ್ಯಗಳನ್ನು ಕೇಳುವುದಿಲ್ಲ',
  },
  neverAskBody: {
    en: 'Never enter your OTP, UPI PIN, ATM PIN, bank password, CVV, or account number in any lesson, quiz, AI Reader, link checker, or feedback form. Sign-in details are collected only on our account page.',
    kn: 'ಯಾವುದೇ ಪಾಠ, ರಸಪ್ರಶ್ನೆ, AI ಓದುಗ, ಲಿಂಕ್ ಪರೀಕ್ಷಕ ಅಥವಾ ಅಭಿಪ್ರಾಯ ಫಾರ್ಮ್‌ನಲ್ಲಿ ನಿಮ್ಮ OTP, UPI PIN, ATM PIN, ಬ್ಯಾಂಕ್ ಪಾಸ್‌ವರ್ಡ್, CVV ಅಥವಾ ಖಾತೆ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಬೇಡಿ.',
  },
} satisfies Record<string, BilingualText | Record<string, BilingualText>>;

export const HELPLINE_NUMBER = '1930';
export const CYBERCRIME_PORTAL_URL = 'https://cybercrime.gov.in';
