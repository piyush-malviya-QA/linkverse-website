import { Inter, Bricolage_Grotesque } from 'next/font/google';
import '@/styles/globals.css';
import '@/styles/layout.css';
import { ReactNode } from 'react';
import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const bricolage = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display' });

export const metadata: Metadata = {
  metadataBase: new URL('https://geassforge.com'),
  title: 'LinkVerse — Your personal universe of saved links',
  description:
    'LinkVerse keeps every link you save organized, searchable, and always alive. Save in one click from your browser or phone, auto-fetch rich previews, monitor dead links and get resurface reminders. Free keeps your links on your device; Pro syncs them across all your devices.',
  keywords: [
    'bookmark manager',
    'save links',
    'read later app',
    'dead link checker',
    'link organizer',
    'cross-device bookmarks',
    'LinkVerse',
  ],
  openGraph: {
    title: 'LinkVerse — Your personal universe of saved links',
    description:
      'Save in one click, organize with collections and tags, monitor dead links, get resurface reminders, and sync everywhere with Pro.',
    url: 'https://geassforge.com',
    siteName: 'LinkVerse',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LinkVerse — Your personal universe of saved links',
    description:
      'Save in one click, organize with collections and tags, monitor dead links, get resurface reminders, and sync everywhere with Pro.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={`min-h-full dark ${inter.variable} ${bricolage.variable}`}>
      <body className={inter.className}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
