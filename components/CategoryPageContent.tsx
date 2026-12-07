import React from 'react';
import Link from 'next/link';
import { Language, PRODUCTS_DATA, COMMON_TEXTS } from '@/lib/content';
import { HOME_CONTENT } from '@/lib/home-data';
import { safeAssetSrc } from '@/lib/utils';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import DirectionSync from '@/components/DirectionSync';
import { FileText, ArrowRight, ArrowLeft, ChevronRight, ChevronLeft } from 'lucide-react';

interface CategoryPageContentProps {
  categorySlug?: string;
  lang: Language;
}

export default function CategoryPageContent({ categorySlug, lang }: CategoryPageContentProps) {
  const texts = COMMON_TEXTS[lang] || COMMON_TEXTS.fa;
  const home = HOME_CONTENT[lang] || HOME_CONTENT.fa;
  const prefix = `/${lang}`;
  const isRtl = home.dir === 'rtl';
  const Chevron = isRtl ? ChevronLeft : ChevronRight;
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const filteredProducts = categorySlug
    ? PRODUCTS_DATA.filter((p) => p.categorySlug === categorySlug)
    : PRODUCTS_DATA;

  const currentCategoryTitle =
    categorySlug && filteredProducts.length > 0
      ? filteredProducts[0].translations[lang]?.categoryTitle ||
        filteredProducts[0].translations.fa.categoryTitle
      : texts.productsTitle;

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
            {categorySlug && (
              <>
                <Chevron className="w-3.5 h-3.5 text-gray-600" />
                <span className="text-[#fab207] font-medium">{currentCategoryTitle}</span>
              </>
            )}
          </nav>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            {currentCategoryTitle}
          </h1>
        </div>
      </div>

      {/* Product List Grid */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 py-14 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((p) => {
            const pt = p.translations[lang] || p.translations.fa;

            return (
              <div
                key={p.slug}
                className="bg-[#1c1c1c] rounded overflow-hidden border border-white/5 hover:border-[#fab207] transition-all duration-300 hover:-translate-y-1 shadow-lg flex flex-col justify-between group"
              >
                <div>
                  <div className="aspect-square relative bg-black/40 overflow-hidden flex items-center justify-center p-6">
                    <img
                      src={safeAssetSrc(p.image)}
                      alt={pt.title}
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 end-3 bg-[#fab207]/15 text-[#fab207] border border-[#fab207]/30 text-xs font-semibold px-2.5 py-1 rounded">
                      {pt.categoryTitle}
                    </span>
                  </div>

                  <div className="p-6">
                    <h3 className="text-lg font-bold text-white group-hover:text-[#fab207] transition-colors mb-3">
                      {pt.title}
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed line-clamp-3 mb-6">
                      {pt.description}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-white/5 flex items-center justify-between gap-3">
                  <Link
                    href={`${prefix}/products/${p.categorySlug}/${p.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#fab207] group-hover:text-white transition-colors"
                  >
                    <span>{texts.readMore}</span>
                    <ArrowIcon className="w-3.5 h-3.5" />
                  </Link>

                  <a
                    href={p.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded bg-white/5 hover:bg-[#fab207] text-gray-300 hover:text-[#18191b] transition-colors"
                    title={texts.downloadDatasheet}
                  >
                    <FileText className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <Footer lang={lang} />
    </div>
  );
}
