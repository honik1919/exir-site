import type { Metadata } from 'next';
import React from 'react';
import CorporatePageContent from '@/components/CorporatePageContent';
import { getCorporateMetadata } from '@/lib/seo';

export const metadata: Metadata = getCorporateMetadata('contact-arak', 'fa', '/contact-us');

export default function ContactUsPage() {
  return <CorporatePageContent pageType="contact-arak" lang="fa" />;
}
