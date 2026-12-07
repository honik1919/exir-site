import type { Metadata } from 'next';
import React from 'react';
import CorporatePageContent from '@/components/CorporatePageContent';
import { Language } from '@/lib/content';
import { getCorporateMetadata } from '@/lib/seo';

const SLUGS = ['statues', 'gallery', 'memberships', 'honors'];

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

interface PageProps {
  params: Promise<{ lang: string; slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, slug } = await params;
  const safeLang = (lang as Language) || 'en';
  const pType = slug === 'gallery' ? 'gallery' : slug === 'memberships' ? 'memberships' : 'statues';
  return getCorporateMetadata(pType, safeLang, `/certificates-and-honors/${slug}`);
}

export default async function LocalizedCertificatesPage({ params }: PageProps) {
  const resolved = await params;
  const lang = (resolved.lang as Language) || 'en';
  const pType = resolved.slug === 'gallery' ? 'gallery' : resolved.slug === 'memberships' ? 'memberships' : 'statues';

  return <CorporatePageContent pageType={pType} lang={lang} />;
}
