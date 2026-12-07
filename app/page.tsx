import type { Metadata } from 'next';
import React from 'react';
import GeoGateway from '@/components/GeoGateway';
import { getGatewayMetadata } from '@/lib/seo';

export const metadata: Metadata = getGatewayMetadata();

export default function RootGatewayPage() {
  return <GeoGateway />;
}
