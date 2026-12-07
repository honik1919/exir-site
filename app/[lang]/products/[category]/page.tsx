import type { Metadata } from 'next';
import React from 'react';
import CategoryPageContent from '@/components/CategoryPageContent';
import { Language } from '@/lib/content';
import { getCategoryMetadata, resolveCategorySlug } from '@/lib/seo';

const CATEGORIES = [
  'light-ester-solvents',
  'heavy-ester-solvents',
  'hydrocarbons',
  'ethylene-glycol',
  'ethylene-glycols',
];

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ category }));
}

interface PageProps {
  params: Promise<{ lang: string; category: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, category } = await params;
  return getCategoryMetadata(category, (lang as Language) || 'en');
}

export default async function LocalizedCategoryPage({ params }: PageProps) {
  const resolved = await params;
  const lang = (resolved.lang as Language) || 'en';
  return <CategoryPageContent categorySlug={resolveCategorySlug(resolved.category)} lang={lang} />;
}
