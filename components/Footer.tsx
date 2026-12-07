'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Language, COMMON_TEXTS } from '@/lib/content';
import {
  ChevronUp,
  MapPin,
  Phone,
  Mail,
  FileText,
  Linkedin,
  Instagram,
  ExternalLink,
} from 'lucide-react';

interface FooterProps {
  lang: Language;
}

const FOOTER_LABELS: Record<
  Language,
  {
    aboutUs: string;
    ceoMessage: string;
    export: string;
    vision: string;
    knowledgeBased: string;
    headOffice: string;
    factory: string;
    arakPhone: string;
    tehranPhone: string;
    email: string;
  }
> = {
  fa: {
    aboutUs: 'درباره ما',
    ceoMessage: 'پیام مدیرعامل',
    export: 'صادرات',
    vision: 'چشم انداز',
    knowledgeBased: 'دانش بنیان',
    headOffice: 'دفتر مرکزی:',
    factory: 'کارخانه:',
    arakPhone: 'تلفن اراک:',
    tehranPhone: 'تلفن تهران:',
    email: 'ایمیل:',
  },
  'fa-af': {
    aboutUs: 'درباره ما',
    ceoMessage: 'پیام رئیس عمومی',
    export: 'صادرات',
    vision: 'چشم‌انداز شرکت',
    knowledgeBased: 'شرکت دانش‌بنیان',
    headOffice: 'دفتر مرکزی:',
    factory: 'فابریکه:',
    arakPhone: 'تلفون اراک:',
    tehranPhone: 'تلفون تهران:',
    email: 'ایمیل:',
  },
  tg: {
    aboutUs: 'Дар бораи мо',
    ceoMessage: 'Паёми директори генералӣ',
    export: 'Содирот',
    vision: 'Дидгоҳи ширкат',
    knowledgeBased: 'Ширкати илмбунёд',
    headOffice: 'Дафтари марказӣ:',
    factory: 'Корхона:',
    arakPhone: 'Тел. дар Арак:',
    tehranPhone: 'Тел. дар Теҳрон:',
    email: 'Почтаи электронӣ:',
  },
  uz: {
    aboutUs: 'Kompaniya haqida',
    ceoMessage: 'Bosh direktor murojaati',
    export: 'Eksport',
    vision: 'Kompaniya istiqboli',
    knowledgeBased: 'Bilimga asoslangan',
    headOffice: 'Bosh ofis:',
    factory: 'Zavod:',
    arakPhone: 'Arak tel:',
    tehranPhone: 'Tehron tel:',
    email: 'E-pochta:',
  },
  en: {
    aboutUs: 'About Us',
    ceoMessage: 'Message of CEO',
    export: 'Export',
    vision: 'Company Vision',
    knowledgeBased: 'Knowledge-Based',
    headOffice: 'Head Office:',
    factory: 'Factory:',
    arakPhone: 'Arak Phone:',
    tehranPhone: 'Tehran Phone:',
    email: 'Email:',
  },
  tr: {
    aboutUs: 'Hakkımızda',
    ceoMessage: 'CEO Mesajı',
    export: 'İhracat',
    vision: 'Vizyonumuz',
    knowledgeBased: 'Bilgi Tabanlı Şirket',
    headOffice: 'Merkez Ofis:',
    factory: 'Fabrika:',
    arakPhone: 'Arak Tel:',
    tehranPhone: 'Tahran Tel:',
    email: 'E-posta:',
  },
  ru: {
    aboutUs: 'О нас',
    ceoMessage: 'Послание директора',
    export: 'Экспорт',
    vision: 'Видение компании',
    knowledgeBased: 'Наукоемкая компания',
    headOffice: 'Головной офис:',
    factory: 'Завод:',
    arakPhone: 'Тел. в Араке:',
    tehranPhone: 'Тел. в Тегеране:',
    email: 'E-mail:',
  },
  ar: {
    aboutUs: 'من نحن',
    ceoMessage: 'رسالة الرئيس التنفيذي',
    export: 'التصدير',
    vision: 'رؤية الشركة',
    knowledgeBased: 'شركة قائمة على المعرفة',
    headOffice: 'المكتب الرئيسي:',
    factory: 'المصنع:',
    arakPhone: 'هاتف أراك:',
    tehranPhone: 'هاتف طهران:',
    email: 'البريد الإلكتروني:',
  },
};

