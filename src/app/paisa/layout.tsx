import { Inter, Bricolage_Grotesque } from 'next/font/google';
import '@/styles/globals.css';
import '@/styles/paisa.css';
import { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const bricolage = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display' });

const TITLE = 'Paisa — Your bank SMS, turned into a private money tracker';
const DESCRIPTION =
  'Paisa reads your bank SMS on your Android phone and keeps every balance, card bill and payment up to date — with nothing about your money sent anywhere, an encrypted database and a fingerprint lock. You never type a transaction.';

export const metadata: Metadata = {
  metadataBase: new URL('https://geassforge.com'),
  title: TITLE,
  description: DESCRIPTION,
  icons: { icon: '/paisa-icon.svg' },
  keywords: [
    'expense tracker India',
    'SMS expense tracker',
    'bank SMS tracker',
    'private money manager',
    'private finance app',
    'credit card outstanding tracker',
    'Paisa',
  ],
  openGraph: {
    title: TITLE,
    description: 'Bank SMS in, balances out. Private and encrypted — your money data stays on your phone.',
    url: 'https://geassforge.com/paisa',
    siteName: 'Paisa by GeassForge',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: TITLE,
    description: 'Bank SMS in, balances out. Private and encrypted — your money data stays on your phone.',
  },
};

export const viewport: Viewport = {
  themeColor: '#050d09',
};

export default function PaisaLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={`min-h-full dark paisa ${inter.variable} ${bricolage.variable}`}>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
