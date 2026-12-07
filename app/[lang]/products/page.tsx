import type { Metadata } from 'next';
import React from 'react';
import CategoryPageContent from '@/components/CategoryPageContent';
import { Language } from '@/lib/content';
import { getProductsOverviewMetadata } from '@/lib/seo';

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  return getProductsOverviewMetadata((lang as Language) || 'en');
}

export default async function LocalizedProductsPage({ params }: PageProps) {
  const resolved = await params;
  const lang = (resolved.lang as Language) || 'en';
  return <CategoryPageContent lang={lang} />;
}
