import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Chrome } from 'lucide-react';
import { APP_STORE_URL, CHROME_STORE_URL, PLAY_STORE_URL } from '@/constants/links';

export function CtaBand() {
  return (
    <section className={'mx-auto max-w-7xl px-[32px] mt-28'}>
      <div
        className={
          'relative overflow-hidden rounded-3xl border border-border p-12 md:p-16 text-center bg-gradient-to-br from-[#7C3AED]/25 via-card to-card'
        }
      >
        <h2 className={'text-[30px] leading-[36px] md:text-[48px] md:leading-[52px] tracking-[-1px] font-semibold'}>
          Start building your link universe today
        </h2>
        <p className={'mt-4 text-[17px] leading-7 text-muted-foreground max-w-xl mx-auto'}>
          Free to start, no credit card required. Add the extension and get the app — they sync automatically.
        </p>
        <div className={'mt-8 flex flex-col sm:flex-row gap-4 items-center justify-center'}>
          <Button asChild={true} variant={'secondary'} className={'h-12 px-6 text-base'}>
            <Link href={CHROME_STORE_URL} target={'_blank'}>
              <Chrome className={'mr-2 h-5 w-5'} />
              Add to Chrome
            </Link>
          </Button>
          <div className={'flex gap-3'}>
            <Button asChild={true} variant={'outline'} className={'h-12 px-5 text-base border-border'}>
              <Link href={APP_STORE_URL} target={'_blank'}>
                App Store
              </Link>
            </Button>
            <Button asChild={true} variant={'outline'} className={'h-12 px-5 text-base border-border'}>
              <Link href={PLAY_STORE_URL} target={'_blank'}>
                Google Play
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
