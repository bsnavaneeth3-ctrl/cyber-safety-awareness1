import type { LinkAuthenticity, LinkCheckResult, LinkFinding } from '../types';

const URL_SHORTENERS = new Set([
  'bit.ly',
  'tinyurl.com',
  't.co',
  'goo.gl',
  'is.gd',
  'cutt.ly',
  'rb.gy',
  'ow.ly',
  'shorturl.at',
  'tiny.cc',
  'buff.ly',
  'rebrand.ly',
  't.ly',
  's.id',
  'bl.ink',
  'v.gd',
]);

const URGENCY_KEYWORDS = [
  'kyc',
  'verify',
  'verification',
  'urgent',
  'suspend',
  'suspended',
  'blocked',
  'update',
  'bonus',
  'lottery',
  'prize',
  'winner',
  'refund',
  'cashback',
  'reward',
  'free',
  'claim',
  'login',
  'signin',
  'password',
  'otp',
  'pin',
  'electricity',
  'bill-due',
  'customs',
  'parcel',
  'police',
  'challan',
  'job-offer',
];

const NON_OFFICIAL_FINANCE_KEYWORDS = [
  'bank',
  'netbanking',
  'upi',
  'sbi',
  'hdfc',
  'icici',
  'paytm',
  'gpay',
  'phonepe',
];

const HIGH_RISK_TLDS = new Set([
  'xyz',
  'top',
  'click',
  'loan',
  'gq',
  'tk',
  'ml',
  'cf',
  'ga',
  'zip',
  'mov',
  'buzz',
  'rest',
  'fit',
  'quest',
  'vip',
]);

interface OfficialBrandEntry {
  brand: string;
  domains: string[];
  tokens: string[];
}

const OFFICIAL_BRANDS: OfficialBrandEntry[] = [
  { brand: 'National Cybercrime Portal', domains: ['cybercrime.gov.in'], tokens: ['cybercrime'] },
  { brand: 'UIDAI / Aadhaar', domains: ['uidai.gov.in'], tokens: ['uidai', 'aadhaar', 'aadhar'] },
  {
    brand: 'Income Tax India',
    domains: ['incometax.gov.in', 'incometaxindia.gov.in'],
    tokens: ['incometax'],
  },
  { brand: 'DigiLocker', domains: ['digilocker.gov.in'], tokens: ['digilocker'] },
  { brand: 'Parivahan / e-Challan', domains: ['parivahan.gov.in'], tokens: ['parivahan', 'echallan'] },
  { brand: 'EPFO', domains: ['epfindia.gov.in'], tokens: ['epfindia'] },
  { brand: 'Passport Seva', domains: ['passportindia.gov.in'], tokens: ['passportindia'] },
  { brand: 'IRCTC', domains: ['irctc.co.in'], tokens: ['irctc'] },
  { brand: 'India Post', domains: ['indiapost.gov.in'], tokens: ['indiapost'] },
  { brand: 'India.gov.in', domains: ['india.gov.in'], tokens: [] },
  { brand: 'Reserve Bank of India (RBI)', domains: ['rbi.org.in'], tokens: [] },
  {
    brand: 'State Bank of India (SBI)',
    domains: ['onlinesbi.sbi', 'sbi.co.in', 'yonosbi.sbi'],
    tokens: ['onlinesbi', 'yonosbi', 'sbi'],
  },
  { brand: 'HDFC Bank', domains: ['hdfcbank.com', 'hdfcbank.net'], tokens: ['hdfcbank', 'hdfc'] },
  { brand: 'ICICI Bank', domains: ['icicibank.com'], tokens: ['icicibank', 'icici'] },
  { brand: 'Axis Bank', domains: ['axisbank.com'], tokens: ['axisbank'] },
  { brand: 'Kotak Mahindra Bank', domains: ['kotak.com', 'kotakbank.com'], tokens: ['kotakbank', 'kotak'] },
  { brand: 'Bank of Baroda', domains: ['bankofbaroda.in'], tokens: ['bankofbaroda'] },
  {
    brand: 'Punjab National Bank (PNB)',
    domains: ['pnbindia.in', 'netpnb.com'],
    tokens: ['pnbindia', 'netpnb'],
  },
  { brand: 'Canara Bank', domains: ['canarabank.com'], tokens: ['canarabank'] },
  {
    brand: 'Union Bank of India',
    domains: ['unionbankofindia.co.in'],
    tokens: ['unionbankofindia'],
  },
  { brand: 'NPCI / BHIM', domains: ['npci.org.in', 'bhimupi.org.in'], tokens: ['bhimupi'] },
  { brand: 'Paytm', domains: ['paytm.com', 'paytm.in'], tokens: ['paytm'] },
  { brand: 'PhonePe', domains: ['phonepe.com'], tokens: ['phonepe'] },
  { brand: 'Google', domains: ['google.com', 'google.co.in', 'gmail.com'], tokens: ['google', 'gmail'] },
  { brand: 'YouTube', domains: ['youtube.com', 'youtu.be'], tokens: ['youtube'] },
  { brand: 'WhatsApp', domains: ['whatsapp.com', 'wa.me'], tokens: ['whatsapp'] },
  { brand: 'Amazon', domains: ['amazon.in', 'amazon.com'], tokens: ['amazon'] },
  { brand: 'Flipkart', domains: ['flipkart.com'], tokens: ['flipkart'] },
  {
    brand: 'Microsoft',
    domains: ['microsoft.com', 'live.com', 'outlook.com'],
    tokens: ['microsoft', 'outlook'],
  },
  { brand: 'Apple', domains: ['apple.com', 'icloud.com'], tokens: ['icloud', 'apple'] },
  { brand: 'PayPal', domains: ['paypal.com'], tokens: ['paypal'] },
  { brand: 'Netflix', domains: ['netflix.com'], tokens: ['netflix'] },
  { brand: 'Facebook', domains: ['facebook.com', 'meta.com'], tokens: ['facebook'] },
  { brand: 'Instagram', domains: ['instagram.com'], tokens: ['instagram'] },
];

