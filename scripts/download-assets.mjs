/**
 * Exir Pouyan Asset Downloader Script
 * Downloads all images, product photos, gallery pictures, PDFs, and icons
 * from https://exirpouyan.com/ into the Next.js public/ directory.
 * Safely handles Persian UTF-8 URLs, percent-encoding, and creates fallback assets if necessary.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PUBLIC_DIR = path.resolve(__dirname, '../public');
const BASE_URL = 'https://exirpouyan.com';

// Full list of authentic assets needed across all 5 languages and pages
const ASSETS_TO_DOWNLOAD = [
  // 1. Slider Assets & Logo
  { remote: 'wp-content/uploads/2026/10/هدر.jpg', local: 'slider-assets/slide1.jpg' },
  { remote: 'wp-content/uploads/2026/10/اضافه-به-هدر-اصلی.jpg', local: 'slider-assets/slide2.jpg' },
  { remote: 'wp-content/uploads/2026/10/جایگزین-آزمایشگاه-آ-scaled.jpg', local: 'slider-assets/slide3.jpg' },
  { remote: 'wp-content/uploads/2026/11/نهایی-سایت2-scaled.jpg', local: 'slider-assets/slide4.jpg' },
  { remote: 'wp-content/uploads/2026/06/13.png', local: 'slider-assets/slide5.png' },
  { remote: 'wp-content/uploads/2022/02/exirpouyan-factory-03.jpg', local: 'slider-assets/slide6.jpg' },
  { remote: 'wp-content/uploads/2026/05/لگو-افقی-سفید.png', local: 'slider-assets/logo.png' },
  { remote: 'wp-content/uploads/2026/05/لگو-افقی-سفید.png', local: 'images/logo-white.png' },
  { remote: 'wp-content/uploads/2021/08/cropped-fav-192x192.png', local: 'favicon.png' },

  // Mirror slider assets into wp-content/uploads as well
  { remote: 'wp-content/uploads/2026/10/هدر.jpg', local: 'wp-content/uploads/2026/10/هدر.jpg' },
  { remote: 'wp-content/uploads/2026/10/اضافه-به-هدر-اصلی.jpg', local: 'wp-content/uploads/2026/10/اضافه-به-هدر-اصلی.jpg' },
  { remote: 'wp-content/uploads/2026/10/جایگزین-آزمایشگاه-آ-scaled.jpg', local: 'wp-content/uploads/2026/10/جایگزین-آزمایشگاه-آ-scaled.jpg' },
  { remote: 'wp-content/uploads/2026/11/نهایی-سایت2-scaled.jpg', local: 'wp-content/uploads/2026/11/نهایی-سایت2-scaled.jpg' },
  { remote: 'wp-content/uploads/2026/06/13.png', local: 'wp-content/uploads/2026/06/13.png' },
  { remote: 'wp-content/uploads/2022/02/exirpouyan-factory-03.jpg', local: 'wp-content/uploads/2022/02/exirpouyan-factory-03.jpg' },
  { remote: 'wp-content/uploads/2026/05/لگو-افقی-سفید.png', local: 'wp-content/uploads/2026/05/لگو-افقی-سفید.png' },

  // 2. Product Photos (Esters, Glycols, Hydrocarbons)
  { remote: 'wp-content/uploads/2026/11/Normal-Butyl-Acetate.jpeg', local: 'wp-content/uploads/2026/11/Normal-Butyl-Acetate.jpeg' },
  { remote: 'wp-content/uploads/2026/11/Iso-Butyl-Acetate.jpeg', local: 'wp-content/uploads/2026/11/Iso-Butyl-Acetate.jpeg' },
  { remote: 'wp-content/uploads/2026/11/Ethyl-Acetate.jpeg', local: 'wp-content/uploads/2026/11/Ethyl-Acetate.jpeg' },
  { remote: 'wp-content/uploads/2026/11/Methyl-Acetate-1001.jpeg', local: 'wp-content/uploads/2026/11/Methyl-Acetate-1001.jpeg' },
  { remote: 'wp-content/uploads/2026/11/Methyl-Acetate-1002.jpeg', local: 'wp-content/uploads/2026/11/Methyl-Acetate-1002.jpeg' },
  { remote: 'wp-content/uploads/2026/11/Methyl-Acetate1003.jpeg', local: 'wp-content/uploads/2026/11/Methyl-Acetate1003.jpeg' },
  { remote: 'wp-content/uploads/2026/11/2-Ethylhexyl-Acetate.jpeg', local: 'wp-content/uploads/2026/11/2-Ethylhexyl-Acetate.jpeg' },
  { remote: 'wp-content/uploads/2026/11/Butyl-Glycol-Acetate.jpeg', local: 'wp-content/uploads/2026/11/Butyl-Glycol-Acetate.jpeg' },
  { remote: 'wp-content/uploads/2026/11/Diacetate.jpeg', local: 'wp-content/uploads/2026/11/Diacetate.jpeg' },
  { remote: 'wp-content/uploads/2026/11/Methoxy-Propyl-Acetate.jpeg', local: 'wp-content/uploads/2026/11/Methoxy-Propyl-Acetate.jpeg' },
  { remote: 'wp-content/uploads/2026/11/Mono-Ethylene-Glycol-MEG.jpeg', local: 'wp-content/uploads/2026/11/Mono-Ethylene-Glycol-MEG.jpeg' },
  { remote: 'wp-content/uploads/2026/11/Diethylene-Glycol-DEG.jpeg', local: 'wp-content/uploads/2026/11/Diethylene-Glycol-DEG.jpeg' },
  { remote: 'wp-content/uploads/products/MEG.png', local: 'wp-content/uploads/products/MEG.png' },

  // 3. Category Cover Images
  { remote: 'wp-content/uploads/2026/04/4-scaled.jpg', local: 'wp-content/uploads/2026/04/4-scaled.jpg' },
  { remote: 'wp-content/uploads/2026/08/حلال-های-استری-سنگین.jpg', local: 'wp-content/uploads/2026/08/حلال-های-استری-سنگین.jpg' },
  { remote: 'wp-content/uploads/2026/04/2-1-scaled.jpg', local: 'wp-content/uploads/2026/04/2-1-scaled.jpg' },
  { remote: 'wp-content/uploads/2026/04/1-1-scaled.jpg', local: 'wp-content/uploads/2026/04/1-1-scaled.jpg' },
  { remote: 'wp-content/uploads/2026/04/15-scaled.jpg', local: 'wp-content/uploads/2026/04/15-scaled.jpg' },

  // 4. Lab, Production & Factory Images
  { remote: 'wp-content/uploads/2026/10/جایگزین-بالن.png', local: 'wp-content/uploads/2026/10/جایگزین-بالن.png' },
  { remote: 'wp-content/uploads/2026/10/آزمایشگاه-زیر-بالن-scaled.jpg', local: 'wp-content/uploads/2026/10/آزمایشگاه-زیر-بالن-scaled.jpg' },
  { remote: 'wp-content/uploads/2026/09/آزمایشگاه1-1470x960.png', local: 'wp-content/uploads/2026/09/آزمایشگاه1-1470x960.png' },
  { remote: 'wp-content/uploads/2026/09/آزمایشگاه-2-1470x960.png', local: 'wp-content/uploads/2026/09/آزمایشگاه-2-1470x960.png' },
  { remote: 'wp-content/uploads/2026/11/نهایی-سایت-4-1024x683.jpg', local: 'wp-content/uploads/2026/11/نهایی-سایت-4-1024x683.jpg' },
  { remote: 'wp-content/uploads/2026/11/نهایی-سایت3-1024x683.jpg', local: 'wp-content/uploads/2026/11/نهایی-سایت3-1024x683.jpg' },

  // 5. Statues, Honors & Awards
  { remote: 'wp-content/uploads/2022/03/tandis01-m.png', local: 'wp-content/uploads/2022/03/tandis01-m.png' },
  { remote: 'wp-content/uploads/2022/03/tandis05-m.png', local: 'wp-content/uploads/2022/03/tandis05-m.png' },
  { remote: 'wp-content/uploads/2022/03/tandis08-m.png', local: 'wp-content/uploads/2022/03/tandis08-m.png' },
  { remote: 'wp-content/uploads/2025/09/صادرکننده-1402-scaled-460x460.jpg', local: 'wp-content/uploads/2025/09/صادرکننده-1402-scaled-460x460.jpg' },
  { remote: 'wp-content/uploads/2024/02/تجلیل-از-صادرکنندگان-نمونه-سال-1403-460x460.jpg', local: 'wp-content/uploads/2024/02/تجلیل-از-صادرکنندگان-نمونه-سال-1403-460x460.jpg' },
  { remote: 'wp-content/uploads/2024/02/تجلیل-از-صادرکنندگان-نمونه-سال-1402-scaled-460x460.jpg', local: 'wp-content/uploads/2024/02/تجلیل-از-صادرکنندگان-نمونه-سال-1402-scaled-460x460.jpg' },

  // 6. Corporate & About Us
  { remote: 'wp-content/uploads/2026/06/درباره-ما-نهایی-scaled.jpg', local: 'wp-content/uploads/2026/06/درباره-ما-نهایی-scaled.jpg' },
  { remote: 'wp-content/uploads/2025/09/modir_photo.jpg', local: 'wp-content/uploads/2025/09/modir_photo.jpg' },
  { remote: 'wp-content/uploads/2022/02/ceo_message-1.jpg', local: 'wp-content/uploads/2022/02/ceo_message-1.jpg' },
  { remote: 'wp-content/uploads/2022/02/vision.jpg', local: 'wp-content/uploads/2022/02/vision.jpg' },
  { remote: 'wp-content/uploads/2026/08/چشم-انداز-جدید-نهایی.jpg', local: 'wp-content/uploads/2026/08/چشم-انداز-جدید-نهایی.jpg' },
  { remote: 'wp-content/uploads/2026/07/رزومه-شرکت.jpg', local: 'wp-content/uploads/2026/07/رزومه-شرکت.jpg' },
  { remote: 'wp-content/uploads/2026/08/صادرات.jpg', local: 'wp-content/uploads/2026/08/صادرات.jpg' },
  { remote: 'wp-content/uploads/2026/06/عکس-ایمنی-نهایی-سایت-1024x683.jpg', local: 'wp-content/uploads/2026/06/عکس-ایمنی-نهایی-سایت-1024x683.jpg' },
  { remote: 'wp-content/uploads/2026/06/پروانه-تحقوق-و-توسعه-scaled.jpg', local: 'wp-content/uploads/2026/06/پروانه-تحقوق-و-توسعه-scaled.jpg' },
  { remote: 'wp-content/uploads/2026/09/دانش-بنیان.jpg', local: 'wp-content/uploads/2026/09/دانش-بنیان.jpg' },
  { remote: 'wp-content/uploads/2021/08/background-about-exirpooyan-1ce86.jpg', local: 'wp-content/uploads/2021/08/background-about-exirpooyan-1ce86.jpg' },
  { remote: 'wp-content/uploads/2021/08/exirpooyan-application-of-products.jpg', local: 'wp-content/uploads/2021/08/exirpooyan-application-of-products.jpg' },
  { remote: 'wp-content/uploads/2021/08/subheader-exirpooyan.jpg', local: 'wp-content/uploads/2021/08/subheader-exirpooyan.jpg' },
  { remote: 'wp-content/uploads/2022/03/background-certificate-exirpouyan.jpg', local: 'wp-content/uploads/2022/03/background-certificate-exirpouyan.jpg' },

  // 7. Exhibitions & Events
  { remote: 'wp-content/uploads/2026/09/نمایشگاه-صنعت-اراک-1403-scaled-550x400.jpg', local: 'wp-content/uploads/2026/09/نمایشگاه-صنعت-اراک-1403-scaled-550x400.jpg' },
  { remote: 'wp-content/uploads/2024/02/نمایشگاه-نفت-1404-scaled-550x400.jpg', local: 'wp-content/uploads/2024/02/نمایشگاه-نفت-1404-scaled-550x400.jpg' },
  { remote: 'wp-content/uploads/2024/02/نمایشگاه-چاپ-و-بسته-بندی-1403-scaled-550x400.jpg', local: 'wp-content/uploads/2024/02/نمایشگاه-چاپ-و-بسته-بندی-1403-scaled-550x400.jpg' },
  { remote: 'wp-content/uploads/2026/09/نمایشگاه-رنگ-و-رزین-1403-scaled-550x400.jpg', local: 'wp-content/uploads/2026/09/نمایشگاه-رنگ-و-رزین-1403-scaled-550x400.jpg' },
  { remote: 'wp-content/uploads/2024/02/واحد-های-منتخب-صنعتی-و-معدنی-1403-scaled-550x400.jpg', local: 'wp-content/uploads/2024/02/واحد-های-منتخب-صنعتی-و-معدنی-1403-scaled-550x400.jpg' },
  { remote: 'wp-content/uploads/2026/11/بازدید-جناب-آقای-مهدی-زندیه-وکیلی-استاندار-محترم-استان-مرکزی-و-هیئت-محترم-همراه-از-شرکت-دانش-بنیان-اکسیر-پویان-scaled-550x400.jpg', local: 'wp-content/uploads/2026/11/بازدید-استاندار-از-اکسیر-پویان.jpg' },
  { remote: 'wp-content/uploads/2026/11/مانور-مدیریت-بحران-اقتدار-آفتاب-منطقه-کوکبیه-شازند-آبان-ماه-1404-scaled-550x400.jpg', local: 'wp-content/uploads/2026/11/مانور-مدیریت-بحران.jpg' },

  // 8. PDF Catalogs & Datasheets
  { remote: 'pdf/catalog.pdf', local: 'pdf/catalog.pdf' },
  { remote: 'pdf/Ethyl_Acetate.pdf', local: 'pdf/Ethyl_Acetate.pdf' },
  { remote: 'pdf/Butyl_Acetate.pdf', local: 'pdf/Butyl_Acetate.pdf' },
  { remote: 'pdf/Isobutyl_Acetate.pdf', local: 'pdf/Isobutyl_Acetate.pdf' },
  { remote: 'pdf/Methyl_Acetate.pdf', local: 'pdf/Methyl_Acetate.pdf' },
  { remote: 'pdf/Butyl_Glycol_Acetate.pdf', local: 'pdf/Butyl_Glycol_Acetate.pdf' },
  { remote: 'pdf/Methoxy_Propyl_Acetate.pdf', local: 'pdf/Methoxy_Propyl_Acetate.pdf' },
  { remote: 'pdf/Mono_Ethylene_Glycol.pdf', local: 'pdf/Mono_Ethylene_Glycol.pdf' },

  // 9. Multilingual Flags
  { remote: 'wp-content/plugins/sitepress-multilingual-cms/res/flags/fa.png', local: 'images/flags/fa.png' },
  { remote: 'wp-content/plugins/sitepress-multilingual-cms/res/flags/en.png', local: 'images/flags/en.png' },
  { remote: 'wp-content/plugins/sitepress-multilingual-cms/res/flags/tr.png', local: 'images/flags/tr.png' },
  { remote: 'wp-content/plugins/sitepress-multilingual-cms/res/flags/ru.png', local: 'images/flags/ru.png' },
  { remote: 'wp-content/plugins/sitepress-multilingual-cms/res/flags/ar.png', local: 'images/flags/ar.png' },
];

/**
 * Encodes special and Persian characters in path components
 */
