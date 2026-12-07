import React from 'react';
import Link from 'next/link';
import { Language, COMMON_TEXTS } from '@/lib/content';
import { HOME_CONTENT } from '@/lib/home-data';
import { safeAssetSrc } from '@/lib/utils';
import HeroSlider from '@/components/HeroSlider';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import DirectionSync from '@/components/DirectionSync';
import {
  FileText,
  Award,
  FlaskConical,
  Factory,
  ShieldCheck,
  TrendingUp,
  ArrowRight,
  ArrowLeft,
  Calendar,
} from 'lucide-react';

interface HomePageContentProps {
  lang: Language;
}

export default function HomePageContent({ lang }: HomePageContentProps) {
  const texts = COMMON_TEXTS[lang] || COMMON_TEXTS.fa;
  const home = HOME_CONTENT[lang] || HOME_CONTENT.fa;
  const isRtl = home.dir === 'rtl';
  const prefix = `/${lang}`;
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div dir={home.dir} lang={lang} className="min-h-screen bg-[#18191b] text-gray-300 flex flex-col">
      <DirectionSync lang={lang} />

      {/* Floating Header */}
      <Header lang={lang} isHome={true} />

      {/* Hero Slider */}
      <HeroSlider lang={lang} />

      {/* Quick Stats / Highlights Bar */}
      <section className="bg-[#141517] border-y border-white/5 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="p-4 rounded bg-white/2 hover:bg-white/5 transition-colors border border-white/5">
              <TrendingUp className="w-8 h-8 text-[#fab207] mx-auto mb-3" />
              <div className="text-2xl sm:text-3xl font-extrabold text-white mb-1" dir="ltr">
                +200,000
              </div>
              <p className="text-xs text-gray-400">{home.statCapacityLabel}</p>
            </div>

            <div className="p-4 rounded bg-white/2 hover:bg-white/5 transition-colors border border-white/5">
              <Factory className="w-8 h-8 text-[#fab207] mx-auto mb-3" />
              <div className="text-2xl sm:text-3xl font-extrabold text-white mb-1" dir="ltr">
                +20
              </div>
              <p className="text-xs text-gray-400">{home.statYearsLabel}</p>
            </div>

            <div className="p-4 rounded bg-white/2 hover:bg-white/5 transition-colors border border-white/5">
              <ShieldCheck className="w-8 h-8 text-[#fab207] mx-auto mb-3" />
              <div className="text-2xl sm:text-3xl font-extrabold text-white mb-1" dir="ltr">
                100%
              </div>
              <p className="text-xs text-gray-400">{home.statKnowledgeLabel}</p>
            </div>

            <div className="p-4 rounded bg-white/2 hover:bg-white/5 transition-colors border border-white/5">
              <FlaskConical className="w-8 h-8 text-[#fab207] mx-auto mb-3" />
              <div className="text-2xl sm:text-3xl font-extrabold text-white mb-1" dir="ltr">
                ISO / ISIRI
              </div>
              <p className="text-xs text-gray-400">{home.statLabLabel}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Main Product Categories */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-[#fab207] text-xs font-bold uppercase tracking-widest block mb-2">
            {home.portfolioEyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            {texts.productsTitle}
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            {home.portfolioSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {home.categories.map((cat) => (
            <div
              key={cat.slug}
              className="product-card rounded overflow-hidden flex flex-col group bg-[#1c1c1c]"
            >
              <div className="relative aspect-4/3 overflow-hidden bg-black">
                <img
                  src={safeAssetSrc(cat.image)}
                  alt={cat.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-3 end-3 bg-[#fab207] text-[#18191b] font-bold text-xs px-2.5 py-1 rounded shadow">
                  {cat.count} {home.productsCountSuffix}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-[#fab207] transition-colors mb-3">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed line-clamp-3 mb-6">
                    {cat.desc}
                  </p>
                </div>

                <Link
                  href={`${prefix}/products/${cat.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#fab207] group-hover:text-white transition-colors"
                >
                  <span>{texts.readMore}</span>
                  <ArrowIcon className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href={`${prefix}/products`}
            className="inline-flex items-center gap-3 px-8 py-3.5 rounded bg-white/5 hover:bg-[#fab207] text-white hover:text-[#18191b] font-bold text-xs uppercase tracking-wider transition-all duration-300 border border-white/10 hover:border-[#fab207]"
          >
            <span>{texts.viewAllProducts}</span>
            <ArrowIcon className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Section 2: About Exir Pouyan (Two Column) */}
      <section className="py-20 bg-[#141517] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Factory Image */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded overflow-hidden border border-white/10 shadow-2xl">
                <img
                  src={safeAssetSrc('/wp-content/uploads/2026/06/درباره-ما-نهایی-scaled.jpg')}
                  alt={texts.aboutExir}
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -start-6 hidden sm:block bg-[#fab207] text-[#18191b] p-6 rounded shadow-2xl max-w-xs">
                <div className="text-3xl font-black mb-1">{home.aboutBadgeYear}</div>
                <div className="text-xs font-bold uppercase tracking-wider">
                  {home.aboutBadgeSubtitle}
                </div>
              </div>
            </div>

            {/* Content Text */}
            <div className="lg:col-span-6">
              <span className="text-[#fab207] text-xs font-bold uppercase tracking-widest block mb-2">
                {texts.aboutExir}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-6 leading-tight">
                {home.aboutHeadline}
              </h2>
              <p className="text-sm text-gray-300 leading-relaxed text-justify mb-6">
                {texts.aboutDesc}
              </p>
              <p className="text-sm text-gray-400 leading-relaxed text-justify mb-8">
                {home.aboutSecondParagraph}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href={`${prefix}/introduction/about-us`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded bg-[#fab207] hover:bg-white text-[#18191b] font-bold text-xs uppercase tracking-wider transition-all duration-300"
                >
                  <span>{texts.readMore}</span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </Link>

                <a
                  href="/pdf/catalog.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded bg-white/5 hover:bg-white/10 text-white font-semibold text-xs border border-white/10 transition-colors"
                >
                  <FileText className="w-4 h-4 text-[#fab207]" />
                  <span>{texts.downloadCatalog}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Applications of Our Products */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-[#fab207] text-xs font-bold uppercase tracking-widest block mb-2">
            {home.applicationsEyebrow}
          </span>
          <h2 className="text-3xl font-extrabold text-white mb-4">
            {texts.applicationsTitle}
          </h2>
          <p className="text-gray-400 text-sm">{home.applicationsSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {home.applications.map((app) => (
            <div
              key={app.id}
              className="p-6 rounded bg-[#1c1c1c] border border-white/5 hover:border-[#fab207]/40 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-10 h-10 rounded bg-[#fab207]/10 text-[#fab207] flex items-center justify-center mb-4 font-bold">
                {app.id}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{app.title}</h3>
              <p className="text-xs text-gray-400 leading-relaxed">{app.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Statues & Awards Showcase */}
      <section className="py-20 bg-[#141517] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-[#fab207] text-xs font-bold uppercase tracking-widest block mb-2">
              {home.honorsEyebrow}
            </span>
            <h2 className="text-3xl font-extrabold text-white mb-4">
              {texts.honorsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {home.statues.map((s, idx) => (
              <div
                key={idx}
                className="bg-[#1c1c1c] p-6 rounded border border-white/5 flex flex-col items-center text-center group hover:border-[#fab207]/50 transition-all"
              >
                <div className="w-28 h-28 relative flex items-center justify-center mb-4">
                  <img
                    src={safeAssetSrc(s.img)}
                    alt={s.title}
                    className="max-h-full max-w-full object-contain filter group-hover:brightness-110 transition-transform group-hover:scale-105"
                  />
                </div>
                <h4 className="text-xs font-bold text-gray-200 group-hover:text-[#fab207] transition-colors leading-tight">
                  {s.title}
                </h4>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href={`${prefix}/certificates-and-honors/statues`}
              className="text-xs font-semibold text-[#fab207] hover:underline"
            >
              {home.viewAllStatues}
            </Link>
          </div>
        </div>
      </section>

      {/* Section 5: Events and Exhibitions */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-[#fab207] text-xs font-bold uppercase tracking-widest block mb-2">
            {home.exhibitionsEyebrow}
          </span>
          <h2 className="text-3xl font-extrabold text-white mb-4">
            {texts.exhibitionsTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {home.exhibitions.map((ex, i) => (
            <div
              key={i}
              className="bg-[#1c1c1c] rounded overflow-hidden border border-white/5 hover:border-[#fab207]/40 transition-all group"
            >
              <div className="aspect-16/10 overflow-hidden bg-black">
                <img
                  src={safeAssetSrc(ex.img)}
                  alt={ex.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-1.5 text-xs text-[#fab207] mb-2 font-mono">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{ex.date}</span>
                </div>
                <h4 className="text-sm font-bold text-white group-hover:text-[#fab207] transition-colors line-clamp-2">
                  {ex.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 6: Online Order CTA Banner */}
      <section className="bg-gradient-to-r from-[#1c1c1c] via-[#242528] to-[#1c1c1c] border-t border-white/10 py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <Award className="w-12 h-12 text-[#fab207] mx-auto mb-4" />
          <h2 className="text-2xl sm:text-3xl font-black text-white mb-4">
            {home.ctaTitle}
          </h2>
          <p className="text-sm text-gray-300 max-w-2xl mx-auto mb-8">
            {home.ctaSubtitle}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href={`${prefix}/contact-us/online-ordering`}
              className="px-8 py-3.5 rounded bg-[#fab207] hover:bg-white text-[#18191b] font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-xl"
            >
              {texts.orderOnline}
            </Link>
            <Link
              href={`${prefix}/contact-us`}
              className="px-8 py-3.5 rounded bg-white/5 hover:bg-white/10 text-white font-bold text-xs uppercase tracking-wider border border-white/10 transition-colors"
            >
              {texts.contactUs}
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer lang={lang} />
    </div>
  );
}
