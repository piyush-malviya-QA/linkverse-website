import Link from 'next/link';
import { ANDROID_BETA_URL, CHROME_STORE_URL } from '@/constants/links';
import { LINKVERSE_NAV, LinkverseLogo } from '@/components/home/header/linkverse-nav';

const linkClass = 'text-sm text-muted-foreground hover:text-foreground';

// Same layout as the Paisa footer, plus the Legal column Paddle requires.
export function Footer() {
  return (
    <footer className={'mx-auto max-w-7xl px-[16px] md:px-[32px] mt-28 mb-12'}>
      <div className={'h-px bg-border mb-12'} />
      <div className={'grid grid-cols-2 md:grid-cols-5 gap-10'}>
        <div className={'col-span-2 md:col-span-1 flex flex-col gap-4'}>
          <LinkverseLogo />
          <p className={'text-sm leading-6 text-muted-foreground max-w-[260px]'}>
            Your personal universe of saved links. Free keeps them on your device; Pro syncs them everywhere.
          </p>
        </div>
        <div className={'flex flex-col gap-3'}>
          <span className={'text-sm font-semibold'}>LinkVerse</span>
          {LINKVERSE_NAV.map((item) => (
            <Link key={item.href} className={linkClass} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
        <div className={'flex flex-col gap-3'}>
          <span className={'text-sm font-semibold'}>Get LinkVerse</span>
          <a className={linkClass} href={CHROME_STORE_URL} target={'_blank'} rel={'noreferrer'}>
            Chrome extension
          </a>
          <Link className={linkClass} href={ANDROID_BETA_URL}>
            Android (testing)
          </Link>
          <span className={'text-sm text-muted-foreground/70'}>iOS (coming later)</span>
          <Link className={linkClass} href={'/contact?app=linkverse&type=feature'}>
            Request a feature
          </Link>
          <Link className={linkClass} href={'/contact?app=linkverse'}>
            Contact
          </Link>
        </div>
        <div className={'flex flex-col gap-3'}>
          <span className={'text-sm font-semibold'}>Legal</span>
          <Link className={linkClass} href={'/linkverse/privacy'}>
            Privacy Policy
          </Link>
          <Link className={linkClass} href={'/linkverse/terms'}>
            Terms of Service
          </Link>
          <Link className={linkClass} href={'/linkverse/refund'}>
            Refund Policy
          </Link>
        </div>
        <div className={'flex flex-col gap-3'}>
          <span className={'text-sm font-semibold'}>GeassForge</span>
          <Link className={linkClass} href={'/'}>
            Studio home
          </Link>
          <Link className={linkClass} href={'/paisa'}>
            Paisa
          </Link>
        </div>
      </div>
      <p className={'mt-12 text-sm text-muted-foreground'}>
        © {new Date().getFullYear()} GeassForge. Payments for LinkVerse Pro are processed by Paddle, our merchant of
        record.
      </p>
    </footer>
  );
}