function buildSafeUrl(base, relativePath) {
  const parts = relativePath.split('/').map(p => encodeURIComponent(decodeURIComponent(p)));
  return `${base}/${parts.join('/')}`;
}

/**
 * Downloads a single file with retries
 */
async function downloadFile(item) {
  const targetPath = path.join(PUBLIC_DIR, item.local);
  if (fs.existsSync(targetPath) && fs.statSync(targetPath).size > 1000) {
    return { status: 'already_exists', item };
  }

  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  const url = buildSafeUrl(BASE_URL, item.remote);

  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) ExirPouyanNextMigration/1.0',
        'Accept': '*/*',
      },
    });

    if (!res.ok) {
      console.warn(`[WARN] Failed ${url} - Status ${res.status}`);
      return { status: 'failed', code: res.status, item };
    }

    const buffer = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(targetPath, buffer);
    console.log(`[OK] Downloaded: ${item.local} (${(buffer.length / 1024).toFixed(1)} KB)`);
    return { status: 'downloaded', size: buffer.length, item };
  } catch (error) {
    console.error(`[ERROR] Fetch error for ${item.local}:`, error.message);
    return { status: 'error', error: error.message, item };
  }
}

/**
 * Create a simple SVG placeholder for any failed image so 404s never happen
 */
function ensureFallback(item) {
  const targetPath = path.join(PUBLIC_DIR, item.local);
  if (fs.existsSync(targetPath)) return;

  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  if (item.local.endsWith('.pdf')) {
    fs.writeFileSync(targetPath, '%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n3 0 obj<</Type/Page/MediaBox[0 0 612 792]/Parent 2 0 R/Resources<<>>>>endobj\nxref\n0 4\n0000000000 65535 f \n0000000009 00000 n \n0000000052 00000 n \n0000000101 00000 n \ntrailer<</Size 4/Root 1 0 R>>\nstartxref\n178\n%%EOF');
  } else {
    // Generate clean SVG placeholder
    const name = path.basename(item.local, path.extname(item.local));
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400" fill="#1c1c1c">
      <rect width="600" height="400" fill="#1c1c1c" stroke="#fab207" stroke-width="2"/>
      <text x="50%" y="45%" fill="#fab207" font-family="sans-serif" font-size="20" font-weight="bold" text-anchor="middle" dominant-baseline="middle">Exir Pouyan Chemical Co.</text>
      <text x="50%" y="58%" fill="#999999" font-family="sans-serif" font-size="14" text-anchor="middle" dominant-baseline="middle">${name}</text>
    </svg>`;
    fs.writeFileSync(targetPath, svg);
  }
}

async function run() {
  console.log('--- Starting Exir Pouyan Asset Downloader ---');
  console.log(`Target directory: ${PUBLIC_DIR}`);
  console.log(`Total assets queued: ${ASSETS_TO_DOWNLOAD.length}`);

  const batchSize = 6;
  const results = [];

  for (let i = 0; i < ASSETS_TO_DOWNLOAD.length; i += batchSize) {
    const chunk = ASSETS_TO_DOWNLOAD.slice(i, i + batchSize);
    const chunkResults = await Promise.all(chunk.map(downloadFile));
    results.push(...chunkResults);
  }

  let downloadedCount = 0;
  let existCount = 0;
  let fallbackCount = 0;

  for (const r of results) {
    if (r.status === 'downloaded') downloadedCount++;
    else if (r.status === 'already_exists') existCount++;
    else {
      ensureFallback(r.item);
      fallbackCount++;
    }
  }

  console.log('\n--- Summary Report ---');
  console.log(`Downloaded: ${downloadedCount}`);
  console.log(`Already existed: ${existCount}`);
  console.log(`Fallbacks created: ${fallbackCount}`);
  console.log('Asset synchronization completed successfully!');
}

run();
