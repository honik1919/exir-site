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

test('SITE_LANGUAGES contains all 5 required languages with correct text directions', () => {
  const codes = SITE_LANGUAGES.map((l) => l.code);
  assert.deepEqual(codes.sort(), ['ar', 'en', 'fa', 'ru', 'tr'].sort());

  const fa = SITE_LANGUAGES.find((l) => l.code === 'fa');
  const ar = SITE_LANGUAGES.find((l) => l.code === 'ar');
  const en = SITE_LANGUAGES.find((l) => l.code === 'en');
  const tr = SITE_LANGUAGES.find((l) => l.code === 'tr');
  const ru = SITE_LANGUAGES.find((l) => l.code === 'ru');

  assert.equal(fa?.dir, 'rtl');
  assert.equal(ar?.dir, 'rtl');
  assert.equal(en?.dir, 'ltr');
  assert.equal(tr?.dir, 'ltr');
  assert.equal(ru?.dir, 'ltr');
});

test('PRODUCTS_DATA contains all 14 chemical products across 4 categories', () => {
  assert.equal(PRODUCTS_DATA.length, 14);

  const categories = new Set(PRODUCTS_DATA.map((p) => p.categorySlug));
  assert.ok(categories.has('light-ester-solvents'));
  assert.ok(categories.has('heavy-ester-solvents'));
  assert.ok(categories.has('hydrocarbons'));
  assert.ok(categories.has('ethylene-glycol'));
});

test('Every product has complete translations and existing local public assets', () => {
  const requiredLanguages = ['fa', 'en', 'tr', 'ru', 'ar'];

  for (const product of PRODUCTS_DATA) {
    assert.ok(product.slug, 'Product slug is required');
    assert.ok(product.image.startsWith('/'), `Product ${product.slug} must have local public image`);
    assert.ok(product.pdf.startsWith('/'), `Product ${product.slug} must have local public pdf`);

    const imgDiskPath = path.join(process.cwd(), 'public', product.image);
    const pdfDiskPath = path.join(process.cwd(), 'public', product.pdf);
    assert.ok(fs.existsSync(imgDiskPath), `Missing public image file: ${imgDiskPath}`);
    assert.ok(fs.existsSync(pdfDiskPath), `Missing public pdf file: ${pdfDiskPath}`);

    for (const lang of requiredLanguages) {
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

test('HOME_CONTENT and CORPORATE_CONTENT cover all 5 languages cleanly', () => {
  for (const lang of ['fa', 'en', 'tr', 'ru', 'ar']) {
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
    ]) {
      const entry = CORPORATE_CONTENT[key]?.[lang];
      assert.ok(entry, `Missing CORPORATE_CONTENT ${key} for ${lang}`);
      assert.ok(entry.paragraphs.length > 0, `Empty paragraphs in ${key} for ${lang}`);
    }
  }
});

test('NAVIGATION_MENUS and COMMON_TEXTS contain complete trees and contact info', () => {
  for (const lang of ['fa', 'en', 'tr', 'ru', 'ar']) {
    const menu = NAVIGATION_MENUS[lang];
    assert.ok(Array.isArray(menu) && menu.length >= 5, `Menu for ${lang} is missing or incomplete`);

    const t = COMMON_TEXTS[lang];
    assert.ok(t.arakPhone.includes('33809'), `Arak phone missing in ${lang}`);
    assert.ok(t.tehranPhone.includes('58754'), `Tehran phone missing in ${lang}`);
    assert.equal(t.email, 'info@exirpouyan.com');
  }
});

test('Legacy WordPress slug resolvers and hreflang builders behave deterministically', async () => {
  const {
    resolveCategorySlug,
    resolveProductSlug,
    resolveIntroSlug,
    resolveContactPageType,
    buildHreflangAlternates,
  } = await import('../lib/seo.ts');

  assert.equal(resolveCategorySlug('ethylene-glycols'), 'ethylene-glycol');
  assert.equal(resolveCategorySlug('hydrocarbons'), 'hydrocarbons');
  assert.equal(resolveProductSlug('monoethylene-glycol'), 'mono-ethylene-glycol');
  assert.equal(resolveIntroSlug('hakkimizda'), 'about-us');
  assert.equal(resolveContactPageType('head-office-1-arak'), 'contact-arak');
  assert.equal(resolveContactPageType('main-office'), 'contact-tehran');
  assert.equal(resolveContactPageType('factory'), 'contact-factory');

  const altEn = buildHreflangAlternates('/products/hydrocarbons', 'en');
  assert.equal(altEn.canonical, 'https://exirpouyan.com/en/products/hydrocarbons/');
  assert.equal(altEn.languages.fa, 'https://exirpouyan.com/products/hydrocarbons/');
  assert.equal(altEn.languages['x-default'], 'https://exirpouyan.com/products/hydrocarbons/');
});

