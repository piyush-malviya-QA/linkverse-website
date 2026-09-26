import Link from 'next/link';
import {
  MessageSquareText,
  ServerOff,
  Lock,
  Fingerprint,
  Scale,
  Users,
  Repeat,
  Bell,
  LayoutGrid,
  ListChecks,
  CreditCard,
  EyeOff,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { PaisaShell } from '@/components/paisa/paisa-shell';
import { Section, SectionHeading, IconCard, Panel, Pipeline, MoreLink, Chip } from '@/components/paisa/primitives';
import { PAISA_EARLY_ACCESS_URL } from '@/constants/links';

const BANKS = ['HDFC', 'ICICI', 'SBI', 'SBI Card', 'Kotak', 'Axis', 'UCO'];

const steps = [
  {
    title: 'Allow SMS access',
    body: 'Paisa asks to read and receive SMS. Your messages are read on the phone and never uploaded anywhere.',
  },
  {
    title: 'It finds your accounts',
    body: 'One pass over your inbox finds every bank account, credit card, debit card and FASTag. No old transactions are imported.',
  },
  {
    title: 'Every new SMS is logged',
    body: 'From that moment, each bank message becomes a transaction on its own — debits, credits, card spends, bills and refunds.',
  },
  {
    title: 'See where money went',
    body: 'Balances, card dues, top payees, this month against last, repeat payments and budget alerts. All on your phone.',
  },
];

const highlights = [
  {
    icon: <MessageSquareText className={'h-5 w-5'} />,
    title: 'You never type a transaction',
    body: 'Bank SMS in, balances out. If your phone ever drops a message, Paisa catches up from the inbox the next time you open it.',
  },
  {
    icon: <Scale className={'h-5 w-5'} />,
    title: 'Honest balances',
    body: 'Each account says whether its balance is confirmed by the bank, estimated, or still needed. When the bank disagrees with the running total, Paisa shows the gap.',
  },
  {
    icon: <CreditCard className={'h-5 w-5'} />,
    title: 'Credit cards done right',
    body: 'Outstanding is worked out from your limit and the available limit in card SMS. Paying the bill is never counted as spending twice.',
  },
  {
    icon: <Users className={'h-5 w-5'} />,
    title: 'Who you paid, not categories',
    body: 'No food-or-travel guessing to correct. Paisa cleans up payee names and shows who took the most, and what changed since last month.',
  },
  {
    icon: <Repeat className={'h-5 w-5'} />,
    title: 'Repeat payments and subscriptions',
    body: 'Rent, EMIs and subscriptions are spotted from their rhythm, and Paisa tells you when one is late. Mark any payment as a subscription to track its next due date.',
  },
  {
    icon: <Bell className={'h-5 w-5'} />,
    title: 'Weekly and monthly budgets',
    body: 'Set a limit and get one local notification the moment you cross it — never a stream of them.',
  },
  {
    icon: <ListChecks className={'h-5 w-5'} />,
    title: 'Nothing silently dropped',
    body: 'A message Paisa is unsure about waits in Review for you. Mark a reminder "not a transaction" once and every one like it is skipped.',
  },
  {
    icon: <LayoutGrid className={'h-5 w-5'} />,
    title: 'Home screen widgets',
    body: 'See every account at a glance. Amounts stay hidden behind dots until you tap to reveal them for 30 seconds.',
  },
];

const privacy = [
  {
    icon: <ServerOff className={'h-5 w-5'} />,
    title: 'Nothing about your money is sent',
    body: 'No account, no server, no analytics. Paisa goes online only to check for updates and fetch exchange rates.',
  },
  {
    icon: <Lock className={'h-5 w-5'} />,
    title: 'Encrypted on the phone',
    body: 'An encrypted SQLCipher database, with its key held by the Android Keystore.',
  },
  {
    icon: <Fingerprint className={'h-5 w-5'} />,
    title: 'Fingerprint or PIN',
    body: 'Needed every time you open Paisa. Wrong PINs earn a doubling wait.',
  },
  {
    icon: <EyeOff className={'h-5 w-5'} />,
    title: 'Hidden from prying eyes',
    body: 'Screenshots and screen recording are blocked, and one tap hides every amount.',
  },
];

const faqs = [
  {
    q: 'Which banks does Paisa support?',
    a: 'Paisa reads SMS from HDFC, ICICI, SBI, SBI Card, Kotak, Axis and UCO. A built-in generic reader copes when one of these banks changes its wording. Messages from other banks are not recognised yet.',
  },
  {
    q: 'Will it import my old transactions?',
    a: 'No, on purpose. Paisa reads your inbox once to find your accounts and cards, and starts tracking from that moment. Old history would make balances wrong. Month-to-month comparisons appear from your second month, and repeat payments from your third.',
  },
  {
    q: 'What if my bank SMS never says the balance?',
    a: 'Some banks never state a balance in their SMS. Paisa marks those accounts "needs a balance" — type the number from your bank app once, and Paisa keeps it up to date from then on.',
  },
  {
    q: 'Does my data go to a server?',
    a: 'No. Paisa has no account, no analytics and no cloud backup. Your messages, transactions and balances are stored on your phone in an encrypted database, and uninstalling the app removes it all.',
  },
  {
    q: 'Why does Paisa use the internet at all?',
    a: 'For two things only. It checks whether a newer version exists (you can turn this off in Setup), and when a card is charged in a foreign currency it fetches that day’s European Central Bank rate, sending just the currency code and the date. No amounts, merchants, account numbers or SMS text are ever sent.',
  },
  {
    q: 'Can other people see my balances?',
    a: 'Paisa asks for your fingerprint or PIN every time it opens and locks as soon as you leave it. Screenshots are blocked, and the widgets show dots until you tap to reveal amounts.',
  },
  {
    q: 'Is there an iPhone version?',
    a: 'No. iOS does not let apps read SMS, so Paisa is Android only (Android 8.0 and newer).',
  },
];

function PhoneMock() {
  const rows = [
    { name: 'HDFC 1111', amt: '₹ 84,210.50', dot: 'bg-[#34D399]', note: 'Confirmed' },
    { name: 'SBI 4444', amt: '₹ 31,905.00', dot: 'bg-[#FBBF24]', note: 'Estimated' },
    { name: 'Kotak 2222', amt: '₹ 8,445.00', dot: 'bg-[#34D399]', note: 'Confirmed' },
  ];
  return (
    <div className={'relative mx-auto w-full max-w-[320px]'} aria-hidden={true}>
      <div className={'absolute -inset-8 rounded-full bg-[#10B981]/20 blur-3xl'} />
      <div className={'relative rounded-[36px] border border-border bg-[#07120d] p-3 shadow-2xl'}>
        <div className={'rounded-[28px] bg-card p-5'}>
          <div className={'flex items-center justify-between text-xs text-muted-foreground'}>
            <span className={'paisa-font-display text-base font-semibold text-foreground'}>Paisa</span>
            <EyeOff className={'h-4 w-4'} />
          </div>
          <p className={'mt-6 text-xs text-muted-foreground'}>In bank accounts</p>
          <p className={'paisa-font-display mt-1 text-[30px] font-semibold tabular-nums'}>₹ 1,24,560.50</p>
          <div className={'mt-5 flex flex-col gap-2'}>
            {rows.map((r) => (
              <div key={r.name} className={'flex items-center justify-between rounded-xl bg-muted px-3 py-2.5'}>
                <span className={'flex items-center gap-2 text-sm'}>
                  <span className={`h-2 w-2 rounded-full ${r.dot}`} />
                  {r.name}
                </span>
                <span className={'text-sm tabular-nums'}>{r.amt}</span>
              </div>
            ))}
          </div>
          <div className={'mt-4 rounded-xl border border-border p-3'}>
            <p className={'text-xs text-muted-foreground'}>This month · day 18 of 30</p>
            <p className={'mt-1 text-sm'}>
              <span className={'text-[#FCA5A5] tabular-nums'}>₹ 22,140</span>
              <span className={'text-muted-foreground'}> / ₹ 30,000 budget</span>
            </p>
            <div className={'mt-2 h-1.5 rounded-full bg-muted'}>
              <div className={'h-1.5 w-[74%] rounded-full bg-[#10B981]'} />
            </div>
          </div>
          <div className={'mt-4 flex items-start gap-2 rounded-xl bg-[#10B981]/10 p-3 text-xs text-[#A7F3D0]'}>
            <MessageSquareText className={'mt-0.5 h-4 w-4 shrink-0'} />
            <span>Rs 450.00 debited from A/c XX1111 to SWIGGY — logged automatically</span>
          </div>
        </div>
      </div>
      <p className={'mt-4 text-center text-xs text-muted-foreground'}>Illustration with example figures</p>
    </div>
  );
}

export default function PaisaHome() {
  return (
    <PaisaShell>
      {/* ——— Hero ——— */}
      <section
        className={
          'mx-auto max-w-7xl px-[16px] md:px-[32px] mt-12 md:mt-20 grid gap-14 lg:grid-cols-[1.15fr_1fr] items-center'
        }
      >
        <div className={'text-center lg:text-left'}>
          <div
            className={
              'inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-sm text-muted-foreground'
            }
          >
            <span className={'h-2 w-2 rounded-full bg-primary'} />
            Android · Private by design · by GeassForge
          </div>
          <h1
            className={
              'paisa-font-display mt-8 text-[42px] leading-[46px] md:text-[68px] md:leading-[70px] tracking-[-1.6px] font-semibold'
            }
          >
            Your bank SMS, turned into a <span className={'text-primary'}>private</span> money tracker.
          </h1>
          <p
            className={
              'mt-6 text-[18px] leading-[28px] md:text-[20px] md:leading-[32px] text-muted-foreground max-w-xl mx-auto lg:mx-0'
            }
          >
            Paisa reads the messages your bank already sends and keeps every balance, card bill and payment up to date.
            You never type a transaction — and your money data never leaves your phone.
          </p>
          <div className={'mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start'}>
            <Link
              href={PAISA_EARLY_ACCESS_URL}
              className={
                'inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-secondary px-6 text-base font-medium text-secondary-foreground hover:bg-secondary/90'
              }
            >
              <Sparkles className={'h-5 w-5'} />
              Get early access
            </Link>
            <Link
              href={'/paisa/how-it-works'}
              className={
                'inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-border px-6 text-base hover:bg-card'
              }
            >
              See how it works
              <ArrowRight className={'h-4 w-4'} />
            </Link>
          </div>
          <div className={'mt-8 flex flex-wrap gap-2 justify-center lg:justify-start'}>
            {BANKS.map((b) => (
              <Chip key={b}>{b}</Chip>
            ))}
          </div>
        </div>
        <PhoneMock />
      </section>

      {/* ——— How it works ——— */}
      <Section className={'mt-28'}>
        <SectionHeading eyebrow={'How it works'} title={'Set up once. Then forget about it.'}>
          Four steps, and only the first one needs you.
        </SectionHeading>
        <div className={'mt-12'}>
          <Pipeline stages={steps} />
        </div>
        <MoreLink href={'/paisa/how-it-works'}>Follow a bank SMS through the app</MoreLink>
      </Section>

      {/* ——— Features ——— */}
      <Section className={'mt-28'}>
        <SectionHeading eyebrow={'What you get'} title={'Everything your bank SMS already knows'}>
          Paisa turns scattered messages into one clear picture of your money.
        </SectionHeading>
        <div className={'mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'}>
          {highlights.map((h) => (
            <IconCard key={h.title} icon={h.icon} title={h.title}>
              {h.body}
            </IconCard>
          ))}
        </div>
        <MoreLink href={'/paisa/features'}>See every feature</MoreLink>
      </Section>

      {/* ——— Balance explainer ——— */}
      <Section className={'mt-28'}>
        <Panel>
          <div className={'grid gap-10 lg:grid-cols-2 items-center'}>
            <div>
              <span className={'text-sm font-semibold tracking-widest uppercase text-primary'}>The money math</span>
              <h2
                className={
                  'paisa-font-display mt-2 text-[30px] leading-[36px] md:text-[40px] md:leading-[46px] font-semibold'
                }
              >
                One simple rule, shown in the open
              </h2>
              <p className={'mt-4 text-[17px] leading-7 text-muted-foreground'}>
                Every account keeps one known-good balance — stated by your bank in an SMS, or typed by you. Everything
                after it is added up. When the bank states a new balance, Paisa checks its own sum against it and tells
                you if they differ, instead of quietly hiding the gap.
              </p>
            </div>
            <div className={'rounded-2xl border border-border bg-background/50 p-6 font-mono text-sm leading-7'}>
              <p className={'text-primary'}>balance = anchor + every transaction after it</p>
              <p className={'mt-4 text-muted-foreground'}>card outstanding = credit limit − available limit</p>
              <div className={'mt-6 flex flex-col gap-2 font-sans'}>
                <span className={'flex items-center gap-2'}>
                  <span className={'h-2 w-2 rounded-full bg-[#34D399]'} /> Confirmed — the bank said so in its latest
                  SMS
                </span>
                <span className={'flex items-center gap-2'}>
                  <span className={'h-2 w-2 rounded-full bg-[#FBBF24]'} /> Estimated — worked out since the last one
                </span>
                <span className={'flex items-center gap-2'}>
                  <span className={'h-2 w-2 rounded-full bg-[#F87171]'} /> Needs a balance — type it once
                </span>
              </div>
            </div>
          </div>
        </Panel>
      </Section>

      {/* ——— Privacy ——— */}
      <Section className={'mt-28'}>
        <SectionHeading eyebrow={'Privacy'} title={'Your money stays on your phone'}>
          Your messages, transactions and balances are read and kept on your phone. None of it is ever sent anywhere.
        </SectionHeading>
        <div className={'mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'}>
          {privacy.map((p) => (
            <IconCard key={p.title} icon={p.icon} title={p.title}>
              {p.body}
            </IconCard>
          ))}
        </div>
        <MoreLink href={'/paisa/security'}>Read the security details</MoreLink>
      </Section>

      {/* ——— FAQ ——— */}
      <Section className={'mt-28'}>
        <SectionHeading eyebrow={'FAQ'} title={'Questions people ask'} />
        <div className={'mt-10 mx-auto max-w-3xl flex flex-col gap-3'}>
          {faqs.map((f) => (
            <details key={f.q} className={'group rounded-2xl border border-border bg-card/40 px-5 py-4'}>
              <summary className={'cursor-pointer list-none flex items-center justify-between gap-4 font-medium'}>
                {f.q}
                <span className={'text-primary transition-transform group-open:rotate-45 text-xl leading-none'}>+</span>
              </summary>
              <p className={'mt-3 text-sm leading-6 text-muted-foreground'}>{f.a}</p>
            </details>
          ))}
        </div>
      </Section>
    </PaisaShell>
  );
}
