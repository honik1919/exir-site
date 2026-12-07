import type { Metadata } from 'next';
import React from 'react';
import CorporatePageContent from '@/components/CorporatePageContent';
import { getCorporateMetadata } from '@/lib/seo';

export const metadata: Metadata = getCorporateMetadata('statues', 'fa', '/certificates-and-honors/statues');

export default function CertificatesIndexPage() {
  return <CorporatePageContent pageType="statues" lang="fa" />;
}
