import type { Metadata } from 'next';
import React from 'react';
import CorporatePageContent from '@/components/CorporatePageContent';
import { getCorporateMetadata } from '@/lib/seo';

export const metadata: Metadata = getCorporateMetadata('events', 'fa', '/events-and-exhibitions');

export default function EventsPage() {
  return <CorporatePageContent pageType="events" lang="fa" />;
}
