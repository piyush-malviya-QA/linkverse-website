import { Instrument_Serif, Geist, Geist_Mono } from 'next/font/google';
import '@/styles/globals.css';
import '@/styles/forge.css';
import { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';

const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif',
});
const sans = Geist({ subsets: ['latin'], variable: '--font-sans' });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  metadataBase: new URL('https://geassforge.com'),
  title: 'GeassForge — Small tools, forged to last',
  description:
    'GeassForge is an independent studio building focused, durable software. Home of LinkVerse, your personal universe of saved links, and Paisa, a private money tracker built on your bank SMS.',
  openGraph: {
    title: 'GeassForge — Small tools, forged to last',
    description: 'An independent studio building focused, durable software. Home of LinkVerse and Paisa.',
    url: 'https://geassforge.com',
    siteName: 'GeassForge',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#0b0907',
};

export default function ForgeRootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body className="forge-body">{children}</body>
    </html>
  );
}
