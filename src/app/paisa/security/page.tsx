import type { Metadata } from 'next';
import {
  WifiOff,
  UserX,
  CloudOff,
  ImageOff,
  Database,
  KeyRound,
  Fingerprint,
  Hourglass,
  LockKeyhole,
  MonitorX,
  EyeOff,
  LayoutGrid,
  FileLock2,
  ShieldCheck,
  Trash2,
  Info,
} from 'lucide-react';
import { PaisaShell } from '@/components/paisa/paisa-shell';
import {
  PageHero,
  SubNav,
  Section,
  SectionHeading,
  IconCard,
  Panel,
  Flow,
  type FlowStep,
} from '@/components/paisa/primitives';
import { SUPPORT_EMAIL } from '@/constants/links';

export const metadata: Metadata = {
  title: 'Security & privacy — Paisa',
  description:
    'How Paisa protects your bank messages and balances: no internet permission, an encrypted SQLCipher database with a Keystore-held key, fingerprint or PIN lock, screenshot blocking and redacted diagnostics.',
};

const i = (C: typeof WifiOff) => <C className={'h-5 w-5'} />;

const offline = [
  {
    icon: i(WifiOff),
    title: 'No internet permission',
    body: 'Paisa’s Android manifest does not ask for internet access, so the app has no way to send anything off your phone.',
  },
  {
    icon: i(UserX),
    title: 'No account, no server',
    body: 'There is nothing to sign up for and nowhere for your data to go. No ads, analytics or crash-reporting SDKs are built in.',
  },
  {
    icon: i(CloudOff),
    title: 'Kept out of cloud backup',
    body: 'Backup is switched off and every file is excluded from Google backup and device-to-device transfer.',
  },
  {
    icon: i(ImageOff),
    title: 'No logos fetched',
    body: 'Payee tiles are drawn on the phone from a colour and a letter. Downloading logos would tell a server which services you pay for.',
  },
];

const storage = [
  {
    icon: i(Database),
    title: 'An encrypted database',
    body: 'Every page of Paisa’s database is encrypted with SQLCipher. A copy of the file pulled off the phone is unreadable.',
  },
  {
    icon: i(KeyRound),
    title: 'A key that never leaves the phone',
    body: 'The database password is 32 random bytes made on your phone, sealed by an AES-256 key that lives inside the Android Keystore and cannot be exported.',
  },
  {
    icon: i(ShieldCheck),
    title: 'Upgrades without data loss',
    body: 'An install from before encryption is converted in place on first start, using SQLCipher’s own export.',
  },
];

const lock = [
  {
    icon: i(Fingerprint),
    title: 'Fingerprint or PIN, every time',
    body: 'Paisa always starts locked. Unlock with a strong fingerprint, or a 4–12 digit PIN.',
  },
  {
    icon: i(LockKeyhole),
    title: 'The PIN is never stored',
    body: 'Only a slow, salted hash is kept (PBKDF2-SHA256, 120,000 rounds), compared in constant time, and sealed by the Keystore.',
  },
  {
    icon: i(Hourglass),
    title: 'Guessing gets slow, fast',
    body: 'After five wrong PINs you wait 30 seconds, doubling with every miss up to 15 minutes. Restarting the app doesn’t reset it.',
  },
  {
    icon: i(MonitorX),
    title: 'Locks as soon as you leave',
    body: 'Leaving Paisa locks it at once by default. You can allow a 10 or 30 second grace period in Setup → Security.',
  },
];

const screen = [
  {
    icon: i(MonitorX),
    title: 'No screenshots or recordings',
    body: 'Screenshots, screen recording and the recent-apps preview are blocked while Paisa is open.',
  },
  {
    icon: i(EyeOff),
    title: 'Hide amounts',
    body: 'One tap on the eye icon masks every figure on Home and Accounts. Paisa remembers your choice.',
  },
  {
    icon: i(LayoutGrid),
    title: 'Widgets show dots',
    body: 'Your home screen sits in front of the lock, so widgets hide amounts by default. Tap to reveal for 30 seconds, or choose to always show them after a warning.',
  },
  {
    icon: i(FileLock2),
    title: 'Diagnostics leave redacted',
    body: 'If you share the message log to report a problem, every digit becomes a 9 and accounts are renamed. Only that one file can be shared.',
  },
];

const keyFlow: FlowStep[] = [
  {
    title: 'First start',
    body: 'The Android Keystore creates an AES-256-GCM key inside the phone’s secure hardware. It can be used, never read out.',
  },
  {
    title: 'A database password is made',
    body: '32 random bytes, sealed with the Keystore key. Only the sealed form is written to storage.',
  },
  {
    title: 'The database opens encrypted',
    body: 'SQLCipher uses that password to encrypt every page on disk.',
  },
  {
    title: 'New SMS while locked',
    body: 'The key does not require a fingerprint, on purpose: a message that arrives while Paisa is locked still has to be saved.',
    branches: [
      {
        when: 'Rare: the phone’s Keystore is reset',
        then: 'The old database can never be opened again. Paisa rebuilds your accounts from the SMS inbox and tells you that typed balances and review fixes were lost.',
        tone: 'warn',
      },
    ],
  },
];

