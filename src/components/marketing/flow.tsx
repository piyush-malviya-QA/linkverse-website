import { ReactNode } from 'react';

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
  info: 'border-[#A78BFA]/40 bg-[#A78BFA]/10 text-[#C4B5FD]',
};

// A vertical flowchart: numbered steps joined by a rail, with optional
// decision branches rendered as coloured outcome chips under a step.
export function Flow({ steps, title }: { steps: FlowStep[]; title?: string }) {
  return (
    <div className={'rounded-2xl border border-border bg-background/40 p-6 md:p-8'}>
      {title && <h3 className={'text-lg font-semibold mb-6'}>{title}</h3>}
      <ol className={'relative'}>
        {steps.map((step, i) => (
          <li key={step.title} className={'relative pl-12 pb-8 last:pb-0'}>
            {i < steps.length - 1 && (
              <span
                aria-hidden={true}
                className={'absolute left-[15px] top-8 bottom-0 w-px bg-gradient-to-b from-[#8B5CF6]/60 to-border'}
              />
            )}
            <span
              className={
                'absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full border border-border bg-secondary/15 text-[13px] font-semibold text-[#A78BFA]'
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
          <span className={'text-[13px] font-semibold tracking-widest text-[#A78BFA]'}>
            {String(i + 1).padStart(2, '0')}
          </span>
          <h4 className={'mt-2 text-[16px] font-semibold'}>{s.title}</h4>
          <p className={'mt-1 text-sm leading-6 text-muted-foreground'}>{s.body}</p>
        </div>
      ))}
    </div>
  );
}
