import Link from 'next/link';
import { ReactNode } from 'react';
import { Sparkles, ShieldCheck } from 'lucide-react';
import { PAISA_EARLY_ACCESS_URL } from '@/constants/links';
import { PaisaHeader } from '@/components/paisa/paisa-header';
import { PaisaLogo, PAISA_NAV } from '@/components/paisa/paisa-nav';

// Shared chrome for every /paisa page: header, closing call to action, footer.
export function PaisaShell({ children, cta = true }: { children: ReactNode; cta?: boolean }) {
  return (
    <div>
      <PaisaHeader />
      <main>{children}</main>
      {cta && <PaisaCta />}
      <PaisaFooter />
    </div>
  );
}

// A privacy policy or terms page: plain readable prose inside the Paisa chrome.
export function PaisaLegal({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <PaisaShell cta={false}>
      <article className={'mx-auto max-w-3xl px-[16px] md:px-[32px] mt-10 md:mt-16'}>
        <h1 className={'paisa-font-display text-[36px] leading-[42px] tracking-[-0.8px] font-semibold'}>{title}</h1>
        <p className={'mt-3 text-sm text-muted-foreground'}>Last updated: {updated}</p>
        <div className={'legal-prose mt-10 flex flex-col gap-6 text-[15px] leading-7 text-muted-foreground'}>
          {children}
        </div>
      </article>
    </PaisaShell>
  );
}

function PaisaCta() {
  return (
    <section className={'mx-auto max-w-7xl px-[16px] md:px-[32px] mt-28'}>
      <div
        className={
          'relative overflow-hidden rounded-3xl border border-border p-8 md:p-16 text-center bg-gradient-to-br from-[#10B981]/25 via-card to-card'
        }
      >
        <h2
          className={
            'paisa-font-display text-[30px] leading-[36px] md:text-[48px] md:leading-[52px] tracking-[-1px] font-semibold'
          }
        >
          Stop typing in your spending
        </h2>
        <p className={'mt-4 text-[17px] leading-7 text-muted-foreground max-w-xl mx-auto'}>
          Paisa is coming to Android. Ask for early access and we&apos;ll send you the app as soon as it&apos;s ready.
        </p>
        <div className={'mt-8 flex flex-col sm:flex-row gap-4 items-center justify-center'}>
          <Link
            href={PAISA_EARLY_ACCESS_URL}
            className={
              'inline-flex h-12 items-center gap-2 rounded-lg bg-secondary px-6 text-base font-medium text-secondary-foreground hover:bg-secondary/90'
            }
          >
            <Sparkles className={'h-5 w-5'} />
            Get early access
          </Link>
          <Link
            href={'/paisa/security'}
            className={
              'inline-flex h-12 items-center gap-2 rounded-lg border border-border px-6 text-base hover:bg-card'
            }
          >
            <ShieldCheck className={'h-5 w-5'} />
            How we keep it private
          </Link>
        </div>
      </div>
    </section>
  );
}

function PaisaFooter() {
  return (
    <footer className={'mx-auto max-w-7xl px-[16px] md:px-[32px] mt-28 mb-12'}>
      <div className={'h-px bg-border mb-12'} />
      <div className={'grid grid-cols-2 md:grid-cols-4 gap-10'}>
        <div className={'col-span-2 md:col-span-1 flex flex-col gap-4'}>
          <PaisaLogo />
          <p className={'text-sm leading-6 text-muted-foreground max-w-[260px]'}>
            Your bank SMS, turned into a private money tracker. Android only. Your money data never leaves your phone.
          </p>
        </div>
        <div className={'flex flex-col gap-3'}>
          <span className={'text-sm font-semibold'}>Paisa</span>
          {PAISA_NAV.map((item) => (
            <Link key={item.href} className={'text-sm text-muted-foreground hover:text-foreground'} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
        <div className={'flex flex-col gap-3'}>
          <span className={'text-sm font-semibold'}>Get Paisa</span>
          <Link className={'text-sm text-muted-foreground hover:text-foreground'} href={PAISA_EARLY_ACCESS_URL}>
            Early access (Android)
          </Link>
          <a className={'text-sm text-muted-foreground hover:text-foreground'} href={'/contact?app=paisa'}>
            Contact
          </a>
        </div>
        <div className={'flex flex-col gap-3'}>
          <span className={'text-sm font-semibold'}>More</span>
          <Link className={'text-sm text-muted-foreground hover:text-foreground'} href={'/'}>
            Studio home
          </Link>
          <Link className={'text-sm text-muted-foreground hover:text-foreground'} href={'/linkverse'}>
            LinkVerse
          </Link>
          <Link className={'text-sm text-muted-foreground hover:text-foreground'} href={'/paisa/privacy'}>
            Privacy policy
          </Link>
          <Link className={'text-sm text-muted-foreground hover:text-foreground'} href={'/paisa/terms'}>
            Terms of use
          </Link>
        </div>
      </div>
      <p className={'mt-12 text-sm text-muted-foreground'}>
        © {new Date().getFullYear()} GeassForge. Paisa is not affiliated with any bank. Bank names are used only to say
        which SMS formats are supported.
      </p>
    </footer>
  );
}
