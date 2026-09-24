import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Chrome, Apple, Smartphone, ShieldCheck } from 'lucide-react';
import { APP_STORE_URL, CHROME_STORE_URL, PLAY_STORE_URL } from '@/constants/links';

export function Platforms() {
  return (
    <section className={'mx-auto max-w-7xl px-[32px] mt-28'}>
      <div className={'rounded-3xl border border-border bg-card/60 backdrop-blur-[6px] p-10 md:p-14'}>
        <div className={'grid grid-cols-1 lg:grid-cols-3 gap-8'}>
          <div className={'rounded-2xl border border-border bg-background/40 p-8 flex flex-col gap-4'}>
            <Chrome className={'h-8 w-8 text-[#A78BFA]'} />
            <h3 className={'text-xl font-semibold'}>Browser extension</h3>
            <p className={'text-[15px] leading-6 text-muted-foreground flex-grow'}>
              Save any tab in a click or with ⌘/Ctrl+Shift+S. Works on Chrome, Edge, Brave, Arc and other Chromium
              browsers.
            </p>
            <Button asChild={true} variant={'secondary'} className={'w-full'}>
              <Link href={CHROME_STORE_URL} target={'_blank'}>
                Add to Chrome
              </Link>
            </Button>
          </div>
          <div className={'rounded-2xl border border-border bg-background/40 p-8 flex flex-col gap-4'}>
            <Apple className={'h-8 w-8 text-[#A78BFA]'} />
            <h3 className={'text-xl font-semibold'}>iOS app</h3>
            <p className={'text-[15px] leading-6 text-muted-foreground flex-grow'}>
              Share to LinkVerse from Safari or any app. Get resurface reminders as notifications, right on your iPhone
              and iPad.
            </p>
            <Button asChild={true} variant={'outline'} className={'w-full border-border'}>
              <Link href={APP_STORE_URL} target={'_blank'}>
                Download on the App Store
              </Link>
            </Button>
          </div>
          <div className={'rounded-2xl border border-border bg-background/40 p-8 flex flex-col gap-4'}>
            <Smartphone className={'h-8 w-8 text-[#A78BFA]'} />
            <h3 className={'text-xl font-semibold'}>Android app</h3>
            <p className={'text-[15px] leading-6 text-muted-foreground flex-grow'}>
              Save from any app via the share sheet, organize on the go, and keep everything in sync with your other
              devices.
            </p>
            <Button asChild={true} variant={'outline'} className={'w-full border-border'}>
              <Link href={PLAY_STORE_URL} target={'_blank'}>
                Get it on Google Play
              </Link>
            </Button>
          </div>
        </div>
        <Link
          href={'/linkverse#security'}
          className={'mt-8 flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-foreground'}
        >
          <ShieldCheck className={'h-4 w-4 text-[#34D399]'} />
          One account. Your links are private to you and isolated by row-level security.
        </Link>
      </div>
    </section>
  );
}
