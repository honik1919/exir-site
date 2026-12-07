import React from 'react';
import { SITE_LANGUAGES } from '@/lib/content';

export function generateStaticParams() {
  return SITE_LANGUAGES.filter((l) => l.code !== 'fa').map((l) => ({ lang: l.code }));
}

export default function LocalizedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
