import type { Metadata } from 'next';
import React from 'react';
import CorporatePageContent from '@/components/CorporatePageContent';
import { getCorporateMetadata } from '@/lib/seo';

export const metadata: Metadata = getCorporateMetadata('online-ordering', 'fa', '/contact-us/online-ordering');

export default function OnlineOrderingPage() {
  return <CorporatePageContent pageType="online-ordering" lang="fa" />;
}
