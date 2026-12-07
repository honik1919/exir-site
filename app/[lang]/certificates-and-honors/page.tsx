import type { Metadata } from 'next';
import React from 'react';
import CorporatePageContent from '@/components/CorporatePageContent';
import { Language } from '@/lib/content';
import { getCorporateMetadata } from '@/lib/seo';

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  return getCorporateMetadata('statues', (lang as Language) || 'en', '/certificates-and-honors/statues');
}

export default async function LocalizedCertificatesIndexPage({ params }: PageProps) {
  const resolved = await params;
  const lang = (resolved.lang as Language) || 'en';
  return <CorporatePageContent pageType="statues" lang={lang} />;
}
