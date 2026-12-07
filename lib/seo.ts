import type { Metadata } from 'next';
import type { Language } from './content.ts';
import { COMMON_TEXTS, PRODUCTS_DATA } from './content.ts';
import { HOME_CONTENT } from './home-data.ts';
import { CORPORATE_CONTENT } from './corporate-data.ts';

export type SiteDomain = 'exirpouyan.com' | 'exirpouyan.ir';

export function getSiteDomain(domainOverride?: string): SiteDomain {
  const raw = (domainOverride ?? process.env.NEXT_PUBLIC_SITE_DOMAIN ?? 'exirpouyan.com')
    .trim()
    .toLowerCase();
  if (raw === 'exirpouyan.ir' || raw.endsWith('.ir')) {
    return 'exirpouyan.ir';
  }
  return 'exirpouyan.com';
}

export function getSiteOrigin(domainOverride?: string): string {
  return `https://${getSiteDomain(domainOverride)}`;
}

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

export function buildHreflangAlternates(
  subpath: string,
  lang: Language | 'gateway' = 'fa',
  domainOverride?: string
) {
  const normalized = subpath.startsWith('/') ? subpath : `/${subpath}`;
  const withTrailing =
    normalized === '/' ? '/' : normalized.endsWith('/') ? normalized : `${normalized}/`;

  const comOrigin = 'https://exirpouyan.com';
  const irOrigin = 'https://exirpouyan.ir';
  const activeOrigin = getSiteOrigin(domainOverride);

  const faUrl = `${comOrigin}/fa${withTrailing}`;
  const faIrUrl = `${irOrigin}/fa${withTrailing}`;
  const faAfUrl = `${comOrigin}/fa-af${withTrailing}`;
  const tgUrl = `${comOrigin}/tg${withTrailing}`;
  const uzUrl = `${comOrigin}/uz${withTrailing}`;
  const enUrl = `${comOrigin}/en${withTrailing}`;
  const trUrl = `${comOrigin}/tr${withTrailing}`;
  const ruUrl = `${comOrigin}/ru${withTrailing}`;
  const arUrl = `${comOrigin}/ar${withTrailing}`;
  const xDefaultUrl = withTrailing === '/' ? `${comOrigin}/` : enUrl;

  const canonical =
    lang === 'gateway' ? `${activeOrigin}/` : `${activeOrigin}/${lang}${withTrailing}`;

  return {
    canonical,
    languages: {
      'fa-IR': faIrUrl,
      fa: faUrl,
      'fa-AF': faAfUrl,
      tg: tgUrl,
      uz: uzUrl,
      en: enUrl,
      tr: trUrl,
      ru: ruUrl,
      ar: arUrl,
      'x-default': xDefaultUrl,
    },
  };
}

