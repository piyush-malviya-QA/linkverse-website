'use client';

import { ReactNode } from 'react';
import { createClient } from '@/utils/supabase/client';
import { useUserInfo } from '@/hooks/useUserInfo';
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
  const supabase = createClient();
  const { user } = useUserInfo(supabase);

  return (
    <div>
      <HomePageBackground />
      <Header user={user} />
      {children}
      <CtaBand />
      <Footer />
    </div>
  );
}
