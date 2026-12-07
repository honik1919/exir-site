/**
 * Generates public/robots.txt and public/_headers based on NEXT_PUBLIC_ALLOW_CRAWLING.
 * Ensures staging deployments never get indexed by search engines while production allows full crawling.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PUBLIC_DIR = path.resolve(__dirname, '../public');

const allowCrawling = process.env.NEXT_PUBLIC_ALLOW_CRAWLING === 'true';

fs.mkdirSync(PUBLIC_DIR, { recursive: true });

const robotsContent = allowCrawling
  ? `User-agent: *
Allow: /

Sitemap: https://exirpouyan.com/sitemap.xml
`
  : `User-agent: *
Disallow: /
`;

const headersContent = `/*
  X-Robots-Tag: ${allowCrawling ? 'index, follow' : 'noindex, nofollow'}
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()

/fonts/*
  Cache-Control: public, max-age=31536000, immutable

/slider-assets/*
  Cache-Control: public, max-age=2592000

/wp-content/*
  Cache-Control: public, max-age=2592000
`;

fs.writeFileSync(path.join(PUBLIC_DIR, 'robots.txt'), robotsContent, 'utf-8');
fs.writeFileSync(path.join(PUBLIC_DIR, '_headers'), headersContent, 'utf-8');

console.log(
  `[SEO] Generated robots.txt and _headers (ALLOW_CRAWLING=${allowCrawling})`
);