export function getGatewayMetadata(): Metadata {
  const origin = getSiteOrigin();
  return {
    title: 'Exir Pouyan Chemical Manufacturing Co. | شرکت صنایع شیمیایی اکسیر پویان',
    description:
      'Exir Pouyan Chemical Manufacturing Company — international producer and exporter of ester solvents, light & heavy hydrocarbons, fuel additives, and ethylene glycols.',
    alternates: buildHreflangAlternates('/', 'gateway'),
    openGraph: {
      title: 'Exir Pouyan Chemical Manufacturing Co.',
      description:
        'Producer and regional exporter of ester solvents, hydrocarbons, and ethylene glycols (>200,000 tons/year capacity).',
      url: `${origin}/`,
      siteName: 'Exir Pouyan Chemical Co.',
      type: 'website',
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

  const title =
    categoryInfo?.title ||
    sampleProduct?.translations[lang]?.categoryTitle ||
    texts.productsTitle;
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
  subpath: string,
  customTitle?: string
): Metadata {
  const texts = COMMON_TEXTS[lang] || COMMON_TEXTS.fa;
  const entry = CORPORATE_CONTENT[pageType]?.[lang] || CORPORATE_CONTENT[pageType]?.fa;

  const fallbackTitles: Record<string, Record<Language, string>> = {
    events: {
      fa: 'رویدادها و نمایشگاه‌ها',
      'fa-af': 'رویدادها و نمایشگاه‌های تجارتی',
      tg: 'Чорабиниҳо ва намоишгоҳҳо',
      uz: 'Tadbirlar va koʻrgazmalar',
      en: 'Events & Exhibitions',
      tr: 'Etkinlikler ve Fuarlar',
      ru: 'События и выставки',
      ar: 'الفعاليات والمعارض',
    },
    statues: {
      fa: 'تندیس‌ها و تقدیرنامه‌ها',
      'fa-af': 'تندیس‌ها و تقدیرنامه‌ها',
      tg: 'Ҷоизаҳо ва сипосномаҳо',
      uz: 'Mukofotlar va faxriy yorliqlar',
      en: 'Statues & Awards',
      tr: 'Ödüller ve Takdirnameler',
      ru: 'Награды и дипломы',
      ar: 'التماثيل والتقديرات',
    },
    gallery: {
      fa: 'گالری تصاویر',
      'fa-af': 'گالری تصاویر',
      tg: 'Аксҳо',
      uz: 'Fotogalereya',
      en: 'Photo Gallery',
      tr: 'Fotoğraf Galerisi',
      ru: 'Фотогалерея',
      ar: 'معرض الصور',
    },
    memberships: {
      fa: 'عضویت‌ها و تشکل‌ها',
      'fa-af': 'عضویت‌ها و اتاق‌های تجارت',
      tg: 'Узвият дар ассотсиатсияҳо',
      uz: 'Aʼzolik va uyushmalar',
      en: 'Memberships & Affiliations',
      tr: 'Üyelikler ve Kuruluşlar',
      ru: 'Членство в ассоциациях',
      ar: 'العضويات والغرف التجارية',
    },
    'contact-arak': {
      fa: 'دفتر مرکزی ۱ (اراک) - تماس با ما',
      'fa-af': 'دفتر مرکزی ۱ (اراک) - تماس با ما',
      tg: 'Дафтари марказӣ 1 (Арак) - Тамос бо мо',
      uz: 'Bosh ofis 1 (Arak) - Aloqa',
      en: 'Head Office 1 (Arak) - Contact Us',
      tr: 'Merkez Ofis 1 (Arak) - Bize Ulaşın',
      ru: 'Головной офис 1 (Арак) - Контакты',
      ar: 'المكتب الرئيسي 1 (أراك) - اتصل بنا',
    },
    'contact-tehran': {
      fa: 'دفتر مرکزی ۲ (تهران) - تماس با ما',
      'fa-af': 'دفتر مرکزی ۲ (تهران) - تماس با ما',
      tg: 'Дафтари марказӣ 2 (Теҳрон) - Тамос бо мо',
      uz: 'Bosh ofis 2 (Tehron) - Aloqa',
      en: 'Head Office 2 (Tehran) - Contact Us',
      tr: 'Merkez Ofis 2 (Tahran) - Bize Ulaşın',
      ru: 'Головной офис 2 (Тегеран) - Контакты',
      ar: 'المكتب الرئيسي 2 (طهران) - اتصل بنا',
    },
    'contact-factory': {
      fa: 'کارخانه اکسیر پویان - تماس با ما',
      'fa-af': 'فابریکه اکسیر پویان - تماس با ما',
      tg: 'Корхонаи Эксир Пӯён - Тамос бо мо',
      uz: 'Exir Pouyan zavodi - Aloqa',
      en: 'Factory Complex - Contact Us',
      tr: 'Fabrika ve Üretim Tesisi - Bize Ulaşın',
      ru: 'Завод и производственный комплекс - Контакты',
      ar: 'المصنع والمجمع الإنتاجي - اتصل بنا',
    },
    'online-ordering': {
      fa: 'ثبت سفارش آنلاین',
      'fa-af': 'ثبت فرمایش آنلاین',
      tg: 'Фармоиши онлайн',
      uz: 'Onlayn buyurtma',
      en: 'Online Ordering',
      tr: 'Online Sipariş',
      ru: 'Онлайн-заказ',
      ar: 'الطلب عبر الإنترنت',
    },
  };

  const title =
    customTitle ||
    entry?.title ||
    (fallbackTitles[pageType]?.[lang]
      ? `${fallbackTitles[pageType][lang]} | ${texts.siteTitle}`
      : texts.siteTitle);

  const description =
    entry?.paragraphs.find((p) => p.length > 50)?.slice(0, 160) ||
    texts.aboutDesc.slice(0, 160);

  return {
    title,
    description,
    alternates: buildHreflangAlternates(subpath, lang),
  };
}
