import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  SITE_LANGUAGES,
  PRODUCTS_DATA,
  NAVIGATION_MENUS,
  COMMON_TEXTS,
} from '../lib/content.ts';
import { HOME_CONTENT } from '../lib/home-data.ts';
import { CORPORATE_CONTENT } from '../lib/corporate-data.ts';
import { safeAssetSrc } from '../lib/utils.ts';
import {
  SUPPORTED_LOCALES,
  resolveLocaleFromCountry,
  resolveLocaleFromNavigator,
  isSearchCrawler,
  resolveGatewayTargetLocale,
} from '../lib/geo-routing.ts';

const ALL_LANGS = ['fa', 'fa-af', 'tg', 'uz', 'en', 'tr', 'ru', 'ar'];

test('SITE_LANGUAGES contains all 8 required languages with correct text directions and flag assets', () => {
  const codes = SITE_LANGUAGES.map((l) => l.code);
  assert.deepEqual([...codes].sort(), [...ALL_LANGS].sort());
  assert.deepEqual([...SUPPORTED_LOCALES].sort(), [...ALL_LANGS].sort());

  const dirMap = Object.fromEntries(SITE_LANGUAGES.map((l) => [l.code, l.dir]));
  assert.equal(dirMap.fa, 'rtl');
  assert.equal(dirMap['fa-af'], 'rtl');
  assert.equal(dirMap.ar, 'rtl');
  assert.equal(dirMap.tg, 'ltr');
  assert.equal(dirMap.uz, 'ltr');
  assert.equal(dirMap.en, 'ltr');
  assert.equal(dirMap.tr, 'ltr');
  assert.equal(dirMap.ru, 'ltr');

  for (const langObj of SITE_LANGUAGES) {
    const flagPath = path.join(process.cwd(), 'public', langObj.flag);
    assert.ok(fs.existsSync(flagPath), `Missing flag asset: ${flagPath}`);
  }
});

test('PRODUCTS_DATA contains all 14 chemical products across 4 categories', () => {
  assert.equal(PRODUCTS_DATA.length, 14);

  const categories = new Set(PRODUCTS_DATA.map((p) => p.categorySlug));
  assert.ok(categories.has('light-ester-solvents'));
  assert.ok(categories.has('heavy-ester-solvents'));
  assert.ok(categories.has('hydrocarbons'));
  assert.ok(categories.has('ethylene-glycol'));
});

test('Every product has complete translations in all 8 locales and existing local public assets', () => {
  for (const product of PRODUCTS_DATA) {
    assert.ok(product.slug, 'Product slug is required');
    assert.ok(product.image.startsWith('/'), `Product ${product.slug} must have local public image`);
    assert.ok(product.pdf.startsWith('/'), `Product ${product.slug} must have local public pdf`);

    const imgDiskPath = path.join(process.cwd(), 'public', product.image);
    const pdfDiskPath = path.join(process.cwd(), 'public', product.pdf);
    assert.ok(fs.existsSync(imgDiskPath), `Missing public image file: ${imgDiskPath}`);
    assert.ok(fs.existsSync(pdfDiskPath), `Missing public pdf file: ${pdfDiskPath}`);

    for (const lang of ALL_LANGS) {
      const trans = product.translations[lang];
      assert.ok(trans, `Missing translation ${lang} for ${product.slug}`);
      assert.ok(trans.title.length > 2, `Title too short for ${product.slug} in ${lang}`);
      assert.ok(trans.categoryTitle.length > 2, `Category title missing for ${product.slug} in ${lang}`);
      assert.ok(trans.description.length > 20, `Description too short for ${product.slug} in ${lang}`);
      assert.ok(trans.applications.length > 0, `Applications missing for ${product.slug} in ${lang}`);
      assert.ok(trans.packaging.length > 0, `Packaging options missing for ${product.slug} in ${lang}`);
    }
  }
});

test('HOME_CONTENT and CORPORATE_CONTENT cover all 8 languages cleanly', () => {
  for (const lang of ALL_LANGS) {
    const h = HOME_CONTENT[lang];
    assert.ok(h, `Missing HOME_CONTENT for ${lang}`);
    assert.equal(h.categories.length, 4);
    assert.equal(h.applications.length, 6);
    assert.ok(h.statues.length >= 5);
    assert.ok(h.exhibitions.length >= 4);

    for (const key of [
      'about-us',
      'company-resume',
      'company-vision',
      'export',
      'hse',
      'message-of-ceo',
      'research-and-development',
      'knowledge-based',
      'contact-arak',
      'contact-tehran',
      'contact-factory',
    ]) {
      const entry = CORPORATE_CONTENT[key]?.[lang];
      assert.ok(entry, `Missing CORPORATE_CONTENT ${key} for ${lang}`);
      assert.ok(entry.paragraphs.length > 0, `Empty paragraphs in ${key} for ${lang}`);
    }
  }
});

