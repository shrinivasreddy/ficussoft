import type { Metadata } from 'next';
import localFont from 'next/font/local';
import ConsentBanner from './ConsentBanner';
import FloatingControls from './FloatingControls';
import './globals.css';

const geistSans = localFont({
  src: '../public/fonts/geist-latin.woff2',
  variable: '--font-geist-sans',
});

const geistMono = localFont({
  src: '../public/fonts/geist-mono-latin.woff2',
  variable: '--font-geist-mono',
});

const productionOrigin = new URL(process.env.FICUS_SITE_ORIGIN || 'https://www.ficussoft.com');

const title = 'FicusSoft | Product Engineering, AI/ML & Embedded Systems';
const description = 'FicusSoft is a B2B product engineering firm headquartered in Silicon Valley, specializing in product development, applied AI/ML, and embedded systems.';

export const metadata: Metadata = {
  applicationName: 'FicusSoft',
  metadataBase: productionOrigin,
  title,
  description,
  icons: {
    icon: [{ url: '/favicon.png', type: 'image/png', sizes: '512x512' }],
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
  openGraph: {
    title,
    description,
    images: [{ url: '/hero-ficussoft-v2.png', width: 1536, height: 1024, alt: 'FicusSoft engineering ideas into impact' }],
    type: 'website',
    siteName: 'FicusSoft',
  },
  robots: { index: true, follow: true },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/hero-ficussoft-v2.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <FloatingControls />
        <ConsentBanner />
      </body>
    </html>
  );
}
