'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { SITE_LANGUAGES, type Language } from '@/lib/content';
import {
  getSavedPreferredLocale,
  isGeoRoutingEnabled,
  isSearchCrawler,
  normalizeLocale,
  readCookieValue,
  resolveGatewayTargetLocale,
  savePreferredLocale,
} from '@/lib/geo-routing';
import { Globe, ArrowRight } from 'lucide-react';

const REGION_HINTS: Record<Language, string> = {
  fa: 'ایران',
  'fa-af': 'افغانستان',
  tg: 'Тоҷикистон',
  uz: 'Oʻzbekiston',
  en: 'International',
  tr: 'Türkiye',
  ru: 'Россия / СНГ',
  ar: 'الشرق الأوسط',
};

export default function GeoGateway() {
  const router = useRouter();
  const [statusMessage, setStatusMessage] = useState<string>(
    'Select your region & language / انتخاب زبان و منطقه'
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const params = new URLSearchParams(window.location.search);
    if (params.get('noredirect') === '1') {
      return;
    }

    if (!isGeoRoutingEnabled()) {
      return;
    }

    if (isSearchCrawler(navigator.userAgent)) {
      return;
    }

    const saved = getSavedPreferredLocale();
    if (saved) {
      router.replace(`/${saved}/`);
      return;
    }

    const queryLang = normalizeLocale(params.get('lang'));
    if (queryLang) {
      router.replace(`/${queryLang}/`);
      return;
    }

    let cancelled = false;

    const runGeoDetection = async () => {
      let countryCode: string | null = params.get('country');

      if (!countryCode) {
        const cookieCountry =
          readCookieValue(document.cookie, 'cf_ipcountry') ||
          readCookieValue(document.cookie, 'CF-IPCountry');
        if (cookieCountry && cookieCountry.trim().length === 2) {
          countryCode = cookieCountry.trim().toUpperCase();
        }
      }

      if (!countryCode && typeof fetch === 'function') {
        try {
          const controller = new AbortController();
          const timeoutId = window.setTimeout(() => controller.abort(), 850);
          const traceRes = await fetch('/cdn-cgi/trace', {
            method: 'GET',
            cache: 'no-store',
            signal: controller.signal,
          });
          window.clearTimeout(timeoutId);
          if (traceRes.ok) {
            const traceText = await traceRes.text();
            const match = /^loc=([A-Z]{2})$/m.exec(traceText);
            if (match?.[1] && match[1] !== 'XX' && match[1] !== 'T1') {
              countryCode = match[1];
            }
          }
        } catch {
          // Non-Cloudflare host or offline environment; fall back cleanly to navigator.languages
        }
      }

      if (cancelled) return;

      const target = resolveGatewayTargetLocale({
        savedPreference: null,
        countryCode,
        navigatorLanguages: navigator.languages?.length
          ? navigator.languages
          : navigator.language
          ? [navigator.language]
          : ['en'],
      });

      setStatusMessage(`Redirecting to /${target}/...`);
      router.replace(`/${target}/`);
    };

    runGeoDetection();

    return () => {
      cancelled = true;
    };
  }, [router]);

  return (
    <main
      dir="ltr"
      lang="en"
      className="min-h-screen bg-[#18191b] text-gray-200 flex flex-col items-center justify-center px-4 py-12"
    >
      <div className="max-w-5xl w-full bg-[#1c1c1c] border border-white/10 rounded-lg p-6 sm:p-10 shadow-2xl">
        <div className="flex flex-col items-center text-center mb-8">
          <img
            src="/images/logo-white.png"
            alt="Exir Pouyan Chemical Co."
            className="h-14 sm:h-16 w-auto object-contain mb-5"
          />
          <h1 className="text-xl sm:text-2xl font-extrabold text-white mb-2">
            Exir Pouyan Chemical Manufacturing Company
          </h1>
          <p className="text-sm text-gray-400">
            شرکت صنایع شیمیایی اکسیر پویان — تولیدکننده و صادرکننده حلال‌های استری، هیدروکربن‌ها و گلیکول‌ها
          </p>
          <div className="mt-4 inline-flex items-center gap-2 text-xs text-[#fab207] bg-[#fab207]/10 border border-[#fab207]/25 px-3 py-1.5 rounded">
            <Globe className="w-3.5 h-3.5" />
            <span>{statusMessage}</span>
          </div>
        </div>

        <nav aria-label="Language and Region Selection" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {SITE_LANGUAGES.map((l) => (
            <Link
              key={l.code}
              href={`/${l.code}/`}
              onClick={() => savePreferredLocale(l.code)}
              className="group flex items-center justify-between gap-3 p-4 rounded bg-[#141517] border border-white/10 hover:border-[#fab207] hover:bg-[#fab207]/10 transition-all duration-200"
            >
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={l.flag}
                  alt={l.label}
                  className="w-6 h-4 object-cover rounded-xs shrink-0 border border-white/10"
                />
                <div className="min-w-0">
                  <div className="text-sm font-bold text-white group-hover:text-[#fab207] truncate">
                    {l.label}
                  </div>
                  <div className="text-[11px] text-gray-400 truncate">
                    {REGION_HINTS[l.code]}
                  </div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-[#fab207] shrink-0 transition-transform group-hover:translate-x-0.5" />
            </Link>
          ))}
        </nav>
      </div>
    </main>
  );
}
