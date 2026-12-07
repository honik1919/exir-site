export type BackendProvider = 'static' | 'cloudflare' | 'supabase';

export interface OrderFormInput {
  fullName: string;
  company?: string;
  email?: string;
  phone: string;
  product: string;
  packageType: string;
  quantity?: string;
  message?: string;
  lang?: string;
  company_fax?: string; // Honeypot field
}

export interface SanitizedOrder {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  product: string;
  packageType: 'Bulk' | 'IBC' | 'Drum';
  quantity: string;
  message: string;
  lang: string;
}

export interface ValidationResult {
  valid: boolean;
  isBot?: boolean;
  error?: 'invalid_payload' | 'missing_required_fields' | 'invalid_email';
  data?: SanitizedOrder;
}

export interface OrderProcessResult {
  ok: boolean;
  status: number;
  mode: BackendProvider | 'honeypot';
  dropped?: boolean;
  error?: string;
  order?: SanitizedOrder;
}

const ALLOWED_PACKAGE_TYPES = new Set(['Bulk', 'IBC', 'Drum']);
const ALLOWED_LANGS = new Set(['fa', 'fa-af', 'tg', 'uz', 'en', 'tr', 'ru', 'ar']);

/**
 * Strips HTML tags, angle brackets, and non-printable control characters,
 * trims whitespace, and strictly clamps output to maxLen.
 */
export function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  const stripped = value
    .replace(/<[^>]*>?/g, '')
    .replace(/[<>]/g, '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();
  return stripped.slice(0, maxLen);
}

/**
 * Validates and sanitizes an incoming order submission.
 * Detects filled honeypot fields (`company_fax`) so bots are silently dropped.
 */
export function validateOrderPayload(raw: unknown): ValidationResult {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { valid: false, error: 'invalid_payload' };
  }

  const record = raw as Record<string, unknown>;

  // Honeypot check: real users never see or fill company_fax
  if (typeof record.company_fax === 'string' && record.company_fax.trim().length > 0) {
    return { valid: true, isBot: true };
  }

  const fullName = sanitizeText(record.fullName, 100);
  const phone = sanitizeText(record.phone, 30);
  const company = sanitizeText(record.company, 120);
  const email = sanitizeText(record.email, 160);
  const product = sanitizeText(record.product, 120);
  const rawPackage = sanitizeText(record.packageType, 20);
  const packageType: 'Bulk' | 'IBC' | 'Drum' = ALLOWED_PACKAGE_TYPES.has(rawPackage)
    ? (rawPackage as 'Bulk' | 'IBC' | 'Drum')
    : 'Bulk';
  const quantity = sanitizeText(record.quantity, 80);
  const message = sanitizeText(record.message, 2000);
  const rawLang = sanitizeText(record.lang, 5);
  const lang = ALLOWED_LANGS.has(rawLang) ? rawLang : 'fa';

  if (fullName.length < 2 || phone.length < 5) {
    return { valid: false, error: 'missing_required_fields' };
  }

  if (email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { valid: false, error: 'invalid_email' };
  }

  return {
    valid: true,
    isBot: false,
    data: {
      fullName,
      company,
      email,
      phone,
      product: product || 'Normal Butyl Acetate',
      packageType,
      quantity,
      message,
      lang,
    },
  };
}

/**
 * Sliding-window in-memory rate limiter (default: 3 requests per 10 minutes per key).
 */
export class SlidingWindowRateLimiter {
  private readonly store = new Map<string, number[]>();
  private readonly maxRequests: number;
  private readonly windowMs: number;

  constructor(maxRequests = 3, windowMs = 10 * 60 * 1000) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
  }

  check(key: string, nowMs = Date.now()): { allowed: boolean; remaining: number; retryAfterSec: number } {
    const normalizedKey = sanitizeText(key, 128) || 'anonymous';
    const cutoff = nowMs - this.windowMs;
    const recent = (this.store.get(normalizedKey) || []).filter((ts) => ts > cutoff);

    // Periodic pruning of expired keys so cache size remains bounded
    if (this.store.size > 1000) {
      for (const [k, timestamps] of this.store.entries()) {
        if (!timestamps.some((ts) => ts > cutoff)) {
          this.store.delete(k);
        }
      }
    }

    if (recent.length >= this.maxRequests) {
      const oldest = recent[0];
      const retryAfterSec = Math.max(1, Math.ceil((oldest + this.windowMs - nowMs) / 1000));
      this.store.set(normalizedKey, recent);
      return { allowed: false, remaining: 0, retryAfterSec };
    }

    recent.push(nowMs);
    this.store.set(normalizedKey, recent);
    return {
      allowed: true,
      remaining: Math.max(0, this.maxRequests - recent.length),
      retryAfterSec: 0,
    };
  }
}

export const serverOrderRateLimiter = new SlidingWindowRateLimiter(3, 10 * 60 * 1000);

/**
 * Validates external backend URLs to protect against SSRF (requires HTTPS and blocks private/loopback hosts).
 */
export function validateSafeHttpsUrl(rawUrl: string): URL {
  const parsed = new URL(rawUrl.trim());
  if (parsed.protocol !== 'https:') {
    throw new Error('Only HTTPS endpoints are permitted');
  }

  const host = parsed.hostname.toLowerCase();
  const isPrivateOrLoopback =
    host === 'localhost' ||
    host === '0.0.0.0' ||
    host === '::1' ||
    host.startsWith('127.') ||
    host.startsWith('10.') ||
    host.startsWith('192.168.') ||
    host.startsWith('169.254.') ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(host) ||
    host.endsWith('.local') ||
    host.endsWith('.internal');

  if (isPrivateOrLoopback) {
    throw new Error('Private or loopback endpoint URLs are not permitted');
  }

  return parsed;
}

