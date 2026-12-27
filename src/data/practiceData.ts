import type { PracticeScenario } from '../types';

export const PRACTICE_SCENARIOS: PracticeScenario[] = [
  {
    id: 'p1',
    channel: 'sms',
    senderLabel: { en: 'Unknown mobile number (Fictional)', kn: 'ಅಪರಿಚಿತ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ (ಕಾಲ್ಪನಿಕ)' },
    message: {
      en: 'URGENT: Your SampleBank account will be blocked at 8:00 PM tonight because KYC is pending. Tap http://samplebank-kyc-help.xyz to update immediately.',
      kn: 'ತುರ್ತು: KYC ಬಾಕಿ ಇರುವುದರಿಂದ ನಿಮ್ಮ SampleBank ಖಾತೆ ಇಂದು ರಾತ್ರಿ 8:00 ಗಂಟೆಗೆ ಬಂದ್ ಆಗುತ್ತದೆ. ತಕ್ಷಣ ನವೀಕರಿಸಲು http://samplebank-kyc-help.xyz ಒತ್ತಿರಿ.',
    },
    verdict: 'suspicious',
    explanation: {
      en: 'This is a classic fake KYC warning. It comes from an unknown mobile number, uses a deadline to cause panic, uses unencrypted http://, and links to a suspicious .xyz domain.',
      kn: 'ಇದು ನಕಲಿ KYC ಸಂದೇಶ. ಅಪರಿಚಿತ ಸಂಖ್ಯೆಯಿಂದ ಬಂದಿದೆ, ಸಮಯದ ಬೆದರಿಕೆ ಹಾಕುತ್ತಿದೆ, ಅಸುರಕ್ಷಿತ http:// ಮತ್ತು ಅನುಮಾನಾಸ್ಪದ .xyz ಲಿಂಕ್ ಹೊಂದಿದೆ.',
    },
    clues: {
      en: ['Urgent 8:00 PM deadline', 'Suspicious .xyz link with hyphens', 'Sent from a personal mobile number'],
      kn: ['ರಾತ್ರಿ 8 ಗಂಟೆಯ ತುರ್ತು ಬೆದರಿಕೆ', 'ಅನುಮಾನಾಸ್ಪದ .xyz ಲಿಂಕ್', 'ವೈಯಕ್ತಿಕ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯಿಂದ ಬಂದಿದೆ'],
    },
  },
  {
    id: 'p2',
    channel: 'sms',
    senderLabel: { en: 'Official appointment reminder (Fictional)', kn: 'ಅಧಿಕೃತ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ನೆನಪು (ಕಾಲ್ಪನಿಕ)' },
    message: {
      en: 'Reminder: Your eye check-up at City Health Clinic is scheduled for Tuesday at 10:30 AM. No payment or link click is needed. Call reception on the number on your receipt to reschedule.',
      kn: 'ನೆನಪು: ಸಿಟಿ ಹೆಲ್ತ್ ಕ್ಲಿನಿಕ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಕಣ್ಣಿನ ತಪಾಸಣೆ ಮಂಗಳವಾರ ಬೆಳಿಗ್ಗೆ 10:30ಕ್ಕೆ ನಿಗದಿಯಾಗಿದೆ. ಯಾವುದೇ ಪಾವತಿ ಅಥವಾ ಲಿಂಕ್ ಅಗತ್ಯವಿಲ್ಲ. ಬದಲಾಯಿಸಲು ನಿಮ್ಮ ರಸೀದಿಯ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ.',
    },
    verdict: 'safer',
    explanation: {
      en: 'This message looks safer because it does not ask for money, personal codes, or link clicks. It calmly tells you to use the phone number already printed on your own receipt.',
      kn: 'ಈ ಸಂದೇಶವು ಸುರಕ್ಷಿತವಾಗಿ ಕಾಣುತ್ತಿದೆ. ಇದು ಯಾವುದೇ ಹಣ, OTP ಅಥವಾ ಲಿಂಕ್ ಒತ್ತಲು ಕೇಳುತ್ತಿಲ್ಲ; ನಿಮ್ಮ ರಸೀದಿಯಲ್ಲಿರುವ ಸಂಖ್ಯೆಯನ್ನೇ ಬಳಸಲು ಹೇಳುತ್ತಿದೆ.',
    },
    clues: {
      en: ['No urgency or threat', 'No suspicious link or payment request', 'Refers to your own printed receipt'],
      kn: ['ಯಾವುದೇ ಬೆದರಿಕೆ ಅಥವಾ ಅವಸರವಿಲ್ಲ', 'ಲಿಂಕ್ ಅಥವಾ ಹಣದ ಬೇಡಿಕೆ ಇಲ್ಲ', 'ನಿಮ್ಮ ರಸೀದಿಯ ಸಂಖ್ಯೆ ಬಳಸಲು ಹೇಳುತ್ತದೆ'],
    },
  },
  {
    id: 'p3',
    channel: 'whatsapp',
    senderLabel: { en: 'Local marketplace buyer (Fictional)', kn: 'ಆನ್‌ಲೈನ್ ಖರೀದಿದಾರ (ಕಾಲ್ಪನಿಕ)' },
    message: {
      en: 'Hello, I want to buy your old sofa. I am sending a QR code now. Please scan it and enter your UPI PIN so that ₹8,500 is credited to your bank immediately.',
      kn: 'ನಮಸ್ಕಾರ, ನಿಮ್ಮ ಹಳೆಯ ಸೋಫಾ ಖರೀದಿಸುತ್ತೇನೆ. ಈಗ QR ಕೋಡ್ ಕಳುಹಿಸುತ್ತೇನೆ. ₹8,500 ನಿಮ್ಮ ಖಾತೆಗೆ ತಕ್ಷಣ ಬರಲು ಅದನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ನಿಮ್ಮ UPI PIN ಹಾಕಿ.',
    },
    verdict: 'suspicious',
    explanation: {
      en: 'This is a QR/UPI scam. You NEVER enter your UPI PIN or scan a QR code to receive money. Entering your PIN sends money out of your account instead.',
      kn: 'ಇದು QR/UPI ವಂಚನೆ. ಹಣ ಪಡೆಯಲು ನೀವು ಎಂದಿಗೂ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡುವ ಅಥವಾ UPI PIN ಹಾಕುವ ಅಗತ್ಯವಿಲ್ಲ. PIN ಹಾಕಿದರೆ ಹಣ ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಹೋಗುತ್ತದೆ.',
    },
    clues: {
      en: ['Asks for UPI PIN to "receive" money', 'Wants you to scan a buyer-sent QR code'],
      kn: ['ಹಣ ಪಡೆಯಲು UPI PIN ಕೇಳುತ್ತಿದೆ', 'ಖರೀದಿದಾರ ಕಳುಹಿಸಿದ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಲು ಹೇಳುತ್ತಿದೆ'],
    },
  },
  {
    id: 'p4',
    channel: 'call',
    senderLabel: { en: 'Family member reminder (Fictional)', kn: 'ಕುಟುಂಬಸ್ಥರ ಕರೆ (ಕಾಲ್ಪನಿಕ)' },
    message: {
      en: 'Your niece calls and says: "Hi, I dropped off the medicine box at the front gate. Please do not click any unknown links today—let us check that bill message together when I visit this evening."',
      kn: 'ನಿಮ್ಮ ಸೊಸೆ ಕರೆ ಮಾಡಿ ಹೇಳುತ್ತಾರೆ: "ನಮಸ್ಕಾರ, ಔಷಧಿ ಬಾಕ್ಸ್ ಗೇಟ್ ಹತ್ತಿರ ಇಟ್ಟಿದ್ದೇನೆ. ಇಂದು ಯಾವುದೇ ಅಪರಿಚಿತ ಲಿಂಕ್ ಒತ್ತಬೇಡಿ—ಸಂಜೆ ಮನೆಗೆ ಬಂದಾಗ ಆ ಬಿಲ್ ಸಂದೇಶವನ್ನು ಒಟ್ಟಿಗೆ ನೋಡೋಣ."',
    },
    verdict: 'safer',
    explanation: {
      en: 'This interaction looks safer. It comes from a familiar family contact, makes no demand for codes or money, and calmly encourages waiting to review messages together.',
      kn: 'ಈ ಸಂಭಾಷಣೆ ಸುರಕ್ಷಿತವಾಗಿ ಕಾಣುತ್ತಿದೆ. ಪರಿಚಿತ ಕುಟುಂಬಸ್ಥರಿಂದ ಬಂದಿದೆ, ಯಾವುದೇ ಹಣ ಅಥವಾ ಕೋಡ್ ಕೇಳುತ್ತಿಲ್ಲ ಮತ್ತು ಶಾಂತವಾಗಿ ನಂತರ ಪರಿಶೀಲಿಸಲು ಹೇಳುತ್ತಿದೆ.',
    },
    clues: {
      en: ['Familiar trusted voice', 'No request for money or codes', 'Encourages calm verification'],
      kn: ['ಪರಿಚಿತ ವಿಶ್ವಾಸಾರ್ಹ ಧ್ವನಿ', 'ಹಣ ಅಥವಾ ಕೋಡ್ ಬೇಡಿಕೆ ಇಲ್ಲ', 'ಶಾಂತವಾಗಿ ಪರಿಶೀಲಿಸಲು ಪ್ರೋತ್ಸಾಹ'],
    },
  },
  {
    id: 'p5',
    channel: 'whatsapp',
    senderLabel: { en: 'Unknown international number (Fictional)', kn: 'ಅಪರಿಚಿತ ವಿದೇಶಿ ಸಂಖ್ಯೆ (ಕಾಲ್ಪನಿಕ)' },
    message: {
      en: 'Congratulations! You are selected for a part-time work-from-home role. Earn ₹4,000 daily by rating 5 travel videos. Join our VIP group and deposit ₹2,000 to unlock your first payout.',
      kn: 'ಅಭಿನಂದನೆಗಳು! ಮನೆಯಿಂದಲೇ ಕೆಲಸ ಮಾಡುವ ಪಾರ್ಟ್-ಟೈಮ್ ಉದ್ಯೋಗಕ್ಕೆ ನೀವು ಆಯ್ಕೆಯಾಗಿದ್ದೀರಿ. 5 ವಿಡಿಯೋಗಳಿಗೆ ರೇಟಿಂಗ್ ನೀಡಿ ದಿನಕ್ಕೆ ₹4,000 ಗಳಿಸಿ. ಮೊದಲ ಪಾವತಿ ಪಡೆಯಲು ₹2,000 ಠೇವಣಿ ಇಡಿ.',
    },
    verdict: 'suspicious',
    explanation: {
      en: 'This is a fake task/job scam. Real employers never ask you to deposit money to unlock a salary or promise huge pay for a few simple taps.',
      kn: 'ಇದು ನಕಲಿ ಉದ್ಯೋಗ ವಂಚನೆ. ನಿಜವಾದ ಕಂಪನಿಗಳು ಸಂಬಳ ಪಡೆಯಲು ಮುಂಚಿತವಾಗಿ ಹಣ ಠೇವಣಿ ಇಡಲು ಹೇಳುವುದಿಲ್ಲ.',
    },
    clues: {
      en: ['Unrealistic daily income promise', 'Asks for a ₹2,000 deposit first', 'Unsolicited message from unknown number'],
      kn: ['ಅಸಹಜ ದಿನದ ಆದಾಯದ ಭರವಸೆ', 'ಮೊದಲು ₹2,000 ಠೇವಣಿ ಕೇಳುತ್ತಿದೆ', 'ಅಪರಿಚಿತ ಸಂಖ್ಯೆಯಿಂದ ಬಂದ ಸಂದೇಶ'],
    },
  },
  {
    id: 'p6',
    channel: 'email',
    senderLabel: { en: 'Local library newsletter (Fictional)', kn: 'ಸ್ಥಳೀಯ ಗ್ರಂಥಾಲಯದ ಮಾಹಿತಿ (ಕಾಲ್ಪನಿಕ)' },
    message: {
      en: 'Hello readers, our community library will be open from 9 AM to 6 PM this Saturday. Bring your borrowed books to the front desk if due. No replies or online logins are required.',
      kn: 'ನಮಸ್ಕಾರ ಓದುಗರೇ, ಈ ಶನಿವಾರ ನಮ್ಮ ಗ್ರಂಥಾಲಯ ಬೆಳಿಗ್ಗೆ 9 ರಿಂದ ಸಂಜೆ 6 ರವರೆಗೆ ತೆರೆದಿರುತ್ತದೆ. ಹಿಂತಿರುಗಿಸಬೇಕಾದ ಪುಸ್ತಕಗಳನ್ನು ಕೌಂಟರ್‌ನಲ್ಲಿ ಕೊಡಿ. ಯಾವುದೇ ಲಾಗಿನ್ ಅಥವಾ ಉತ್ತರ ಅಗತ್ಯವಿಲ್ಲ.',
    },
    verdict: 'safer',
    explanation: {
      en: 'This message looks safer. It shares plain community information with zero links, zero pressure, and no request for passwords, codes, or payments.',
      kn: 'ಈ ಸಂದೇಶವು ಸುರಕ್ಷಿತವಾಗಿ ಕಾಣುತ್ತಿದೆ. ಇದು ಸರಳ ಮಾಹಿತಿಯನ್ನು ಮಾತ್ರ ನೀಡುತ್ತದೆ; ಯಾವುದೇ ಲಿಂಕ್, ಒತ್ತಡ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಬೇಡಿಕೆ ಇಲ್ಲ.',
    },
    clues: {
      en: ['Plain informational notice', 'No links or attachments', 'Asks for no login or payment'],
      kn: ['ಸರಳ ಮಾಹಿತಿ ಸಂದೇಶ', 'ಯಾವುದೇ ಲಿಂಕ್ ಅಥವಾ ಫೈಲ್ ಇಲ್ಲ', 'ಲಾಗಿನ್ ಅಥವಾ ಹಣ ಕೇಳುತ್ತಿಲ್ಲ'],
    },
  },
];
