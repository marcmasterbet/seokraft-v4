import type { Metadata, Viewport } from 'next';
import './cookies.css';
import AnalyticsConsent from '../components/AnalyticsConsent';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.seokraft.fr'),
  title: 'SEOKRAFT',
  openGraph: { type: 'website', locale: 'fr_FR', siteName: 'SEOKRAFT' },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#2b3022' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preload" href="/fonts/playfair-display-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/dm-sans-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body style={{ margin: 0 }}>
        {children}
        <AnalyticsConsent />
      </body>
    </html>
  );
}
