import type { QuizQuestion } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topic: { en: 'OTP Safety', kn: 'OTP ಸುರಕ್ಷತೆ' },
    question: {
      en: 'Someone claiming to be from your bank calls and asks for the 6-digit OTP to stop a fake charge. What should you do?',
      kn: 'ಬ್ಯಾಂಕ್ ಅಧಿಕಾರಿ ಎಂದು ಕರೆ ಮಾಡಿ, ನಕಲಿ ವ್ಯವಹಾರ ತಡೆಯಲು 6 ಅಂಕಿಯ OTP ಕೇಳಿದರೆ ನೀವು ಏನು ಮಾಡಬೇಕು?',
    },
    options: {
      en: ['Share the OTP quickly', 'Hang up and call the official number on your bank card', 'Forward the SMS to them', 'Keep talking until they explain'],
      kn: ['ತಕ್ಷಣ OTP ಹೇಳಬೇಕು', 'ಕರೆ ಕಟ್ ಮಾಡಿ ನಿಮ್ಮ ಕಾರ್ಡ್ ಹಿಂದಿರುವ ಅಧಿಕೃತ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಬೇಕು', 'SMS ಅನ್ನು ಅವರಿಗೆ ಫಾರ್ವರ್ಡ್ ಮಾಡಬೇಕು', 'ಅವರು ವಿವರಿಸುವವರೆಗೆ ಮಾತನಾಡುತ್ತಿರಬೇಕು'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Genuine banks never ask for your OTP. Always hang up and verify directly using the official number printed on your card or passbook.',
      kn: 'ನಿಜವಾದ ಬ್ಯಾಂಕುಗಳು ಎಂದಿಗೂ OTP ಕೇಳುವುದಿಲ್ಲ. ಕರೆ ಕಟ್ ಮಾಡಿ ಅಧಿಕೃತ ಸಂಖ್ಯೆಯ ಮೂಲಕ ನೇರವಾಗಿ ಪರಿಶೀಲಿಸಿ.',
    },
  },
  {
    id: 2,
    topic: { en: 'UPI Payments', kn: 'UPI ಪಾವತಿ' },
    question: {
      en: 'Do you need to enter your UPI PIN to receive money from someone?',
      kn: 'ಬೇರೆಯವರಿಂದ ಹಣ ಪಡೆಯಲು ನೀವು ನಿಮ್ಮ UPI PIN ಹಾಕಬೇಕೇ?',
    },
    options: {
      en: ['Yes, always', 'Only for amounts over ₹1,000', 'No, never—PIN is only for sending money', 'Only when scanning a QR code'],
      kn: ['ಹೌದು, ಯಾವಾಗಲೂ', '₹1,000 ಕ್ಕಿಂತ ಹೆಚ್ಚಿದ್ದರೆ ಮಾತ್ರ', 'ಇಲ್ಲ, ಎಂದಿಗೂ ಬೇಡ—PIN ಹಣ ಕಳುಹಿಸಲು ಮಾತ್ರ', 'QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡುವಾಗ ಮಾತ್ರ'],
    },
    correctIndex: 2,
    explanation: {
      en: 'You never enter your UPI PIN to receive money. Entering a PIN always deducts money from your account.',
      kn: 'ಹಣ ಪಡೆಯಲು UPI PIN ಹಾಕುವ ಅಗತ್ಯವಿಲ್ಲ. PIN ಹಾಕಿದರೆ ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಹಣ ಕಡಿತವಾಗುತ್ತದೆ.',
    },
  },
  {
    id: 3,
    topic: { en: 'Helpline', kn: 'ಸಹಾಯವಾಣಿ' },
    question: {
      en: 'Which toll-free number is India’s national cybercrime reporting helpline?',
      kn: 'ಭಾರತದ ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಅಪರಾಧ ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆ ಯಾವುದು?',
    },
    options: {
      en: ['1930', '1800', '1444', '9000'],
      kn: ['1930', '1800', '1444', '9000'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Dial 1930 immediately if you notice online financial fraud. Quick reporting improves the chances of freezing stolen funds.',
      kn: 'ಆನ್‌ಲೈನ್ ಆರ್ಥಿಕ ವಂಚನೆಯಾದ ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ. ವೇಗವಾಗಿ ವರದಿ ಮಾಡುವುದರಿಂದ ಹಣ ಉಳಿಸುವ ಸಾಧ್ಯತೆ ಹೆಚ್ಚುತ್ತದೆ.',
    },
  },
  {
    id: 4,
    topic: { en: 'Suspicious Links', kn: 'ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್' },
    question: {
      en: 'What is the safest thing to do when an SMS threatens to block your bank account tonight unless you tap a link?',
      kn: 'ಲಿಂಕ್ ಒತ್ತದಿದ್ದರೆ ಇಂದು ರಾತ್ರಿ ಬ್ಯಾಂಕ್ ಖಾತೆ ಬಂದ್ ಆಗುತ್ತದೆ ಎಂದು SMS ಬಂದರೆ ಸುರಕ್ಷಿತ ಕ್ರಮ ಯಾವುದು?',
    },
    options: {
      en: ['Tap the link fast', 'Do not tap it; open your official bank app directly or visit the branch', 'Reply with your name', 'Send the link to friends to ask'],
      kn: ['ಬೇಗನೆ ಲಿಂಕ್ ಒತ್ತುವುದು', 'ಒತ್ತಬೇಡಿ; ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಆ್ಯಪ್ ತೆರೆಯಿರಿ ಅಥವಾ ಶಾಖೆಗೆ ಭೇಟಿ ನೀಡಿ', 'ನಿಮ್ಮ ಹೆಸರನ್ನು ರಿಪ್ಲೈ ಮಾಡುವುದು', 'ಸ್ನೇಹಿತರಿಗೆ ಲಿಂಕ್ ಫಾರ್ವರ್ಡ್ ಮಾಡುವುದು'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Never tap urgent warning links from SMS. Checking inside your official app or at a branch keeps you safe.',
      kn: 'ತುರ್ತು SMS ಲಿಂಕ್‌ಗಳನ್ನು ಎಂದಿಗೂ ಒತ್ತಬೇಡಿ. ಅಧಿಕೃತ ಆ್ಯಪ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ಶಾಖೆಯಲ್ಲಿ ಮಾತ್ರ ಪರಿಶೀಲಿಸಿ.',
    },
  },
  {
    id: 5,
    topic: { en: 'Digital Arrest', kn: 'ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್' },
    question: {
      en: 'A person in a police uniform on a video call says you are under "digital arrest" and must transfer money. What is true?',
      kn: 'ವಿಡಿಯೋ ಕರೆಯಲ್ಲಿ ಪೊಲೀಸ್ ಸಮವಸ್ತ್ರದಲ್ಲಿರುವ ವ್ಯಕ್ತಿ "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಎಂದು ಹೇಳಿ ಹಣ ವರ್ಗಾಯಿಸಲು ಕೇಳಿದರೆ ಸತ್ಯವೇನು?',
    },
    options: {
      en: ['Pay quickly to stay safe', 'Stay on video call for 24 hours', 'There is no "digital arrest" in law; hang up and report to 1930', 'Share your ID and savings balance'],
      kn: ['ಸುರಕ್ಷಿತವಾಗಿರಲು ಬೇಗ ಹಣ ಕಟ್ಟಬೇಕು', '24 ಗಂಟೆ ವಿಡಿಯೋ ಕರೆಯಲ್ಲಿ ಇರಬೇಕು', 'ಕಾನೂನಿನಲ್ಲಿ "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಇಲ್ಲ; ಕರೆ ಕಟ್ ಮಾಡಿ 1930 ಗೆ ತಿಳಿಸಿ', 'ನಿಮ್ಮ ID ಮತ್ತು ಉಳಿತಾಯ ವಿವರ ಹೇಳಬೇಕು'],
    },
    correctIndex: 2,
    explanation: {
      en: 'Genuine police never conduct "digital arrests" over video calls or ask citizens to send money to verification accounts.',
      kn: 'ನಿಜವಾದ ಪೊಲೀಸರು ವಿಡಿಯೋ ಕರೆಯಲ್ಲಿ "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಮಾಡುವುದಿಲ್ಲ ಅಥವಾ ಹಣ ಕಳುಹಿಸಲು ಕೇಳುವುದಿಲ್ಲ.',
    },
  },
  {
    id: 6,
    topic: { en: 'Remote Apps', kn: 'ರಿಮೋಟ್ ಆ್ಯಪ್' },
    question: {
      en: 'Why should you avoid installing screen-sharing apps requested by unknown callers?',
      kn: 'ಅಪರಿಚಿತ ಕರೆ ಮಾಡುವವರು ಹೇಳುವ ಸ್ಕ್ರೀನ್ ಶೇರಿಂಗ್ ಆ್ಯಪ್‌ಗಳನ್ನು ಏಕೆ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬಾರದು?',
    },
    options: {
      en: ['They use too much battery', 'They let strangers see your messages, codes, and phone screen live', 'They change your wallpaper', 'They mute your ringtone'],
      kn: ['ಅವು ಬ್ಯಾಟರಿ ಹೆಚ್ಚು ಬಳಸುತ್ತವೆ', 'ಅವು ಅಪರಿಚಿತರಿಗೆ ನಿಮ್ಮ ಸಂದೇಶ, OTP ಮತ್ತು ಪರದೆಯನ್ನು ನೇರವಾಗಿ ತೋರಿಸುತ್ತವೆ', 'ವಾಲ್‌ಪೇಪರ್ ಬದಲಾಗುತ್ತದೆ', 'ರಿಂಗ್‌ಟೋನ್ ಕಡಿಮೆಯಾಗುತ್ತದೆ'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Screen-sharing apps expose everything displayed on your phone, including bank alerts and SMS codes.',
      kn: 'ಸ್ಕ್ರೀನ್ ಶೇರಿಂಗ್ ಆ್ಯಪ್‌ಗಳು ನಿಮ್ಮ ಫೋನ್ ಪರದೆಯಲ್ಲಿರುವ ಬ್ಯಾಂಕ್ ಎಚ್ಚರಿಕೆಗಳು ಮತ್ತು SMS ಕೋಡ್‌ಗಳನ್ನು ಅಪರಿಚಿತರಿಗೆ ತೋರಿಸುತ್ತವೆ.',
    },
  },
  {
    id: 7,
    topic: { en: 'URL Safety', kn: 'ಲಿಂಕ್ ಸುರಕ್ಷತೆ' },
    question: {
      en: 'Which web address feature is a common warning sign?',
      kn: 'ಈ ಕೆಳಗಿನವುಗಳಲ್ಲಿ ಯಾವುದು ವೆಬ್ ವಿಳಾಸದ ಎಚ್ಚರಿಕೆಯ ಚಿಹ್ನೆ?',
    },
    options: {
      en: ['Starting with https:// on an official .gov.in portal', 'Using a raw IP number like 192.0.2.15 instead of a site name', 'A short official domain you typed yourself', 'Matching the name printed on a bank card'],
      kn: ['ಅಧಿಕೃತ .gov.in ತಾಣದಲ್ಲಿ https:// ಇರುವುದು', 'ಹೆಸರಿನ ಬದಲು 192.0.2.15 ರೀತಿಯ ಸಂಖ್ಯಾ ವಿಳಾಸ ಇರುವುದು', 'ನೀವೇ ಟೈಪ್ ಮಾಡಿದ ಚಿಕ್ಕ ಅಧಿಕೃತ ವಿಳಾಸ', 'ಬ್ಯಾಂಕ್ ಕಾರ್ಡ್‌ನಲ್ಲಿರುವ ಹೆಸರಿಗೆ ಹೊಂದಿಕೆಯಾಗುವುದು'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Banks and government portals use recognizable domain names, not raw IP numbers.',
      kn: 'ಬ್ಯಾಂಕ್ ಮತ್ತು ಸರ್ಕಾರಿ ತಾಣಗಳು ಸಂಖ್ಯಾ ವಿಳಾಸದ ಬದಲು ಗುರುತಿಸಬಹುದಾದ ಹೆಸರನ್ನು ಬಳಸುತ್ತವೆ.',
    },
  },
  {
    id: 8,
    topic: { en: 'Job Scams', kn: 'ಉದ್ಯೋಗ ವಂಚನೆ' },
    question: {
      en: 'An unknown message promises ₹5,000 a day for liking videos if you deposit ₹1,500 first. What should you do?',
      kn: 'ಮೊದಲು ₹1,500 ಠೇವಣಿ ಇಟ್ಟರೆ ವಿಡಿಯೋ ಲೈಕ್ ಮಾಡಿ ದಿನಕ್ಕೆ ₹5,000 ಗಳಿಸಬಹುದು ಎಂಬ ಸಂದೇಶಕ್ಕೆ ಏನು ಮಾಡಬೇಕು?',
    },
    options: {
      en: ['Pay once to test it', 'Ignore and block the sender—never pay to unlock a job', 'Share with neighbours', 'Open the linked group'],
      kn: ['ಪರೀಕ್ಷಿಸಲು ಒಮ್ಮೆ ಹಣ ಕಟ್ಟುವುದು', 'ನಿರ್ಲಕ್ಷಿಸಿ ಮತ್ತು ಬ್ಲಾಕ್ ಮಾಡಿ—ಕೆಲಸಕ್ಕಾಗಿ ಹಣ ಕಟ್ಟಬೇಡಿ', 'ನೆರೆಹೊರೆಯವರಿಗೆ ಹಂಚುವುದು', 'ಲಿಂಕ್ ಗುಂಪು ಸೇರುವುದು'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Legitimate employers never ask job applicants to pay deposits to unlock daily tasks or salaries.',
      kn: 'ನಿಜವಾದ ಉದ್ಯೋಗದಾತರು ಸಂಬಳ ಪಡೆಯಲು ಮುಂಚಿತವಾಗಿ ಠೇವಣಿ ಕೇಳುವುದಿಲ್ಲ.',
    },
  },
  {
    id: 9,
    topic: { en: 'Shortened Links', kn: 'ಚಿಕ್ಕ ಲಿಂಕ್‌ಗಳು' },
    question: {
      en: 'Why do shortened links (like bit.ly/...) require extra caution in unknown messages?',
      kn: 'ಅಪರಿಚಿತ ಸಂದೇಶಗಳಲ್ಲಿ ಬರುವ ಚಿಕ್ಕದಾಗಿಸಿದ ಲಿಂಕ್‌ಗಳ (ಉದಾ: bit.ly/...) ಬಗ್ಗೆ ಏಕೆ ಹೆಚ್ಚಿನ ಎಚ್ಚರಿಕೆ ಬೇಕು?',
    },
    options: {
      en: ['They hide the real website you will be taken to', 'They are always official government portals', 'They make the phone screen dim', 'They only work on computers'],
      kn: ['ಅವು ನಿಮ್ಮನ್ನು ಕರೆದೊಯ್ಯುವ ನಿಜವಾದ ವೆಬ್‌ಸೈಟ್ ಹೆಸರನ್ನು ಮರೆಮಾಡುತ್ತವೆ', 'ಅವು ಯಾವಾಗಲೂ ಸರ್ಕಾರಿ ತಾಣಗಳಾಗಿರುತ್ತವೆ', 'ಫೋನ್ ಪರದೆ ಮಂಕಾಗುತ್ತದೆ', 'ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ ಮಾತ್ರ ತೆರೆಯುತ್ತವೆ'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Shortened URLs disguise their true destination, so scammers use them frequently in phishing messages.',
      kn: 'ಚಿಕ್ಕ ಲಿಂಕ್‌ಗಳು ನಿಜವಾದ ವಿಳಾಸವನ್ನು ಮರೆಮಾಡುವುದರಿಂದ ವಂಚಕರು ಅವುಗಳನ್ನು ಹೆಚ್ಚು ಬಳಸುತ್ತಾರೆ.',
    },
  },
  {
    id: 10,
    topic: { en: 'WhatsApp Safety', kn: 'WhatsApp ಸುರಕ್ಷತೆ' },
    question: {
      en: 'Which setting adds an extra PIN layer so others cannot take over your WhatsApp account?',
      kn: 'ನಿಮ್ಮ WhatsApp ಖಾತೆಯನ್ನು ಬೇರೆಯವರು ಬಳಸದಂತೆ ತಡೆಯಲು ಯಾವ ಸೆಟ್ಟಿಂಗ್ ಸಹಾಯ ಮಾಡುತ್ತದೆ?',
    },
    options: {
      en: ['Wallpaper theme', 'Two-step verification', 'Chat wallpaper backup', 'Typing sound'],
      kn: ['ವಾಲ್‌ಪೇಪರ್ ಥೀಮ್', 'Two-step verification (ಎರಡು ಹಂತದ ಪರಿಶೀಲನೆ)', 'ಚಾಟ್ ಬ್ಯಾಕಪ್', 'ಟೈಪಿಂಗ್ ಶಬ್ದ'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Enabling Two-step verification requires your private PIN whenever your number is registered on a new device.',
      kn: 'Two-step verification ಆನ್ ಮಾಡಿದರೆ, ಹೊಸ ಫೋನ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಸಂಖ್ಯೆ ನೋಂದಾಯಿಸಲು ನಿಮ್ಮ ಖಾಸಗಿ PIN ಬೇಕಾಗುತ್ತದೆ.',
    },
  },
  {
    id: 11,
    topic: { en: 'Prize Scams', kn: 'ಬಹುಮಾನ ವಂಚನೆ' },
    question: {
      en: 'You receive a message saying you won a brand-new car in a contest you never joined, and must pay a ₹2,500 tax. It is likely:',
      kn: 'ನೀವು ಭಾಗವಹಿಸದ ಸ್ಪರ್ಧೆಯಲ್ಲಿ ಕಾರು ಗೆದ್ದಿದ್ದೀರಿ, ₹2,500 ತೆರಿಗೆ ಕಟ್ಟಿ ಎಂಬ ಸಂದೇಶ ಬಂದರೆ ಅದು:',
    },
    options: {
      en: ['A lucky surprise', 'A fake prize scam', 'A bank festival bonus', 'A courier discount'],
      kn: ['ಒಂದು ಅದೃಷ್ಟದ ಉಡುಗೊರೆ', 'ನಕಲಿ ಬಹುಮಾನದ ವಂಚನೆ', 'ಬ್ಯಾಂಕ್ ಹಬ್ಬದ ಬೋನಸ್', 'ಕೊರಿಯರ್ ರಿಯಾಯಿತಿ'],
    },
    correctIndex: 1,
    explanation: {
      en: 'If you never entered a contest and are asked to pay a fee to claim a prize, it is a scam.',
      kn: 'ನೀವು ಭಾಗವಹಿಸದ ಸ್ಪರ್ಧೆಗೆ ಶುಲ್ಕ ಕೇಳಿ ಬಹುಮಾನ ನೀಡುವುದಾಗಿ ಹೇಳಿದರೆ ಅದು ಖಂಡಿತ ವಂಚನೆ.',
    },
  },
  {
    id: 12,
    topic: { en: 'Official Reporting', kn: 'ಅಧಿಕೃತ ದೂರು' },
    question: {
      en: 'What is India’s official government portal to report cybercrime complaints online?',
      kn: 'ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಸೈಬರ್ ಅಪರಾಧ ದೂರು ದಾಖಲಿಸಲು ಭಾರತದ ಅಧಿಕೃತ ಸರ್ಕಾರಿ ವೆಬ್‌ಸೈಟ್ ಯಾವುದು?',
    },
    options: {
      en: ['cybercrime.gov.in', 'free-cyber-help.xyz', 'quick-bank-refund.click', 'helpdesk-123.top'],
      kn: ['cybercrime.gov.in', 'free-cyber-help.xyz', 'quick-bank-refund.click', 'helpdesk-123.top'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Always look for the official .gov.in portal: cybercrime.gov.in.',
      kn: 'ಯಾವಾಗಲೂ ಅಧಿಕೃತ .gov.in ತಾಣವಾದ cybercrime.gov.in ಅನ್ನೇ ಬಳಸಿ.',
    },
  },
  {
    id: 13,
    topic: { en: 'APK Files', kn: 'APK ಫೈಲ್‌ಗಳು' },
    question: {
      en: 'A stranger sends a file named "ElectricityBillUpdate.apk" on WhatsApp. What should you do?',
      kn: 'ಅಪರಿಚಿತರು WhatsApp ನಲ್ಲಿ "ElectricityBillUpdate.apk" ಎಂಬ ಫೈಲ್ ಕಳುಹಿಸಿದರೆ ಏನು ಮಾಡಬೇಕು?',
    },
    options: {
      en: ['Install it to check the bill', 'Do not open or install it; delete it immediately', 'Forward to family first', 'Save it in Downloads'],
      kn: ['ಬಿಲ್ ನೋಡಲು ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡುವುದು', 'ತೆರೆಯಬೇಡಿ ಅಥವಾ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ; ತಕ್ಷಣ ಅಳಿಸಿ', 'ಮೊದಲು ಕುಟುಂಬಸ್ಥರಿಗೆ ಕಳುಹಿಸಿ', 'ಡೌನ್‌ಲೋಡ್ಸ್‌ನಲ್ಲಿ ಉಳಿಸಿ'],
    },
    correctIndex: 1,
    explanation: {
      en: 'APK files received in messages can secretly install harmful software on Android phones.',
      kn: 'ಸಂದೇಶದಲ್ಲಿ ಬರುವ APK ಫೈಲ್‌ಗಳು ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ ಅಪಾಯಕಾರಿ ಸಾಫ್ಟ್‌ವೇರ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬಹುದು.',
    },
  },
  {
    id: 14,
    topic: { en: 'Customer Care', kn: 'ಕಸ್ಟಮರ್ ಕೇರ್' },
    question: {
      en: 'Where is the safest place to find your bank’s customer care number?',
      kn: 'ನಿಮ್ಮ ಬ್ಯಾಂಕ್‌ನ ಕಸ್ಟಮರ್ ಕೇರ್ ಸಂಖ್ಯೆ ಪಡೆಯಲು ಅತ್ಯಂತ ಸುರಕ್ಷಿತ ಸ್ಥಳ ಯಾವುದು?',
    },
    options: {
      en: ['A random social media comment', 'The back of your bank card, passbook, or official bank app', 'An unknown SMS', 'A forwarded WhatsApp message'],
      kn: ['ಸಾಮಾಜಿಕ ಜಾಲತಾಣದ ಕಮೆಂಟ್', 'ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಕಾರ್ಡ್ ಹಿಂದೆ, ಪಾಸ್‌ಬುಕ್ ಅಥವಾ ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಆ್ಯಪ್', 'ಅಪರಿಚಿತ SMS', 'ಫಾರ್ವರ್ಡ್ WhatsApp ಸಂದೇಶ'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Scammers place fake helpline numbers online. Always rely on your printed card, passbook, or official app.',
      kn: 'ವಂಚಕರು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ನಕಲಿ ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆ ಹಾಕುತ್ತಾರೆ. ಯಾವಾಗಲೂ ಕಾರ್ಡ್, ಪಾಸ್‌ಬುಕ್ ಅಥವಾ ಅಧಿಕೃತ ಆ್ಯಪ್ ನಂಬಿ.',
    },
  },
  {
    id: 15,
    topic: { en: 'PIN Hygiene', kn: 'PIN ಸುರಕ್ಷತೆ' },
    question: {
      en: 'Which of these is the safest habit for your UPI and ATM PINs?',
      kn: 'ನಿಮ್ಮ UPI ಮತ್ತು ATM PIN ಗಾಗಿ ಈ ಕೆಳಗಿನವುಗಳಲ್ಲಿ ಯಾವುದು ಅತ್ಯಂತ ಸುರಕ್ಷಿತ ಅಭ್ಯಾಸ?',
    },
    options: {
      en: ['Use your birth year so it is easy', 'Use the same PIN as 1234', 'Use a unique PIN not tied to dates and never write it on the card', 'Save it as a photo on WhatsApp'],
      kn: ['ಸುಲಭಕ್ಕೆ ಹುಟ್ಟಿದ ವರ್ಷ ಇಡುವುದು', '1234 ರೀತಿಯ ಸುಲಭ ಸಂಖ್ಯೆ ಇಡುವುದು', 'ದಿನಾಂಕವಲ್ಲದ ವಿಶಿಷ್ಟ PIN ಬಳಸಿ, ಕಾರ್ಡ್ ಮೇಲೆ ಬರೆಯಬೇಡಿ', 'WhatsApp ನಲ್ಲಿ ಫೋಟೋ ಆಗಿ ಉಳಿಸುವುದು'],
    },
    correctIndex: 2,
    explanation: {
      en: 'Unique PINs that cannot be guessed from personal dates or simple patterns keep your account much safer.',
      kn: 'ಸುಲಭವಾಗಿ ಊಹಿಸಲಾಗದ ವಿಶಿಷ್ಟ PIN ಬಳಸಿದರೆ ನಿಮ್ಮ ಖಾತೆ ಹೆಚ್ಚು ಸುರಕ್ಷಿತವಾಗಿರುತ್ತದೆ.',
    },
  },
  {
    id: 16,
    topic: { en: 'Link Inspection', kn: 'ಲಿಂಕ್ ಪರಿಶೀಲನೆ' },
    question: {
      en: 'If a link shows "https://safe-bank.com@fake-site.xyz", which part is the real destination?',
      kn: '"https://safe-bank.com@fake-site.xyz" ಎಂಬ ಲಿಂಕ್‌ನಲ್ಲಿ ನಿಜವಾದ ವೆಬ್‌ಸೈಟ್ ಯಾವುದು?',
    },
    options: {
      en: ['safe-bank.com', 'fake-site.xyz', 'Both are the same', 'Neither opens a website'],
      kn: ['safe-bank.com', 'fake-site.xyz', 'ಎರಡೂ ಒಂದೇ', 'ಯಾವುದೂ ತೆರೆಯುವುದಿಲ್ಲ'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Everything before the "@" symbol is ignored as a misleading trick; the browser goes to the domain after "@".',
      kn: '"@" ಚಿಹ್ನೆಯ ಮೊದಲು ಇರುವ ಹೆಸರು ಮೋಸಗೊಳಿಸಲು ಮಾತ್ರ; ನಿಜವಾದ ವೆಬ್‌ಸೈಟ್ "@" ನಂತರ ಇರುವುದಾಗಿರುತ್ತದೆ.',
    },
  },
  {
    id: 17,
    topic: { en: 'Electricity Bill Scam', kn: 'ವಿದ್ಯುತ್ ಬಿಲ್ ವಂಚನೆ' },
    question: {
      en: 'You get an SMS saying power will be cut at 9:30 PM unless you pay ₹10 to a mobile number. What should you do?',
      kn: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆಗೆ ₹10 ಕಟ್ಟದಿದ್ದರೆ ರಾತ್ರಿ 9:30ಕ್ಕೆ ಕರೆಂಟ್ ಕಟ್ ಆಗುತ್ತದೆ ಎಂಬ SMS ಬಂದರೆ ಏನು ಮಾಡಬೇಕು?',
    },
    options: {
      en: ['Pay ₹10 quickly since it is small', 'Check your real bill inside the official electricity board app or call their office', 'Call the unknown number back', 'Share your card photo'],
      kn: ['ಸಣ್ಣ ಮೊತ್ತ ಎಂದು ಬೇಗ ₹10 ಕಟ್ಟುವುದು', 'ಅಧಿಕೃತ ವಿದ್ಯುತ್ ಮಂಡಳಿ ಆ್ಯಪ್ ಅಥವಾ ಕಚೇರಿಯಲ್ಲಿ ನಿಜವಾದ ಬಿಲ್ ಪರಿಶೀಲಿಸುವುದು', 'ಅಪರಿಚಿತ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡುವುದು', 'ಕಾರ್ಡ್ ಫೋಟೋ ಕಳುಹಿಸುವುದು'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Small ₹10 links are designed to hook you into revealing details or installing malware. Always check your official utility account.',
      kn: '₹10 ಲಿಂಕ್‌ಗಳು ನಿಮ್ಮನ್ನು ಮೋಸಗೊಳಿಸುವ ಬಲೆಯಾಗಿರುತ್ತವೆ. ಯಾವಾಗಲೂ ಅಧಿಕೃತ ವಿದ್ಯುತ್ ಮಂಡಳಿ ಆ್ಯಪ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
    },
  },
  {
    id: 18,
    topic: { en: 'Safe Link Checker', kn: 'ಸುರಕ್ಷಿತ ಲಿಂಕ್ ಪರೀಕ್ಷಕ' },
    question: {
      en: 'If a tool says "No obvious warning signs" about a link, does that mean it is 100% guaranteed safe?',
      kn: 'ಒಂದು ಲಿಂಕ್‌ಗೆ "ಸ್ಪಷ್ಟ ಎಚ್ಚರಿಕೆಯ ಚಿಹ್ನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ" ಎಂದರೆ ಅದು 100% ಸುರಕ್ಷಿತ ಎಂದು ಖಚಿತವೇ?',
    },
    options: {
      en: ['Yes, always safe to enter passwords', 'No—no tool can guarantee 100% safety, so still verify the sender', 'Only on Sundays', 'Yes, if it is short'],
      kn: ['ಹೌದು, ಪಾಸ್‌ವರ್ಡ್ ಹಾಕಬಹುದು', 'ಇಲ್ಲ—ಯಾವ ಸಾಧನವೂ 100% ಭರವಸೆ ನೀಡುವುದಿಲ್ಲ; ಕಳುಹಿಸಿದವರನ್ನು ಪರಿಶೀಲಿಸಿ', 'ಭಾನುವಾರ ಮಾತ್ರ', 'ಚಿಕ್ಕದಾಗಿದ್ದರೆ ಹೌದು'],
    },
    correctIndex: 1,
    explanation: {
      en: 'No automated check can guarantee total safety. Always confirm unexpected links with the official organization.',
      kn: 'ಯಾವುದೇ ಸ್ವಯಂಚಾಲಿತ ಪರೀಕ್ಷೆಯೂ ಸಂಪೂರ್ಣ ಭರವಸೆ ನೀಡಲಾರದು. ಅಪರಿಚಿತ ಲಿಂಕ್‌ಗಳನ್ನು ಅಧಿಕೃತ ಸಂಸ್ಥೆಯಲ್ಲಿ ಖಚಿತಪಡಿಸಿ.',
    },
  },
  {
    id: 19,
    topic: { en: 'Emergency Action', kn: 'ತುರ್ತು ಕ್ರಮ' },
    question: {
      en: 'If money is stolen through an online scam, what is the most helpful first step?',
      kn: 'ಆನ್‌ಲೈನ್ ವಂಚನೆಯಿಂದ ಹಣ ಕಳೆದುಹೋದರೆ ಮೊದಲ ಮತ್ತು ಅತ್ಯಂತ ಮುಖ್ಯ ಹೆಜ್ಜೆ ಯಾವುದು?',
    },
    options: {
      en: ['Wait a week to see if it returns', 'Act immediately: call your bank to freeze/block and dial 1930', 'Post your bank account number on social media', 'Reply to the scammer begging for money'],
      kn: ['ಒಂದು ವಾರ ಕಾಯುವುದು', 'ತಕ್ಷಣ ಕ್ರಮ ಕೈಗೊಳ್ಳಿ: ಬ್ಯಾಂಕ್‌ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು 1930 ಗೆ ಡಯಲ್ ಮಾಡಿ', 'ಸಾಮಾಜಿಕ ಜಾಲತಾಣದಲ್ಲಿ ಖಾತೆ ಸಂಖ್ಯೆ ಹಾಕುವುದು', 'ವಂಚಕನಿಗೆ ಹಣ ವಾಪಸ್ ಕೇಳುವುದು'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Speed matters most after financial fraud. Reporting within the first few hours gives banks the best chance to block the transfer.',
      kn: 'ಆರ್ಥಿಕ ವಂಚನೆಯಾದ ತಕ್ಷಣದ ಗಂಟೆಗಳು ಬಹಳ ಮುಖ್ಯ. ಬೇಗನೆ ಬ್ಯಾಂಕ್‌ಗೆ ಮತ್ತು 1930 ಗೆ ವರದಿ ಮಾಡುವುದರಿಂದ ಹಣ ತಡೆಯುವ ಅವಕಾಶ ಹೆಚ್ಚುತ್ತದೆ.',
    },
  },
  {
    id: 20,
    topic: { en: 'Calm Habits', kn: 'ಶಾಂತ ಅಭ್ಯಾಸಗಳು' },
    question: {
      en: 'What is the single best mindset when an unexpected message demands urgent action?',
      kn: 'ಅನಿರೀಕ್ಷಿತ ಸಂದೇಶವೊಂದು ತುರ್ತು ಕ್ರಮಕ್ಕೆ ಒತ್ತಾಯಿಸಿದಾಗ ಅತ್ಯುತ್ತಮ ಮನೋಭಾವ ಯಾವುದು?',
    },
    options: {
      en: ['Panic and act immediately', 'Pause, breathe calmly, do not click, and verify independently', 'Keep it secret from family', 'Send a small test payment'],
      kn: ['ಗಾಬರಿಯಾಗಿ ತಕ್ಷಣ ಕ್ರಮ ಕೈಗೊಳ್ಳುವುದು', 'ನಿಲ್ಲಿ, ಶಾಂತವಾಗಿರಿ, ಲಿಂಕ್ ಒತ್ತಬೇಡಿ ಮತ್ತು ಪ್ರತ್ಯೇಕವಾಗಿ ಪರಿಶೀಲಿಸಿ', 'ಕುಟುಂಬಸ್ಥರಿಂದ ರಹಸ್ಯವಾಗಿಡಿ', 'ಸಣ್ಣ ಪರೀಕ್ಷಾ ಪಾವತಿ ಮಾಡಿ'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Scammers depend on fear and secrecy. Taking a calm pause and checking with family or official channels protects you every time.',
      kn: 'ವಂಚಕರು ಭಯ ಮತ್ತು ರಹಸ್ಯವನ್ನು ನಂಬುತ್ತಾರೆ. ಶಾಂತವಾಗಿ ನಿಂತು ಕುಟುಂಬಸ್ಥರೊಂದಿಗೆ ಅಥವಾ ಅಧಿಕೃತ ಮೂಲದಲ್ಲಿ ಪರಿಶೀಲಿಸುವುದೇ ನಿಜವಾದ ರಕ್ಷಣೆ.',
    },
  },
];
