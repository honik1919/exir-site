import type { Metadata } from 'next';
import React from 'react';
import HomePageContent from '@/components/HomePageContent';
import { Language } from '@/lib/content';
import { getHomeMetadata } from '@/lib/seo';

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const safeLang = (lang as Language) || 'en';
  return getHomeMetadata(safeLang);
}

export default async function LocalizedHomePage({ params }: PageProps) {
  const resolved = await params;
  const lang = (resolved.lang as Language) || 'en';
  return <HomePageContent lang={lang} />;
}