export function getConfiguredProvider(): BackendProvider {
  const raw = (process.env.NEXT_PUBLIC_BACKEND_PROVIDER || 'static').trim().toLowerCase();
  if (raw === 'cloudflare' || raw === 'supabase') return raw;
  return 'static';
}

function isPlaceholderSecret(val: string | undefined): boolean {
  if (!val) return true;
  const trimmed = val.trim();
  return (
    trimmed.length === 0 ||
    trimmed.includes('xxxxxxxx') ||
    trimmed.toLowerCase().includes('your-')
  );
}

/**
 * Verifies a Cloudflare Turnstile token server-side when TURNSTILE_SECRET_KEY is configured.
 * Gracefully bypasses verification when Turnstile keys are unconfigured for local dev.
 */
export async function verifyTurnstileToken(
  token: string | undefined,
  remoteIp?: string
): Promise<{ ok: boolean; bypassed?: boolean; error?: string }> {
  const secretKey = process.env.TURNSTILE_SECRET_KEY;
  if (isPlaceholderSecret(secretKey)) {
    return { ok: true, bypassed: true };
  }

  if (!token || typeof token !== 'string' || token.trim().length < 10) {
    return { ok: false, error: 'missing_captcha_token' };
  }

  const formBody = new URLSearchParams();
  formBody.set('secret', secretKey!.trim());
  formBody.set('response', token.trim());
  if (remoteIp && remoteIp !== 'unknown') {
    formBody.set('remoteip', remoteIp);
  }

  const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: formBody.toString(),
    signal: AbortSignal.timeout(8000),
  });

  if (!verifyRes.ok) {
    return { ok: false, error: 'turnstile_unreachable' };
  }

  const result = (await verifyRes.json()) as { success?: boolean };
  if (!result.success) {
    return { ok: false, error: 'captcha_verification_failed' };
  }

  return { ok: true };
}

/**
 * Unified server-side order handler routing cleanly between static, cloudflare, and supabase modes.
 */
export async function processOrderSubmission(params: {
  payload: unknown;
  turnstileToken?: string;
  clientIp?: string;
  providerOverride?: BackendProvider;
}): Promise<OrderProcessResult> {
  const validation = validateOrderPayload(params.payload);

  // Silently accept & drop bot honeypot submissions
  if (validation.valid && validation.isBot) {
    return {
      ok: true,
      status: 200,
      mode: 'honeypot',
      dropped: true,
    };
  }

  const provider = params.providerOverride || getConfiguredProvider();

  // Enforce 3 submissions / 10 min per IP
  const rateCheck = serverOrderRateLimiter.check(params.clientIp || 'unknown');
  if (!rateCheck.allowed) {
    return {
      ok: false,
      status: 429,
      mode: provider,
      error: 'rate_limit_exceeded',
    };
  }

  if (!validation.valid || !validation.data) {
    return {
      ok: false,
      status: 400,
      mode: provider,
      error: validation.error || 'validation_failed',
    };
  }

  // Verify Turnstile captcha if configured
  const captchaCheck = await verifyTurnstileToken(params.turnstileToken, params.clientIp);
  if (!captchaCheck.ok) {
    return {
      ok: false,
      status: 400,
      mode: provider,
      error: captchaCheck.error || 'captcha_failed',
    };
  }

  const sanitized = validation.data;

  // 1. Static Mode
  if (provider === 'static') {
    return {
      ok: true,
      status: 200,
      mode: 'static',
      order: sanitized,
    };
  }

  // 2. Cloudflare Worker / D1 Mode
  if (provider === 'cloudflare') {
    const workerUrlRaw = process.env.CLOUDFLARE_WORKER_URL;
    if (!workerUrlRaw || workerUrlRaw.includes('your-subdomain.workers.dev')) {
      return { ok: false, status: 500, mode: 'cloudflare', error: 'cloudflare_worker_unconfigured' };
    }

    const safeWorkerUrl = validateSafeHttpsUrl(workerUrlRaw);
    const workerRes = await fetch(safeWorkerUrl.toString(), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'ExirPouyanOrderForm',
      },
      body: JSON.stringify({
        ...sanitized,
        submittedAt: new Date().toISOString(),
        captchaVerified: !captchaCheck.bypassed,
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!workerRes.ok) {
      return { ok: false, status: 502, mode: 'cloudflare', error: 'cloudflare_relay_failed' };
    }

    return { ok: true, status: 200, mode: 'cloudflare', order: sanitized };
  }

  // 3. Supabase Mode (Parameterized REST insert using Service Role Key on server)
  const supabaseUrlRaw = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrlRaw || !supabaseKey || supabaseUrlRaw.includes('your-project.supabase.co')) {
    return { ok: false, status: 500, mode: 'supabase', error: 'supabase_unconfigured' };
  }

  const safeSupabaseUrl = validateSafeHttpsUrl(supabaseUrlRaw);
  const insertEndpoint = `${safeSupabaseUrl.origin}/rest/v1/orders`;

  const sbRes = await fetch(insertEndpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: supabaseKey.trim(),
      Authorization: `Bearer ${supabaseKey.trim()}`,
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({
      full_name: sanitized.fullName,
      company: sanitized.company || null,
      email: sanitized.email || null,
      phone: sanitized.phone,
      product: sanitized.product,
      package_type: sanitized.packageType,
      quantity: sanitized.quantity || null,
      message: sanitized.message || null,
      lang: sanitized.lang,
    }),
    signal: AbortSignal.timeout(10000),
  });

  if (!sbRes.ok) {
    return { ok: false, status: 502, mode: 'supabase', error: 'supabase_insert_failed' };
  }

  return { ok: true, status: 200, mode: 'supabase', order: sanitized };
}
