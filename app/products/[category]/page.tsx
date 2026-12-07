import type { Metadata } from 'next';
import React from 'react';
import CategoryPageContent from '@/components/CategoryPageContent';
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
  params: Promise<{ category: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  return getCategoryMetadata(category, 'fa');
}

export default async function CategoryPage({ params }: PageProps) {
  const resolved = await params;
  return <CategoryPageContent categorySlug={resolveCategorySlug(resolved.category)} lang="fa" />;
}