const MULTI_PART_SUFFIXES = new Set([
  'co.in',
  'gov.in',
  'nic.in',
  'org.in',
  'net.in',
  'ac.in',
  'edu.in',
  'res.in',
  'co.uk',
  'gov.uk',
  'org.uk',
  'com.au',
]);

function isIpv4(hostname: string): boolean {
  const match = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(hostname);
  if (!match) return false;
  return match.slice(1).every((part) => {
    const n = Number(part);
    return n >= 0 && n <= 255;
  });
}

function isIpv6(hostname: string): boolean {
  return hostname.startsWith('[') && hostname.endsWith(']') && hostname.includes(':');
}

function isDomainOrSubdomain(host: string, officialDomain: string): boolean {
  return host === officialDomain || host.endsWith(`.${officialDomain}`);
}

function normalizeHomoglyphs(input: string, oneAs: 'i' | 'l' = 'i'): string {
  return input
    .toLowerCase()
    .replace(/0/g, 'o')
    .replace(/1/g, oneAs)
    .replace(/3/g, 'e')
    .replace(/4/g, 'a')
    .replace(/5/g, 's')
    .replace(/8/g, 'b')
    .replace(/@/g, 'a')
    .replace(/rn/g, 'm')
    .replace(/vv/g, 'w')
    .replace(/cl/g, 'd');
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  const curr = new Array<number>(b.length + 1);

  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j++) {
      prev[j] = curr[j];
    }
  }
  return prev[b.length];
}

function extractRegistrableLabel(host: string): string {
  const parts = host.split('.').filter(Boolean);
  if (parts.length < 2) return parts[0] || '';
  const lastTwo = `${parts[parts.length - 2]}.${parts[parts.length - 1]}`;
  if (MULTI_PART_SUFFIXES.has(lastTwo) && parts.length >= 3) {
    return parts[parts.length - 3];
  }
  return parts[parts.length - 2];
}

