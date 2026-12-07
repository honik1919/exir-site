import type { Metadata } from 'next';
import React from 'react';
import CorporatePageContent from '@/components/CorporatePageContent';
import { Language } from '@/lib/content';
import { getCorporateMetadata } from '@/lib/seo';

const SLUGS = [
  'membership-in-the-iran-afghanistan-joint-chamber',
  'membership-in-the-iran-iraq-joint-chamber',
  'membership-in-the-union-of-oil-gas-and-petrochemical-exporters',
];

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

interface PageProps {
  params: Promise<{ lang: string; slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, slug } = await params;
  const safeLang = (lang as Language) || 'en';
  return getCorporateMetadata(
    'memberships',
    safeLang,
    `/certificates-and-honors/honors/memberships/${slug}`
  );
}

export default async function LocalizedMembershipDetailPage({ params }: PageProps) {
  const resolved = await params;
  const lang = (resolved.lang as Language) || 'en';
  return <CorporatePageContent pageType="memberships" lang={lang} />;
}
