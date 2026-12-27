import type { ScamTypeItem } from '../types';

export const SCAM_TYPES: ScamTypeItem[] = [
  {
    id: 'upi-qr',
    category: 'payment',
    title: {
      en: 'Fake QR Code & UPI Collect Requests',
      kn: 'ನಕಲಿ QR ಕೋಡ್ ಮತ್ತು UPI ಹಣ ಕೇಳುವ ವಂಚನೆ',
    },
    summary: {
      en: 'A buyer or caller sends a QR code or collect request and tells you to scan it and enter your UPI PIN to "receive" money.',
      kn: 'ಖರೀದಿದಾರರು ಅಥವಾ ಕರೆ ಮಾಡುವವರು QR ಕೋಡ್ ಕಳುಹಿಸಿ, ಹಣ "ಪಡೆಯಲು" ಅದನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ನಿಮ್ಮ UPI PIN ಹಾಕಲು ಹೇಳುತ್ತಾರೆ.',
    },
    exampleNote: {
      en: 'Remember: You never need to enter a PIN or scan a QR code just to receive money.',
      kn: 'ನೆನಪಿಡಿ: ಹಣ ಪಡೆಯಲು ನೀವು ಎಂದಿಗೂ UPI PIN ಹಾಕುವ ಅಥವಾ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡುವ ಅಗತ್ಯವಿಲ್ಲ.',
    },
    warningSigns: {
      en: [
        'Buyer insists on paying via a QR code or collect link right away.',
        'Screen shows "You are paying" or asks for your UPI PIN.',
        'Caller pressures you not to hang up while completing the step.',
      ],
      kn: [
        'ತಕ್ಷಣ QR ಕೋಡ್ ಅಥವಾ ಲಿಂಕ್ ಮೂಲಕ ಹಣ ಪಡೆಯಲು ಒತ್ತಾಯಿಸುವುದು.',
        'ಪರದೆಯ ಮೇಲೆ "You are paying" ಎಂದು ತೋರಿಸಿ UPI PIN ಕೇಳುವುದು.',
        'ಕರೆ ಕಟ್ ಮಾಡಬೇಡಿ ಎಂದು ತೀವ್ರ ಒತ್ತಡ ಹಾಕುವುದು.',
      ],
    },
    saferResponses: {
      en: [
        'Decline the collect request immediately and hang up.',
        'To receive money, share only your UPI ID or bank-verified QR—never enter your PIN.',
        'Check your actual bank balance inside your official bank app.',
      ],
      kn: [
        'ಹಣ ಕೇಳುವ ವಿನಂತಿಯನ್ನು ತಕ್ಷಣ ತಿರಸ್ಕರಿಸಿ ಮತ್ತು ಕರೆ ಕಟ್ ಮಾಡಿ.',
        'ಹಣ ಪಡೆಯಲು ನಿಮ್ಮ UPI ID ಮಾತ್ರ ನೀಡಿ, ಎಂದಿಗೂ PIN ಹಾಕಬೇಡಿ.',
        'ನಿಮ್ಮ ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಆ್ಯಪ್‌ನಲ್ಲಿ ಮಾತ್ರ ಬ್ಯಾಲೆನ್ಸ್ ಪರಿಶೀಲಿಸಿ.',
      ],
    },
  },
  {
    id: 'kyc-sms',
    category: 'messages',
    title: {
      en: 'Fake Bank KYC & Account Block Messages',
      kn: 'ನಕಲಿ ಬ್ಯಾಂಕ್ KYC ಮತ್ತು ಖಾತೆ ಬಂದ್ ಸಂದೇಶಗಳು',
    },
    summary: {
      en: 'An urgent SMS or WhatsApp message warns that your bank account, SIM card, or wallet will be blocked today unless you tap a link.',
      kn: 'ನೀವು ಲಿಂಕ್ ಒತ್ತದಿದ್ದರೆ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆ, SIM ಅಥವಾ ವ್ಯಾಲೆಟ್ ಇಂದು ಬಂದ್ ಆಗುತ್ತದೆ ಎಂದು ತುರ್ತು SMS ಅಥವಾ WhatsApp ಸಂದೇಶ ಬರುತ್ತದೆ.',
    },
    exampleNote: {
      en: 'Fictional clue: Real banks ask you to complete KYC in the official app or at a branch, not through unknown SMS links.',
      kn: 'ಮುಖ್ಯ ಸೂಚನೆ: ನಿಜವಾದ ಬ್ಯಾಂಕುಗಳು ಅಪರಿಚಿತ SMS ಲಿಂಕ್ ಮೂಲಕ KYC ಕೇಳುವುದಿಲ್ಲ; ಅಧಿಕೃತ ಆ್ಯಪ್ ಅಥವಾ ಶಾಖೆಯಲ್ಲಿ ಮಾತ್ರ ಮಾಡುತ್ತವೆ.',
    },
    warningSigns: {
      en: [
        'Threatens immediate account freeze within 2 to 24 hours.',
        'Uses shortened links or unfamiliar websites with extra hyphens.',
        'Comes from a regular 10-digit personal mobile number.',
      ],
      kn: [
        '2 ರಿಂದ 24 ಗಂಟೆಗಳಲ್ಲಿ ಖಾತೆ ಬಂದ್ ಆಗುತ್ತದೆ ಎಂಬ ಬೆದರಿಕೆ.',
        'ಚಿಕ್ಕದಾಗಿಸಿದ ಲಿಂಕ್‌ಗಳು ಅಥವಾ ವಿಚಿತ್ರ ವೆಬ್‌ಸೈಟ್ ವಿಳಾಸಗಳು.',
        'ಸಾಮಾನ್ಯ 10 ಅಂಕಿಯ ವೈಯಕ್ತಿಕ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯಿಂದ ಸಂದೇಶ ಬರುವುದು.',
      ],
    },
    saferResponses: {
      en: [
        'Do not tap the link or call any phone number written inside the SMS.',
        'Visit your bank branch or call the customer care number printed on the back of your card.',
        'Delete or report the message inside your messaging app.',
      ],
      kn: [
        'ಲಿಂಕ್ ಒತ್ತಬೇಡಿ ಮತ್ತು ಸಂದೇಶದಲ್ಲಿರುವ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಬೇಡಿ.',
        'ಬ್ಯಾಂಕ್ ಶಾಖೆಗೆ ಭೇಟಿ ನೀಡಿ ಅಥವಾ ನಿಮ್ಮ ಕಾರ್ಡ್ ಹಿಂದೆ ಇರುವ ಅಧಿಕೃತ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ.',
        'ಆ ಸಂದೇಶವನ್ನು ಅಳಿಸಿ ಅಥವಾ ಸ್ಪ್ಯಾಮ್ ಎಂದು ವರದಿ ಮಾಡಿ.',
      ],
    },
  },
  {
    id: 'otp-call',
    category: 'calls',
    title: {
      en: 'OTP & Bank Officer Impersonation Calls',
      kn: 'OTP ಮತ್ತು ಬ್ಯಾಂಕ್ ಅಧಿಕಾರಿ ಸೋಗಿನ ಕರೆಗಳು',
    },
    summary: {
      en: 'Someone claims to be from your bank, telecom provider, or government office and politely asks for the 6-digit code sent to your phone.',
      kn: 'ಬ್ಯಾಂಕ್, ಟೆಲಿಕಾಂ ಅಥವಾ ಸರ್ಕಾರಿ ಅಧಿಕಾರಿ ಎಂದು ಹೇಳಿಕೊಂಡು ಯಾರೋ ಕರೆ ಮಾಡಿ, ನಿಮ್ಮ ಫೋನ್‌ಗೆ ಬಂದ 6 ಅಂಕಿಯ OTP ಸಂಖ್ಯೆ ಕೇಳುತ್ತಾರೆ.',
    },
    exampleNote: {
      en: 'An OTP is a private key. No genuine bank or government worker will ever ask you to read it aloud.',
      kn: 'OTP ಎಂಬುದು ನಿಮ್ಮ ಖಾಸಗಿ ಕೀಲಿ. ಯಾವ ನಿಜವಾದ ಬ್ಯಾಂಕ್ ಅಥವಾ ಸರ್ಕಾರಿ ಅಧಿಕಾರಿಯೂ ಅದನ್ನು ಹೇಳಲು ಕೇಳುವುದಿಲ್ಲ.',
    },
    warningSigns: {
      en: [
        'Caller already knows your name or partial details to sound official.',
        'Creates panic about suspicious transactions or reward points expiring.',
        'Asks you to read out the SMS code to "cancel" a charge.',
      ],
      kn: [
        'ನಂಬಿಕೆ ಹುಟ್ಟಿಸಲು ನಿಮ್ಮ ಹೆಸರು ಅಥವಾ ಕೆಲವು ವಿವರಗಳನ್ನು ಮೊದಲೇ ಹೇಳುವುದು.',
        'ಅನುಮಾನಾಸ್ಪದ ವ್ಯವಹಾರ ಅಥವಾ ರಿವಾರ್ಡ್ ಪಾಯಿಂಟ್ ಮುಗಿಯುವ ಬಗ್ಗೆ ಭಯ ಹುಟ್ಟಿಸುವುದು.',
        'ವ್ಯವಹಾರ ರದ್ದುಗೊಳಿಸಲು OTP ಹೇಳುವಂತೆ ಕೇಳುವುದು.',
      ],
    },
    saferResponses: {
      en: [
        'Politely say "I will visit my bank directly" and end the call.',
        'Never read aloud, forward, or type an OTP for anyone else.',
        'If you already shared a code, call your bank and dial 1930 immediately.',
      ],
      kn: [
        '"ನಾನು ನೇರವಾಗಿ ಬ್ಯಾಂಕ್‌ಗೆ ಭೇಟಿ ನೀಡುತ್ತೇನೆ" ಎಂದು ಹೇಳಿ ಕರೆ ಕಟ್ ಮಾಡಿ.',
        'OTP ಅನ್ನು ಯಾರಿಗೂ ಹೇಳಬೇಡಿ, ಫಾರ್ವರ್ಡ್ ಮಾಡಬೇಡಿ.',
        'ತಪ್ಪಿ OTP ಹಂಚಿಕೊಂಡಿದ್ದರೆ, ತಕ್ಷಣ ಬ್ಯಾಂಕ್‌ಗೆ ತಿಳಿಸಿ ಮತ್ತು 1930 ಗೆ ಕರೆ ಮಾಡಿ.',
      ],
    },
  },
  {
    id: 'job-task',
    category: 'jobs',
    title: {
      en: 'Part-Time Task & Work-From-Home Scams',
      kn: 'ಪಾರ್ಟ್-ಟೈಮ್ ಕೆಲಸ ಮತ್ತು ಟಾಸ್ಕ್ ವಂಚನೆಗಳು',
    },
    summary: {
      en: 'Strangers message offering easy daily earnings for liking videos or rating hotels, then ask you to deposit money for "VIP tasks."',
      kn: 'ವಿಡಿಯೋ ಲೈಕ್ ಮಾಡಲು ಅಥವಾ ಹೋಟೆಲ್ ರೇಟಿಂಗ್ ನೀಡಲು ಸುಲಭವಾಗಿ ದಿನದ ಆದಾಯ ಸಿಗುತ್ತದೆ ಎಂದು ಹೇಳಿ, ನಂತರ "VIP ಟಾಸ್ಕ್" ಗಾಗಿ ಹಣ ಹಾಕಲು ಕೇಳುತ್ತಾರೆ.',
    },
    exampleNote: {
      en: 'Small early payouts are sometimes used to build false trust before demanding much larger deposits.',
      kn: 'ದೊಡ್ಡ ಮೊತ್ತದ ಹಣ ಪಡೆಯುವ ಮೊದಲು ನಂಬಿಕೆ ಹುಟ್ಟಿಸಲು ವಂಚಕರು ಆರಂಭದಲ್ಲಿ ಸಣ್ಣ ಮೊತ್ತ ನೀಡಬಹುದು.',
    },
    warningSigns: {
      en: [
        'Promises very high pay for 15 minutes of simple phone taps.',
        'No real company website, interview, or official appointment letter.',
        'Asks you to send money to unlock earnings or withdraw your balance.',
      ],
      kn: [
        'ದಿನಕ್ಕೆ 15 ನಿಮಿಷ ಫೋನ್ ಒತ್ತಿದರೆ ಭಾರಿ ಸಂಬಳ ಸಿಗುತ್ತದೆ ಎಂಬ ಆಸೆ.',
        'ಅಧಿಕೃತ ಕಂಪನಿ ವೆಬ್‌ಸೈಟ್, ಸಂದರ್ಶನ ಅಥವಾ ನೇಮಕಾತಿ ಪತ್ರ ಇಲ್ಲದಿರುವುದು.',
        'ನಿಮ್ಮ ಆದಾಯ ಹಿಂಪಡೆಯಲು ಮೊದಲು ಹಣ ಕಟ್ಟಲು ಹೇಳುವುದು.',
      ],
    },
    saferResponses: {
      en: [
        'Never pay money to get a job or unlock a salary.',
        'Block unknown WhatsApp or Telegram groups offering instant daily pay.',
        'Check job listings only on trusted official company websites.',
      ],
      kn: [
        'ಕೆಲಸ ಪಡೆಯಲು ಅಥವಾ ಸಂಬಳ ಬಿಡಿಸಿಕೊಳ್ಳಲು ಎಂದಿಗೂ ಹಣ ಕಟ್ಟಬೇಡಿ.',
        'ತಕ್ಷಣದ ಆದಾಯ ನೀಡುವ ಅಪರಿಚಿತ WhatsApp ಅಥವಾ Telegram ಗುಂಪುಗಳನ್ನು ಬ್ಲಾಕ್ ಮಾಡಿ.',
        'ಅಧಿಕೃತ ಕಂಪನಿ ವೆಬ್‌ಸೈಟ್‌ಗಳಲ್ಲಿ ಮಾತ್ರ ಉದ್ಯೋಗ ಹುಡುಕಿ.',
      ],
    },
  },
  {
    id: 'lottery-prize',
    category: 'messages',
    title: {
      en: 'Fake Lottery, Prize & Cashback Claims',
      kn: 'ನಕಲಿ ಲಾಟರಿ, ಬಹುಮಾನ ಮತ್ತು ಕ್ಯಾಶ್‌ಬ್ಯಾಕ್ ವಂಚನೆ',
    },
    summary: {
      en: 'Messages congratulate you for winning a large prize, car, or festival cashback—even though you never entered—and ask for a "processing fee."',
      kn: 'ನೀವು ಯಾವ ಸ್ಪರ್ಧೆಯಲ್ಲೂ ಭಾಗವಹಿಸದಿದ್ದರೂ ದೊಡ್ಡ ಬಹುಮಾನ ಅಥವಾ ಕ್ಯಾಶ್‌ಬ್ಯಾಕ್ ಗೆದ್ದಿದ್ದೀರಿ ಎಂದು ಹೇಳಿ, "ಪ್ರಕ್ರಿಯೆ ಶುಲ್ಕ" ಕೇಳುತ್ತಾರೆ.',
    },
    exampleNote: {
      en: 'A real prize or refund never asks you to pay taxes or delivery fees to a personal account first.',
      kn: 'ನಿಜವಾದ ಬಹುಮಾನ ಅಥವಾ ಮರುಪಾವತಿಗೆ ಎಂದಿಗೂ ವೈಯಕ್ತಿಕ ಖಾತೆಗೆ ಮುಂಚಿತವಾಗಿ ತೆರಿಗೆ ಅಥವಾ ಶುಲ್ಕ ಕಟ್ಟುವ ಅಗತ್ಯವಿಲ್ಲ.',
    },
    warningSigns: {
      en: [
        'You did not enter the contest or buy a ticket.',
        'Asks for GST, registration fee, or courier fee before releasing the prize.',
        'Uses forwarded voice notes or poorly edited logos to look genuine.',
      ],
      kn: [
        'ನೀವು ಯಾವುದೇ ಸ್ಪರ್ಧೆಯಲ್ಲಿ ಭಾಗವಹಿಸಿಯೇ ಇರುವುದಿಲ್ಲ.',
        'ಬಹುಮಾನ ಪಡೆಯುವ ಮೊದಲು GST, ನೋಂದಣಿ ಶುಲ್ಕ ಅಥವಾ ಕೊರಿಯರ್ ಶುಲ್ಕ ಕೇಳುವುದು.',
        'ಫಾರ್ವರ್ಡ್ ಮಾಡಿದ ಧ್ವನಿ ಸಂದೇಶ ಅಥವಾ ನಕಲಿ ಲೋಗೋಗಳನ್ನು ಬಳಸುವುದು.',
      ],
    },
    saferResponses: {
      en: [
        'Ignore the message and never pay a fee to claim a prize.',
        'Do not forward prize messages to family or friends.',
        'Check with a trusted family member if an offer sounds too good to be true.',
      ],
      kn: [
        'ಆ ಸಂದೇಶವನ್ನು ನಿರ್ಲಕ್ಷಿಸಿ; ಬಹುಮಾನಕ್ಕಾಗಿ ಯಾವುದೇ ಶುಲ್ಕ ಕಟ್ಟಬೇಡಿ.',
        'ಇಂತಹ ಸಂದೇಶಗಳನ್ನು ಕುಟುಂಬಸ್ಥರಿಗೆ ಅಥವಾ ಸ್ನೇಹಿತರಿಗೆ ಫಾರ್ವರ್ಡ್ ಮಾಡಬೇಡಿ.',
        'ನಂಬಲು ಅಸಾಧ್ಯವಾದ ಆಫರ್ ಬಂದರೆ ವಿಶ್ವಾಸಾರ್ಹ ಕುಟುಂಬಸ್ಥರನ್ನು ಕೇಳಿ.',
      ],
    },
  },
  {
    id: 'fake-delivery',
    category: 'messages',
    title: {
      en: 'Fake Courier & Electricity Bill Warnings',
      kn: 'ನಕಲಿ ಕೊರಿಯರ್ ಮತ್ತು ವಿದ್ಯುತ್ ಬಿಲ್ ಬೆದರಿಕೆ',
    },
    summary: {
      en: 'Texts claim your parcel is stuck for address updates or your electricity will be cut off at 9:30 PM unless you pay ₹10 through a link.',
      kn: 'ನಿಮ್ಮ ಪಾರ್ಸೆಲ್ ವಿಳಾಸ ಅಪ್‌ಡೇಟ್‌ಗೆ ನಿಂತಿದೆ ಅಥವಾ ರಾತ್ರಿ 9:30ಕ್ಕೆ ವಿದ್ಯುತ್ ಕಡಿತಗೊಳ್ಳುತ್ತದೆ ಎಂದು ₹10 ಕಟ್ಟಲು ಲಿಂಕ್ ಕಳುಹಿಸುತ್ತಾರೆ.',
    },
    exampleNote: {
      en: 'Even a tiny ₹5 or ₹10 link payment can be a trap to capture details or trigger larger debits.',
      kn: '₹5 ಅಥವಾ ₹10 ಕಟ್ಟುವ ಸಣ್ಣ ಲಿಂಕ್ ಕೂಡ ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಕದಿಯುವ ಅಥವಾ ದೊಡ್ಡ ಹಣ ಕಡಿತಗೊಳಿಸುವ ಬಲೆಯಾಗಿರಬಹುದು.',
    },
    warningSigns: {
      en: [
        'Mentions power disconnection late at night or asks to pay a tiny fee.',
        'No consumer ID, real order number, or official utility name.',
        'Asks you to download an unknown APK file to update an address.',
      ],
      kn: [
        'ರಾತ್ರಿ ವಿದ್ಯುತ್ ಕಡಿತದ ಬೆದರಿಕೆ ಅಥವಾ ಸಣ್ಣ ಶುಲ್ಕ ಕಟ್ಟುವಂತೆ ಒತ್ತಾಯ.',
        'ಗ್ರಾಹಕ ಸಂಖ್ಯೆ, ನಿಜವಾದ ಆರ್ಡರ್ ಸಂಖ್ಯೆ ಅಥವಾ ಅಧಿಕೃತ ಹೆಸರು ಇಲ್ಲದಿರುವುದು.',
        'ವಿಳಾಸ ನವೀಕರಿಸಲು ಅಪರಿಚಿತ APK ಫೈಲ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು ಹೇಳುವುದು.',
      ],
    },
    saferResponses: {
      en: [
        'Check your actual bill status in the official electricity board app or shopping app.',
        'Never install APK files sent over WhatsApp or SMS.',
        'Confirm delivery details directly with the store where you placed your order.',
      ],
      kn: [
        'ಅಧಿಕೃತ ವಿದ್ಯುತ್ ಮಂಡಳಿ ಆ್ಯಪ್ ಅಥವಾ ಶಾಪಿಂಗ್ ಆ್ಯಪ್‌ನಲ್ಲಿ ಮಾತ್ರ ಬಿಲ್ ಸ್ಥಿತಿ ನೋಡಿ.',
        'WhatsApp ಅಥವಾ SMS ನಲ್ಲಿ ಬಂದ APK ಫೈಲ್‌ಗಳನ್ನು ಎಂದಿಗೂ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ.',
        'ಆರ್ಡರ್ ಮಾಡಿದ ಅಂಗಡಿಯ ಆ್ಯಪ್‌ನಲ್ಲಿಯೇ ವಿತರಣಾ ವಿವರ ಪರಿಶೀಲಿಸಿ.',
      ],
    },
  },
  {
    id: 'remote-access',
    category: 'calls',
    title: {
      en: 'Screen-Sharing & Remote Support App Traps',
      kn: 'ಸ್ಕ್ರೀನ್ ಶೇರಿಂಗ್ ಮತ್ತು ರಿಮೋಟ್ ಸಪೋರ್ಟ್ ಆ್ಯಪ್ ಬಲೆ',
    },
    summary: {
      en: 'Fake customer care callers ask you to install a remote-control or screen-sharing app to "help fix your issue" or process a refund.',
      kn: 'ನಕಲಿ ಕಸ್ಟಮರ್ ಕೇರ್ ಕರೆ ಮಾಡುವವರು ಸಮಸ್ಯೆ ಸರಿಪಡಿಸಲು ಅಥವಾ ಹಣ ಮರುಪಾವತಿ ಮಾಡಲು ಸ್ಕ್ರೀನ್ ಶೇರಿಂಗ್ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಲು ಹೇಳುತ್ತಾರೆ.',
    },
    exampleNote: {
      en: 'Once screen sharing is on, scammers can watch every message, notification, and tap on your phone.',
      kn: 'ಸ್ಕ್ರೀನ್ ಶೇರಿಂಗ್ ಆನ್ ಆದ ನಂತರ, ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ ಬರುವ ಎಲ್ಲಾ ಸಂದೇಶಗಳು ಮತ್ತು ನಿಮ್ಮ ಚಟುವಟಿಕೆಯನ್ನು ವಂಚಕರು ನೋಡಬಹುದು.',
    },
    warningSigns: {
      en: [
        'Caller instructs you step-by-step to install an unfamiliar app from the Play Store or a link.',
        'Asks you to read out a 9-digit connection code shown on screen.',
        'Asks you to open your banking or payment app while they stay connected.',
      ],
      kn: [
        'ಅಪರಿಚಿತ ಆ್ಯಪ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು ಹಂತ-ಹಂತವಾಗಿ ಮಾರ್ಗದರ್ಶನ ನೀಡುವುದು.',
        'ಪರದೆಯ ಮೇಲೆ ಕಾಣುವ ಸಂಪರ್ಕ ಕೋಡ್ ಹೇಳಲು ಕೇಳುವುದು.',
        'ಕರೆ ಚಾಲನೆಯಲ್ಲಿರುವಾಗಲೇ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಅಥವಾ ಪೇಮೆಂಟ್ ಆ್ಯಪ್ ತೆರೆಯಲು ಹೇಳುವುದು.',
      ],
    },
    saferResponses: {
      en: [
        'Never install screen-sharing apps for unknown callers.',
        'If already installed, turn off mobile data/Wi-Fi, uninstall the app, and call your bank.',
        'Only accept in-person help from a trusted family member or official service centre.',
      ],
      kn: [
        'ಅಪರಿಚಿತ ಕರೆ ಮಾಡುವವರಿಗಾಗಿ ಎಂದಿಗೂ ಸ್ಕ್ರೀನ್ ಶೇರಿಂಗ್ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ.',
        'ಈಗಾಗಲೇ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿದ್ದರೆ ಇಂಟರ್‌ನೆಟ್ ಆಫ್ ಮಾಡಿ, ಆ್ಯಪ್ ತೆಗೆದುಹಾಕಿ ಮತ್ತು ಬ್ಯಾಂಕ್‌ಗೆ ತಿಳಿಸಿ.',
        'ವಿಶ್ವಾಸಾರ್ಹ ಕುಟುಂಬಸ್ಥರು ಅಥವಾ ಅಧಿಕೃತ ಸೇವಾ ಕೇಂದ್ರದ ಸಹಾಯ ಮಾತ್ರ ಪಡೆಯಿರಿ.',
      ],
    },
  },
  {
    id: 'digital-arrest',
    category: 'calls',
    title: {
      en: 'Fake Police & "Digital Arrest" Video Calls',
      kn: 'ನಕಲಿ ಪೊಲೀಸ್ ಮತ್ತು "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ವಿಡಿಯೋ ಕರೆಗಳು',
    },
    summary: {
      en: 'Fraudsters wear fake uniforms on video calls, claim your ID is linked to an illegal parcel, and demand money to "clear your name."',
      kn: 'ವಂಚಕರು ವಿಡಿಯೋ ಕರೆಯಲ್ಲಿ ನಕಲಿ ಸಮವಸ್ತ್ರ ಧರಿಸಿ, ನಿಮ್ಮ ಹೆಸರಿನಲ್ಲಿ ಅಕ್ರಮ ಪಾರ್ಸೆಲ್ ಇದೆ ಎಂದು ಹೆದರಿಸಿ, ಹಣ ವರ್ಗಾಯಿಸಲು ಒತ್ತಾಯಿಸುತ್ತಾರೆ.',
    },
    exampleNote: {
      en: 'There is no such thing as "digital arrest" in Indian law. Real police never demand money over video calls.',
      kn: 'ಭಾರತದ ಕಾನೂನಿನಲ್ಲಿ "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಎಂಬುದೇ ಇಲ್ಲ. ನಿಜವಾದ ಪೊಲೀಸರು ವಿಡಿಯೋ ಕರೆಯಲ್ಲಿ ಹಣ ಕೇಳುವುದಿಲ್ಲ.',
    },
    warningSigns: {
      en: [
        'Caller keeps you on a continuous video call and forbids telling family members.',
        'Shows official-looking fake letters or ID cards on screen.',
        'Tells you to transfer savings into a "verification account" right now.',
      ],
      kn: [
        'ನಿರಂತರ ವಿಡಿಯೋ ಕರೆಯಲ್ಲಿರಲು ಮತ್ತು ಕುಟುಂಬಸ್ಥರಿಗೆ ತಿಳಿಸದಂತೆ ಬೆದರಿಸುವುದು.',
        'ಪರದೆಯ ಮೇಲೆ ನಕಲಿ ಪತ್ರಗಳು ಅಥವಾ ಗುರುತಿನ ಚೀಟಿ ತೋರಿಸುವುದು.',
        'ನಿಮ್ಮ ಉಳಿತಾಯವನ್ನು "ಪರಿಶೀಲನಾ ಖಾತೆಗೆ" ವರ್ಗಾಯಿಸಲು ಒತ್ತಾಯಿಸುವುದು.',
      ],
    },
    saferResponses: {
      en: [
        'Disconnect the call immediately—do not stay on screen out of fear.',
        'Talk to a family member or visit your nearest local police station in person.',
        'Report the caller number immediately by calling 1930 or visiting cybercrime.gov.in.',
      ],
      kn: [
        'ಭಯಪಡದೆ ತಕ್ಷಣ ಕರೆ ಕಟ್ ಮಾಡಿ.',
        'ನಿಮ್ಮ ಕುಟುಂಬಸ್ಥರಿಗೆ ತಿಳಿಸಿ ಅಥವಾ ಹತ್ತಿರದ ಪೊಲೀಸ್ ಠಾಣೆಗೆ ನೇರವಾಗಿ ಭೇಟಿ ನೀಡಿ.',
        '1930 ಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ cybercrime.gov.in ನಲ್ಲಿ ವರದಿ ಮಾಡಿ.',
      ],
    },
  },
];
