import type { Metadata } from 'next';
import React from 'react';
import CorporatePageContent from '@/components/CorporatePageContent';
import { getCorporateMetadata } from '@/lib/seo';

export const metadata: Metadata = getCorporateMetadata('knowledge-based', 'fa', '/knowledge-based');

export default function KnowledgeBasedPage() {
  return <CorporatePageContent pageType="knowledge-based" lang="fa" />;
}
