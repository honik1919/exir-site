import type { Metadata } from 'next';
import type { Language } from './content.ts';
import { COMMON_TEXTS, PRODUCTS_DATA } from './content.ts';
import { HOME_CONTENT } from './home-data.ts';
import { CORPORATE_CONTENT } from './corporate-data.ts';

export function resolveCategorySlug(category: string): string {
  if (category === 'ethylene-glycols') return 'ethylene-glycol';
  return category;
}

export function resolveProductSlug(slug: string): string {
  if (slug === 'monoethylene-glycol') return 'mono-ethylene-glycol';
  return slug;
}

export function resolveIntroSlug(slug: string): string {
  if (slug === 'hakkimizda') return 'about-us';
  return slug;
}

export function resolveContactPageType(
  slug: string
): 'contact-arak' | 'contact-tehran' | 'contact-factory' | 'online-ordering' {
  if (slug === 'headoffice2-tehran' || slug === 'main-office') return 'contact-tehran';
  if (slug === 'factory') return 'contact-factory';
  if (slug === 'online-ordering' || slug === 'online-siparis') return 'online-ordering';
  return 'contact-arak';
}

export function buildHreflangAlternates(faPath: string, lang: Language = 'fa') {
  const normalized = faPath.startsWith('/') ? faPath : `/${faPath}`;
  const withTrailing = normalized === '/' ? '/' : normalized.endsWith('/') ? normalized : `${normalized}/`;

  const faUrl = `https://exirpouyan.com${withTrailing}`;
  const enUrl = `https://exirpouyan.com/en${withTrailing}`;
  const trUrl = `https://exirpouyan.com/tr${withTrailing}`;
  const ruUrl = `https://exirpouyan.com/ru${withTrailing}`;
  const arUrl = `https://exirpouyan.com/ar${withTrailing}`;

  const canonicalMap: Record<Language, string> = {
    fa: faUrl,
    en: enUrl,
    tr: trUrl,
    ru: ruUrl,
    ar: arUrl,
  };

  return {
    canonical: canonicalMap[lang] || faUrl,
    languages: {
      fa: faUrl,
      en: enUrl,
      tr: trUrl,
      ru: ruUrl,
      ar: arUrl,
      'x-default': faUrl,
    },
  };
}

export function getHomeMetadata(lang: Language): Metadata {
  const home = HOME_CONTENT[lang] || HOME_CONTENT.fa;
  return {
    title: home.metaTitle,
    description: home.metaDescription,
    alternates: buildHreflangAlternates('/', lang),
  };
}

export function getProductsOverviewMetadata(lang: Language): Metadata {
  const texts = COMMON_TEXTS[lang] || COMMON_TEXTS.fa;
  const home = HOME_CONTENT[lang] || HOME_CONTENT.fa;
  return {
    title: `${texts.productsTitle} | ${texts.siteTitle}`,
    description: home.portfolioSubtitle,
    alternates: buildHreflangAlternates('/products', lang),
  };
}

export function getCategoryMetadata(categorySlug: string, lang: Language): Metadata {
  const resolvedCategory = resolveCategorySlug(categorySlug);
  const texts = COMMON_TEXTS[lang] || COMMON_TEXTS.fa;
  const home = HOME_CONTENT[lang] || HOME_CONTENT.fa;
  const categoryInfo = home.categories.find((c) => c.slug === resolvedCategory);
  const sampleProduct = PRODUCTS_DATA.find((p) => p.categorySlug === resolvedCategory);

  const title = categoryInfo?.title || sampleProduct?.translations[lang]?.categoryTitle || texts.productsTitle;
  const description = categoryInfo?.desc || home.portfolioSubtitle;

  return {
    title: `${title} | ${texts.siteTitle}`,
    description: description.slice(0, 160),
    alternates: buildHreflangAlternates(`/products/${resolvedCategory}`, lang),
  };
}

export function getCorporateMetadata(
  pageType: string,
  lang: Language,
  faPath: string,
  customTitle?: string
): Metadata {
  const texts = COMMON_TEXTS[lang] || COMMON_TEXTS.fa;
  const entry = CORPORATE_CONTENT[pageType]?.[lang] || CORPORATE_CONTENT[pageType]?.fa;

  const fallbackTitles: Record<string, Record<Language, string>> = {
    events: {
      fa: 'رویدادها و نمایشگاه‌ها',
      en: 'Events & Exhibitions',
      tr: 'Etkinlikler ve Fuarlar',
      ru: 'События и выставки',
      ar: 'الفعاليات والمعارض',
    },
    statues: {
      fa: 'تندیس‌ها و تقدیرنامه‌ها',
      en: 'Statues & Awards',
      tr: 'Ödüller ve Takdirnameler',
      ru: 'Награды и дипломы',
      ar: 'التماثيل والتقديرات',
    },
    gallery: {
      fa: 'گالری تصاویر',
      en: 'Photo Gallery',
      tr: 'Fotoğraf Galerisi',
      ru: 'Фотогалерея',
      ar: 'معرض الصور',
    },
    memberships: {
      fa: 'عضویت‌ها و تشکل‌ها',
      en: 'Memberships & Affiliations',
      tr: 'Üyelikler ve Kuruluşlar',
      ru: 'Членство в ассоциациях',
      ar: 'العضويات والغرف التجارية',
    },
    'contact-arak': {
      fa: 'دفتر مرکزی ۱ (اراک) - تماس با ما',
      en: 'Head Office 1 (Arak) - Contact Us',
      tr: 'Merkez Ofis 1 (Arak) - Bize Ulaşın',
      ru: 'Головной офис 1 (Арак) - Контакты',
      ar: 'المكتب الرئيسي 1 (أراك) - اتصل بنا',
    },
    'contact-tehran': {
      fa: 'دفتر مرکزی ۲ (تهران) - تماس با ما',
      en: 'Head Office 2 (Tehran) - Contact Us',
      tr: 'Merkez Ofis 2 (Tahran) - Bize Ulaşın',
      ru: 'Головной офис 2 (Тегеран) - Контакты',
      ar: 'المكتب الرئيسي 2 (طهران) - اتصل بنا',
    },
    'contact-factory': {
      fa: 'کارخانه اکسیر پویان - تماس با ما',
      en: 'Factory Complex - Contact Us',
      tr: 'Fabrika ve Üretim Tesisi - Bize Ulaşın',
      ru: 'Завод и производственный комплекс - Контакты',
      ar: 'المصنع والمجمع الإنتاجي - اتصل بنا',
    },
    'online-ordering': {
      fa: 'ثبت سفارش آنلاین',
      en: 'Online Ordering',
      tr: 'Online Sipariş',
      ru: 'Онлайн-заказ',
      ar: 'الطلب عبر الإنترنت',
    },
  };

  const title =
    customTitle ||
    entry?.title ||
    (fallbackTitles[pageType]?.[lang] ? `${fallbackTitles[pageType][lang]} | ${texts.siteTitle}` : texts.siteTitle);

  const description =
    entry?.paragraphs.find((p) => p.length > 50)?.slice(0, 160) || texts.aboutDesc.slice(0, 160);

  return {
    title,
    description,
    alternates: buildHreflangAlternates(faPath, lang),
  };
}
