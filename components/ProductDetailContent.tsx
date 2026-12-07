import React from 'react';
import Link from 'next/link';
import { Language, ProductItem, PRODUCTS_DATA, COMMON_TEXTS } from '@/lib/content';
import { HOME_CONTENT } from '@/lib/home-data';
import { safeAssetSrc } from '@/lib/utils';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import DirectionSync from '@/components/DirectionSync';
import {
  FileText,
  ShoppingCart,
  CheckCircle2,
  Package,
  Layers,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';

interface ProductDetailContentProps {
  product: ProductItem;
  lang: Language;
}

const PRODUCT_SECTION_LABELS: Record<
  Language,
  {
    overview: string;
    applications: string;
    packaging: string;
    packagingIntro: string;
    related: string;
  }
> = {
  fa: {
    overview: 'معرفی و خواص محصول',
    applications: 'کاربردهای اصلی و صنایع هدف',
    packaging: 'روش‌های بسته‌بندی و تحویل',
    packagingIntro: 'شرکت صنایع شیمیایی اکسیر پویان این محصول را مطابق نیاز و درخواست مشتری در اشکال زیر تأمین می‌نماید:',
    related: 'سایر محصولات این گروه',
  },
  'fa-af': {
    overview: 'معرفی و مشخصات محصول',
    applications: 'کاربردهای عمده و صنایع هدف',
    packaging: 'شیوه‌های بسته‌بندی و تحویل اموال',
    packagingIntro: 'شرکت صنایع شیمیایی اکسیر پویان این محصول کیمیاوی را مطابق فرمایش تاجران و مشتریان در اشکال ذیل اکمال می‌نماید:',
    related: 'سایر محصولات این کتگوری',
  },
  tg: {
    overview: 'Муаррифӣ ва хосиятҳои маҳсулот',
    applications: 'Соҳаҳои асосии истифода ва саноат',
    packaging: 'Усулҳои бастабандӣ ва интиқол',
    packagingIntro: 'Ширкати саноати кимиёвии Эксир Пӯён ин маҳсулотро мутобиқи дархости мизоҷон дар шаклҳои зерин таъмин менамояд:',
    related: 'Дигар маҳсулоти ин гурӯҳ',
  },
  uz: {
    overview: 'Mahsulot tavsifi va xususiyatlari',
    applications: 'Asosiy qoʻllanilish sohalari',
    packaging: 'Qadoqlash va yetkazib berish turlari',
    packagingIntro: 'Exir Pouyan kimyo kompaniyasi ushbu mahsulotni buyurtmachi talabiga koʻra quyidagi qadoqlarda yetkazib beradi:',
    related: 'Ushbu toifadagi boshqa mahsulotlar',
  },
  en: {
    overview: 'Product Overview',
    applications: 'Key Applications',
    packaging: 'Packaging & Supply Options',
    packagingIntro: 'Exir Pouyan supplies this chemical tailored to customer delivery logistics in the following formats:',
    related: 'Related Products in Category',
  },
  tr: {
    overview: 'Ürün Tanıtımı ve Özellikler',
    applications: 'Ana Uygulama Alanları',
    packaging: 'Ambalaj ve Teslimat Seçenekleri',
    packagingIntro: 'Exir Pouyan bu kimyasalı müşteri talebine göre aşağıdaki ambalaj formatlarında tedarik etmektedir:',
    related: 'Bu Kategorideki Diğer Ürünler',
  },
  ru: {
    overview: 'Описание и свойства продукта',
    applications: 'Основные области применения',
    packaging: 'Упаковка и варианты поставки',
    packagingIntro: 'Компания Exir Pouyan поставляет данный продукт в соответствии с требованиями заказчика в следующих видах тары:',
    related: 'Похожая продукция в категории',
  },
  ar: {
    overview: 'نظرة عامة ومواصفات المنتج',
    applications: 'التطبيقات الرئيسية والقطاعات المستهدفة',
    packaging: 'خيارات التعبئة والتوريد',
    packagingIntro: 'تورّد شركة إكسير بويان هذا المنتج وفقاً لاحتياجات العميل بالأشكال التالية:',
    related: 'منتجات أخرى في هذه الفئة',
  },
};

export default function ProductDetailContent({ product, lang }: ProductDetailContentProps) {
  const texts = COMMON_TEXTS[lang] || COMMON_TEXTS.fa;
  const home = HOME_CONTENT[lang] || HOME_CONTENT.fa;
  const pLabels = PRODUCT_SECTION_LABELS[lang] || PRODUCT_SECTION_LABELS.fa;
  const t = product.translations[lang] || product.translations.fa;
  const prefix = `/${lang}`;
  const isRtl = home.dir === 'rtl';
  const Chevron = isRtl ? ChevronLeft : ChevronRight;

  const relatedProducts = PRODUCTS_DATA.filter(
    (p) => p.categorySlug === product.categorySlug && p.slug !== product.slug
  ).slice(0, 3);

  return (
    <div dir={home.dir} lang={lang} className="min-h-screen bg-[#18191b] text-gray-300 flex flex-col">
      <DirectionSync lang={lang} />
      <Header lang={lang} isHome={false} />

      {/* Subheader Banner */}
      <div
        className="relative pt-36 pb-16 bg-cover bg-center border-b border-white/10"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(24, 25, 27, 0.85), rgba(24, 25, 27, 0.95)), url('/wp-content/uploads/2021/08/subheader-exirpooyan.jpg')`,
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs text-gray-400 mb-4">
            <Link href={prefix || '/'} className="hover:text-[#fab207] transition-colors">
              {home.homeLabel}
            </Link>
            <Chevron className="w-3.5 h-3.5 text-gray-600" />
            <Link
              href={`${prefix}/products`}
              className="hover:text-[#fab207] transition-colors"
            >
              {home.productsLabel}
            </Link>
            <Chevron className="w-3.5 h-3.5 text-gray-600" />
            <Link
              href={`${prefix}/products/${product.categorySlug}`}
              className="hover:text-[#fab207] transition-colors"
            >
              {t.categoryTitle}
            </Link>
            <Chevron className="w-3.5 h-3.5 text-gray-600" />
            <span className="text-[#fab207] font-medium">{t.title}</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            {t.title}
          </h1>
        </div>
      </div>

      {/* Product Content Main Section */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 py-14 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Product Image */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 bg-[#1c1c1c] rounded p-6 border border-white/10 shadow-xl flex flex-col items-center">
              <div className="w-full aspect-square relative rounded overflow-hidden bg-black/40 flex items-center justify-center p-4">
                <img
                  src={safeAssetSrc(product.image)}
                  alt={t.title}
                  className="max-h-full max-w-full object-contain hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Action Buttons */}
              <div className="w-full mt-6 space-y-3">
                <a
                  href={product.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2.5 py-3 px-4 rounded bg-[#fab207] hover:bg-white text-[#18191b] font-bold text-xs uppercase tracking-wider transition-colors shadow-md"
                >
                  <FileText className="w-4 h-4" />
                  <span>{texts.downloadDatasheet}</span>
                </a>

                <Link
                  href={`${prefix}/contact-us/online-ordering`}
                  className="w-full flex items-center justify-center gap-2.5 py-3 px-4 rounded bg-white/5 hover:bg-white/10 text-white font-bold text-xs uppercase tracking-wider border border-white/10 transition-colors"
                >
                  <ShoppingCart className="w-4 h-4 text-[#fab207]" />
                  <span>{texts.orderOnline}</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Specifications & Description */}
          <div className="lg:col-span-7 space-y-8">
            {/* Category Tag */}
            <div>
              <span className="inline-block py-1 px-3 rounded bg-[#fab207]/10 text-[#fab207] text-xs font-semibold mb-3 border border-[#fab207]/20">
                {t.categoryTitle}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">
                {t.title}
              </h2>
            </div>

            {/* Description */}
            <div className="bg-[#1c1c1c] p-6 rounded border border-white/5">
              <h3 className="text-base font-bold text-white mb-3 flex items-center gap-2">
                <span className="w-2 h-2 bg-[#fab207] rounded-full inline-block" />
                {pLabels.overview}
              </h3>
              <p className="text-sm leading-relaxed text-gray-300 text-justify">
                {t.description}
              </p>
            </div>

            {/* Applications */}
            <div className="bg-[#1c1c1c] p-6 rounded border border-white/5">
              <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#fab207]" />
                {pLabels.applications}
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                {t.applications.map((app, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#fab207] shrink-0 mt-0.5" />
                    <span className="text-gray-300">{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Packaging Options */}
            <div className="bg-[#1c1c1c] p-6 rounded border border-white/5">
              <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                <Package className="w-4 h-4 text-[#fab207]" />
                {pLabels.packaging}
              </h3>
              <p className="text-xs text-gray-400 mb-4">{pLabels.packagingIntro}</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {t.packaging.map((pack, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded bg-black/40 border border-white/10 text-center font-medium text-xs text-white"
                  >
                    {pack}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20 pt-10 border-t border-white/10">
            <h3 className="text-2xl font-bold text-white mb-8">{pLabels.related}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedProducts.map((rel) => {
                const rt = rel.translations[lang] || rel.translations.fa;
                return (
                  <Link
                    key={rel.slug}
                    href={`${prefix}/products/${rel.categorySlug}/${rel.slug}`}
                    className="group bg-[#1c1c1c] p-5 rounded border border-white/5 hover:border-[#fab207] transition-all"
                  >
                    <div className="aspect-square w-full relative mb-4 rounded overflow-hidden bg-black/40 flex items-center justify-center p-4">
                      <img
                        src={safeAssetSrc(rel.image)}
                        alt={rt.title}
                        className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <h4 className="text-sm font-bold text-white group-hover:text-[#fab207] transition-colors mb-2">
                      {rt.title}
                    </h4>
                    <span className="text-xs text-[#fab207] font-semibold flex items-center gap-1">
                      <span>{texts.readMore}</span>
                      <Chevron className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </main>

      <Footer lang={lang} />
    </div>
  );
}
