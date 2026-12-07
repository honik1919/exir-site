import type { Metadata } from 'next';
import './globals.css';

const allowCrawling = process.env.NEXT_PUBLIC_ALLOW_CRAWLING === 'true';

export const metadata: Metadata = {
  title: 'شرکت صنایع شیمیایی اکسیر پویان | Exir Pouyan Chemical Co.',
  description:
    'شرکت صنایع شیمیایی اکسیر پویان، تولیدکننده و صادرکننده انواع حلال‌های استری، هیدروکربن‌های سبک و سنگین، اکتان بوستر و اتیلن گلیکول‌ها با بیش از دو دهه تجربه درخشان.',
  metadataBase: new URL('https://exirpouyan.com'),
  robots: allowCrawling
    ? {
        index: true,
        follow: true,
      }
    : {
        index: false,
        follow: false,
      },
  openGraph: {
    title: 'Exir Pouyan Chemical Manufacturing Company | شرکت اکسیر پویان',
    description:
      'بزرگترین مجتمع تولید انواع حلال‌های استری و تقطیر هیدروکربن در منطقه با ظرفیت سالیانه بیش از ۲۰۰,۰۰۰ تن.',
    url: 'https://exirpouyan.com',
    siteName: 'Exir Pouyan Chemical Co.',
    locale: 'fa_IR',
    type: 'website',
  },
  icons: {
    icon: '/favicon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body suppressHydrationWarning className="bg-[#18191b] text-gray-200 antialiased selection:bg-[#fab207] selection:text-[#18191b]">
        {children}
      </body>
    </html>
  );
}
