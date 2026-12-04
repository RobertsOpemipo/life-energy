import type { Metadata } from 'next';
import { Geist, Instrument_Serif } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import FooterSection from '@/components/FooterSection';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' });
const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: {
    default: 'LifeEnergy — Solar installation & maintenance',
    template: '%s · LifeEnergy',
  },
  description: 'Installation and maintenance of solar panels for homes and businesses.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${serif.variable}`}>
      <body className="font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <FooterSection />
      </body>
    </html>
  );
}
