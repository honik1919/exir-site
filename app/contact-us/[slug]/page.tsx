import type { Metadata } from 'next';
import React from 'react';
import CorporatePageContent from '@/components/CorporatePageContent';
import { getCorporateMetadata, resolveContactPageType } from '@/lib/seo';

const SLUGS = ['headoffice1-arak', 'headoffice2-tehran', 'factory'];

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const pType = resolveContactPageType(slug);
  return getCorporateMetadata(pType, 'fa', `/contact-us/${slug}`);
}

export default async function ContactSlugPage({ params }: PageProps) {
  const resolved = await params;
  return <CorporatePageContent pageType={resolveContactPageType(resolved.slug)} lang="fa" />;
}
