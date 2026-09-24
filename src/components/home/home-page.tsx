'use client';

import '../../styles/home-page.css';
import Header from '@/components/home/header/header';
import { HeroSection } from '@/components/home/hero-section/hero-section';
import { Differentiators } from '@/components/home/differentiators';
import { FeatureGrid } from '@/components/home/feature-grid';
import { HowItWorks } from '@/components/home/how-it-works';
import { Highlights } from '@/components/home/highlights';
import { Platforms } from '@/components/home/platforms';
import { Pricing } from '@/components/home/pricing/pricing';
import { Faq } from '@/components/home/faq';
import { CtaBand } from '@/components/home/cta-band';
import { HomePageBackground } from '@/components/gradients/home-page-background';
import { Footer } from '@/components/home/footer/footer';

export function HomePage() {
  return (
    <>
      <div>
        <HomePageBackground />
        <Header />
        <HeroSection />
        <Differentiators />
        <FeatureGrid />
        <HowItWorks />
        <Highlights />
        <Platforms />
        <div id={'pricing'} className={'scroll-mt-24 mt-28'}>
          <div className={'text-center max-w-2xl mx-auto px-[32px] mb-12'}>
            <h2 className={'text-[32px] leading-[38px] md:text-[44px] md:leading-[50px] tracking-[-1px] font-semibold'}>
              Simple, honest pricing
            </h2>
            <p className={'mt-4 text-[17px] leading-7 text-muted-foreground'}>
              Free keeps your links on your device. Pro syncs them to your account so every device stays in step.
            </p>
          </div>
          <Pricing />
        </div>
        <Faq />
        <CtaBand />
        <Footer />
      </div>
    </>
  );
}
