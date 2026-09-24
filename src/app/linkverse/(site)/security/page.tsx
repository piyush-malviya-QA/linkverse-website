import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ShieldCheck,
  KeyRound,
  Lock,
  MonitorSmartphone,
  Eraser,
  Radar,
  Bug,
  UserX,
  CreditCard,
  Download,
  Ticket,
  Info,
} from 'lucide-react';
import { SiteShell } from '@/components/marketing/site-shell';
import { PageHero, SubNav, SectionHeading, IconCard, Panel } from '@/components/marketing/primitives';
import { SUPPORT_EMAIL } from '@/constants/links';

export const metadata: Metadata = {
  title: 'Security & privacy — LinkVerse',
  description:
    'How LinkVerse protects your links and your account: per-account isolation, secure sign-in storage, session control, tracker removal, safe link previews and anonymous, optional crash reports.',
};

const account = [
  {
    icon: <ShieldCheck className={'h-5 w-5'} />,
    title: 'Your links are yours alone',
    body: 'On Pro, every link and collection stored on our servers is locked to your account with database row-level security. Only your account can read or change them. On Free, nothing is stored on our servers at all.',
  },
  {
    icon: <KeyRound className={'h-5 w-5'} />,
    title: 'Strong passwords',
    body: 'Accounts require at least 12 characters with upper-case, lower-case and a number. Passwords are handled by our authentication provider and never stored by the app.',
  },
  {
    icon: <Lock className={'h-5 w-5'} />,
    title: 'Sign-in kept in secure storage',
    body: 'On your phone, your session is kept in the system’s secure storage — the Android Keystore — not in plain app files.',
  },
  {
    icon: <MonitorSmartphone className={'h-5 w-5'} />,
    title: 'See and end every session',
    body: 'Settings → Active sessions lists every phone and browser signed in to your account, with when it was last active. Sign out a lost device remotely.',
  },
  {
    icon: <Ticket className={'h-5 w-5'} />,
    title: 'Safe hand-off to the web',
    body: 'Opening billing from the app uses a one-time sign-in token, so you never type your password into a browser tab you didn’t open.',
  },
  {
    icon: <CreditCard className={'h-5 w-5'} />,
    title: 'Payments by Paddle',
    body: 'Paddle, our merchant of record, processes payments. LinkVerse never sees or stores your card details.',
  },
];

const links = [
  {
    icon: <Eraser className={'h-5 w-5'} />,
    title: 'Trackers stripped from links',
    body: 'utm_*, fbclid, gclid, igsh, si and dozens of other tracking parameters are removed before a link is stored — so the links you keep and share are clean.',
  },
  {
    icon: <Radar className={'h-5 w-5'} />,
    title: 'Safe link previews',
    body: 'LinkVerse never fetches addresses on your local or private network (like your router or localhost), and blocks redirects that try to go there. You can still save them — they just aren’t fetched.',
  },
  {
    icon: <UserX className={'h-5 w-5'} />,
    title: 'Free stays on your device',
    body: 'On Free, everything you save stays on your device and is never uploaded to our servers. Your links are only uploaded if you subscribe to Pro, which needs them on our servers to sync.',
  },
  {
    icon: <Bug className={'h-5 w-5'} />,
    title: 'Anonymous, optional crash reports',
    body: 'Crash reports have links, tokens, cookies and IP addresses scrubbed before they leave your phone. Turn them off in Settings → Monitoring and nothing is sent.',
  },
  {
    icon: <Download className={'h-5 w-5'} />,
    title: 'Take your data with you',
    body: 'Export your library at any time — JSON from the app, or JSON, CSV and bookmarks HTML from the web library.',
  },
];

export default function SecurityPage() {
  return (
    <SiteShell>
      <PageHero pill={'Security & privacy'} title={'Private by design, honest about the details.'}>
        LinkVerse is built so your library belongs to you — here’s exactly how we protect your account and the links you
        save.
      </PageHero>
      <SubNav
        items={[
          { href: '#account', label: 'Account security' },
          { href: '#links', label: 'Link privacy' },
          { href: '#transparency', label: 'Transparency' },
        ]}
      />

      <section className={'mx-auto max-w-7xl px-[32px] mt-24'}>
        <SectionHeading id={'account'} eyebrow={'Account security'} title={'Locked to you, on every device'} />
        <div className={'mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'}>
          {account.map((item) => (
            <IconCard key={item.title} icon={item.icon} title={item.title}>
              {item.body}
            </IconCard>
          ))}
        </div>
      </section>

      <section className={'mx-auto max-w-7xl px-[32px] mt-28'}>
        <SectionHeading id={'links'} eyebrow={'Link privacy'} title={'Careful with what you save'} />
        <div className={'mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'}>
          {links.map((item) => (
            <IconCard key={item.title} icon={item.icon} title={item.title}>
              {item.body}
            </IconCard>
          ))}
        </div>
      </section>

      <section className={'mx-auto max-w-7xl px-[32px] mt-28'}>
        <Panel>
          <SectionHeading id={'transparency'} eyebrow={'Transparency'} title={'Straight answers'}>
            What we do — and what we don’t claim.
          </SectionHeading>
          <div className={'mt-10 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto'}>
            {[
              [
                'Where are my links stored?',
                'On Free, only on your device — nothing is sent to our servers, so there is no sync. When you subscribe to Pro, your links, collections, tags and reminder progress are stored on our servers so they can sync across your devices.',
              ],
              [
                'Is my library end-to-end encrypted?',
                'No. On Free there is nothing on our servers to encrypt — your links stay on your device. On Pro, your links are private to your account and protected in transit and by per-account access rules, but our servers can process them — that’s how sync and the web library work.',
              ],
              [
                'Where is data kept on my phone?',
                'In LinkVerse’s own app storage, which your phone’s operating system keeps isolated from other apps. Each account on a device gets its own separate library.',
              ],
              [
                'Do you sell my data or use it for ads?',
                'No. We don’t sell personal data and never use the contents of your saved links for advertising.',
              ],
              [
                'What happens when I delete a link?',
                'On Free, it’s removed from your device. On Pro, it’s removed from our servers and every device you’re signed in on. To delete your whole account and data, email us and we’ll take care of it.',
              ],
              ['What does signing out do?', 'It signs out that one device. Use Active sessions to sign out others.'],
              [
                'Who can see my crash reports?',
                'Only our team, and only in scrubbed form — no links, tokens or IP addresses. You can switch them off entirely.',
              ],
            ].map(([q, a]) => (
              <div key={q} className={'rounded-2xl border border-border bg-background/40 p-6'}>
                <h3 className={'font-semibold flex gap-2 items-start'}>
                  <Info className={'h-4 w-4 mt-1 shrink-0 text-[#A78BFA]'} />
                  {q}
                </h3>
                <p className={'mt-2 text-sm leading-6 text-muted-foreground'}>{a}</p>
              </div>
            ))}
          </div>
          <p className={'mt-10 text-center text-sm text-muted-foreground'}>
            Read the full{' '}
            <Link className={'text-foreground underline underline-offset-4'} href={'/linkverse/privacy'}>
              Privacy Policy
            </Link>
            , or reach us at{' '}
            <a className={'text-foreground underline underline-offset-4'} href={`mailto:${SUPPORT_EMAIL}`}>
              {SUPPORT_EMAIL}
            </a>
            .
          </p>
        </Panel>
      </section>
    </SiteShell>
  );
}
