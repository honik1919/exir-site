import type { Metadata } from 'next';
import React from 'react';
import CorporatePageContent from '@/components/CorporatePageContent';
import { Language } from '@/lib/content';
import { getCorporateMetadata, resolveIntroSlug } from '@/lib/seo';

const SLUGS = [
  'about-us',
  'hakkimizda',
  'company-resume',
  'company-vision',
  'export',
  'hse',
  'message-of-ceo',
  'research-and-development',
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
  const resolvedSlug = resolveIntroSlug(slug);
  return getCorporateMetadata(resolvedSlug, safeLang, `/introduction/${resolvedSlug}`);
}

export default async function LocalizedIntroductionPage({ params }: PageProps) {
  const resolved = await params;
  const lang = (resolved.lang as Language) || 'en';
  const resolvedSlug = resolveIntroSlug(resolved.slug);

  return <CorporatePageContent pageType={resolvedSlug as any} lang={lang} />;
}
