import { MousePointerClick, Sparkles, FolderTree, Search, Bookmark, Import, Archive, Moon } from 'lucide-react';
import { ReactNode } from 'react';
import { MoreLink } from '@/components/marketing/primitives';

interface Feature {
  icon: ReactNode;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: <MousePointerClick className={'h-5 w-5'} />,
    title: 'One-click save',
    description:
      'Save the current page with the toolbar button or ⌘/Ctrl+Shift+S. On mobile, share to LinkVerse from any app.',
  },
  {
    icon: <Sparkles className={'h-5 w-5'} />,
    title: 'Rich auto previews',
    description: 'Every link is enriched with its title, description, image, favicon and embeds — automatically.',
  },
  {
    icon: <FolderTree className={'h-5 w-5'} />,
    title: 'Collections & tags',
    description: 'Organize links into collections and tag them freely. Pin the important ones to the top.',
  },
  {
    icon: <Search className={'h-5 w-5'} />,
    title: 'Full-text search',
    description: 'Results as you type across titles, URLs, domains and tags. Filter by collection, tag or site.',
  },
  {
    icon: <Bookmark className={'h-5 w-5'} />,
    title: 'Read & unread states',
    description: 'Mark links as read, keep a clean queue, and always know what you still mean to get to.',
  },
  {
    icon: <Import className={'h-5 w-5'} />,
    title: 'Import your bookmarks',
    description:
      'Bring bookmarks from Chrome, Firefox, Safari, Brave, Pocket, Raindrop or Instapaper in a single import.',
  },
  {
    icon: <Archive className={'h-5 w-5'} />,
    title: 'Archive, don’t delete',
    description: 'Tuck links away without losing them. Everything stays searchable when you need it again.',
  },
  {
    icon: <Moon className={'h-5 w-5'} />,
    title: 'Dark & light themes',
    description: 'A focused, beautiful interface that adapts to your system — on every platform.',
  },
];

export function FeatureGrid() {
  return (
    <section id={'features'} className={'mx-auto max-w-7xl px-[32px] mt-28 scroll-mt-24'}>
      <div className={'text-center max-w-2xl mx-auto'}>
        <h2 className={'text-[32px] leading-[38px] md:text-[44px] md:leading-[50px] tracking-[-1px] font-semibold'}>
          Everything you need to tame your links
        </h2>
        <p className={'mt-4 text-[17px] leading-7 text-muted-foreground'}>
          From capture to rediscovery, LinkVerse handles the whole lifecycle of a saved link.
        </p>
      </div>
      <div className={'mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'}>
        {features.map((feature) => (
          <div key={feature.title} className={'rounded-2xl border border-border bg-card/40 p-6 flex flex-col gap-3'}>
            <div
              className={
                'flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/15 text-[#A78BFA] border border-border'
              }
            >
              {feature.icon}
            </div>
            <h3 className={'text-[17px] font-semibold'}>{feature.title}</h3>
            <p className={'text-sm leading-6 text-muted-foreground'}>{feature.description}</p>
          </div>
        ))}
      </div>
      <MoreLink href={'/linkverse/features'}>Explore every feature</MoreLink>
    </section>
  );
}
