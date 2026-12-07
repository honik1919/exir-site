import type { Metadata } from 'next';
import React from 'react';
import CorporatePageContent from '@/components/CorporatePageContent';
import { CORPORATE_CONTENT } from '@/lib/corporate-data';
import { buildHreflangAlternates } from '@/lib/seo';

const SLUGS = [
  'about-us',
  'company-resume',
  'company-vision',
  'export',
  'hse',
  'message-of-ceo',
  'research-and-development',
];

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = CORPORATE_CONTENT[slug]?.fa;
  if (!entry) return {};

  return {
    title: entry.title,
    description: entry.paragraphs[1]?.slice(0, 160) || entry.title,
    alternates: buildHreflangAlternates(`/introduction/${slug}`, 'fa'),
  };
}

export default async function IntroductionPage({ params }: PageProps) {
  const resolved = await params;
  return <CorporatePageContent pageType={resolved.slug as any} lang="fa" />;
}
