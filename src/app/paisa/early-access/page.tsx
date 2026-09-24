import type { Metadata } from 'next';
import { PaisaShell } from '@/components/paisa/paisa-shell';
import { PageHero, Section } from '@/components/paisa/primitives';
import { EarlyAccessForm } from '@/components/forms/early-access-form';
import { parseSource } from '@/utils/forms/options';

export const metadata: Metadata = {
  title: 'Get early access — Paisa',
  description: 'Paisa is coming to Android. Leave your email and we’ll send you the app as soon as it’s ready.',
};

export default async function PaisaEarlyAccessPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const source = parseSource((await searchParams).from);

  return (
    <PaisaShell cta={false}>
      <PageHero pill={'Android · early access'} title={'Get Paisa first'}>
        Paisa is almost ready. Leave your email and we&apos;ll send you the Android app as soon as it ships.
      </PageHero>
      <Section className={'mt-4 max-w-xl'}>
        <EarlyAccessForm app={'paisa'} source={source ? `early-access-${source}` : 'early-access-page'} />
      </Section>
    </PaisaShell>
  );
}
