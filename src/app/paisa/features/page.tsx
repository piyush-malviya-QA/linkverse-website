import type { Metadata } from 'next';
import { ReactNode } from 'react';
import {
  Inbox,
  MessageSquareText,
  RefreshCcw,
  ClipboardPaste,
  Landmark,
  CreditCard,
  Link2,
  PencilLine,
  AlertTriangle,
  CalendarRange,
  TrendingUp,
  Users,
  Repeat,
  HandCoins,
  Sparkles,
  Receipt,
  Bell,
  ListChecks,
  Ban,
  Undo2,
  ScrollText,
  LayoutGrid,
  Eye,
  Settings2,
} from 'lucide-react';
import { PaisaShell } from '@/components/paisa/paisa-shell';
import { PageHero, SubNav, Section, SectionHeading, IconCard, Panel } from '@/components/paisa/primitives';

export const metadata: Metadata = {
  title: 'Features — Paisa',
  description:
    'Everything Paisa does: automatic transaction logging from bank SMS, bank balances and credit card outstanding, payee insights, repeat payments, subscriptions, budgets, a review queue and home screen widgets.',
};

interface Item {
  icon: ReactNode;
  title: string;
  body: string;
}

const icon = (C: typeof Inbox) => <C className={'h-5 w-5'} />;

const tracking: Item[] = [
  {
    icon: icon(Inbox),
    title: 'Finds your accounts for you',
    body: 'One pass over your inbox finds every bank account, credit card, debit card and FASTag your banks have messaged you about. It stores no old transaction — tracking starts now.',
  },
  {
    icon: icon(MessageSquareText),
    title: 'Logs every new bank SMS',
    body: 'Debits, credits, UPI, card spends, card payments, refunds and statements become transactions the moment the SMS arrives, even while the app is locked.',
  },
  {
    icon: icon(RefreshCcw),
    title: 'Catches what your phone missed',
    body: 'Some phones stop background apps and drop messages. Every time you open Paisa it re-checks the inbox and adds anything it missed — never twice.',
  },
  {
    icon: icon(ClipboardPaste),
    title: 'Add a missed message by hand',
    body: 'Paste the sender and text of any bank SMS and Paisa reads it exactly like a live one.',
  },
];

const accounts: Item[] = [
  {
    icon: icon(Landmark),
    title: 'Live bank balances',
    body: 'Each account shows its balance, whether it is confirmed or estimated, what went out this cycle and when the bank last confirmed it. The home screen total adds them all up.',
  },
  {
    icon: icon(CreditCard),
    title: 'Credit card outstanding',
    body: 'Set your credit limit once and Paisa reads what you owe straight from the “available limit” in each card SMS.',
  },
  {
    icon: icon(Link2),
    title: 'Debit cards count where they should',
    body: 'Spending on a debit card is counted against the bank account behind it. Paisa links them for you, and you can change the link.',
  },
  {
    icon: icon(PencilLine),
    title: 'Type a balance when the bank won’t',
    body: 'Some banks never state a balance by SMS. Type the figure from your bank app once and Paisa keeps it current from then on.',
  },
  {
    icon: icon(AlertTriangle),
    title: 'Unrecorded activity, shown',
    body: 'When the bank’s balance disagrees with Paisa’s running total — cash, a charge, a lost SMS — the gap is shown, not hidden.',
  },
  {
    icon: icon(Settings2),
    title: 'Full control over accounts',
    body: 'Add an account or card by hand, rename it, change its type, set a limit, hide one that isn’t yours, or delete it for good.',
  },
];

const insights: Item[] = [
  {
    icon: icon(CalendarRange),
    title: 'This month at a glance',
    body: 'Money out and in so far, compared with the same days of last month, your budget left, and where the month is heading at this pace.',
  },
  {
    icon: icon(TrendingUp),
    title: 'Spending curve',
    body: 'This month’s running spend drawn against last month’s, day by day.',
  },
  {
    icon: icon(Users),
    title: 'Top payees and biggest changes',
    body: 'Who took the most this month, how much the top five took, and which payees went up or down against last month.',
  },
  {
    icon: icon(Repeat),
    title: 'Repeat payments, found for you',
    body: 'Rent, EMIs and subscriptions are spotted from a steady amount and a monthly rhythm — and flagged when one is late.',
  },
  {
    icon: icon(HandCoins),
    title: 'Who paid you',
    body: 'Where money coming in came from this month.',
  },
  {
    icon: icon(Sparkles),
    title: 'Month by month, and what’s new',
    body: 'Spending per month as bars, plus payees you paid for the first time this month.',
  },
];

