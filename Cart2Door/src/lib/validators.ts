// ── PHONE VALIDATION ─────────────────────────────────────────────────────────
export const validatePhone = (phone: string): string | null => {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 0) return 'Phone number is required';
  if (digits.length !== 10) return 'Phone number must be exactly 10 digits';
  return null;
};

// ── ZIP CODE VALIDATION ───────────────────────────────────────────────────────
export const validateZipCode = (zip: string): string | null => {
  if (!zip) return 'Zip code is required';
  const usZip = /^\d{5}(-\d{4})?$/;
  const ukZip = /^[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2}$/i;
  const caZip = /^[A-Z]\d[A-Z]\s?\d[A-Z]\d$/i;
  const inZip = /^\d{6}$/;
  if (
    usZip.test(zip) ||
    ukZip.test(zip) ||
    caZip.test(zip) ||
    inZip.test(zip)
  ) return null;
  return 'Please enter a valid zip/postal code';
};

// ── EMAIL VALIDATION ──────────────────────────────────────────────────────────
const DISPOSABLE_DOMAINS = [
  'mailinator.com', 'guerrillamail.com', 'tempmail.com', 'throwam.com',
  'trashmail.com', 'yopmail.com', 'sharklasers.com', 'guerrillamailblock.com',
  'grr.la', 'guerrillamail.info', 'guerrillamail.biz', 'guerrillamail.de',
  'guerrillamail.net', 'guerrillamail.org', 'spam4.me', 'tempr.email',
  'discard.email', 'mailnull.com', 'spamgourmet.com', 'trashmail.at',
  'trashmail.io', 'trashmail.me', 'trashmail.net', 'dispostable.com',
  'maildrop.cc', 'spamherelots.com', 'spamhereplease.com', 'emailondeck.com',
  'fakeinbox.com', 'mailnesia.com', 'mailnull.com', 'spamfree24.org',
  'tempinbox.com', 'throwam.com', 'throwam.com', 'temp-mail.org',
  'getnada.com', 'anonaddy.com', 'spamgourmet.net', 'spamgourmet.org',
];

export const validateEmail = (email: string): string | null => {
  if (!email) return 'Email address is required';
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) return 'Please enter a valid email address';
  const domain = email.split('@')[1]?.toLowerCase();
  if (DISPOSABLE_DOMAINS.includes(domain)) {
    return 'Disposable email addresses are not allowed';
  }
  return null;
};

// ── COUNTRY CODES ─────────────────────────────────────────────────────────────
export const COUNTRY_CODES = [
  { code: '+1',   country: 'US', flag: '🇺🇸', name: 'United States' },
  { code: '+1',   country: 'CA', flag: '🇨🇦', name: 'Canada' },
  { code: '+44',  country: 'GB', flag: '🇬🇧', name: 'United Kingdom' },
  { code: '+91',  country: 'IN', flag: '🇮🇳', name: 'India' },
  { code: '+61',  country: 'AU', flag: '🇦🇺', name: 'Australia' },
  { code: '+52',  country: 'MX', flag: '🇲🇽', name: 'Mexico' },
  { code: '+49',  country: 'DE', flag: '🇩🇪', name: 'Germany' },
  { code: '+33',  country: 'FR', flag: '🇫🇷', name: 'France' },
  { code: '+39',  country: 'IT', flag: '🇮🇹', name: 'Italy' },
  { code: '+34',  country: 'ES', flag: '🇪🇸', name: 'Spain' },
  { code: '+55',  country: 'BR', flag: '🇧🇷', name: 'Brazil' },
  { code: '+81',  country: 'JP', flag: '🇯🇵', name: 'Japan' },
  { code: '+82',  country: 'KR', flag: '🇰🇷', name: 'South Korea' },
  { code: '+86',  country: 'CN', flag: '🇨🇳', name: 'China' },
  { code: '+65',  country: 'SG', flag: '🇸🇬', name: 'Singapore' },
  { code: '+971', country: 'AE', flag: '🇦🇪', name: 'UAE' },
  { code: '+966', country: 'SA', flag: '🇸🇦', name: 'Saudi Arabia' },
  { code: '+92',  country: 'PK', flag: '🇵🇰', name: 'Pakistan' },
  { code: '+880', country: 'BD', flag: '🇧🇩', name: 'Bangladesh' },
  { code: '+234', country: 'NG', flag: '🇳🇬', name: 'Nigeria' },
  { code: '+27',  country: 'ZA', flag: '🇿🇦', name: 'South Africa' },
  { code: '+20',  country: 'EG', flag: '🇪🇬', name: 'Egypt' },
  { code: '+60',  country: 'MY', flag: '🇲🇾', name: 'Malaysia' },
  { code: '+63',  country: 'PH', flag: '🇵🇭', name: 'Philippines' },
  { code: '+66',  country: 'TH', flag: '🇹🇭', name: 'Thailand' },
  { code: '+62',  country: 'ID', flag: '🇮🇩', name: 'Indonesia' },
  { code: '+64',  country: 'NZ', flag: '🇳🇿', name: 'New Zealand' },
  { code: '+31',  country: 'NL', flag: '🇳🇱', name: 'Netherlands' },
  { code: '+46',  country: 'SE', flag: '🇸🇪', name: 'Sweden' },
  { code: '+47',  country: 'NO', flag: '🇳🇴', name: 'Norway' },
  { code: '+45',  country: 'DK', flag: '🇩🇰', name: 'Denmark' },
  { code: '+358', country: 'FI', flag: '🇫🇮', name: 'Finland' },
  { code: '+41',  country: 'CH', flag: '🇨🇭', name: 'Switzerland' },
  { code: '+43',  country: 'AT', flag: '🇦🇹', name: 'Austria' },
  { code: '+32',  country: 'BE', flag: '🇧🇪', name: 'Belgium' },
  { code: '+351', country: 'PT', flag: '🇵🇹', name: 'Portugal' },
  { code: '+30',  country: 'GR', flag: '🇬🇷', name: 'Greece' },
  { code: '+48',  country: 'PL', flag: '🇵🇱', name: 'Poland' },
  { code: '+7',   country: 'RU', flag: '🇷🇺', name: 'Russia' },
  { code: '+380', country: 'UA', flag: '🇺🇦', name: 'Ukraine' },
  { code: '+90',  country: 'TR', flag: '🇹🇷', name: 'Turkey' },
  { code: '+972', country: 'IL', flag: '🇮🇱', name: 'Israel' },
  { code: '+98',  country: 'IR', flag: '🇮🇷', name: 'Iran' },
  { code: '+964', country: 'IQ', flag: '🇮🇶', name: 'Iraq' },
  { code: '+962', country: 'JO', flag: '🇯🇴', name: 'Jordan' },
  { code: '+961', country: 'LB', flag: '🇱🇧', name: 'Lebanon' },
  { code: '+94',  country: 'LK', flag: '🇱🇰', name: 'Sri Lanka' },
  { code: '+977', country: 'NP', flag: '🇳🇵', name: 'Nepal' },
  { code: '+54',  country: 'AR', flag: '🇦🇷', name: 'Argentina' },
  { code: '+56',  country: 'CL', flag: '🇨🇱', name: 'Chile' },
  { code: '+57',  country: 'CO', flag: '🇨🇴', name: 'Colombia' },
  { code: '+51',  country: 'PE', flag: '🇵🇪', name: 'Peru' },
];