test('NAVIGATION_MENUS use permanent locale subpaths (including /fa) and COMMON_TEXTS cover all 8 languages', () => {
  for (const lang of ALL_LANGS) {
    const menu = NAVIGATION_MENUS[lang];
    assert.ok(Array.isArray(menu) && menu.length >= 5, `Menu for ${lang} is missing or incomplete`);
    assert.ok(
      menu[0].href.startsWith(`/${lang}`),
      `Menu home link for ${lang} should point to /${lang} (got ${menu[0].href})`
    );

    const t = COMMON_TEXTS[lang];
    assert.ok(t.arakPhone.includes('33809'), `Arak phone missing in ${lang}`);
    assert.ok(t.tehranPhone.includes('58754'), `Tehran phone missing in ${lang}`);
    assert.equal(t.email, 'info@exirpouyan.com');
  }
});

test('Dual-domain hreflang alternates and legacy WordPress slug resolvers behave deterministically', async () => {
  const {
    resolveCategorySlug,
    resolveProductSlug,
    resolveIntroSlug,
    resolveContactPageType,
    buildHreflangAlternates,
    getGatewayMetadata,
  } = await import('../lib/seo.ts');

  assert.equal(resolveCategorySlug('ethylene-glycols'), 'ethylene-glycol');
  assert.equal(resolveCategorySlug('hydrocarbons'), 'hydrocarbons');
  assert.equal(resolveProductSlug('monoethylene-glycol'), 'mono-ethylene-glycol');
  assert.equal(resolveIntroSlug('hakkimizda'), 'about-us');
  assert.equal(resolveContactPageType('head-office-1-arak'), 'contact-arak');
  assert.equal(resolveContactPageType('main-office'), 'contact-tehran');
  assert.equal(resolveContactPageType('factory'), 'contact-factory');

  const altCom = buildHreflangAlternates('/products/hydrocarbons', 'en', 'exirpouyan.com');
  assert.equal(altCom.canonical, 'https://exirpouyan.com/en/products/hydrocarbons/');
  assert.equal(altCom.languages.fa, 'https://exirpouyan.com/fa/products/hydrocarbons/');
  assert.equal(altCom.languages['fa-IR'], 'https://exirpouyan.ir/fa/products/hydrocarbons/');
  assert.equal(altCom.languages['fa-AF'], 'https://exirpouyan.com/fa-af/products/hydrocarbons/');
  assert.equal(altCom.languages.tg, 'https://exirpouyan.com/tg/products/hydrocarbons/');
  assert.equal(altCom.languages.uz, 'https://exirpouyan.com/uz/products/hydrocarbons/');
  assert.equal(altCom.languages['x-default'], 'https://exirpouyan.com/en/products/hydrocarbons/');

  const altIr = buildHreflangAlternates('/products/hydrocarbons', 'fa', 'exirpouyan.ir');
  assert.equal(altIr.canonical, 'https://exirpouyan.ir/fa/products/hydrocarbons/');
  assert.equal(altIr.languages['fa-IR'], 'https://exirpouyan.ir/fa/products/hydrocarbons/');
  assert.equal(altIr.languages.en, 'https://exirpouyan.com/en/products/hydrocarbons/');

  const gatewayMeta = getGatewayMetadata();
  assert.equal(gatewayMeta.alternates?.languages?.['x-default'], 'https://exirpouyan.com/');
});

test('Geo-routing maps regional countries, navigator languages, crawlers, and manual preference priority', () => {
  assert.equal(resolveLocaleFromCountry('IR'), 'fa');
  assert.equal(resolveLocaleFromCountry('AF'), 'fa-af');
  assert.equal(resolveLocaleFromCountry('TJ'), 'tg');
  assert.equal(resolveLocaleFromCountry('UZ'), 'uz');
  assert.equal(resolveLocaleFromCountry('TR'), 'tr');
  assert.equal(resolveLocaleFromCountry('RU'), 'ru');
  assert.equal(resolveLocaleFromCountry('KZ'), 'ru');
  assert.equal(resolveLocaleFromCountry('AE'), 'ar');
  assert.equal(resolveLocaleFromCountry('IQ'), 'ar');
  assert.equal(resolveLocaleFromCountry('DE'), 'en');

  assert.equal(resolveLocaleFromNavigator(['fa-AF', 'en-US']), 'fa-af');
  assert.equal(resolveLocaleFromNavigator(['tg-TJ']), 'tg');
  assert.equal(resolveLocaleFromNavigator(['uz-Latn-UZ']), 'uz');
  assert.equal(resolveLocaleFromNavigator(['fr-FR']), 'en');

  assert.equal(isSearchCrawler('Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)'), true);
  assert.equal(isSearchCrawler('Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/130.0.0.0'), false);

  // Manual user preference overrides country IP detection
  assert.equal(
    resolveGatewayTargetLocale({
      savedPreference: 'en',
      countryCode: 'IR',
      navigatorLanguages: ['fa-IR'],
    }),
    'en'
  );
  assert.equal(
    resolveGatewayTargetLocale({
      savedPreference: null,
      countryCode: 'AF',
      navigatorLanguages: ['en-US'],
    }),
    'fa-af'
  );
});

test('safeAssetSrc percent-encodes non-ASCII Persian asset paths cleanly without double encoding', () => {
  const raw = '/wp-content/uploads/2026/08/حلال-های-استری-سنگین.jpg';
  const encoded = safeAssetSrc(raw);
  assert.ok(!encoded.includes('ح'));
  assert.equal(safeAssetSrc(encoded), encoded);
});
