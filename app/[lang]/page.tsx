import type { Metadata } from 'next';
import React from 'react';
import HomePageContent from '@/components/HomePageContent';
import { Language } from '@/lib/content';
import { HOME_CONTENT } from '@/lib/home-data';

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const safeLang = (lang as Language) || 'en';
  const home = HOME_CONTENT[safeLang] || HOME_CONTENT.en;

  return {
    title: home.metaTitle,
    description: home.metaDescription,
    alternates: {
      canonical: `https://exirpouyan.com/${safeLang}/`,
      languages: {
        fa: 'https://exirpouyan.com/',
        en: 'https://exirpouyan.com/en/',
        tr: 'https://exirpouyan.com/tr/',
        ru: 'https://exirpouyan.com/ru/',
        ar: 'https://exirpouyan.com/ar/',
        'x-default': 'https://exirpouyan.com/',
      },
    },
  };
}

export default async function LocalizedHomePage({ params }: PageProps) {
  const resolved = await params;
  const lang = (resolved.lang as Language) || 'en';
  return <HomePageContent lang={lang} />;
}
