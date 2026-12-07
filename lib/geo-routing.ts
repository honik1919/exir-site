export const SUPPORTED_LOCALES = [
  'fa',
  'fa-af',
  'tg',
  'uz',
  'en',
  'tr',
  'ru',
  'ar',
] as const;

export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

export const PREFERRED_LANG_STORAGE_KEY = 'exir_preferred_lang';
export const PREFERRED_LANG_COOKIE_NAME = 'exir_preferred_lang';

export function isSupportedLocale(value: unknown): value is SupportedLocale {
  return (
    typeof value === 'string' &&
    (SUPPORTED_LOCALES as readonly string[]).includes(value.trim().toLowerCase())
  );
}

export function normalizeLocale(value: unknown): SupportedLocale | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim().toLowerCase();
  if (isSupportedLocale(trimmed)) return trimmed;
  return null;
}

/**
 * Maps ISO 3166-1 alpha-2 country codes (e.g. from Cloudflare `cf-ipcountry`)
 * to the corresponding regional locale subpath.
 */
export function resolveLocaleFromCountry(countryCode: string | null | undefined): SupportedLocale {
  if (!countryCode || typeof countryCode !== 'string') return 'en';
  const cc = countryCode.trim().toUpperCase();

  switch (cc) {
    case 'IR':
      return 'fa';
    case 'AF':
      return 'fa-af';
    case 'TJ':
      return 'tg';
    case 'UZ':
      return 'uz';
    case 'TR':
      return 'tr';
    case 'RU':
    case 'BY':
    case 'KZ':
      return 'ru';
    case 'AE':
    case 'IQ':
    case 'SA':
    case 'OM':
    case 'QA':
    case 'KW':
      return 'ar';
    default:
      return 'en';
  }
}

/**
 * Maps browser Accept-Language / navigator.languages list to a supported locale.
 */
export function resolveLocaleFromNavigator(
  languages: readonly string[] | string | null | undefined
): SupportedLocale {
  const list = Array.isArray(languages)
    ? languages
    : typeof languages === 'string'
    ? [languages]
    : [];

  for (const raw of list) {
    if (typeof raw !== 'string') continue;
    const tag = raw.trim().toLowerCase();
    if (!tag) continue;

    if (tag === 'fa-af' || tag.startsWith('prs')) return 'fa-af';
    if (tag === 'fa' || tag.startsWith('fa-')) return 'fa';
    if (tag === 'tg' || tag.startsWith('tg-')) return 'tg';
    if (tag === 'uz' || tag.startsWith('uz-')) return 'uz';
    if (tag === 'tr' || tag.startsWith('tr-')) return 'tr';
    if (tag === 'ru' || tag.startsWith('ru-') || tag.startsWith('be') || tag.startsWith('kk')) {
      return 'ru';
    }
    if (tag === 'ar' || tag.startsWith('ar-')) return 'ar';
    if (tag === 'en' || tag.startsWith('en-')) return 'en';
  }

  return 'en';
}

const CRAWLER_UA_PATTERN =
  /(googlebot|bingbot|yandex|baiduspider|duckduckbot|slurp|applebot|facebookexternalhit|twitterbot|linkedinbot|semrushbot|ahrefsbot|mj12bot|petalbot|bytespider|gptbot|claudebot|crawler|spider|headlesschrome.*lighthouse)/i;

export function isSearchCrawler(userAgent: string | null | undefined): boolean {
  if (!userAgent || typeof userAgent !== 'string') return false;
  return CRAWLER_UA_PATTERN.test(userAgent);
}

export function isGeoRoutingEnabled(): boolean {
  const raw = (process.env.NEXT_PUBLIC_ENABLE_GEO_ROUTING ?? 'true').trim().toLowerCase();
  return raw !== 'false' && raw !== '0' && raw !== 'no';
}

export function readCookieValue(cookieHeader: string, name: string): string | null {
  if (!cookieHeader) return null;
  const parts = cookieHeader.split(';');
  for (const part of parts) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    if (key === name) {
      return decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return null;
}

export function getSavedPreferredLocale(): SupportedLocale | null {
  if (typeof window === 'undefined') return null;
  try {
    const stored = window.localStorage.getItem(PREFERRED_LANG_STORAGE_KEY);
    const fromStorage = normalizeLocale(stored);
    if (fromStorage) return fromStorage;
  } catch {
    // Ignore storage access restriction
  }

  try {
    const fromCookie = normalizeLocale(
      readCookieValue(document.cookie, PREFERRED_LANG_COOKIE_NAME)
    );
    if (fromCookie) return fromCookie;
  } catch {
    // Ignore cookie read restriction
  }

  return null;
}

export function savePreferredLocale(lang: SupportedLocale): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PREFERRED_LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage write restriction
  }
  try {
    document.cookie = `${PREFERRED_LANG_COOKIE_NAME}=${encodeURIComponent(
      lang
    )}; path=/; max-age=31536000; SameSite=Lax`;
  } catch {
    // Ignore cookie write restriction
  }
}

/**
 * Resolves the target locale for a visitor landing on `/` when geo-routing is active.
 * Priority:
 *  1. Manual preference stored in localStorage / cookie
 *  2. Country header/hint (`cf-ipcountry` / `countryCode`)
 *  3. Browser navigator languages
 */
export function resolveGatewayTargetLocale(params: {
  savedPreference?: string | null;
  countryCode?: string | null;
  navigatorLanguages?: readonly string[] | string | null;
}): SupportedLocale {
  const manual = normalizeLocale(params.savedPreference);
  if (manual) return manual;

  if (params.countryCode && params.countryCode.trim().length === 2) {
    return resolveLocaleFromCountry(params.countryCode);
  }

  return resolveLocaleFromNavigator(params.navigatorLanguages);
}
