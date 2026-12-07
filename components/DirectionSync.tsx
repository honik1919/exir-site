'use client';

import { useEffect } from 'react';
import { Language } from '@/lib/content';

export default function DirectionSync({ lang }: { lang: Language }) {
  useEffect(() => {
    const isRtl = lang === 'fa' || lang === 'fa-af' || lang === 'ar';
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  }, [lang]);

  return null;
}
