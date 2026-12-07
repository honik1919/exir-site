import type { Metadata } from 'next';
import React from 'react';
import ProductDetailContent from '@/components/ProductDetailContent';
import { PRODUCTS_DATA } from '@/lib/content';
import { resolveCategorySlug, resolveProductSlug } from '@/lib/seo';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  const params = PRODUCTS_DATA.map((p) => ({
    category: p.categorySlug,
    slug: p.slug,
  }));

  // Legacy WordPress URL aliases
  params.push(
    { category: 'ethylene-glycols', slug: 'mono-ethylene-glycol' },
    { category: 'ethylene-glycols', slug: 'monoethylene-glycol' },
    { category: 'ethylene-glycols', slug: 'diethylene-glycol' },
    { category: 'ethylene-glycol', slug: 'monoethylene-glycol' }
  );

  return params;
}

interface PageProps {
  params: Promise<{ category: string; slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category, slug } = await params;
  const resolvedCat = resolveCategorySlug(category);
  const resolvedSlug = resolveProductSlug(slug);
  const product = PRODUCTS_DATA.find((p) => p.slug === resolvedSlug && p.categorySlug === resolvedCat);
  if (!product) return {};
  const t = product.translations.fa;

  return {
    title: t.metaTitle,
    description: t.description.slice(0, 160),
    alternates: {
      canonical: `https://exirpouyan.com/products/${resolvedCat}/${resolvedSlug}/`,
      languages: {
        fa: `https://exirpouyan.com/products/${resolvedCat}/${resolvedSlug}/`,
        en: `https://exirpouyan.com/en/products/${resolvedCat}/${resolvedSlug}/`,
        tr: `https://exirpouyan.com/tr/products/${resolvedCat}/${resolvedSlug}/`,
        ru: `https://exirpouyan.com/ru/products/${resolvedCat}/${resolvedSlug}/`,
        ar: `https://exirpouyan.com/ar/products/${resolvedCat}/${resolvedSlug}/`,
        'x-default': `https://exirpouyan.com/products/${resolvedCat}/${resolvedSlug}/`,
      },
    },
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const resolved = await params;
  const resolvedCat = resolveCategorySlug(resolved.category);
  const resolvedSlug = resolveProductSlug(resolved.slug);

  const product = PRODUCTS_DATA.find(
    (p) => p.slug === resolvedSlug && p.categorySlug === resolvedCat
  );

  if (!product) {
    notFound();
  }

  return <ProductDetailContent product={product} lang="fa" />;
}
