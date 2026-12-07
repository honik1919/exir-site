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
  return getCorporateMetadata('knowledge-based', (lang as Language) || 'en', '/knowledge-based');
}

export default async function LocalizedLegacyKnowledgeBasedPage({ params }: PageProps) {
  const resolved = await params;
  const lang = (resolved.lang as Language) || 'en';
  return <CorporatePageContent pageType="knowledge-based" lang={lang} />;
}
