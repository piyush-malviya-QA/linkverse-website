import type { Metadata } from 'next';
import { ReactNode } from 'react';
import '@/library/styles/library.css';

export const metadata: Metadata = {
  title: 'Library — LinkVerse',
  robots: { index: false },
};

// Mirrors extension/public/theme-boot.js: resolve data-theme before first paint
// so the library never flashes the wrong palette.
const themeBoot = `(function(){var p='system';try{p=localStorage.getItem('lv_theme')||localStorage.getItem('lv-ext-theme')||'system'}catch(e){}var d=p==='dark'||(p!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.setAttribute('data-theme',d?'dark':'light')})()`;

// A separate root layout: the library brings its own Tailwind build and tokens,
// which must not share a document with the marketing site's shadcn theme.
export default function LibraryLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
      </head>
      <body data-surface="library">{children}</body>
    </html>
  );
}
