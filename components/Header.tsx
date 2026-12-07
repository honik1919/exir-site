'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Language,
  NAVIGATION_MENUS,
  SITE_LANGUAGES,
  COMMON_TEXTS,
} from '@/lib/content';
import { savePreferredLocale } from '@/lib/geo-routing';
import { Menu, X, ChevronDown, Phone, Mail, Globe } from 'lucide-react';

interface HeaderProps {
  lang: Language;
  isHome?: boolean;
}

const CITY_LABELS: Record<Language, { arak: string; tehran: string }> = {
  fa: { arak: 'اراک:', tehran: 'تهران:' },
  'fa-af': { arak: 'اراک:', tehran: 'تهران:' },
  tg: { arak: 'Арак:', tehran: 'Теҳрон:' },
  uz: { arak: 'Arak:', tehran: 'Tehron:' },
  en: { arak: 'Arak:', tehran: 'Tehran:' },
  tr: { arak: 'Arak:', tehran: 'Tahran:' },
  ru: { arak: 'Арак:', tehran: 'Тегеран:' },
  ar: { arak: 'أراك:', tehran: 'طهران:' },
};

export default function Header({ lang, isHome = false }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const texts = COMMON_TEXTS[lang] || COMMON_TEXTS.fa;
  const cities = CITY_LABELS[lang] || CITY_LABELS.fa;
  const menuItems = NAVIGATION_MENUS[lang] || NAVIGATION_MENUS.fa;
  const currentLangObj = SITE_LANGUAGES.find((l) => l.code === lang) || SITE_LANGUAGES[0];

  const isHeaderScrolled = !isHome || scrolled;

  useEffect(() => {
    if (!isHome) return;

    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isHome]);

  const toggleSubmenu = (title: string) => {
    setOpenSubmenu((prev) => (prev === title ? null : title));
  };

  const getLanguageHref = (targetLang: Language) => `/${targetLang}/`;

  const isRtl = lang === 'fa' || lang === 'fa-af' || lang === 'ar';

  return (
    <>
      <header
        dir={isRtl ? 'rtl' : 'ltr'}
        className={`site-header ${
          isHeaderScrolled ? 'scrolled' : 'top-header'
        } transition-all duration-300`}
      >
      {/* 1. Top Contact & Language Bar */}
      <div className="hidden lg:block border-b border-white/10 bg-black/30 text-xs text-gray-300 py-1.5 px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#fab207]" />
              <span className="text-gray-400">{cities.arak}</span>
              <a href="tel:+988633809" className="hover:text-[#fab207]" dir="ltr">
                {texts.arakPhone}
              </a>
            </span>
            <span className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#fab207]" />
              <span className="text-gray-400">{cities.tehran}</span>
              <a href="tel:+982158754" className="hover:text-[#fab207]" dir="ltr">
                {texts.tehranPhone}
              </a>
            </span>
            <span className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-[#fab207]" />
              <a href={`mailto:${texts.email}`} className="hover:text-[#fab207]">
                {texts.email}
              </a>
            </span>
          </div>

          {/* Topbar Language Switcher */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              aria-label="Language Switcher"
              aria-expanded={langDropdownOpen}
              className="flex items-center gap-2 py-1 px-2.5 rounded bg-white/5 hover:bg-white/10 text-white transition-colors"
            >
              <img
                src={currentLangObj.flag}
                alt={currentLangObj.label}
                className="w-4 h-3 object-cover rounded-sm shadow-sm"
              />
              <span className="font-medium">{currentLangObj.label}</span>
              <ChevronDown className="w-3 h-3 text-[#fab207]" />
            </button>

            {langDropdownOpen && (
              <div
                className="absolute top-full end-0 mt-1 w-48 bg-[#1c1c1c] border border-[#fab207]/30 shadow-2xl rounded py-1 z-50"
                onMouseLeave={() => setLangDropdownOpen(false)}
              >
                {SITE_LANGUAGES.map((l) => (
                  <Link
                    key={l.code}
                    href={getLanguageHref(l.code)}
                    onClick={() => {
                      savePreferredLocale(l.code);
                      setLangDropdownOpen(false);
                    }}
                    className={`flex items-center gap-2.5 px-3 py-1.5 text-xs hover:bg-[#fab207]/15 hover:text-[#fab207] transition-colors ${
                      l.code === lang ? 'text-[#fab207] font-bold bg-white/5' : 'text-gray-300'
                    }`}
                  >
                    <img
                      src={l.flag}
                      alt={l.label}
                      className="w-4 h-3 object-cover rounded-sm shrink-0"
                    />
                    <span className="truncate">{l.label}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 2. Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          href={`/${lang}/`}
          className="flex items-center gap-3 shrink-0"
        >
          <img
            src="/images/logo-white.png"
            alt={texts.siteTitle}
            className="h-10 sm:h-12 w-auto object-contain transition-transform duration-300 hover:scale-105"
          />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {menuItems.map((item) => {
            const hasChildren = item.items && item.items.length > 0;

            if (!hasChildren) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="nav-link font-medium hover:text-[#fab207] transition-colors"
                >
                  {item.title}
                </Link>
              );
            }

            return (
              <div key={item.title} className="relative group">
                <Link
                  href={item.href}
                  className="nav-link flex items-center gap-1 group-hover:text-[#fab207] transition-colors"
                >
                  <span>{item.title}</span>
                  <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180 text-gray-400 group-hover:text-[#fab207]" />
                </Link>

                {/* Submenu Dropdown */}
                <div className="nav-dropdown">
                  {item.items?.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      className="dropdown-item"
                    >
                      {sub.title}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>

        {/* Action Button & Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href={`/${lang}/contact-us/online-ordering`}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#18191b] bg-[#fab207] hover:bg-white rounded transition-all duration-300 shadow-md hover:shadow-lg whitespace-nowrap shrink-0"
          >
            {texts.orderOnline}
          </Link>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-2 text-gray-300 hover:text-white rounded bg-white/5 hover:bg-white/10"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-[#fab207]" />
            ) : (
              <Menu className="w-6 h-6 text-[#fab207]" />
            )}
          </button>
        </div>
      </div>
    </header>

      {/* 3. Mobile Slide-out Drawer Menu (sibling outside backdrop-filter header) */}
      {mobileMenuOpen && (
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          className="lg:hidden fixed top-[64px] inset-x-0 bottom-0 h-[calc(100dvh-64px)] bg-[#18191b] z-[1050] overflow-y-auto px-6 py-6 border-t border-white/10 shadow-2xl"
        >
          {/* Language Switcher in Mobile Drawer */}
          <div className="mb-6 pb-4 border-b border-white/10">
            <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
              <Globe className="w-4 h-4 text-[#fab207]" />
              <span>Language / زبان:</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {SITE_LANGUAGES.map((l) => (
                <Link
                  key={l.code}
                  href={getLanguageHref(l.code)}
                  onClick={() => {
                    savePreferredLocale(l.code);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-2 p-2 rounded text-xs border ${
                    l.code === lang
                      ? 'border-[#fab207] bg-[#fab207]/10 text-[#fab207] font-bold'
                      : 'border-white/10 bg-white/5 text-gray-300'
                  }`}
                >
                  <img
                    src={l.flag}
                    alt={l.label}
                    className="w-4 h-3 object-cover rounded-xs shrink-0"
                  />
                  <span className="truncate">{l.label}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Menu Items with Accordions */}
          <nav className="flex flex-col gap-1">
            {menuItems.map((item) => {
              const hasChildren = item.items && item.items.length > 0;
              const isOpen = openSubmenu === item.title;

              if (!hasChildren) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-3 px-3 text-base text-gray-200 hover:text-[#fab207] border-b border-white/5"
                  >
                    {item.title}
                  </Link>
                );
              }

              return (
                <div key={item.title} className="border-b border-white/5">
                  <div className="flex items-center justify-between py-3 px-3">
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-base text-gray-200 hover:text-[#fab207]"
                    >
                      {item.title}
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleSubmenu(item.title)}
                      className="p-1 text-gray-400 hover:text-[#fab207]"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#fab207]' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {isOpen && (
                    <div className="bg-black/20 rounded py-2 px-4 mb-2 flex flex-col gap-2">
                      {item.items?.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="py-1.5 text-sm text-gray-400 hover:text-[#fab207]"
                        >
                          {sub.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Contact Details in Drawer */}
          <div className="mt-8 pt-6 border-t border-white/10 text-xs text-gray-400 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#fab207]" />
              <span>{texts.arakPhone}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#fab207]" />
              <span>{texts.email}</span>
            </div>
            <Link
              href={`/${lang}/contact-us/online-ordering`}
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 text-center py-2.5 px-4 rounded bg-[#fab207] text-[#18191b] font-bold text-sm"
            >
              {texts.orderOnline}
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
