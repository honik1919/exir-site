import type { Metadata } from 'next';
import React from 'react';
import CorporatePageContent from '@/components/CorporatePageContent';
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
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return getCorporateMetadata('memberships', 'fa', `/certificates-and-honors/honors/memberships/${slug}`);
}

export default function MembershipDetailPage() {
  return <CorporatePageContent pageType="memberships" lang="fa" />;
}
