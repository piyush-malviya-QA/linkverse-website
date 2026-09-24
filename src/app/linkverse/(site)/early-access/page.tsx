import type { Metadata } from 'next';
import { SiteShell } from '@/components/marketing/site-shell';
import { PageHero } from '@/components/marketing/primitives';
import { EarlyAccessForm } from '@/components/forms/early-access-form';
import { parseSource } from '@/utils/forms/options';

export const metadata: Metadata = {
  title: 'Join the Android test — LinkVerse',
  description:
    'The LinkVerse Android app is in testing. Leave your email and we’ll send you an invite to try it before it reaches Google Play.',
};

export default async function LinkverseEarlyAccessPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const source = parseSource((await searchParams).from);

  return (
    <SiteShell cta={false}>
      <PageHero pill={'Android · in testing'} title={'Try LinkVerse on Android'}>
        The Android app is in testing and not on Google Play yet. Leave your email and we&apos;ll send you an invite.
        The iOS app is coming later.
      </PageHero>
      <section className={'mx-auto max-w-xl px-[16px] md:px-[32px] mt-4'}>
        <EarlyAccessForm app={'linkverse'} source={source ? `early-access-${source}` : 'early-access-page'} />
      </section>
    </SiteShell>
  );
}
