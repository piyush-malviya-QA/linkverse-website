import Link from 'next/link';
import { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';

// Building blocks for the /paisa pages. Same shapes as the LinkVerse marketing
// primitives, but coloured from the theme tokens (emerald under `.paisa`)
// rather than LinkVerse's hardcoded violet.

const shell = 'mx-auto max-w-7xl px-[16px] md:px-[32px]';

export function Section({ children, className = 'mt-24' }: { children: ReactNode; className?: string }) {
  return <section className={`${shell} ${className}`}>{children}</section>;
}

export function PageHero({ pill, title, children }: { pill: string; title: ReactNode; children: ReactNode }) {
  return (
    <section className={`${shell} relative flex flex-col items-center text-center mt-16 md:mt-20 mb-8`}>
      <div
        className={
          'inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-sm text-muted-foreground backdrop-blur-[6px]'
        }
      >
        <span className={'h-2 w-2 rounded-full bg-primary'} />
        {pill}
      </div>
      <h1
        className={
          'paisa-font-display mt-8 text-[38px] leading-[42px] md:text-[64px] md:leading-[66px] tracking-[-1.4px] font-semibold max-w-4xl'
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
    <div className={`${shell} flex flex-wrap justify-center gap-2`}>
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
      {eyebrow && <span className={'text-sm font-semibold tracking-widest uppercase text-primary'}>{eyebrow}</span>}
      <h2
        className={
          'paisa-font-display mt-2 text-[30px] leading-[36px] md:text-[44px] md:leading-[50px] tracking-[-1px] font-semibold'
        }
      >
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
          'flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/15 text-primary border border-border'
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
        className={'inline-flex items-center gap-2 text-[15px] font-medium text-primary hover:text-foreground'}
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

// ——— Flowcharts ———

export type BranchTone = 'ok' | 'warn' | 'bad' | 'info';

export interface FlowBranch {
  when: string;
  then: string;
  tone?: BranchTone;
}

export interface FlowStep {
  title: string;
  body?: ReactNode;
  branches?: FlowBranch[];
}

const toneClasses: Record<BranchTone, string> = {
  ok: 'border-[#34D399]/40 bg-[#34D399]/10 text-[#6EE7B7]',
  warn: 'border-[#FBBF24]/40 bg-[#FBBF24]/10 text-[#FCD34D]',
  bad: 'border-[#F87171]/40 bg-[#F87171]/10 text-[#FCA5A5]',
  info: 'border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#7DD3FC]',
};

// A vertical flowchart: numbered steps joined by a rail, with optional
// decision branches rendered as coloured outcome chips under a step.
export function Flow({ steps, title }: { steps: FlowStep[]; title?: string }) {
  return (
    <div className={'rounded-2xl border border-border bg-background/40 p-5 md:p-8'}>
      {title && <h3 className={'text-lg font-semibold mb-6'}>{title}</h3>}
      <ol className={'relative'}>
        {steps.map((step, i) => (
          <li key={step.title} className={'relative pl-12 pb-8 last:pb-0'}>
            {i < steps.length - 1 && (
              <span
                aria-hidden={true}
                className={'absolute left-[15px] top-8 bottom-0 w-px bg-gradient-to-b from-[#10B981]/60 to-border'}
              />
            )}
            <span
              className={
                'absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full border border-border bg-secondary/15 text-[13px] font-semibold text-primary'
              }
            >
              {i + 1}
            </span>
            <h4 className={'pt-1 text-[16px] font-semibold leading-6'}>{step.title}</h4>
            {step.body && <div className={'mt-1 text-sm leading-6 text-muted-foreground'}>{step.body}</div>}
            {step.branches && (
              <div className={'mt-3 flex flex-col gap-2'}>
                {step.branches.map((b) => (
                  <div
                    key={b.when}
                    className={`rounded-lg border px-3 py-2 text-[13px] leading-5 ${toneClasses[b.tone ?? 'info']}`}
                  >
                    <span className={'font-semibold'}>{b.when}</span>
                    <span className={'opacity-70'}> → </span>
                    <span className={'text-foreground/90'}>{b.then}</span>
                  </div>
                ))}
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

// Horizontal chain of stages (wraps on mobile) for high-level overviews.
export function Pipeline({ stages }: { stages: { title: string; body: string }[] }) {
  return (
    <div className={'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'}>
      {stages.map((s, i) => (
        <div key={s.title} className={'relative rounded-2xl border border-border bg-background/40 p-5'}>
          <span className={'text-[13px] font-semibold tracking-widest text-primary'}>
            {String(i + 1).padStart(2, '0')}
          </span>
          <h4 className={'mt-2 text-[16px] font-semibold'}>{s.title}</h4>
          <p className={'mt-1 text-sm leading-6 text-muted-foreground'}>{s.body}</p>
        </div>
      ))}
    </div>
  );
}
