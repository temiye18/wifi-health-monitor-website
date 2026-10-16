import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono, Mona_Sans } from 'next/font/google';
import type { ReactNode } from 'react';
import { SmoothScroll } from '@/components';
import './globals.css';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist', display: 'swap' });

const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap' });

const monaSans = Mona_Sans({ subsets: ['latin'], axes: ['wdth'], variable: '--font-mona', display: 'swap' });

const PREVIEW_IMAGE = 'https://asset.cloudinary.com/shareupload/b6888000299d69abf0da7fa237c58698';

export const metadata: Metadata = {
  title: 'WiFi Health Monitor: stop guessing, start knowing',
  description:
    'A free, open-source Windows app that checks your whole WiFi: live signal and health score, speed tests, devices, throttling history and forecasts. All data stays on your PC.',
  keywords: ['WiFi', 'WiFi monitor', 'internet speed', 'ISP throttling', 'Windows', 'open source', 'network health'],
  openGraph: {
    images: [{ url: PREVIEW_IMAGE, width: 1200, height: 630, alt: 'WiFi Health Monitor preview' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: [PREVIEW_IMAGE],
  },
};

export const viewport: Viewport = {
  themeColor: '#08090c',
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${monaSans.variable}`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
