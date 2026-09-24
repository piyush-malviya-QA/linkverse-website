import { ReactNode } from 'react';

export function SubNav({ items }: { items: { href: string; label: string }[] }) {
  return (
    <div className={'mt-8 flex flex-wrap justify-center gap-2'}>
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
  sub = false,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  // Sub-section heading inside a larger landing-page section: one step smaller.
  sub?: boolean;
}) {
  return (
    <div id={id} className={'text-center max-w-2xl mx-auto scroll-mt-24'}>
      {eyebrow && <span className={'text-sm font-semibold tracking-widest uppercase text-[#A78BFA]'}>{eyebrow}</span>}
      {sub ? (
        <h3
          className={'mt-2 text-[26px] leading-[32px] md:text-[32px] md:leading-[38px] tracking-[-0.6px] font-semibold'}
        >
          {title}
        </h3>
      ) : (
        <h2
          className={'mt-2 text-[32px] leading-[38px] md:text-[44px] md:leading-[50px] tracking-[-1px] font-semibold'}
        >
          {title}
        </h2>
      )}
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

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className={'rounded-full border border-border bg-background/40 px-3 py-1 text-sm text-muted-foreground'}>
      {children}
    </span>
  );
}
