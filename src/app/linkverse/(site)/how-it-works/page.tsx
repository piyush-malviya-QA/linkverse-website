import type { Metadata } from 'next';
import {
  Download,
  UserRound,
  Share2,
  FolderTree,
  Tags,
  BellRing,
  EyeOff,
  CheckCircle2,
  Clock,
  SkipForward,
  RotateCcw,
} from 'lucide-react';
import { SiteShell } from '@/components/marketing/site-shell';
import { PageHero, SubNav, SectionHeading, IconCard, Panel, MoreLink } from '@/components/marketing/primitives';
import { Flow, Pipeline, FlowStep } from '@/components/marketing/flow';

export const metadata: Metadata = {
  title: 'How it works — LinkVerse',
  description:
    'A walkthrough of LinkVerse: how saving works from the share sheet, Add Link and bookmark import, what happens to every link, how resurface reminders and dead-link checks work, and how Pro sync keeps your devices together.',
};

const quickSave: FlowStep[] = [
  {
    title: 'Tap Share → LinkVerse in any app',
    body: 'On Android a floating Quick Save card opens on top of the app you’re in — LinkVerse itself doesn’t take over the screen.',
  },
  {
    title: 'LinkVerse finds the link',
    body: 'The first URL in whatever you shared is picked out, validated and cleaned of tracking parameters.',
    branches: [
      { when: 'Nothing shareable', then: 'The card closes quietly', tone: 'warn' },
      { when: 'Already in your library', then: '“This link is already saved” — card closes', tone: 'info' },
    ],
  },
  {
    title: 'An instant preview appears — Save is ready',
    body: 'A readable title from the address and the site’s icon show immediately. The full preview (real title, image, platform) loads in the background.',
  },
  {
    title: 'Pick a collection, tags and a reminder (optional)',
    body: 'Your default collection and default reminder are pre-selected, so most saves are one tap.',
  },
  {
    title: 'Tap Save Link',
    branches: [
      { when: 'Saved', then: '“Link saved!” — the card closes and you’re back in your app', tone: 'ok' },
      { when: 'Duplicate caught', then: '“This link already exists”', tone: 'info' },
    ],
  },
  {
    title: 'Finishing touches, automatically',
    body: 'If you saved before the full preview arrived, your link is quietly upgraded with it. The reminder is scheduled and, on Pro, the link syncs to your other devices.',
  },
];

const addLink: FlowStep[] = [
  { title: 'Tap + in your Library', body: 'Type a URL, or tap Paste to grab it from your clipboard.' },
  {
    title: 'LinkVerse analyses it',
    body: 'Short links are expanded, trackers removed and the page and its embed data fetched for a full preview.',
    branches: [{ when: 'Not a valid link', then: '“Please enter a valid URL”', tone: 'warn' }],
  },
  {
    title: 'Checks before you save',
    branches: [
      { when: 'Already saved', then: 'You’re told and taken back', tone: 'info' },
      { when: 'Page is gone (404)', then: 'Blocked unless you tick “Ignore this link”', tone: 'bad' },
      { when: 'Page needs a login', then: 'Saved anyway, with a heads-up', tone: 'warn' },
    ],
  },
  { title: 'Choose collection, tags and reminder', body: 'Same options as Quick Save.' },
  {
    title: 'Save',
    body: 'Stored on your device, reminder scheduled, synced.',
    branches: [{ when: 'Done', then: 'Link is in your Library', tone: 'ok' }],
  },
];

const importFlow: FlowStep[] = [
  {
    title: 'Export bookmarks from your old tool',
    body: 'Any bookmarks HTML file works — Chrome, Firefox, Safari, Brave, Pocket, Raindrop, Instapaper.',
  },
  { title: 'Settings → Import data → pick the file' },
  {
    title: 'Review what was found',
    body: 'Number of links, unread vs. archived, date range and tags — then choose a collection to import into.',
  },
  {
    title: 'LinkVerse imports, 6 links at a time',
    body: 'Each link is cleaned, checked and previewed. Keep the app open — a progress bar shows how far along it is.',
    branches: [
      { when: 'Imported', then: 'With its original date, tags and archive state', tone: 'ok' },
      { when: 'Already in library', then: 'Counted as a duplicate, not re-added', tone: 'info' },
      { when: 'Invalid or unsafe', then: 'Skipped', tone: 'warn' },
    ],
  },
];

