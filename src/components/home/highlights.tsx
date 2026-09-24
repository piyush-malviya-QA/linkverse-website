import { Eraser, CopyCheck, UserX, Globe } from 'lucide-react';
import { IconCard, SectionHeading } from '@/components/marketing/primitives';

const items = [
  {
    icon: <Eraser className={'h-5 w-5'} />,
    title: 'Clean links, automatically',
    body: 'Tracking parameters are stripped and short links like bit.ly and youtu.be are expanded to the real page.',
  },
  {
    icon: <CopyCheck className={'h-5 w-5'} />,
    title: 'Never the same link twice',
    body: 'Duplicates are caught when you save — and on Pro, merged if two of your devices save the same page.',
  },
  {
    icon: <UserX className={'h-5 w-5'} />,
    title: 'No account needed on Free',
    body: 'Use the app offline and signed out. On Free your links stay on this device; upgrade to Pro and they come with you.',
  },
  {
    icon: <Globe className={'h-5 w-5'} />,
    title: 'A web library with Pro',
    body: 'Pro syncs your library to the web, so you can manage it in any browser with bulk actions, keyboard shortcuts and CSV or HTML export.',
  },
];

export function Highlights() {
  return (
    <section className={'mx-auto max-w-7xl px-[32px] mt-28'}>
      <SectionHeading eyebrow={'The little things'} title={'Details that save you time'}>
        LinkVerse sweats the small stuff so your library stays tidy without you thinking about it.
      </SectionHeading>
      <div className={'mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'}>
        {items.map((item) => (
          <IconCard key={item.title} icon={item.icon} title={item.title}>
            {item.body}
          </IconCard>
        ))}
      </div>
    </section>
  );
}
