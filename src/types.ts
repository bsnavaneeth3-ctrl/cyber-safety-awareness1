export type Language = 'en' | 'kn';

export type PageId =
  | 'home'
  | 'scam-types'
  | 'lessons'
  | 'practice'
  | 'quiz'
  | 'senior-mode'
  | 'emergency'
  | 'feedback'
  | 'ai-reader'
  | 'link-checker'
  | 'auth'
  | 'profile'
  | 'reset-password';

export interface BilingualText {
  en: string;
  kn: string;
}

export interface ScamTypeItem {
  id: string;
  category: 'payment' | 'messages' | 'calls' | 'jobs';
  title: BilingualText;
  summary: BilingualText;
  exampleNote: BilingualText;
  warningSigns: { en: string[]; kn: string[] };
  saferResponses: { en: string[]; kn: string[] };
}

export interface SafetyLesson {
  id: string;
  number: string;
  title: BilingualText;
  duration: BilingualText;
  summary: BilingualText;
  keyTakeaway: BilingualText;
  steps: {
    id: string;
    label: BilingualText;
    detail: BilingualText;
  }[];
}

export interface PracticeScenario {
  id: string;
  channel: 'sms' | 'whatsapp' | 'call' | 'email';
  senderLabel: BilingualText;
  message: BilingualText;
  verdict: 'suspicious' | 'safer';
  explanation: BilingualText;
  clues: { en: string[]; kn: string[] };
}

export interface QuizQuestion {
  id: number;
  topic: BilingualText;
  question: BilingualText;
  options: { en: string[]; kn: string[] };
  correctIndex: number;
  explanation: BilingualText;
}

export interface AiExplanationResult {
  summary: string;
  riskLevel: 'high_caution' | 'needs_caution' | 'no_obvious_flags';
  riskLabel: string;
  redFlags: string[];
  safeSteps: string[];
  spokenScript: string;
  disclaimer: string;
}

export interface LinkFinding {
  id: string;
  severity: 'caution' | 'info';
  title: BilingualText;
  detail: BilingualText;
}

export type LinkAuthenticity = 'official_match' | 'lookalike_warning' | 'unverified';

export interface LinkCheckResult {
  originalInput: string;
  parsedHost: string | null;
  protocol: string | null;
  verdict: 'needs_caution' | 'no_obvious_signs';
  authenticity: LinkAuthenticity;
  matchedBrand: string | null;
  expectedOfficialDomain: string | null;
  findings: LinkFinding[];
}

export interface UserProfileDoc {
  ownerId: string;
  displayName: string;
  preferredLang: Language;
  seniorMode: boolean;
  createdAt: unknown;
  updatedAt: unknown;
}
