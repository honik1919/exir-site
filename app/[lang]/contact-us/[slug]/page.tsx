import type { Metadata } from 'next';
import React from 'react';
import CorporatePageContent from '@/components/CorporatePageContent';
import { Language } from '@/lib/content';
import { getCorporateMetadata, resolveContactPageType } from '@/lib/seo';

const SLUGS = [
  'headoffice1-arak',
  'head-office-1-arak',
  'merkez-ofis-1-arak',
  'golovnoy-ofis-1-arak',
  'headoffice2-tehran',
  'main-office',
  'factory',
];

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

interface PageProps {
  params: Promise<{ lang: string; slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, slug } = await params;
  const safeLang = (lang as Language) || 'en';
  const pType = resolveContactPageType(slug);
  return getCorporateMetadata(pType, safeLang, `/contact-us/${slug}`);
}

export default async function LocalizedContactSlugPage({ params }: PageProps) {
  const resolved = await params;
  const lang = (resolved.lang as Language) || 'en';

  return <CorporatePageContent pageType={resolveContactPageType(resolved.slug)} lang={lang} />;
}
