import type { Metadata } from 'next';
import React from 'react';
import CorporatePageContent from '@/components/CorporatePageContent';
import { getCorporateMetadata } from '@/lib/seo';

export const metadata: Metadata = getCorporateMetadata('about-us', 'fa', '/introduction/about-us');

export default function IntroductionIndexPage() {
  return <CorporatePageContent pageType="about-us" lang="fa" />;
}
