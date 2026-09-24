import Link from 'next/link';
import Image from 'next/image';
import { Separator } from '@/components/ui/separator';
import { APP_STORE_URL, CHROME_STORE_URL, PLAY_STORE_URL } from '@/constants/links';

export function Footer() {
  return (
    <footer className={'mx-auto max-w-7xl px-[32px] mt-28 mb-12'}>
      <Separator className={'footer-border mb-12'} />
      <div className={'grid grid-cols-2 md:grid-cols-5 gap-10'}>
        <div className={'col-span-2 md:col-span-1 flex flex-col gap-4'}>
          <Image src={'/logo.svg'} alt={'LinkVerse'} width={150} height={28} />
          <p className={'text-sm leading-6 text-muted-foreground max-w-[240px]'}>
            Your personal universe of saved links — organized, searchable, and always alive.
          </p>
        </div>
        <div className={'flex flex-col gap-3'}>
          <span className={'text-sm font-semibold'}>Product</span>
          <Link className={'text-sm text-muted-foreground hover:text-foreground'} href={'/linkverse/features'}>
            Features
          </Link>
          <Link className={'text-sm text-muted-foreground hover:text-foreground'} href={'/linkverse/how-it-works'}>
            How it works
          </Link>
          <Link className={'text-sm text-muted-foreground hover:text-foreground'} href={'/linkverse/security'}>
            Security &amp; privacy
          </Link>
          <Link className={'text-sm text-muted-foreground hover:text-foreground'} href={'/linkverse#pricing'}>
            Pricing
          </Link>
        </div>
        <div className={'flex flex-col gap-3'}>
          <span className={'text-sm font-semibold'}>Get LinkVerse</span>
          <Link
            className={'text-sm text-muted-foreground hover:text-foreground'}
            href={CHROME_STORE_URL}
            target={'_blank'}
          >
            Chrome extension
          </Link>
          <Link
            className={'text-sm text-muted-foreground hover:text-foreground'}
            href={APP_STORE_URL}
            target={'_blank'}
          >
            iOS app
          </Link>
          <Link
            className={'text-sm text-muted-foreground hover:text-foreground'}
            href={PLAY_STORE_URL}
            target={'_blank'}
          >
            Android app
          </Link>
        </div>
        <div className={'flex flex-col gap-3'}>
          <span className={'text-sm font-semibold'}>Support</span>
          <Link
            className={'text-sm text-muted-foreground hover:text-foreground'}
            href={'/contact?app=linkverse&type=feature'}
          >
            Request a feature
          </Link>
          <Link
            className={'text-sm text-muted-foreground hover:text-foreground'}
            href={'/contact?app=linkverse&type=complaint'}
          >
            Report a problem
          </Link>
          <Link className={'text-sm text-muted-foreground hover:text-foreground'} href={'/contact?app=linkverse'}>
            Contact
          </Link>
        </div>
        <div className={'flex flex-col gap-3'}>
          <span className={'text-sm font-semibold'}>Legal</span>
          <Link className={'text-sm text-muted-foreground hover:text-foreground'} href={'/linkverse/privacy'}>
            Privacy Policy
          </Link>
          <Link className={'text-sm text-muted-foreground hover:text-foreground'} href={'/linkverse/terms'}>
            Terms of Service
          </Link>
          <Link className={'text-sm text-muted-foreground hover:text-foreground'} href={'/linkverse/refund'}>
            Refund Policy
          </Link>
        </div>
      </div>
      <Separator className={'footer-border my-8'} />
      <div className={'flex flex-col md:flex-row justify-between items-center gap-3 text-sm text-muted-foreground'}>
        <span>© {new Date().getFullYear()} LinkVerse. All rights reserved.</span>
        <span>Payments securely processed by Paddle, our merchant of record.</span>
      </div>
    </footer>
  );
}
