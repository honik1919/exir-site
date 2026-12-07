import type { Metadata } from 'next';
import React from 'react';
import CategoryPageContent from '@/components/CategoryPageContent';
import { getProductsOverviewMetadata } from '@/lib/seo';

export const metadata: Metadata = getProductsOverviewMetadata('fa');

export default function ProductsPage() {
  return <CategoryPageContent lang="fa" />;
}