function checkAuthenticity(
  host: string,
  hasAtTrick: boolean,
  prefixBeforeAt: string,
): {
  authenticity: LinkAuthenticity;
  matchedBrand: string | null;
  expectedOfficialDomain: string | null;
  reason: 'official' | 'token' | 'typosquat' | 'at_trick' | 'none';
} {
  // 1. Check exact or genuine subdomain match (only if no misleading @ authority trick)
  if (!hasAtTrick) {
    for (const entry of OFFICIAL_BRANDS) {
      const matchedDomain = entry.domains.find((d) => isDomainOrSubdomain(host, d));
      if (matchedDomain) {
        return {
          authenticity: 'official_match',
          matchedBrand: entry.brand,
          expectedOfficialDomain: matchedDomain,
          reason: 'official',
        };
      }
    }
  }

  // Build normalized candidate strings to inspect for brand impersonation
  const searchSurface = hasAtTrick ? `${prefixBeforeAt}.${host}` : host;
  const hostLabels = searchSurface.split(/[.\-_]+/).filter(Boolean);
  const coreLabel = extractRegistrableLabel(host);
  const normVariants = [
    searchSurface.toLowerCase(),
    normalizeHomoglyphs(searchSurface, 'i'),
    normalizeHomoglyphs(searchSurface, 'l'),
  ];
  const coreVariants = [
    coreLabel.toLowerCase(),
    normalizeHomoglyphs(coreLabel, 'i'),
    normalizeHomoglyphs(coreLabel, 'l'),
  ];

  // 2. Check for brand tokens embedded in a non-official host (e.g., hdfcbank.com.evil.xyz or amaz0n-prize.com)
  for (const entry of OFFICIAL_BRANDS) {
    for (const rawToken of entry.tokens) {
      const token = rawToken.toLowerCase();
      if (token.length <= 4) {
        const boundaryMatched = hostLabels.some((lbl) => {
          const l1 = lbl.toLowerCase();
          const l2 = normalizeHomoglyphs(lbl, 'i');
          const l3 = normalizeHomoglyphs(lbl, 'l');
          return l1 === token || l2 === token || l3 === token;
        });
        if (boundaryMatched) {
          return {
            authenticity: 'lookalike_warning',
            matchedBrand: entry.brand,
            expectedOfficialDomain: entry.domains[0],
            reason: hasAtTrick ? 'at_trick' : 'token',
          };
        }
      } else {
        const substringMatched = normVariants.some((variant) => variant.includes(token));
        if (substringMatched) {
          return {
            authenticity: 'lookalike_warning',
            matchedBrand: entry.brand,
            expectedOfficialDomain: entry.domains[0],
            reason: hasAtTrick ? 'at_trick' : 'token',
          };
        }
      }
    }
  }

  // 3. Check for close typosquatting on the core registrable label (e.g., hdfcbnk.com, paypa1.com, g00gle.in)
  if (!isIpv4(host) && !isIpv6(host) && coreLabel.length >= 4) {
    for (const entry of OFFICIAL_BRANDS) {
      for (const rawToken of entry.tokens) {
        const token = rawToken.toLowerCase();
        if (token.length < 5) continue;
        const maxDistance = token.length >= 7 ? 2 : 1;
        // Skip unrelated words that differ dramatically in length
        if (Math.abs(coreLabel.length - token.length) > maxDistance) continue;

        const isNearMatch = coreVariants.some((variant) => {
          const dist = levenshtein(variant, token);
          return dist > 0 && dist <= maxDistance;
        });

        if (isNearMatch) {
          return {
            authenticity: 'lookalike_warning',
            matchedBrand: entry.brand,
            expectedOfficialDomain: entry.domains[0],
            reason: 'typosquat',
          };
        }
      }
    }
  }

  return {
    authenticity: 'unverified',
    matchedBrand: null,
    expectedOfficialDomain: null,
    reason: 'none',
  };
}

/**
 * Purely local URL inspection.
 * NEVER visits, fetches, opens, or embeds the submitted URL.
 */
