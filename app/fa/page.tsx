'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function FaRedirectPage() {
  useEffect(() => {
    window.location.replace('/');
  }, []);

  return (
    <div dir="rtl" lang="fa" className="min-h-screen bg-[#18191b] text-gray-300 flex flex-col items-center justify-center p-6 text-center">
      <meta httpEquiv="refresh" content="0;url=/" />
      <p className="text-sm mb-4">در حال انتقال به صفحه اصلی فارسی...</p>
      <Link href="/" className="text-xs text-[#fab207] underline">
        ورود به صفحه اصلی اکسیر پویان
      </Link>
    </div>
  );
}
