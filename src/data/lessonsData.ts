import type { SafetyLesson } from '../types';

export const SAFETY_LESSONS: SafetyLesson[] = [
  {
    id: 'lesson-otp-pin',
    number: '01',
    title: {
      en: 'Protecting Your OTP, PIN & Passwords',
      kn: 'ನಿಮ್ಮ OTP, PIN ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್‌ಗಳನ್ನು ರಕ್ಷಿಸುವುದು',
    },
    duration: { en: '3 min read', kn: '3 ನಿಮಿಷಗಳ ಓದು' },
    summary: {
      en: 'Think of your OTP and PIN like the physical key to your house. You only unlock the door yourself—never hand it to a stranger on the phone.',
      kn: 'ನಿಮ್ಮ OTP ಮತ್ತು PIN ಅನ್ನು ನಿಮ್ಮ ಮನೆಯ ಕೀಲಿಯಂತೆ ಭಾವಿಸಿ. ಅದನ್ನು ನೀವು ಮಾತ್ರ ಬಳಸಬೇಕು; ಫೋನ್‌ನಲ್ಲಿ ಅಪರಿಚಿತರಿಗೆ ಎಂದಿಗೂ ನೀಡಬೇಡಿ.',
    },
    keyTakeaway: {
      en: 'If someone asks for an OTP or PIN to help you, stop immediately—it is almost always a scam.',
      kn: 'ಸಹಾಯ ಮಾಡಲು ಯಾರಾದರೂ OTP ಅಥವಾ PIN ಕೇಳಿದರೆ ತಕ್ಷಣ ನಿಲ್ಲಿಸಿ—ಅದು ಬಹುತೇಕ ವಂಚನೆಯಾಗಿರುತ್ತದೆ.',
    },
    steps: [
      {
        id: 'l1-s1',
        label: { en: 'Keep every SMS code strictly private', kn: 'ಪ್ರತಿ SMS ಕೋಡ್ ಅನ್ನು ಖಾಸಗಿಯಾಗಿಡಿ' },
        detail: {
          en: 'Read the full SMS carefully before using any code so you know what action it approves.',
          kn: 'ಯಾವುದೇ ಕೋಡ್ ಬಳಸುವ ಮೊದಲು SMS ಅನ್ನು ಪೂರ್ತಿಯಾಗಿ ಓದಿ, ಅದು ಯಾವ ಕೆಲಸಕ್ಕೆ ಎಂದು ತಿಳಿಯಿರಿ.',
        },
      },
      {
        id: 'l1-s2',
        label: { en: 'Never read codes aloud during a call', kn: 'ಕರೆ ಸಮಯದಲ್ಲಿ ಕೋಡ್‌ಗಳನ್ನು ಜೋರಾಗಿ ಹೇಳಬೇಡಿ' },
        detail: {
          en: 'Even if the caller sounds polite or knows your name, hang up if they ask for an OTP.',
          kn: 'ಕರೆ ಮಾಡುವವರು ವಿನಯದಿಂದ ಮಾತನಾಡಿದರೂ ಅಥವಾ ನಿಮ್ಮ ಹೆಸರು ತಿಳಿದಿದ್ದರೂ OTP ಕೇಳಿದರೆ ಕರೆ ಕಟ್ ಮಾಡಿ.',
        },
      },
      {
        id: 'l1-s3',
        label: { en: 'Never save PINs in phone notes or chats', kn: 'PIN ಸಂಖ್ಯೆಗಳನ್ನು ನೋಟ್ಸ್ ಅಥವಾ ಚಾಟ್‌ನಲ್ಲಿ ಉಳಿಸಬೇಡಿ' },
        detail: {
          en: 'Avoid sending passwords or card photos to yourself or family over WhatsApp.',
          kn: 'WhatsApp ನಲ್ಲಿ ನಿಮಗೇ ಅಥವಾ ಕುಟುಂಬಸ್ಥರಿಗೆ ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ ಕಾರ್ಡ್ ಫೋಟೋ ಕಳುಹಿಸಬೇಡಿ.',
        },
      },
      {
        id: 'l1-s4',
        label: { en: 'Ask a trusted relative when unsure', kn: 'ಅನುಮಾನ ಬಂದಾಗ ವಿಶ್ವಾಸಾರ್ಹ ಕುಟುಂಬಸ್ಥರನ್ನು ಕೇಳಿ' },
        detail: {
          en: 'Taking five calm minutes to check with family prevents almost all urgent scams.',
          kn: 'ಐದು ನಿಮಿಷ ಶಾಂತವಾಗಿ ಕುಟುಂಬಸ್ಥರೊಂದಿಗೆ ಚರ್ಚಿಸಿದರೆ ಬಹುತೇಕ ತುರ್ತು ವಂಚನೆಗಳನ್ನು ತಡೆಯಬಹುದು.',
        },
      },
    ],
  },
  {
    id: 'lesson-pause-check',
    number: '02',
    title: {
      en: 'Pause & Check Suspicious Messages',
      kn: 'ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶಗಳನ್ನು ನಿಧಾನಿಸಿ ಪರಿಶೀಲಿಸಿ',
    },
    duration: { en: '3 min read', kn: '3 ನಿಮಿಷಗಳ ಓದು' },
    summary: {
      en: 'Scammers rely on rush and fear. Learning a simple 3-second pause routine helps you spot warning signs before tapping any link.',
      kn: 'ವಂಚಕರು ಭಯ ಮತ್ತು ಅವಸರವನ್ನು ಬಳಸುತ್ತಾರೆ. ಯಾವುದೇ ಲಿಂಕ್ ಒತ್ತುವ ಮೊದಲು 3 ಸೆಕೆಂಡ್ ನಿಂತು ಪರಿಶೀಲಿಸುವ ಅಭ್ಯಾಸ ಬೆಳೆಸಿಕೊಳ್ಳಿ.',
    },
    keyTakeaway: {
      en: 'Urgency is the number one trick—calmly checking through an official app keeps you in control.',
      kn: 'ತುರ್ತು ಎಂಬ ಭಯವೇ ವಂಚಕರ ಮೊದಲ ತಂತ್ರ. ಶಾಂತವಾಗಿ ಅಧಿಕೃತ ಆ್ಯಪ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸುವುದು ಸುರಕ್ಷಿತ.',
    },
    steps: [
      {
        id: 'l2-s1',
        label: { en: 'Look closely at who sent the message', kn: 'ಸಂದೇಶ ಕಳುಹಿಸಿದವರನ್ನು ಸರಿಯಾಗಿ ಗಮನಿಸಿ' },
        detail: {
          en: 'Banks do not send account block threats from ordinary 10-digit mobile numbers.',
          kn: 'ಬ್ಯಾಂಕುಗಳು ಸಾಮಾನ್ಯ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯಿಂದ ಖಾತೆ ಬಂದ್ ಸಂದೇಶ ಕಳುಹಿಸುವುದಿಲ್ಲ.',
        },
      },
      {
        id: 'l2-s2',
        label: { en: 'Inspect the link text before tapping', kn: 'ಒತ್ತುವ ಮೊದಲು ಲಿಂಕ್ ಪಠ್ಯವನ್ನು ಗಮನಿಸಿ' },
        detail: {
          en: 'You can copy and paste any confusing link into CyberShield’s Safe Link Checker without opening it.',
          kn: 'ಯಾವುದೇ ಲಿಂಕ್ ತೆರೆಯದೆ, ಅದನ್ನು ಸೈಬರ್‌ಶೀಲ್ಡ್‌ನ ಸುರಕ್ಷಿತ ಲಿಂಕ್ ಪರೀಕ್ಷಕದಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
        },
      },
      {
        id: 'l2-s3',
        label: { en: 'Notice spelling mistakes or sudden fear words', kn: 'ಕಾಗುಣಿತ ದೋಷ ಮತ್ತು ಭಯ ಹುಟ್ಟಿಸುವ ಪದಗಳನ್ನು ಗುರುತಿಸಿ' },
        detail: {
          en: 'Phrases like "BLOCKED TONIGHT" or "ARREST WARRANT" are meant to stop you from thinking calmly.',
          kn: '"ಇಂದೇ ಬಂದ್" ಅಥವಾ "ಅರೆಸ್ಟ್ ವಾರೆಂಟ್" ಎಂಬ ಪದಗಳು ನಿಮ್ಮನ್ನು ಭಯಪಡಿಸಲು ಬಳಸಲಾಗುತ್ತದೆ.',
        },
      },
      {
        id: 'l2-s4',
        label: { en: 'Verify directly on the official app or helpline', kn: 'ಅಧಿಕೃತ ಆ್ಯಪ್ ಅಥವಾ ಸಹಾಯವಾಣಿಯಲ್ಲಿ ನೇರವಾಗಿ ಖಚಿತಪಡಿಸಿ' },
        detail: {
          en: 'Close the SMS and open the real bank, courier, or electricity app from your home screen.',
          kn: 'SMS ಮುಚ್ಚಿ, ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿರುವ ನಿಜವಾದ ಬ್ಯಾಂಕ್ ಅಥವಾ ಬಿಲ್ ಆ್ಯಪ್ ತೆರೆದು ನೋಡಿ.',
        },
      },
    ],
  },
  {
    id: 'lesson-upi-safety',
    number: '03',
    title: {
      en: 'Safer UPI & Digital Payments',
      kn: 'ಸುರಕ್ಷಿತ UPI ಮತ್ತು ಡಿಜಿಟಲ್ ಪಾವತಿಗಳು',
    },
    duration: { en: '4 min read', kn: '4 ನಿಮಿಷಗಳ ಓದು' },
    summary: {
      en: 'Digital payments are fast and convenient when used calmly. Follow these four habits every time you pay a shop, relative, or online seller.',
      kn: 'ಶಾಂತವಾಗಿ ಬಳಸಿದರೆ ಡಿಜಿಟಲ್ ಪಾವತಿ ಸುಲಭ ಮತ್ತು ಸುರಕ್ಷಿತ. ಪ್ರತಿ ಬಾರಿ ಪಾವತಿಸುವಾಗ ಈ ನಾಲ್ಕು ಅಭ್ಯಾಸಗಳನ್ನು ಪಾಲಿಸಿ.',
    },
    keyTakeaway: {
      en: 'PIN = Money leaves your account. No PIN = Money enters your account.',
      kn: 'PIN ಹಾಕಿದರೆ = ಹಣ ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಹೋಗುತ್ತದೆ. PIN ಇಲ್ಲದೆ = ಹಣ ನಿಮ್ಮ ಖಾತೆಗೆ ಬರುತ್ತದೆ.',
    },
    steps: [
      {
        id: 'l3-s1',
        label: { en: 'Check the receiver’s name before paying', kn: 'ಪಾವತಿಸುವ ಮೊದಲು ಸ್ವೀಕರಿಸುವವರ ಹೆಸರನ್ನು ಓದಿ' },
        detail: {
          en: 'Confirm the displayed banking name matches the shop or person right in front of you.',
          kn: 'ಪರದೆಯ ಮೇಲೆ ಕಾಣುವ ಬ್ಯಾಂಕ್ ಹೆಸರು ನೀವು ಹಣ ಕಳುಹಿಸಬೇಕಾದ ವ್ಯಕ್ತಿ ಅಥವಾ ಅಂಗಡಿಯದೇ ಎಂದು ಖಚಿತಪಡಿಸಿ.',
        },
      },
      {
        id: 'l3-s2',
        label: { en: 'Verify the exact amount twice', kn: 'ಹಣದ ಮೊತ್ತವನ್ನು ಎರಡು ಬಾರಿ ಪರಿಶೀಲಿಸಿ' },
        detail: {
          en: 'Watch out for extra zeroes before entering your UPI PIN.',
          kn: 'UPI PIN ಹಾಕುವ ಮೊದಲು ಹೆಚ್ಚುವರಿ ಸೊನ್ನೆಗಳಿವೆಯೇ ಎಂದು ಎಚ್ಚರಿಕೆಯಿಂದ ನೋಡಿ.',
        },
      },
      {
        id: 'l3-s3',
        label: { en: 'Keep your UPI PIN different from your screen lock', kn: 'UPI PIN ಮತ್ತು ಸ್ಕ್ರೀನ್ ಲಾಕ್ ಬೇರೆ ಬೇರೆಯಾಗಿಡಿ' },
        detail: {
          en: 'Shield the screen with your hand when typing your PIN in a crowded place.',
          kn: 'ಜನಸಂದಣಿ ಇರುವ ಜಾಗದಲ್ಲಿ PIN ಟೈಪ್ ಮಾಡುವಾಗ ಪರದೆಯನ್ನು ಕೈಯಿಂದ ಮರೆಮಾಚಿ.',
        },
      },
      {
        id: 'l3-s4',
        label: { en: 'Set a comfortable daily payment limit', kn: 'ಸೂಕ್ತವಾದ ದೈನಂದಿನ ಪಾವತಿ ಮಿತಿಯನ್ನು ಇಟ್ಟುಕೊಳ್ಳಿ' },
        detail: {
          en: 'A lower daily limit in your bank app protects your larger savings if something goes wrong.',
          kn: 'ಬ್ಯಾಂಕ್ ಆ್ಯಪ್‌ನಲ್ಲಿ ಕಡಿಮೆ ದೈನಂದಿನ ಮಿತಿ ಇಟ್ಟರೆ, ದೊಡ್ಡ ಉಳಿತಾಯ ಸುರಕ್ಷಿತವಾಗಿರುತ್ತದೆ.',
        },
      },
    ],
  },
  {
    id: 'lesson-phone-locks',
    number: '04',
    title: {
      en: 'Locking Your Phone & Important Apps',
      kn: 'ನಿಮ್ಮ ಫೋನ್ ಮತ್ತು ಮುಖ್ಯ ಆ್ಯಪ್‌ಗಳಿಗೆ ಲಾಕ್ ಹಾಕುವುದು',
    },
    duration: { en: '3 min read', kn: '3 ನಿಮಿಷಗಳ ಓದು' },
    summary: {
      en: 'A few simple settings make it much harder for anyone else to misuse your phone, WhatsApp, or bank accounts.',
      kn: 'ಕೆಲವು ಸುಲಭ ಸೆಟ್ಟಿಂಗ್‌ಗಳು ನಿಮ್ಮ ಫೋನ್, WhatsApp ಮತ್ತು ಬ್ಯಾಂಕ್ ಖಾತೆಗಳ ದುರುಪಯೋಗವನ್ನು ತಡೆಯುತ್ತವೆ.',
    },
    keyTakeaway: {
      en: 'Two-step verification on WhatsApp stops strangers from taking over your account on another phone.',
      kn: 'WhatsApp ನಲ್ಲಿ Two-step verification ಆನ್ ಮಾಡಿದರೆ ಅಪರಿಚಿತರು ನಿಮ್ಮ ಖಾತೆಯನ್ನು ಬಳಸಲು ಸಾಧ್ಯವಿಲ್ಲ.',
    },
    steps: [
      {
        id: 'l4-s1',
        label: { en: 'Turn on screen lock with auto-lock in 1 minute', kn: '1 ನಿಮಿಷದಲ್ಲಿ ಆಟೋ-ಲಾಕ್ ಆಗುವ ಸ್ಕ್ರೀನ್ ಲಾಕ್ ಇಡಿ' },
        detail: {
          en: 'Choose a 6-digit PIN or fingerprint lock that is not your birth year or 123456.',
          kn: 'ಹುಟ್ಟಿದ ವರ್ಷ ಅಥವಾ 123456 ಅಲ್ಲದ 6 ಅಂಕಿಯ PIN ಅಥವಾ ಫಿಂಗರ್‌ಪ್ರಿಂಟ್ ಲಾಕ್ ಬಳಸಿ.',
        },
      },
      {
        id: 'l4-s2',
        label: { en: 'Enable WhatsApp Two-Step Verification', kn: 'WhatsApp Two-Step Verification ಆನ್ ಮಾಡಿ' },
        detail: {
          en: 'Open WhatsApp Settings → Account → Two-step verification to add an extra safety lock.',
          kn: 'WhatsApp Settings → Account → Two-step verification ತೆರೆದು ಹೆಚ್ಚುವರಿ ಭದ್ರತೆ ಸೇರಿಸಿ.',
        },
      },
      {
        id: 'l4-s3',
        label: { en: 'Install apps only from official app stores', kn: 'ಅಧಿಕೃತ ಆ್ಯಪ್ ಸ್ಟೋರ್‌ನಿಂದ ಮಾತ್ರ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ' },
        detail: {
          en: 'Never tap APK files sent inside messages or WhatsApp groups.',
          kn: 'ಸಂದೇಶಗಳಲ್ಲಿ ಅಥವಾ WhatsApp ಗುಂಪುಗಳಲ್ಲಿ ಬರುವ APK ಫೈಲ್‌ಗಳನ್ನು ಎಂದಿಗೂ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ.',
        },
      },
      {
        id: 'l4-s4',
        label: { en: 'Keep phone software updates turned on', kn: 'ಫೋನ್ ಸಾಫ್ಟ್‌ವೇರ್ ಅಪ್‌ಡೇಟ್‌ಗಳನ್ನು ಚಾಲನೆಯಲ್ಲಿಡಿ' },
        detail: {
          en: 'Updates close known safety gaps automatically and keep your phone reliable.',
          kn: 'ಅಪ್‌ಡೇಟ್‌ಗಳು ನಿಮ್ಮ ಫೋನಿನ ಭದ್ರತೆಯನ್ನು ಬಲಪಡಿಸುತ್ತವೆ.',
        },
      },
    ],
  },
  {
    id: 'lesson-daily-habits',
    number: '05',
    title: {
      en: 'Everyday Safe Habits for First-Time Users',
      kn: 'ಮೊದಲ ಬಾರಿ ಸ್ಮಾರ್ಟ್‌ಫೋನ್ ಬಳಸುವವರಿಗೆ ಸುರಕ್ಷಿತ ಅಭ್ಯಾಸಗಳು',
    },
    duration: { en: '3 min read', kn: '3 ನಿಮಿಷಗಳ ಓದು' },
    summary: {
      en: 'Smartphones are wonderful for staying close to family. These calm everyday habits keep calls, photos, and searches safe.',
      kn: 'ಕುಟುಂಬದೊಂದಿಗೆ ಸಂಪರ್ಕದಲ್ಲಿರಲು ಸ್ಮಾರ್ಟ್‌ಫೋನ್ ಬಹಳ ಉಪಯುಕ್ತ. ಈ ಸರಳ ಅಭ್ಯಾಸಗಳು ನಿಮ್ಮನ್ನು ದಿನನಿತ್ಯ ಸುರಕ್ಷಿತವಾಗಿಡುತ್ತವೆ.',
    },
    keyTakeaway: {
      en: 'Good customer care numbers come from official websites or printed cards—never random search results or SMS texts.',
      kn: 'ನಿಜವಾದ ಕಸ್ಟಮರ್ ಕೇರ್ ಸಂಖ್ಯೆಗಳನ್ನು ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ಅಥವಾ ಕಾರ್ಡ್‌ನಿಂದ ಮಾತ್ರ ಪಡೆಯಿರಿ.',
    },
    steps: [
      {
        id: 'l5-s1',
        label: { en: 'Save real bank & family helpline numbers now', kn: 'ನಿಜವಾದ ಬ್ಯಾಂಕ್ ಮತ್ತು ಕುಟುಂಬದ ಸಂಖ್ಯೆಗಳನ್ನು ಈಗಲೇ ಉಳಿಸಿ' },
        detail: {
          en: 'Save 1930 and one trusted relative’s number as favorites so they are easy to reach.',
          kn: '1930 ಮತ್ತು ವಿಶ್ವಾಸಾರ್ಹ ಕುಟುಂಬಸ್ಥರ ಸಂಖ್ಯೆಯನ್ನು ಫೋನ್‌ನಲ್ಲಿ ಸುಲಭವಾಗಿ ಸಿಗುವಂತೆ ಉಳಿಸಿ.',
        },
      },
      {
        id: 'l5-s2',
        label: { en: 'Avoid trusting the first phone number in search results', kn: 'ಸರ್ಚ್ ಫಲಿತಾಂಶದ ಮೊದಲ ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ತಕ್ಷಣ ನಂಬಬೇಡಿ' },
        detail: {
          en: 'Scammers sometimes post fake helpline numbers online for banks, airlines, and couriers.',
          kn: 'ಬ್ಯಾಂಕ್ ಅಥವಾ ಕೊರಿಯರ್ ಹೆಸರಿನಲ್ಲಿ ವಂಚಕರು ನಕಲಿ ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆಗಳನ್ನು ಹಾಕಬಹುದು.',
        },
      },
      {
        id: 'l5-s3',
        label: { en: 'Turn off unknown-caller screen popups carefully', kn: 'ಅಪರಿಚಿತ ಕರೆಗಳ ಬಗ್ಗೆ ಜಾಗರೂಕರಾಗಿರಿ' },
        detail: {
          en: 'It is completely okay to ignore unknown numbers and let genuine contacts leave a message.',
          kn: 'ಅಪರಿಚಿತ ಸಂಖ್ಯೆಗಳನ್ನು ಎತ್ತದೆ ಇರುವುದು ತಪ್ಪಲ್ಲ; ನಿಜವಾದವರು ಸಂದೇಶ ಕಳುಹಿಸುತ್ತಾರೆ.',
        },
      },
      {
        id: 'l5-s4',
        label: { en: 'Be careful sharing private photos publicly', kn: 'ಖಾಸಗಿ ಫೋಟೋಗಳನ್ನು ಸಾರ್ವಜನಿಕವಾಗಿ ಹಂಚುವಾಗ ಎಚ್ಚರಿಕೆ ವಹಿಸಿ' },
        detail: {
          en: 'Keep profile photos and personal details visible only to saved contacts when possible.',
          kn: 'ಸಾಧ್ಯವಾದಷ್ಟು ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಫೋಟೋ ಮತ್ತು ವೈಯಕ್ತಿಕ ವಿವರಗಳನ್ನು ನಿಮ್ಮ ಪರಿಚಿತರಿಗೆ ಮಾತ್ರ ತೋರಿಸಿ.',
        },
      },
    ],
  },
];