const deadLinkFlow: FlowStep[] = [
  {
    title: 'Your phone wakes LinkVerse in the background',
    body: 'About once a day, at a time the OS chooses to save battery.',
  },
  {
    title: 'Sync first, then pick links to check',
    body: 'Only links not checked in the last 7 days, and not marked “ignored”.',
  },
  { title: 'Check a few at a time', body: 'Small batches with growing pauses — gentle on the websites you save.' },
  {
    title: 'Decide each link’s health',
    branches: [
      { when: 'Page works', then: 'Alive', tone: 'ok' },
      { when: 'Page is gone (404 / 410)', then: 'Dead', tone: 'bad' },
      { when: 'Login wall, bot block, server error, timeout', then: 'Unknown — never a false alarm', tone: 'warn' },
    ],
  },
  {
    title: 'One notification if links died',
    body: '“Links went dead” — tap it to open the Dead Links list, then fix, archive or delete.',
  },
];

const syncFlow: FlowStep[] = [
  {
    title: 'You save or edit on any device',
    body: 'The change is written to the device first — instant, even offline — and queued to upload.',
  },
  {
    title: 'Uploaded within about a second',
    body: 'Quick bursts of edits are grouped; saving a link also syncs right away.',
  },
  {
    title: 'Your other devices hear about it instantly',
    body: 'A real-time channel and a silent push notification tell them to pull the change.',
  },
  {
    title: 'They merge it in',
    branches: [
      { when: 'Edited in two places', then: 'The most recent edit wins (clock-drift corrected)', tone: 'info' },
      { when: 'Same link saved twice', then: 'Merged into one — tags and collection combined', tone: 'ok' },
      { when: 'Deleted on one device', then: 'Deleted everywhere', tone: 'warn' },
    ],
  },
];

const intervals = [1, 3, 7, 14, 30, 60, 90];

