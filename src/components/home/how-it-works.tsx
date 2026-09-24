import { MoreLink } from '@/components/marketing/primitives';

const steps = [
  {
    step: '01',
    title: 'Save from anywhere',
    description:
      'Hit the extension button in your browser or share a link from any app on your phone. It’s captured instantly.',
  },
  {
    step: '02',
    title: 'We organize it for you',
    description:
      'LinkVerse strips trackers, expands short links, skips duplicates, fetches a rich preview and files it into your collection.',
  },
  {
    step: '03',
    title: 'Find it, or be reminded',
    description:
      'Search your whole universe in seconds, or let resurface reminders bring the right link back at the right time.',
  },
];

export function HowItWorks() {
  return (
    <section id={'how-it-works'} className={'mx-auto max-w-7xl px-[32px] mt-28 scroll-mt-24'}>
      <div className={'text-center max-w-2xl mx-auto'}>
        <h2 className={'text-[32px] leading-[38px] md:text-[44px] md:leading-[50px] tracking-[-1px] font-semibold'}>
          How it works
        </h2>
        <p className={'mt-4 text-[17px] leading-7 text-muted-foreground'}>Three steps from clutter to clarity.</p>
      </div>
      <div className={'mt-14 grid grid-cols-1 md:grid-cols-3 gap-6'}>
        {steps.map((s) => (
          <div key={s.step} className={'rounded-2xl border border-border bg-card/40 p-8 flex flex-col gap-4'}>
            <span
              className={
                'text-[15px] font-semibold tracking-widest text-[#A78BFA] bg-secondary/10 border border-border rounded-lg w-fit px-3 py-1'
              }
            >
              {s.step}
            </span>
            <h3 className={'text-xl font-semibold'}>{s.title}</h3>
            <p className={'text-[15px] leading-6 text-muted-foreground'}>{s.description}</p>
          </div>
        ))}
      </div>
      <MoreLink href={'/linkverse/how-it-works'}>See the full walkthrough</MoreLink>
    </section>
  );
}
