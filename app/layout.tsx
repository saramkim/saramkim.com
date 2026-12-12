import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import './globals.css';
import type { Metadata, Viewport } from 'next';
import { GeistMono } from 'geist/font/mono';
import Header from '@components/header';
import Footer from '@components/footer';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { siteDescription, siteTitle, siteUrl } from '@lib/metadata';
import { themeColors, themeInitScript } from '@lib/theme';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: '%s | saramkim',
  },
  description: siteDescription,
  applicationName: 'saramkim',
  authors: [{ name: '김사람', url: siteUrl }],
  creator: '김사람',
  publisher: '김사람',
  alternates: {
    canonical: '/',
  },
  verification: {
    other: { 'naver-site-verification': '5cbeb6a183147dfcb62f46586b3778446cf87bfb' },
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: 'saramkim',
    locale: 'ko_KR',
    type: 'website',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: '김사람의 프로젝트와 글',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: ['/og.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: themeColors.light },
    { media: '(prefers-color-scheme: dark)', color: themeColors.dark },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // The head script sets data-theme before hydration, so React must not flag the attribute.
    <html lang='ko' className={GeistMono.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body id='top' className='min-h-screen'>
        <div className='flex min-h-screen flex-col'>
          <Header />
          <main id='main-content' tabIndex={-1} className='grow'>
            {children}
          </main>
          <Footer />
        </div>
        <SpeedInsights />
      </body>
    </html>
  );
}
