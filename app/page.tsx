import type { Metadata } from 'next';
import React from 'react';
import HomePageContent from '@/components/HomePageContent';
import { getHomeMetadata } from '@/lib/seo';

export const metadata: Metadata = getHomeMetadata('fa');

export default function RootHomePage() {
  return <HomePageContent lang="fa" />;
}