const control: Item[] = [
  {
    icon: icon(Receipt),
    title: 'Subscriptions',
    body: 'Mark any payment as a subscription — monthly, quarterly, yearly or every N months — and give it a name. See the monthly and yearly total and what renews next.',
  },
  {
    icon: icon(Bell),
    title: 'Weekly and monthly budgets',
    body: 'Set a limit for the week, the month, or both. Paisa sends one local notification the first time you cross it in a period.',
  },
  {
    icon: icon(ListChecks),
    title: 'Review queue',
    body: 'Anything Paisa is not sure about — a foreign-currency spend, a message with no account — waits in Review with a badge, instead of being guessed or thrown away.',
  },
  {
    icon: icon(Ban),
    title: '“Not a transaction”, once',
    body: 'Mark a reminder or notice as not a transaction and Paisa hides it, every one already recorded like it, and every future one.',
  },
  {
    icon: icon(Undo2),
    title: 'Everything can be undone',
    body: 'Removals offer Undo, and the list of ignored message types lets you bring any of them back later.',
  },
  {
    icon: icon(ScrollText),
    title: 'Message log',
    body: 'See the last 200 bank messages and exactly what Paisa did with each one — and why. Share a redacted copy to report a problem.',
  },
];

const everyday: Item[] = [
  {
    icon: icon(LayoutGrid),
    title: 'Two home screen widgets',
    body: '“Balance” shows your total across banks; “Accounts” lists every account. They resize, stay in sync with the app, and show dots until you tap to reveal amounts for 30 seconds.',
  },
  {
    icon: icon(Eye),
    title: 'Hide amounts',
    body: 'One tap on the eye icon masks every figure on Home and Accounts — handy on the metro.',
  },
];

function Grid({ items, cols = 'lg:grid-cols-3' }: { items: Item[]; cols?: string }) {
  return (
    <div className={`mt-12 grid grid-cols-1 sm:grid-cols-2 ${cols} gap-6`}>
      {items.map((i) => (
        <IconCard key={i.title} icon={i.icon} title={i.title}>
          {i.body}
        </IconCard>
      ))}
    </div>
  );
}

export default function PaisaFeaturesPage() {
  return (
    <PaisaShell>
      <PageHero pill={'Features'} title={'Everything Paisa does for you'}>
        Automatic tracking, honest balances, insights without categories, and the controls to fix anything it gets
        wrong.
      </PageHero>
      <SubNav
        items={[
          { href: '#tracking', label: 'Tracking' },
          { href: '#accounts', label: 'Accounts & balances' },
          { href: '#insights', label: 'Insights' },
          { href: '#control', label: 'Budgets & control' },
          { href: '#everyday', label: 'Widgets' },
          { href: '#limits', label: 'Good to know' },
        ]}
      />

      <Section>
        <SectionHeading id={'tracking'} eyebrow={'Tracking'} title={'You never type a transaction'} />
        <Grid items={tracking} cols={'lg:grid-cols-4'} />
      </Section>

      <Section className={'mt-28'}>
        <SectionHeading id={'accounts'} eyebrow={'Accounts & balances'} title={'Every account, every card'} />
        <Grid items={accounts} />
      </Section>

      <Section className={'mt-28'}>
        <SectionHeading id={'insights'} eyebrow={'Insights'} title={'Where the money went'}>
          No categories to babysit. Paisa uses what your messages already say: when you paid, and who you paid.
        </SectionHeading>
        <Grid items={insights} />
      </Section>

      <Section className={'mt-28'}>
        <SectionHeading id={'control'} eyebrow={'Budgets & control'} title={'Stay on budget, stay in charge'} />
        <Grid items={control} />
      </Section>

      <Section className={'mt-28'}>
        <SectionHeading id={'everyday'} eyebrow={'Every day'} title={'At a glance, without opening the app'} />
        <Grid items={everyday} cols={'lg:grid-cols-2'} />
      </Section>

      <Section className={'mt-28'}>
        <SectionHeading id={'limits'} eyebrow={'Good to know'} title={'What Paisa does and doesn’t do'} />
        <Panel className={'mt-12'}>
          <ul className={'grid gap-5 md:grid-cols-2 text-[15px] leading-7 text-muted-foreground'}>
            <li>
              <span className={'font-semibold text-foreground'}>Supported banks.</span> HDFC, ICICI, SBI, SBI Card,
              Kotak, Axis and UCO. Messages from other banks are not recognised yet.
            </li>
            <li>
              <span className={'font-semibold text-foreground'}>Android only.</span> Android 8.0 and newer. iPhones do
              not allow apps to read SMS.
            </li>
            <li>
              <span className={'font-semibold text-foreground'}>Starts from today.</span> Old SMS are used only to find
              your accounts. Month-to-month insights appear from your second month; repeat payments from your third.
            </li>
            <li>
              <span className={'font-semibold text-foreground'}>One phone.</span> No account and no sync — your data
              lives only on the phone that received the SMS.
            </li>
            <li>
              <span className={'font-semibold text-foreground'}>Some balances are typed once.</span> A bank that never
              states a balance by SMS needs you to enter it the first time.
            </li>
            <li>
              <span className={'font-semibold text-foreground'}>No categories.</span> By design. Paisa groups spending
              by payee and by time instead.
            </li>
          </ul>
        </Panel>
      </Section>
    </PaisaShell>
  );
}
