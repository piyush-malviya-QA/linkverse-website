import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Chrome, Apple, Smartphone } from 'lucide-react';
import { APP_STORE_URL, CHROME_STORE_URL, PLAY_STORE_URL } from '@/constants/links';

export function HeroSection() {
  return (
    <section className={'mx-auto max-w-7xl px-[32px] relative flex flex-col items-center text-center mt-20 mb-16'}>
      <div
        className={
          'inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-sm text-muted-foreground backdrop-blur-[6px]'
        }
      >
        <span className={'h-2 w-2 rounded-full bg-[#34D399]'} />
        Browser extension + iOS &amp; Android apps, synced in real time
      </div>
      <h1
        className={
          'mt-8 text-[44px] leading-[46px] md:text-[76px] md:leading-[76px] tracking-[-1.6px] font-semibold max-w-4xl'
        }
      >
        Your personal universe of saved links.
      </h1>
      <p className={'mt-6 text-[18px] leading-[28px] md:text-[20px] md:leading-[32px] text-muted-foreground max-w-2xl'}>
        Save any page in one click. LinkVerse keeps every link organized, searchable, and{' '}
        <span className={'text-foreground'}>always alive</span> — with dead-link monitoring, resurface reminders, and
        sync across all your devices.
      </p>
      <div className={'mt-10 flex flex-col sm:flex-row gap-4 items-center'}>
        <Button asChild={true} variant={'secondary'} className={'h-12 px-6 text-base'}>
          <Link href={CHROME_STORE_URL} target={'_blank'}>
            <Chrome className={'mr-2 h-5 w-5'} />
            Add to Chrome
          </Link>
        </Button>
        <div className={'flex gap-3'}>
          <Button asChild={true} variant={'outline'} className={'h-12 px-5 text-base border-border'}>
            <Link href={APP_STORE_URL} target={'_blank'}>
              <Apple className={'mr-2 h-5 w-5'} />
              App Store
            </Link>
          </Button>
          <Button asChild={true} variant={'outline'} className={'h-12 px-5 text-base border-border'}>
            <Link href={PLAY_STORE_URL} target={'_blank'}>
              <Smartphone className={'mr-2 h-5 w-5'} />
              Google Play
            </Link>
          </Button>
        </div>
      </div>
      <p className={'mt-6 text-sm text-muted-foreground'}>Free to start · No credit card required</p>
    </section>
  );
}
