import type { Metadata } from 'next';
import { Geist, Instrument_Serif } from 'next/font/google';
import '@/components/arc/foundation.css';
import './globals.css';
import Navbar from '@/components/Navbar';
import FooterSection from '@/components/FooterSection';
import { themeScript } from '@/components/ThemeToggle';
import { site } from '@/lib/site';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' });
const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'LifeEnergy — Solar installation & maintenance',
    template: '%s · LifeEnergy',
  },
  description: 'Installation and maintenance of solar panels for homes and businesses.',
  openGraph: { type: 'website', siteName: 'LifeEnergy', locale: 'en_US' },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${serif.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-cream font-sans text-ink antialiased">
        <Navbar />
        <main>{children}</main>
        <FooterSection />
      </body>
    </html>
  );
}
