import Link from 'next/link';
import { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';

export function PageHero({ pill, title, children }: { pill: string; title: string; children: ReactNode }) {
  return (
    <section className={'mx-auto max-w-7xl px-[32px] relative flex flex-col items-center text-center mt-20 mb-8'}>
      <div
        className={
          'inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-sm text-muted-foreground backdrop-blur-[6px]'
        }
      >
        <span className={'h-2 w-2 rounded-full bg-[#34D399]'} />
        {pill}
      </div>
      <h1
        className={
          'mt-8 text-[40px] leading-[44px] md:text-[64px] md:leading-[66px] tracking-[-1.4px] font-semibold max-w-4xl'
        }
      >
        {title}
      </h1>
      <p className={'mt-6 text-[18px] leading-[28px] md:text-[20px] md:leading-[32px] text-muted-foreground max-w-2xl'}>
        {children}
      </p>
    </section>
  );
}

export function SubNav({ items }: { items: { href: string; label: string }[] }) {
  return (
    <div className={'mx-auto max-w-7xl px-[32px] flex flex-wrap justify-center gap-2'}>
      {items.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className={
            'rounded-full border border-border bg-card/40 px-4 py-1.5 text-sm text-muted-foreground hover:text-foreground hover:bg-card/80 transition-colors'
          }
        >
          {item.label}
        </a>
      ))}
    </div>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  children,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div id={id} className={'text-center max-w-2xl mx-auto scroll-mt-24'}>
      {eyebrow && <span className={'text-sm font-semibold tracking-widest uppercase text-[#A78BFA]'}>{eyebrow}</span>}
      <h2 className={'mt-2 text-[32px] leading-[38px] md:text-[44px] md:leading-[50px] tracking-[-1px] font-semibold'}>
        {title}
      </h2>
      {children && <p className={'mt-4 text-[17px] leading-7 text-muted-foreground'}>{children}</p>}
    </div>
  );
}

export function IconCard({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className={'rounded-2xl border border-border bg-card/40 p-6 flex flex-col gap-3'}>
      <div
        className={
          'flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/15 text-[#A78BFA] border border-border'
        }
      >
        {icon}
      </div>
      <h3 className={'text-[17px] font-semibold'}>{title}</h3>
      <div className={'text-sm leading-6 text-muted-foreground'}>{children}</div>
    </div>
  );
}

export function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-3xl border border-border bg-card/60 backdrop-blur-[6px] p-6 md:p-10 ${className}`}>
      {children}
    </div>
  );
}

export function MoreLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <div className={'mt-10 flex justify-center'}>
      <Link
        href={href}
        className={'inline-flex items-center gap-2 text-[15px] font-medium text-[#A78BFA] hover:text-foreground'}
      >
        {children}
        <ArrowRight className={'h-4 w-4'} />
      </Link>
    </div>
  );
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className={'rounded-full border border-border bg-background/40 px-3 py-1 text-sm text-muted-foreground'}>
      {children}
    </span>
  );
}
