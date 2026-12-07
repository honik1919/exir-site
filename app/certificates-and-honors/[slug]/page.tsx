import type { Metadata } from 'next';
import React from 'react';
import CorporatePageContent from '@/components/CorporatePageContent';
import { getCorporateMetadata } from '@/lib/seo';

const SLUGS = ['statues', 'gallery', 'memberships', 'honors'];

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const pType = slug === 'gallery' ? 'gallery' : slug === 'memberships' ? 'memberships' : 'statues';
  return getCorporateMetadata(pType, 'fa', `/certificates-and-honors/${slug}`);
}

export default async function CertificatesPage({ params }: PageProps) {
  const resolved = await params;
  const pType = resolved.slug === 'gallery' ? 'gallery' : resolved.slug === 'memberships' ? 'memberships' : 'statues';

  return <CorporatePageContent pageType={pType} lang="fa" />;
}