export function inspectUrlLocally(rawInput: string): LinkCheckResult {
  const trimmed = rawInput.trim();
  const findings: LinkFinding[] = [];

  if (!trimmed) {
    return {
      originalInput: '',
      parsedHost: null,
      protocol: null,
      verdict: 'needs_caution',
      authenticity: 'unverified',
      matchedBrand: null,
      expectedOfficialDomain: null,
      findings: [],
    };
  }

  // Block dangerous schemes before URL parsing
  const lowerTrimmed = trimmed.toLowerCase();
  if (
    lowerTrimmed.startsWith('javascript:') ||
    lowerTrimmed.startsWith('data:') ||
    lowerTrimmed.startsWith('vbscript:')
  ) {
    findings.push({
      id: 'dangerous-scheme',
      severity: 'caution',
      title: {
        en: 'Unsafe link format detected',
        kn: 'ಅಸುರಕ್ಷಿತ ಲಿಂಕ್ ವಿಧಾನ ಪತ್ತೆಯಾಗಿದೆ',
      },
      detail: {
        en: 'This text starts with a script or data instruction rather than a normal web address. Do not open or paste it into your browser bar.',
        kn: 'ಈ ಪಠ್ಯವು ಸಾಮಾನ್ಯ ವೆಬ್ ವಿಳಾಸದ ಬದಲು ಸ್ಕ್ರಿಪ್ಟ್ ಅಥವಾ ಡೇಟಾ ಸೂಚನೆಯೊಂದಿಗೆ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ. ಇದನ್ನು ತೆರೆಯಬೇಡಿ.',
      },
    });
    return {
      originalInput: trimmed,
      parsedHost: null,
      protocol: lowerTrimmed.split(':')[0] + ':',
      verdict: 'needs_caution',
      authenticity: 'unverified',
      matchedBrand: null,
      expectedOfficialDomain: null,
      findings,
    };
  }

  const hasExplicitScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed);
  const candidate = hasExplicitScheme ? trimmed : `https://${trimmed}`;

  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    findings.push({
      id: 'invalid-structure',
      severity: 'caution',
      title: {
        en: 'Unusual or broken link format',
        kn: 'ಅಸಾಮಾನ್ಯ ಅಥವಾ ದೋಷಪೂರಿತ ಲಿಂಕ್ ಸ್ವರೂಪ',
      },
      detail: {
        en: 'This does not look like a properly formatted web address. Be careful—scam messages sometimes contain broken or confusing text.',
        kn: 'ಇದು ಸರಿಯಾದ ವೆಬ್ ವಿಳಾಸದಂತೆ ಕಾಣುತ್ತಿಲ್ಲ. ವಂಚಕ ಸಂದೇಶಗಳಲ್ಲಿ ಹಲವೊಮ್ಮೆ ಗೊಂದಲಮಯ ಲಿಂಕ್‌ಗಳಿರುತ್ತವೆ, ಜಾಗರೂಕರಾಗಿರಿ.',
      },
    });
    return {
      originalInput: trimmed,
      parsedHost: null,
      protocol: null,
      verdict: 'needs_caution',
      authenticity: 'unverified',
      matchedBrand: null,
      expectedOfficialDomain: null,
      findings,
    };
  }

  const host = parsed.hostname.toLowerCase();
  const fullLower = parsed.href.toLowerCase();

  // Detect embedded @ authority trick before path
  const schemeEnd = hasExplicitScheme ? parsed.protocol.length + 2 : 0;
  const atIndex = trimmed.indexOf('@');
  const pathStart = trimmed.indexOf('/', schemeEnd);
  const hasAtTrick = Boolean(
    parsed.username || parsed.password || (atIndex !== -1 && (pathStart === -1 || atIndex < pathStart)),
  );
  const prefixBeforeAt = hasAtTrick && atIndex !== -1 ? trimmed.slice(schemeEnd, atIndex) : '';

  // Run originality / lookalike check first so other rules can stay accurate on verified official sites
  const authCheck = checkAuthenticity(host, hasAtTrick, prefixBeforeAt);

  if (authCheck.authenticity === 'lookalike_warning' && authCheck.matchedBrand && authCheck.expectedOfficialDomain) {
    findings.push({
      id: 'lookalike-domain',
      severity: 'caution',
      title: {
        en:
          authCheck.reason === 'typosquat'
            ? `Possible misspelled fake of ${authCheck.matchedBrand}`
            : `Possible fake / lookalike of ${authCheck.matchedBrand}`,
        kn:
          authCheck.reason === 'typosquat'
            ? `${authCheck.matchedBrand} ನ ತಪ್ಪಾದ ಅಕ್ಷರದ ನಕಲಿ ಲಿಂಕ್ ಆಗಿರಬಹುದು`
            : `${authCheck.matchedBrand} ನ ನಕಲಿ ಅಥವಾ ಹೋಲುವ ಲಿಂಕ್ ಆಗಿರಬಹುದು`,
      },
      detail: {
        en: `This address does NOT match the official website (${authCheck.expectedOfficialDomain}). Close the message and type the real address yourself or open the official app.`,
        kn: `ಈ ವಿಳಾಸವು ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ಗೆ (${authCheck.expectedOfficialDomain}) ಹೊಂದಿಕೆಯಾಗುವುದಿಲ್ಲ. ಸಂದೇಶವನ್ನು ಮುಚ್ಚಿ ನೇರವಾಗಿ ಅಧಿಕೃತ ಆ್ಯಪ್ ಅಥವಾ ವೆಬ್‌ಸೈಟ್ ತೆರೆಯಿರಿ.`,
      },
    });
  } else if (authCheck.authenticity === 'official_match' && authCheck.matchedBrand && authCheck.expectedOfficialDomain) {
    findings.push({
      id: 'official-match',
      severity: 'info',
      title: {
        en: `Matches verified official domain for ${authCheck.matchedBrand}`,
        kn: `${authCheck.matchedBrand} ನ ಅಧಿಕೃತ ಡೊಮೇನ್‌ಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ`,
      },
      detail: {
        en: `The main domain matches ${authCheck.expectedOfficialDomain}. Still make sure the connection uses https:// and be cautious of unexpected attachments or requests.`,
        kn: `ಮುಖ್ಯ ಡೊಮೇನ್ ${authCheck.expectedOfficialDomain} ಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ. ಆದರೂ ಸಂಪರ್ಕವು https:// ಇರುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ ಮತ್ತು ಅನಿರೀಕ್ಷಿತ ವಿನಂತಿಗಳ ಬಗ್ಗೆ ಎಚ್ಚರವಿರಲಿ.`,
      },
    });
  }

  // 1. Check scheme (HTTP vs HTTPS)
  if (hasExplicitScheme && parsed.protocol === 'http:') {
    findings.push({
      id: 'no-https',
      severity: 'caution',
      title: {
        en: 'Uses older unencrypted connection (http://)',
        kn: 'ಹಳೆಯ ಅಸುರಕ್ಷಿತ ಸಂಪರ್ಕವನ್ನು (http://) ಬಳಸುತ್ತದೆ',
      },
      detail: {
        en: 'Official banks and government websites use https://. Avoid entering any personal details on http:// sites.',
        kn: 'ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಮತ್ತು ಸರ್ಕಾರಿ ವೆಬ್‌ಸೈಟ್‌ಗಳು https:// ಬಳಸುತ್ತವೆ. http:// ತಾಣಗಳಲ್ಲಿ ವೈಯಕ್ತಿಕ ವಿವರಗಳನ್ನು ನೀಡಬೇಡಿ.',
      },
    });
  } else if (hasExplicitScheme && parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    findings.push({
      id: 'unusual-protocol',
      severity: 'caution',
      title: {
        en: `Unusual link type (${parsed.protocol})`,
        kn: `ಅಸಾಮಾನ್ಯ ಲಿಂಕ್ ಪ್ರಕಾರ (${parsed.protocol})`,
      },
      detail: {
        en: 'Standard websites use https://. An unexpected prefix may try to launch another app or file on your phone.',
        kn: 'ಸಾಮಾನ್ಯ ವೆಬ್‌ಸೈಟ್‌ಗಳು https:// ಬಳಸುತ್ತವೆ. ಬೇರೆ ರೀತಿಯ ಪೂರ್ವಪ್ರತ್ಯಯವು ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ ಅನ್ಯ ಆ್ಯಪ್ ಅಥವಾ ಫೈಲ್ ತೆರೆಯಬಹುದು.',
      },
    });
  }

  // 2. Embedded @ authority trick
  if (hasAtTrick) {
    findings.push({
      id: 'at-symbol',
      severity: 'caution',
      title: {
        en: 'Contains a misleading "@" symbol before the address',
        kn: 'ವಿಳಾಸದ ಮೊದಲು ಗೊಂದಲಮಯ "@" ಚಿಹ್ನೆ ಇದೆ',
      },
      detail: {
        en: 'Scammers put a trusted name before "@" to hide the real website that comes after it.',
        kn: 'ನಿಜವಾದ ವೆಬ್‌ಸೈಟ್ ಹೆಸರನ್ನು ಮರೆಮಾಚಲು ವಂಚಕರು "@" ಚಿಹ್ನೆಯ ಮೊದಲು ನಂಬಲರ್ಹ ಹೆಸರನ್ನು ಇಡುತ್ತಾರೆ.',
      },
    });
  }

  // 3. Raw IP address
  if (isIpv4(host) || isIpv6(host)) {
    findings.push({
      id: 'raw-ip',
      severity: 'caution',
      title: {
        en: 'Uses a raw number address instead of a website name',
        kn: 'ವೆಬ್‌ಸೈಟ್ ಹೆಸರಿನ ಬದಲು ಸಂಖ್ಯಾ ವಿಳಾಸವನ್ನು (IP) ಬಳಸುತ್ತದೆ',
      },
      detail: {
        en: 'Genuine banks, couriers, and government portals rarely ask citizens to open links made of raw IP numbers.',
        kn: 'ನಿಜವಾದ ಬ್ಯಾಂಕುಗಳು ಮತ್ತು ಸರ್ಕಾರಿ ಇಲಾಖೆಗಳು ಸಂಖ್ಯಾ ವಿಳಾಸದ ಲಿಂಕ್‌ಗಳನ್ನು ಕಳುಹಿಸುವುದಿಲ್ಲ.',
      },
    });
  }

  // 4. URL shortener
  if (URL_SHORTENERS.has(host) || Array.from(URL_SHORTENERS).some((s) => host.endsWith(`.${s}`))) {
    findings.push({
      id: 'shortener',
      severity: 'caution',
      title: {
        en: 'Shortened link hides the real destination',
        kn: 'ಚಿಕ್ಕದಾಗಿಸಿದ ಲಿಂಕ್ ನಿಜವಾದ ವೆಬ್‌ಸೈಟ್ ಅನ್ನು ಮರೆಮಾಡುತ್ತದೆ',
      },
      detail: {
        en: 'Link shorteners conceal where you will actually land. Do not tap shortened links received in unexpected SMS or WhatsApp messages.',
        kn: 'ಈ ಲಿಂಕ್ ನಿಮ್ಮನ್ನು ಎಲ್ಲಿಗೆ ಕರೆದೊಯ್ಯುತ್ತದೆ ಎಂದು ಮುಂಚಿತವಾಗಿ ತಿಳಿಯುವುದಿಲ್ಲ. ಅಪರಿಚಿತ SMS ಅಥವಾ WhatsApp ನಲ್ಲಿ ಬಂದ ಚಿಕ್ಕ ಲಿಂಕ್‌ಗಳನ್ನು ಒತ್ತಬೇಡಿ.',
      },
    });
  }

  // 5. Punycode lookalike check
  if (host.includes('xn--')) {
    findings.push({
      id: 'punycode',
      severity: 'caution',
      title: {
        en: 'Contains encoded lookalike characters (punycode)',
        kn: 'ನಕಲಿ ಅಕ್ಷರ ಸಂಕೇತವನ್ನು (punycode) ಹೊಂದಿದೆ',
      },
      detail: {
        en: 'Encoded website names are sometimes used to imitate familiar English letters and trick readers.',
        kn: 'ಪರಿಚಿತ ಇಂಗ್ಲಿಷ್ ಅಕ್ಷರಗಳಂತೆ ಕಾಣಲು ಮತ್ತು ಮೋಸಗೊಳಿಸಲು ಇಂತಹ ಸಂಕೇತಗಳನ್ನು ಬಳಸಬಹುದು.',
      },
    });
  }

  // 6. Subdomain depth & hyphen clutter (skip subdomain count alarm on verified official subdomains)
  const labels = host.split('.').filter(Boolean);
  if (!isIpv4(host) && labels.length >= 4 && authCheck.authenticity !== 'official_match') {
    findings.push({
      id: 'many-subdomains',
      severity: 'caution',
      title: {
        en: `Unusually long website address (${labels.length} parts)`,
        kn: `ಅಸಾಮಾನ್ಯವಾಗಿ ಉದ್ದವಾದ ವೆಬ್‌ಸೈಟ್ ವಿಳಾಸ (${labels.length} ಭಾಗಗಳು)`,
      },
      detail: {
        en: 'Scammers often add extra words before the real domain (like bank.secure.login.example.xyz). Only the last two parts identify the main site.',
        kn: 'ವಂಚಕರು ನಿಜವಾದ ಡೊಮೇನ್ ಮೊದಲು ಹಲವು ಪದಗಳನ್ನು ಸೇರಿಸುತ್ತಾರೆ. ಕೊನೆಯ ಎರಡು ಭಾಗಗಳು ಮಾತ್ರ ಮುಖ್ಯ ವೆಬ್‌ಸೈಟ್ ಅನ್ನು ಸೂಚಿಸುತ್ತವೆ.',
      },
    });
  }

  const hyphenCount = (host.match(/-/g) || []).length;
  if (hyphenCount >= 2 && authCheck.authenticity !== 'official_match') {
    findings.push({
      id: 'many-hyphens',
      severity: 'caution',
      title: {
        en: 'Multiple hyphens found in the website name',
        kn: 'ವೆಬ್‌ಸೈಟ್ ಹೆಸರಿನಲ್ಲಿ ಹಲವು ಹೈಫನ್ (-) ಚಿಹ್ನೆಗಳಿವೆ',
      },
      detail: {
        en: 'Lookalike scam domains frequently join words with dashes (for example, "bank-kyc-update-now").',
        kn: 'ನಕಲಿ ವೆಬ್‌ಸೈಟ್‌ಗಳು ಸಾಮಾನ್ಯವಾಗಿ ಪದಗಳನ್ನು ಹೈಫನ್‌ಗಳಿಂದ ಜೋಡಿಸುತ್ತವೆ (ಉದಾ: "bank-kyc-update").',
      },
    });
  }

  // 7. Unusual port
  if (parsed.port && parsed.port !== '80' && parsed.port !== '443') {
    findings.push({
      id: 'unusual-port',
      severity: 'caution',
      title: {
        en: `Uses an unusual connection port (:${parsed.port})`,
        kn: `ಅಸಾಮಾನ್ಯ ಸಂಪರ್ಕ ಪೋರ್ಟ್ (:${parsed.port}) ಬಳಸುತ್ತದೆ`,
      },
      detail: {
        en: 'Normal public websites rarely display a custom port number after the address.',
        kn: 'ಸಾಮಾನ್ಯ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ಗಳು ವಿಳಾಸದ ನಂತರ ಇಂತಹ ಪೋರ್ಟ್ ಸಂಖ್ಯೆಗಳನ್ನು ತೋರಿಸುವುದಿಲ್ಲ.',
      },
    });
  }

  // 8. Risky ending (TLD)
  const tld = labels[labels.length - 1];
  if (!isIpv4(host) && tld && HIGH_RISK_TLDS.has(tld)) {
    findings.push({
      id: 'uncommon-tld',
      severity: 'caution',
      title: {
        en: `Ends with ".${tld}", which is frequently abused`,
        kn: `".${tld}" ನಿಂದ ಕೊನೆಗೊಳ್ಳುತ್ತದೆ, ಇದು ವಂಚನೆಗಳಲ್ಲಿ ಹೆಚ್ಚು ಬಳಕೆಯಾಗುತ್ತದೆ`,
      },
      detail: {
        en:
          'Official Indian banks and government services normally end with .com, .in, .gov.in, or .nic.in—not low-cost endings like .' +
          tld +
          '.',
        kn: 'ಭಾರತದ ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಮತ್ತು ಸರ್ಕಾರಿ ತಾಣಗಳು ಸಾಮಾನ್ಯವಾಗಿ .com, .in, .gov.in ಅಥವಾ .nic.in ನಿಂದ ಕೊನೆಗೊಳ್ಳುತ್ತವೆ.',
      },
    });
  }

  // 9. Suspicious keywords (only flag finance/brand words on non-official domains)
  const activeKeywords =
    authCheck.authenticity === 'official_match'
      ? URGENCY_KEYWORDS
      : [...URGENCY_KEYWORDS, ...NON_OFFICIAL_FINANCE_KEYWORDS];
  const matchedKeywords = activeKeywords.filter((kw) => fullLower.includes(kw));
  if (matchedKeywords.length > 0) {
    const sampleList = matchedKeywords.slice(0, 4).join(', ');
    findings.push({
      id: 'keywords',
      severity: 'caution',
      title: {
        en: `Contains pressure or account keywords (${sampleList})`,
        kn: `ಒತ್ತಡ ಅಥವಾ ಖಾತೆಗೆ ಸಂಬಂಧಿಸಿದ ಪದಗಳಿವೆ (${sampleList})`,
      },
      detail: {
        en: 'These words often appear in urgency scams. Even if a site name looks familiar, open the official app directly instead of tapping a message link.',
        kn: 'ಇಂತಹ ಪದಗಳು ತುರ್ತು ವಂಚನೆಗಳಲ್ಲಿ ಹೆಚ್ಚಾಗಿ ಕಾಣಿಸುತ್ತವೆ. ಲಿಂಕ್ ಒತ್ತುವ ಬದಲು ನೇರವಾಗಿ ಅಧಿಕೃತ ಆ್ಯಪ್ ತೆರೆಯಿರಿ.',
      },
    });
  }

  // 10. Excessive length
  if (trimmed.length > 100) {
    findings.push({
      id: 'long-url',
      severity: 'info',
      title: {
        en: 'Very long web address',
        kn: 'ತುಂಬಾ ಉದ್ದವಾದ ವೆಬ್ ವಿಳಾಸ',
      },
      detail: {
        en: 'Long links can hide extra tracking codes or redirect destinations. Double-check who sent it before trusting it.',
        kn: 'ಉದ್ದವಾದ ಲಿಂಕ್‌ಗಳು ಹೆಚ್ಚುವರಿ ಟ್ರ್ಯಾಕಿಂಗ್ ಕೋಡ್‌ಗಳನ್ನು ಮರೆಮಾಡಬಹುದು. ನಂಬುವ ಮೊದಲು ಕಳುಹಿಸಿದವರನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
      },
    });
  }

  const hasCaution =
    authCheck.authenticity === 'lookalike_warning' || findings.some((f) => f.severity === 'caution');

  return {
    originalInput: trimmed,
    parsedHost: host || null,
    protocol: parsed.protocol || null,
    verdict: hasCaution ? 'needs_caution' : 'no_obvious_signs',
    authenticity: authCheck.authenticity,
    matchedBrand: authCheck.matchedBrand,
    expectedOfficialDomain: authCheck.expectedOfficialDomain,
    findings,
  };
}
