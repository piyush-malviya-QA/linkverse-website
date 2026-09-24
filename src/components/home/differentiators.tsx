import { HeartPulse, BellRing, RefreshCw, Check } from 'lucide-react';
import { ReactNode } from 'react';
import { SectionHeading } from '@/components/marketing/primitives';

interface Item {
  icon: ReactNode;
  title: string;
  description: string;
  points: string[];
}

const items: Item[] = [
  {
    icon: <HeartPulse className={'h-6 w-6'} />,
    title: 'Dead-link monitoring',
    description:
      'LinkVerse quietly checks your saved links in the background and tells you when a page has truly disappeared.',
    points: [
      'Daily background health check',
      'Only 404 / 410 counts as dead — no false alarms',
      'One alert, then clean up from the Dead Links list',
    ],
  },
  {
    icon: <BellRing className={'h-6 w-6'} />,
    title: 'Resurface reminders',
    description:
      'Saving is only half the battle. LinkVerse brings links back on a spaced schedule until you actually read them.',
    points: [
      'Pick Tomorrow, 1 week or 1 month when saving',
      'Spaced 1 → 3 → 7 → 14 → 30 → 60 → 90 days',
      'Done, Snooze or Skip from a 9 am notification',
    ],
  },
  {
    icon: <RefreshCw className={'h-6 w-6'} />,
    title: 'On your device, or synced with Pro',
    description:
      'On Free, your links are stored only on your device. Upgrade to Pro and your library syncs to every phone, browser and the web.',
    points: [
      'Free works fully without an account',
      'Pro: real-time sync across devices',
      'Duplicates merged automatically',
    ],
  },
];

const stats = [
  { value: '35+', label: 'tracking parameters stripped' },
  { value: '40+', label: 'platforms recognised' },
  { value: '7', label: 'step spaced reminder schedule' },
  { value: '0', label: 'duplicate links in your library' },
];

export function Differentiators() {
  return (
    <section className={'mx-auto max-w-7xl px-[32px] mt-24'}>
      <SectionHeading eyebrow={'Why LinkVerse'} title={'Not just saved — kept clean, alive and with you'}>
        Most bookmark tools stop at saving. LinkVerse looks after every link long after you tap Share.
      </SectionHeading>
      <div className={'mt-14 grid grid-cols-1 md:grid-cols-3 gap-6'}>
        {items.map((item) => (
          <div
            key={item.title}
            className={'rounded-2xl border border-border bg-card/60 backdrop-blur-[6px] p-8 flex flex-col gap-4'}
          >
            <div
              className={
                'flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/15 text-[#A78BFA] border border-border'
              }
            >
              {item.icon}
            </div>
            <h3 className={'text-xl font-semibold'}>{item.title}</h3>
            <p className={'text-[15px] leading-6 text-muted-foreground'}>{item.description}</p>
            <ul className={'mt-2 flex flex-col gap-2 border-t border-border pt-4'}>
              {item.points.map((point) => (
                <li key={point} className={'flex gap-2 text-sm leading-6 text-muted-foreground'}>
                  <Check className={'mt-1 h-4 w-4 shrink-0 text-[#34D399]'} />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div
        className={
          'mt-6 grid grid-cols-2 md:grid-cols-4 gap-px rounded-2xl border border-border bg-border overflow-hidden'
        }
      >
        {stats.map((stat) => (
          <div key={stat.label} className={'bg-background p-6 text-center'}>
            <div className={'text-[32px] leading-[38px] font-semibold tracking-[-1px] text-foreground'}>
              {stat.value}
            </div>
            <div className={'mt-1 text-sm text-muted-foreground'}>{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