const permissions = [
  ['Read SMS', 'Find your accounts once, and catch up on messages the phone missed.'],
  ['Receive SMS', 'Log each new bank message as it arrives.'],
  ['Use biometrics', 'Unlock with your fingerprint.'],
  ['Notifications (optional)', 'Tell you when you cross a budget. Created on the phone.'],
  ['Ignore battery optimisation (optional)', 'Ask Android not to stop Paisa in the background. Opens a system screen.'],
];

export default function PaisaSecurityPage() {
  return (
    <PaisaShell>
      <PageHero pill={'Security & privacy'} title={'Your bank messages never leave your phone'}>
        Paisa reads the most private messages you get. Here is exactly how it keeps them — and your balances — to
        yourself.
      </PageHero>
      <SubNav
        items={[
          { href: '#offline', label: 'Offline by design' },
          { href: '#storage', label: 'Encryption' },
          { href: '#lock', label: 'App lock' },
          { href: '#screen', label: 'On screen' },
          { href: '#permissions', label: 'Permissions' },
          { href: '#control', label: 'Your control' },
        ]}
      />

      <Section>
        <SectionHeading id={'offline'} eyebrow={'Offline by design'} title={'Nothing to leak, nowhere to leak it'} />
        <div className={'mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'}>
          {offline.map((x) => (
            <IconCard key={x.title} icon={x.icon} title={x.title}>
              {x.body}
            </IconCard>
          ))}
        </div>
      </Section>

      <Section className={'mt-28'}>
        <SectionHeading id={'storage'} eyebrow={'Encryption'} title={'Locked on disk, keyed to your phone'} />
        <div className={'mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6'}>
          {storage.map((x) => (
            <IconCard key={x.title} icon={x.icon} title={x.title}>
              {x.body}
            </IconCard>
          ))}
        </div>
        <div className={'mt-8 max-w-3xl mx-auto'}>
          <Flow title={'How the key is made and used'} steps={keyFlow} />
        </div>
      </Section>

      <Section className={'mt-28'}>
        <SectionHeading id={'lock'} eyebrow={'App lock'} title={'An unlocked phone isn’t an open wallet'}>
          Phones get handed over already unlocked. Paisa has its own lock in front of your money.
        </SectionHeading>
        <div className={'mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'}>
          {lock.map((x) => (
            <IconCard key={x.title} icon={x.icon} title={x.title}>
              {x.body}
            </IconCard>
          ))}
        </div>
      </Section>

      <Section className={'mt-28'}>
        <SectionHeading id={'screen'} eyebrow={'On screen'} title={'Private even when it’s open'} />
        <div className={'mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'}>
          {screen.map((x) => (
            <IconCard key={x.title} icon={x.icon} title={x.title}>
              {x.body}
            </IconCard>
          ))}
        </div>
      </Section>

      <Section className={'mt-28'}>
        <SectionHeading id={'permissions'} eyebrow={'Permissions'} title={'Every permission, and why'}>
          Paisa never sends SMS, never places calls and never asks for internet.
        </SectionHeading>
        <Panel className={'mt-12 max-w-3xl mx-auto p-0 md:p-0 overflow-hidden'}>
          <dl>
            {permissions.map(([name, why]) => (
              <div
                key={name}
                className={'grid gap-1 sm:grid-cols-[220px_1fr] border-b border-border last:border-b-0 px-6 py-4'}
              >
                <dt className={'font-semibold text-[15px]'}>{name}</dt>
                <dd className={'text-sm leading-6 text-muted-foreground'}>{why}</dd>
              </div>
            ))}
          </dl>
        </Panel>
      </Section>

      <Section className={'mt-28'}>
        <SectionHeading id={'control'} eyebrow={'Your control'} title={'Delete anything, any time'} />
        <div className={'mt-12 grid grid-cols-1 md:grid-cols-2 gap-6'}>
          <IconCard icon={i(Trash2)} title={'Deleting your data'}>
            <ul className={'list-disc pl-5 space-y-1'}>
              <li>All transactions: Setup → Clear activity.</li>
              <li>One account and its history: Setup → Manage accounts → Delete.</li>
              <li>The message log: Setup → Message log → Clear.</li>
              <li>Everything: uninstall Paisa. No copy exists anywhere else.</li>
            </ul>
          </IconCard>
          <IconCard icon={i(Info)} title={'Found a problem?'}>
            We&apos;d like to hear about any security issue. Email{' '}
            <a className={'text-primary hover:text-foreground'} href={`mailto:${SUPPORT_EMAIL}`}>
              {SUPPORT_EMAIL}
            </a>
            . If a message didn&apos;t parse, share the redacted diagnostics file from Setup → Message log — it shows
            the shape of the message without your amounts or account numbers.
          </IconCard>
        </div>
      </Section>
    </PaisaShell>
  );
}
