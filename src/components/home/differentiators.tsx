import { HeartPulse, BellRing, RefreshCw } from 'lucide-react';
import { ReactNode } from 'react';

interface Item {
  icon: ReactNode;
  title: string;
  description: string;
}

const items: Item[] = [
  {
    icon: <HeartPulse className={'h-6 w-6'} />,
    title: 'Dead-link monitoring',
    description:
      'LinkVerse checks your saved links in the background and flags the ones that have gone dead or behind a login — so your references stay trustworthy.',
  },
  {
    icon: <BellRing className={'h-6 w-6'} />,
    title: 'Resurface reminders',
    description:
      'Saving is only half the battle. Schedule links to come back tomorrow, next week, or next month, and actually rediscover what you meant to read.',
  },
  {
    icon: <RefreshCw className={'h-6 w-6'} />,
    title: 'True cross-device sync',
    description:
      'Save on your laptop, find it on your phone. The browser extension and mobile apps sync in real time through one secure account.',
  },
];

export function Differentiators() {
  return (
    <section className={'mx-auto max-w-7xl px-[32px] mt-24'}>
      <div className={'grid grid-cols-1 md:grid-cols-3 gap-6'}>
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
          </div>
        ))}
      </div>
    </section>
  );
}
