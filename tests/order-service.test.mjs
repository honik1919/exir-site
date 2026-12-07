import test from 'node:test';
import assert from 'node:assert/strict';
import {
  sanitizeText,
  validateOrderPayload,
  SlidingWindowRateLimiter,
  validateSafeHttpsUrl,
  processOrderSubmission,
} from '../lib/order-service.ts';

test('sanitizeText strips HTML tags, control chars, and clamps max length', () => {
  const dirty = '  <script>alert(1)</script>Hello\u0007World<>  ';
  assert.equal(sanitizeText(dirty, 50), 'alert(1)HelloWorld');

  const longText = 'A'.repeat(250);
  assert.equal(sanitizeText(longText, 100).length, 100);
});

test('validateOrderPayload enforces required fields, valid email, length caps, and detects honeypot', () => {
  // Missing required fields
  const missing = validateOrderPayload({ fullName: 'A', phone: '123' });
  assert.equal(missing.valid, false);
  assert.equal(missing.error, 'missing_required_fields');

  // Invalid email
  const badEmail = validateOrderPayload({
    fullName: 'Ali Rezaei',
    phone: '+989121234567',
    email: 'not-an-email',
  });
  assert.equal(badEmail.valid, false);
  assert.equal(badEmail.error, 'invalid_email');

  // Filled honeypot triggers silent bot flag
  const bot = validateOrderPayload({
    fullName: 'Spam Bot',
    phone: '+989121234567',
    company_fax: '555-1234',
  });
  assert.equal(bot.valid, true);
  assert.equal(bot.isBot, true);

  // Valid payload clamps to 100 / 30 / 2000 and strips HTML
  const valid = validateOrderPayload({
    fullName: `<b>${'X'.repeat(140)}</b>`,
    phone: '+989123456789012345678901234567890',
    message: '<i>Test</i> ' + 'M'.repeat(2500),
    packageType: 'IBC',
    lang: 'en',
  });
  assert.equal(valid.valid, true);
  assert.equal(valid.isBot, false);
  assert.equal(valid.data?.fullName.length, 100);
  assert.equal(valid.data?.phone.length, 30);
  assert.equal(valid.data?.message.length, 2000);
  assert.equal(valid.data?.packageType, 'IBC');
  assert.equal(valid.data?.lang, 'en');

  for (const regionalLang of ['fa-af', 'tg', 'uz']) {
    const res = validateOrderPayload({
      fullName: 'Regional Buyer',
      phone: '+93700123456',
      lang: regionalLang,
    });
    assert.equal(res.valid, true);
    assert.equal(res.data?.lang, regionalLang);
  }
});

test('SlidingWindowRateLimiter allows up to 3 requests in 10 minutes and resets afterwards', () => {
  const limiter = new SlidingWindowRateLimiter(3, 10 * 60 * 1000);
  const start = 1_700_000_000_000;

  assert.equal(limiter.check('1.2.3.4', start).allowed, true);
  assert.equal(limiter.check('1.2.3.4', start + 1000).allowed, true);
  assert.equal(limiter.check('1.2.3.4', start + 2000).allowed, true);

  const fourth = limiter.check('1.2.3.4', start + 3000);
  assert.equal(fourth.allowed, false);
  assert.ok(fourth.retryAfterSec > 0);

  // Separate IP remains unaffected
  assert.equal(limiter.check('5.6.7.8', start + 3000).allowed, true);

  // Window expires after 10 minutes + 1ms
  assert.equal(limiter.check('1.2.3.4', start + 10 * 60 * 1000 + 1).allowed, true);
});

test('validateSafeHttpsUrl blocks non-HTTPS, loopback, and private network endpoints', () => {
  const okUrl = validateSafeHttpsUrl('https://exir-api.example-worker.workers.dev/orders');
  assert.equal(okUrl.hostname, 'exir-api.example-worker.workers.dev');

  assert.throws(() => validateSafeHttpsUrl('http://example.com'));
  assert.throws(() => validateSafeHttpsUrl('https://localhost:8787'));
  assert.throws(() => validateSafeHttpsUrl('https://127.0.0.1/api'));
  assert.throws(() => validateSafeHttpsUrl('https://169.254.169.254/latest'));
  assert.throws(() => validateSafeHttpsUrl('https://10.0.0.5/hook'));
  assert.throws(() => validateSafeHttpsUrl('https://192.168.1.10/hook'));
});

test('processOrderSubmission handles honeypot drop, static mode, unconfigured cloudflare/supabase, and rate limits', async () => {
  // Honeypot silent drop
  const botRes = await processOrderSubmission({
    payload: { fullName: 'Bot', phone: '+989121112233', company_fax: 'spam' },
    clientIp: '198.51.100.1',
    providerOverride: 'static',
  });
  assert.equal(botRes.ok, true);
  assert.equal(botRes.status, 200);
  assert.equal(botRes.mode, 'honeypot');
  assert.equal(botRes.dropped, true);

  // Static mode succeeds 3 times then hits rate limit on 4th
  const validPayload = {
    fullName: 'Sara Mohammadi',
    phone: '+989121112233',
    product: 'Normal Butyl Acetate',
    packageType: 'Bulk',
    lang: 'fa',
  };
  for (let i = 0; i < 3; i++) {
    const res = await processOrderSubmission({
      payload: validPayload,
      clientIp: '198.51.100.50',
      providerOverride: 'static',
    });
    assert.equal(res.ok, true);
    assert.equal(res.mode, 'static');
  }
  const blocked = await processOrderSubmission({
    payload: validPayload,
    clientIp: '198.51.100.50',
    providerOverride: 'static',
  });
  assert.equal(blocked.ok, false);
  assert.equal(blocked.status, 429);
  assert.equal(blocked.error, 'rate_limit_exceeded');

  // Unconfigured cloudflare & supabase fail cleanly with 500
  const cfUnconfigured = await processOrderSubmission({
    payload: validPayload,
    clientIp: '198.51.100.51',
    providerOverride: 'cloudflare',
  });
  assert.equal(cfUnconfigured.ok, false);
  assert.equal(cfUnconfigured.status, 500);

  const sbUnconfigured = await processOrderSubmission({
    payload: validPayload,
    clientIp: '198.51.100.52',
    providerOverride: 'supabase',
  });
  assert.equal(sbUnconfigured.ok, false);
  assert.equal(sbUnconfigured.status, 500);
});
