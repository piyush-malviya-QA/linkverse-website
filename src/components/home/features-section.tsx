import {
  Share2,
  ClipboardPaste,
  FileUp,
  WifiOff,
  Sparkles,
  Eraser,
  Link2,
  CopyCheck,
  AppWindow,
  FolderTree,
  Tags,
  Pin,
  Search,
  Filter,
  BellRing,
  HeartPulse,
  RefreshCw,
  Globe,
  MonitorSmartphone,
  UserX,
  Download,
  Moon,
  Bug,
} from 'lucide-react';
import { SubNav, SectionHeading, IconCard, Panel, Chip } from '@/components/marketing/primitives';

const groups = [
  {
    id: 'capture',
    eyebrow: 'Capture',
    title: 'Save from anywhere, in seconds',
    intro: 'However a link reaches you, getting it into LinkVerse takes a tap or two.',
    items: [
      {
        icon: <Share2 className={'h-5 w-5'} />,
        title: 'Quick Save from the share sheet',
        body: 'Share from any app — browser, YouTube, X, Instagram, Reddit — and a small Quick Save card appears with a preview instantly. Save, and you’re right back where you were.',
      },
      {
        icon: <ClipboardPaste className={'h-5 w-5'} />,
        title: 'Add Link with smart paste',
        body: 'Tap + and paste anything. LinkVerse finds the URL inside surrounding text, adds https:// if you forgot it, and previews it automatically.',
      },
      {
        icon: <FileUp className={'h-5 w-5'} />,
        title: 'Import your bookmarks',
        body: 'Bring bookmark exports from Chrome, Firefox, Safari, Brave, Pocket, Raindrop or Instapaper. Original save dates, tags and archive state are kept.',
      },
      {
        icon: <WifiOff className={'h-5 w-5'} />,
        title: 'Works offline',
        body: 'Saving never waits for the network. Links are stored on your device first and sync the moment you’re back online.',
      },
    ],
  },
  {
    id: 'enrich',
    eyebrow: 'Clean & enrich',
    title: 'Every link, cleaned up and beautifully previewed',
    intro: 'LinkVerse does the tidying for you the moment you save.',
    items: [
      {
        icon: <Sparkles className={'h-5 w-5'} />,
        title: 'Rich previews',
        body: 'Title, description, cover image, favicon and author — pulled from the page and the platform’s own embed data, whichever is better.',
      },
      {
        icon: <Eraser className={'h-5 w-5'} />,
        title: 'Tracking junk removed',
        body: 'utm_*, fbclid, gclid, igsh, si and dozens more tracking parameters are stripped, and links are upgraded to https.',
      },
      {
        icon: <Link2 className={'h-5 w-5'} />,
        title: 'Short links expanded',
        body: 'bit.ly, t.co, youtu.be, amzn.to and other shorteners are followed to the real page — the original is kept too.',
      },
      {
        icon: <CopyCheck className={'h-5 w-5'} />,
        title: 'No duplicates, ever',
        body: 'Save the same page twice — even from two different devices — and LinkVerse recognises it and keeps one clean copy.',
      },
    ],
  },
  {
    id: 'organize',
    eyebrow: 'Organize & find',
    title: 'A library you can actually navigate',
    intro: 'Collections, tags and instant search keep thousands of links within reach.',
    items: [
      {
        icon: <FolderTree className={'h-5 w-5'} />,
        title: 'Collections',
        body: 'Group links into collections — start with Reading queue, Research vault, Design files and Inbox, or make your own. Set a default collection for every save.',
      },
      {
        icon: <Tags className={'h-5 w-5'} />,
        title: 'Tags with suggestions',
        body: 'Add as many tags as you like while saving. LinkVerse suggests the tags you already use so your system stays consistent.',
      },
      {
        icon: <Pin className={'h-5 w-5'} />,
        title: 'Pin & archive',
        body: 'Pin the links you keep coming back to. Archive the ones you’re done with — they leave your feed but stay searchable.',
      },
      {
        icon: <Search className={'h-5 w-5'} />,
        title: 'Instant full-text search',
        body: 'Type a few letters of any word in a title, URL, domain or tag and results appear as you type, ranked by relevance.',
      },
      {
        icon: <Filter className={'h-5 w-5'} />,
        title: 'Filters & recent searches',
        body: 'Narrow by tag, collection or website — or combine them. Your last searches are one tap away.',
      },
      {
        icon: <AppWindow className={'h-5 w-5'} />,
        title: 'Platform-aware',
        body: 'About 40 platforms are recognised and labelled — so a YouTube video, a Spotify track and a GitHub repo each look the part.',
      },
    ],
  },
  {
    id: 'alive',
    eyebrow: 'Keep it alive',
    title: 'A library that looks after itself',
    intro: 'Saving is half the job. LinkVerse brings links back and tells you when they break.',
    items: [
      {
        icon: <BellRing className={'h-5 w-5'} />,
        title: 'Spaced resurface reminders',
        body: 'Pick Tomorrow, 1 week or 1 month when saving. Reminders arrive at 9 am and follow a spaced schedule — 1, 3, 7, 14, 30, 60, 90 days — until you mark the link Done.',
      },
      {
        icon: <HeartPulse className={'h-5 w-5'} />,
        title: 'Dead-link monitoring',
        body: 'A gentle background check runs about once a day. When a page truly disappears, you get one alert and a Dead Links list to clean up in a tap.',
      },
    ],
  },
  {
    id: 'everywhere',
    eyebrow: 'Everywhere',
    title: 'Your library, on every device',
    intro: 'One account connects your phones, your browser and the web library.',
    items: [
      {
        icon: <RefreshCw className={'h-5 w-5'} />,
        title: 'Real-time sync',
        body: 'Save on your phone and it appears on your other devices within seconds. Pins, tags, collections and reminder progress all follow you.',
      },
      {
        icon: <Globe className={'h-5 w-5'} />,
        title: 'Web library',
        body: 'Sign in on the web to browse, edit and bulk-manage your whole library — with list and grid views, a command palette and keyboard shortcuts.',
      },
      {
        icon: <MonitorSmartphone className={'h-5 w-5'} />,
        title: 'Sessions & sync status',
        body: 'See every signed-in device and how recently each one synced. Sign out a lost phone remotely.',
      },
      {
        icon: <UserX className={'h-5 w-5'} />,
        title: 'No account needed to start',
        body: 'Use every feature locally without signing up. When you create an account, everything you saved comes with you.',
      },
    ],
  },
  {
    id: 'control',
    eyebrow: 'Your control',
    title: 'Make it yours',
    intro: 'Sensible defaults, with the switches where you expect them.',
    items: [
      {
        icon: <Download className={'h-5 w-5'} />,
        title: 'Export anytime',
        body: 'Export your library as JSON from the app, or JSON, CSV and bookmarks HTML from the web library.',
      },
      {
        icon: <Moon className={'h-5 w-5'} />,
        title: 'Light, dark or system',
        body: 'A focused interface that follows your system theme — or pick one yourself.',
      },
      {
        icon: <Bug className={'h-5 w-5'} />,
        title: 'Optional crash reports',
        body: 'Anonymous, scrubbed crash reports help us fix bugs. Turn them off in one tap.',
      },
    ],
  },
];

