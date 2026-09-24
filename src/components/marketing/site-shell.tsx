'use client';

import { ReactNode } from 'react';
import '../../styles/home-page.css';
import Header from '@/components/home/header/header';
import { HomePageBackground } from '@/components/gradients/home-page-background';
import { CtaBand } from '@/components/home/cta-band';
import { Footer } from '@/components/home/footer/footer';

interface Props {
  children: ReactNode;
}

// Shared chrome for LinkVerse marketing pages: the same background, header,
// CTA band and footer as the landing page.
export function SiteShell({ children }: Props) {
  return (
    <div>
      <HomePageBackground />
      <Header />
      {children}
      <CtaBand />
      <Footer />
    </div>
  );
}