export default function Footer({ lang }: FooterProps) {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const texts = COMMON_TEXTS[lang] || COMMON_TEXTS.fa;
  const f = FOOTER_LABELS[lang] || FOOTER_LABELS.fa;
  const prefix = `/${lang}`;

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isRtl = lang === 'fa' || lang === 'fa-af' || lang === 'ar';

  return (
    <footer dir={isRtl ? 'rtl' : 'ltr'} className="bg-[#141517] text-gray-400 border-t border-white/5 relative mt-auto">
      {/* Main Footer Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Column 1: About Exir Pouyan */}
          <div className="md:col-span-5">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#fab207] rounded-full inline-block" />
              {texts.aboutExir}
            </h3>
            <p className="text-sm leading-relaxed text-gray-300/80 text-justify mb-6">
              {texts.aboutDesc}
            </p>
            <div className="flex items-center gap-3">
              <a
                href="/pdf/catalog.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-4 py-2 rounded bg-white/5 hover:bg-[#fab207] text-white hover:text-[#18191b] text-xs font-semibold transition-all duration-200 border border-white/10 hover:border-[#fab207]"
              >
                <FileText className="w-4 h-4 text-[#fab207] group-hover:text-[#18191b]" />
                <span>{texts.downloadCatalog}</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#fab207] rounded-full inline-block" />
              {texts.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href={`${prefix}/introduction/about-us`}
                  className="hover:text-[#fab207] transition-colors flex items-center gap-2"
                >
                  <span className="text-[#fab207]">›</span>
                  <span>{f.aboutUs}</span>
                </Link>
              </li>
              <li>
                <Link
                  href={`${prefix}/introduction/message-of-ceo`}
                  className="hover:text-[#fab207] transition-colors flex items-center gap-2"
                >
                  <span className="text-[#fab207]">›</span>
                  <span>{f.ceoMessage}</span>
                </Link>
              </li>
              <li>
                <a
                  href="/pdf/catalog.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#fab207] transition-colors flex items-center gap-2"
                >
                  <span className="text-[#fab207]">›</span>
                  <span>{texts.downloadCatalog}</span>
                  <ExternalLink className="w-3 h-3 text-gray-500" />
                </a>
              </li>
              <li>
                <Link
                  href={`${prefix}/introduction/export`}
                  className="hover:text-[#fab207] transition-colors flex items-center gap-2"
                >
                  <span className="text-[#fab207]">›</span>
                  <span>{f.export}</span>
                </Link>
              </li>
              <li>
                <Link
                  href={`${prefix}/introduction/company-vision`}
                  className="hover:text-[#fab207] transition-colors flex items-center gap-2"
                >
                  <span className="text-[#fab207]">›</span>
                  <span>{f.vision}</span>
                </Link>
              </li>
              <li>
                <Link
                  href={`${prefix}/knowledge-based`}
                  className="hover:text-[#fab207] transition-colors flex items-center gap-2"
                >
                  <span className="text-[#fab207]">›</span>
                  <span>{f.knowledgeBased}</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="md:col-span-4">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#fab207] rounded-full inline-block" />
              {texts.contactUs}
            </h3>
            <div className="space-y-3 text-xs leading-relaxed">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#fab207] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">{f.headOffice}</strong> {texts.headOffice}
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#fab207] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">{f.factory}</strong> {texts.factoryAddress}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#fab207] shrink-0" />
                <span>
                  <strong className="text-white">{f.arakPhone}</strong>{' '}
                  <a href="tel:+988633809" className="hover:text-[#fab207]" dir="ltr">
                    {texts.arakPhone}
                  </a>
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#fab207] shrink-0" />
                <span>
                  <strong className="text-white">{f.tehranPhone}</strong>{' '}
                  <a href="tel:+982158754" className="hover:text-[#fab207]" dir="ltr">
                    {texts.tehranPhone}
                  </a>
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#fab207] shrink-0" />
                <span>
                  <strong className="text-white">{f.email}</strong>{' '}
                  <a href={`mailto:${texts.email}`} className="hover:text-[#fab207]">
                    {texts.email}
                  </a>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subfooter (Copyright & Socials) */}
      <div className="border-t border-white/5 bg-black/40 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p dir="ltr" className="text-gray-400">
            © 2021-2025{' '}
            <Link href={prefix || '/'} className="text-white hover:text-[#fab207] font-semibold">
              ExirPouyan
            </Link>{' '}
            Company. All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            <a
              href="https://www.linkedin.com/company/exirpouyan/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#fab207] hover:text-[#18191b] flex items-center justify-center transition-all duration-200"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://www.instagram.com/exirpouyan?stkn=YnVxbTl5YzZ1cXRj"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#fab207] hover:text-[#18191b] flex items-center justify-center transition-all duration-200"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Back To Top Button */}
      <button
        type="button"
        id="back-to-top"
        onClick={scrollToTop}
        className={showBackToTop ? 'show' : ''}
        aria-label="Back to Top"
      >
        <ChevronUp className="w-6 h-6" />
      </button>
    </footer>
  );
}