const oembedPlatforms = [
  'YouTube',
  'Vimeo',
  'TikTok',
  'Twitch',
  'Spotify',
  'SoundCloud',
  'Bandcamp',
  'X / Twitter',
  'Reddit',
  'Instagram',
  'Pinterest',
  'Tumblr',
  'CodePen',
  'Loom',
  'Flickr',
  'Dribbble',
  'Giphy',
  'SlideShare',
  'Speaker Deck',
  'Kickstarter',
];
const labelledPlatforms = [
  'GitHub',
  'Medium',
  'Notion',
  'Figma',
  'LinkedIn',
  'Facebook',
  'Hacker News',
  'Stack Overflow',
  'DEV',
  'Wikipedia',
  'Behance',
  'Amazon',
  'Netflix',
  'Discord',
];

export function FeaturesSection() {
  return (
    <section id={'features'} className={'mx-auto max-w-7xl px-[32px] mt-28 scroll-mt-24'}>
      <SectionHeading eyebrow={'Features'} title={'Everything you need to tame your links'}>
        From the moment you tap Share to the day you finally read it, LinkVerse handles the whole life of a link.
      </SectionHeading>
      <SubNav items={groups.map((g) => ({ href: `#${g.id}`, label: g.eyebrow }))} />

      {groups.map((group) => (
        <div key={group.id} id={group.id} className={'mt-16 scroll-mt-24'}>
          <div className={'flex flex-col gap-1'}>
            <span className={'text-sm font-semibold tracking-widest uppercase text-[#A78BFA]'}>{group.eyebrow}</span>
            <h3 className={'text-2xl font-semibold'}>{group.title}</h3>
            <p className={'text-[15px] leading-6 text-muted-foreground'}>{group.intro}</p>
          </div>
          <div className={'mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'}>
            {group.items.map((item) => (
              <IconCard key={item.title} icon={item.icon} title={item.title}>
                {item.body}
              </IconCard>
            ))}
          </div>
        </div>
      ))}

      <div className={'mt-20 grid grid-cols-1 lg:grid-cols-2 gap-6'}>
        <Panel>
          <h3 className={'text-xl font-semibold'}>Clean links, before and after</h3>
          <p className={'mt-2 text-sm text-muted-foreground'}>What you share vs. what LinkVerse saves.</p>
          <div className={'mt-6 flex flex-col gap-4'}>
            {[
              ['https://youtu.be/dQw4w9WgXcQ?si=Xy12abC', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'],
              [
                'http://example.com/post?utm_source=newsletter&utm_medium=email&fbclid=IwAR0',
                'https://example.com/post',
              ],
            ].map(([before, after]) => (
              <div key={before} className={'rounded-2xl border border-border bg-background/40 p-5 flex flex-col gap-3'}>
                <div>
                  <span className={'text-xs uppercase tracking-widest text-[#FCA5A5]'}>Shared</span>
                  <p className={'mt-1 font-mono text-[13px] break-all text-muted-foreground'}>{before}</p>
                </div>
                <div>
                  <span className={'text-xs uppercase tracking-widest text-[#6EE7B7]'}>Saved</span>
                  <p className={'mt-1 font-mono text-[13px] break-all text-foreground'}>{after}</p>
                </div>
              </div>
            ))}
          </div>
        </Panel>
        <Panel>
          <h3 className={'text-xl font-semibold'}>Recognises the places you save from</h3>
          <p className={'mt-2 text-sm text-muted-foreground'}>
            Rich embed data from these platforms, and smart labels for many more.
          </p>
          <div className={'mt-6 flex flex-wrap gap-2'}>
            {[...oembedPlatforms, ...labelledPlatforms].map((p) => (
              <Chip key={p}>{p}</Chip>
            ))}
            <Chip>+ many more</Chip>
          </div>
        </Panel>
      </div>
    </section>
  );
}