export default function HowItWorksPage() {
  return (
    <SiteShell>
      <PageHero pill={'A walkthrough of the app'} title={'How LinkVerse works.'}>
        What happens when you save a link, how LinkVerse keeps it tidy and alive, and how it follows you across devices.
      </PageHero>
      <SubNav
        items={[
          { href: '#start', label: 'Getting started' },
          { href: '#saving', label: 'Saving links' },
          { href: '#behind-the-scenes', label: 'Behind the scenes' },
          { href: '#resurface', label: 'Reminders' },
          { href: '#dead-links', label: 'Dead links' },
          { href: '#sync', label: 'Sync' },
          { href: '#web', label: 'Web library' },
        ]}
      />

      {/* Getting started */}
      <section className={'mx-auto max-w-7xl px-[32px] mt-24'}>
        <SectionHeading id={'start'} eyebrow={'Getting started'} title={'Up and running in a minute'}>
          No account required on Free — your links stay on your device. Sync comes with Pro.
        </SectionHeading>
        <div className={'mt-12 grid grid-cols-1 md:grid-cols-3 gap-6'}>
          <IconCard icon={<Download className={'h-5 w-5'} />} title={'1. Install and take the tour'}>
            A short tour shows saving, collections, search, reminders and dead-link checks.
          </IconCard>
          <IconCard icon={<UserRound className={'h-5 w-5'} />} title={'2. Stay on Free — or go Pro'}>
            Tap <em>Skip for now</em> and use LinkVerse locally: on Free your links are stored only on this device. To
            sync, create an account and subscribe to Pro — anything you already saved is then uploaded to your account.
          </IconCard>
          <IconCard icon={<Share2 className={'h-5 w-5'} />} title={'3. Share your first link'}>
            From any app, tap Share → LinkVerse. That’s it — you’ve started your library.
          </IconCard>
        </div>
      </section>

      {/* Saving */}
      <section className={'mx-auto max-w-7xl px-[32px] mt-28'}>
        <SectionHeading id={'saving'} eyebrow={'Saving links'} title={'Three ways in, one smart save'}>
          Share sheet, the + button, or a bookmarks import — every path runs through the same cleaning, preview and
          duplicate checks.
        </SectionHeading>
        <div className={'mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 items-start'}>
          <Flow title={'Quick Save — from any app'} steps={quickSave} />
          <Flow title={'Add Link — the + button'} steps={addLink} />
          <Flow title={'Import — bring your bookmarks'} steps={importFlow} />
        </div>

        <h3 className={'mt-20 text-center text-2xl font-semibold'}>Options every time you save</h3>
        <div className={'mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'}>
          <IconCard icon={<FolderTree className={'h-5 w-5'} />} title={'Collection'}>
            Pick one, or create a new collection right from the save screen. Your default collection is pre-selected.
          </IconCard>
          <IconCard icon={<Tags className={'h-5 w-5'} />} title={'Tags'}>
            Type and press space, comma or enter. Suggestions come from tags you already use.
          </IconCard>
          <IconCard icon={<BellRing className={'h-5 w-5'} />} title={'Remind me'}>
            Tomorrow, 1 week or 1 month — or “Just keep it” for no reminders.
          </IconCard>
          <IconCard icon={<EyeOff className={'h-5 w-5'} />} title={'Ignore this link'}>
            Skip health checks for intranet, private or login-only pages.
          </IconCard>
        </div>
      </section>

      {/* Behind the scenes */}
      <section className={'mx-auto max-w-7xl px-[32px] mt-28'}>
        <Panel>
          <SectionHeading id={'behind-the-scenes'} eyebrow={'Behind the scenes'} title={'What happens to every link'}>
            In the second after you tap Save.
          </SectionHeading>
          <div className={'mt-12'}>
            <Pipeline
              stages={[
                { title: 'Extract', body: 'The first link is picked out of whatever text you shared.' },
                { title: 'Clean', body: 'Tracking parameters (utm_*, fbclid, gclid, si…) removed; upgraded to https.' },
                { title: 'Expand', body: 'Short links like bit.ly, t.co and youtu.be followed to the real page.' },
                { title: 'Protect', body: 'Private and local network addresses are never fetched.' },
                { title: 'De-duplicate', body: 'Checked against your library by both original and final address.' },
                {
                  title: 'Preview',
                  body: 'The page and the platform’s embed data are fetched in parallel; the best wins.',
                },
                {
                  title: 'Polish',
                  body: 'Placeholder titles like “Just a moment…” rejected; the sharpest image and icon chosen.',
                },
                { title: 'Store & sync', body: 'Saved on your device. On Pro, then synced to your account.' },
              ]}
            />
          </div>
          <div className={'mt-12 overflow-x-auto'}>
            <table className={'w-full min-w-[520px] text-left text-sm'}>
              <thead>
                <tr className={'border-b border-border text-muted-foreground'}>
                  <th className={'py-3 pr-4 font-medium'}>When the page responds with…</th>
                  <th className={'py-3 pr-4 font-medium'}>LinkVerse shows</th>
                  <th className={'py-3 font-medium'}>Meaning</th>
                </tr>
              </thead>
              <tbody className={'text-muted-foreground'}>
                {[
                  ['Success', 'Alive', 'The page works', 'text-[#6EE7B7]'],
                  ['Not found / gone (404, 410)', 'Dead', 'The page has disappeared', 'text-[#FCA5A5]'],
                  [
                    'Login required, bot block, rate limit',
                    'Unknown',
                    'Can’t tell — so we don’t cry wolf',
                    'text-[#FCD34D]',
                  ],
                  ['Server error, timeout, offline', 'Unknown', 'Couldn’t reach it right now', 'text-[#FCD34D]'],
                ].map(([resp, status, meaning, color]) => (
                  <tr key={resp} className={'border-b border-border/60'}>
                    <td className={'py-3 pr-4'}>{resp}</td>
                    <td className={`py-3 pr-4 font-semibold ${color}`}>{status}</td>
                    <td className={'py-3'}>{meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      </section>

      {/* Resurface */}
      <section className={'mx-auto max-w-7xl px-[32px] mt-28'}>
        <SectionHeading id={'resurface'} eyebrow={'Resurface reminders'} title={'Links come back when you’re ready'}>
          Reminders arrive at 9 am local time and follow a spaced schedule, so nothing you meant to read gets buried.
        </SectionHeading>
        <div className={'mt-12 flex flex-wrap items-center justify-center gap-3'}>
          {intervals.map((d, i) => (
            <div key={d} className={'flex items-center gap-3'}>
              <div
                className={
                  'flex h-16 w-16 flex-col items-center justify-center rounded-2xl border border-border bg-card/60 backdrop-blur-[6px]'
                }
              >
                <span className={'text-xl font-semibold'}>{d}</span>
                <span className={'text-[11px] text-muted-foreground'}>{d === 1 ? 'day' : 'days'}</span>
              </div>
              {i < intervals.length - 1 && <span className={'text-[#A78BFA]'}>→</span>}
            </div>
          ))}
        </div>
        <p className={'mt-6 text-center text-sm text-muted-foreground'}>
          Tomorrow starts at 1 day · 1 week starts at 7 days · 1 month starts at 30 days
        </p>
        <div className={'mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'}>
          <IconCard icon={<CheckCircle2 className={'h-5 w-5'} />} title={'Done'}>
            You read it — reminders stop.
          </IconCard>
          <IconCard icon={<Clock className={'h-5 w-5'} />} title={'Snooze'}>
            Not now — it comes back at the next step of the schedule.
          </IconCard>
          <IconCard icon={<SkipForward className={'h-5 w-5'} />} title={'Skip'}>
            Not interested — never remind me about this one.
          </IconCard>
          <IconCard icon={<RotateCcw className={'h-5 w-5'} />} title={'Re-queue'}>
            Want it again? Restart reminders from the beginning.
          </IconCard>
        </div>
        <p className={'mt-8 text-center text-[15px] leading-7 text-muted-foreground max-w-2xl mx-auto'}>
          The <span className={'text-foreground'}>Resurface</span> screen lists today’s picks — favouring links you
          saved long ago, haven’t opened and haven’t seen in a while. Missed a day? Overdue reminders roll forward
          automatically instead of piling up.
        </p>
      </section>

      {/* Dead links */}
      <section className={'mx-auto max-w-7xl px-[32px] mt-28'}>
        <SectionHeading id={'dead-links'} eyebrow={'Dead-link monitoring'} title={'Know when a page disappears'}>
          A quiet daily check that only raises the alarm when a page is truly gone.
        </SectionHeading>
        <div className={'mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6 items-start'}>
          <Flow title={'The daily health check'} steps={deadLinkFlow} />
          <div className={'flex flex-col gap-6'}>
            <IconCard icon={<CheckCircle2 className={'h-5 w-5'} />} title={'Clean up in a tap'}>
              The Dead Links list shows every broken link. Open it, archive it out of the way, delete it — or delete
              them all at once.
            </IconCard>
            <IconCard icon={<EyeOff className={'h-5 w-5'} />} title={'You’re in control'}>
              Turn health checks and dead-link alerts on or off in Settings → Monitoring, or tick “Ignore this link” for
              pages that can’t be checked.
            </IconCard>
          </div>
        </div>
      </section>

      {/* Sync */}
      <section className={'mx-auto max-w-7xl px-[32px] mt-28'}>
        <SectionHeading id={'sync'} eyebrow={'Sync · Pro'} title={'Offline first, synced everywhere with Pro'}>
          On Free, your library lives only on your device and never reaches our servers. On Pro, your device is still
          the source of speed, and your account on our servers keeps every device in step.
        </SectionHeading>
        <div className={'mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6 items-start'}>
          <Flow title={'From one device to all of them'} steps={syncFlow} />
          <div className={'rounded-2xl border border-border bg-background/40 p-6 md:p-8'}>
            <h3 className={'text-lg font-semibold'}>When LinkVerse syncs</h3>
            <ul className={'mt-4 flex flex-col gap-3 text-sm leading-6 text-muted-foreground'}>
              {[
                'Right after you save or edit anything',
                'When you open the app',
                'The instant another device changes something',
                'Every few minutes as a safety net',
                'About once a day in the background',
                'Whenever you tap the cloud icon in your Library',
              ].map((t) => (
                <li key={t} className={'flex gap-3'}>
                  <span className={'mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#34D399]'} />
                  {t}
                </li>
              ))}
            </ul>
            <p className={'mt-6 text-sm leading-6 text-muted-foreground'}>
              <span className={'text-foreground'}>Sync status</span> in Settings shows each device and whether it’s up
              to date. Links, collections, tags, pins, archive state and reminder progress sync; your settings stay
              per-device.
            </p>
          </div>
        </div>
      </section>

      {/* Web */}
      <section className={'mx-auto max-w-7xl px-[32px] mt-28'}>
        <Panel>
          <SectionHeading id={'web'} eyebrow={'Web library'} title={'Your whole library, in the browser'}>
            Pro subscribers can sign in on the web to manage everything on a big screen.
          </SectionHeading>
          <div className={'mt-12 grid grid-cols-1 md:grid-cols-3 gap-6'}>
            <div className={'rounded-2xl border border-border bg-background/40 p-6'}>
              <h3 className={'font-semibold'}>Browse & edit</h3>
              <p className={'mt-2 text-sm leading-6 text-muted-foreground'}>
                All, Unread, Pinned, Archived and Broken views in list or grid. Edit titles and tags, move links and set
                reminders.
              </p>
            </div>
            <div className={'rounded-2xl border border-border bg-background/40 p-6'}>
              <h3 className={'font-semibold'}>Bulk actions</h3>
              <p className={'mt-2 text-sm leading-6 text-muted-foreground'}>
                Select many links to move, tag, archive or delete. Open a whole set in tabs. Command palette and
                keyboard shortcuts included.
              </p>
            </div>
            <div className={'rounded-2xl border border-border bg-background/40 p-6'}>
              <h3 className={'font-semibold'}>Export & account</h3>
              <p className={'mt-2 text-sm leading-6 text-muted-foreground'}>
                Export as JSON, CSV or bookmarks HTML. See signed-in sessions, manage your subscription and payment
                history.
              </p>
            </div>
          </div>
          <p className={'mt-8 text-center text-sm text-muted-foreground'}>
            New links are saved from the mobile apps or the browser extension; reminders and dead-link checks run on
            your phone.
          </p>
        </Panel>
        <MoreLink href={'/linkverse/security'}>How LinkVerse keeps your links private</MoreLink>
      </section>
    </SiteShell>
  );
}
