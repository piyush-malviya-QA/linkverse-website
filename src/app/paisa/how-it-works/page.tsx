import type { Metadata } from 'next';
import { PaisaShell } from '@/components/paisa/paisa-shell';
import {
  PageHero,
  SubNav,
  Section,
  SectionHeading,
  Flow,
  Pipeline,
  Panel,
  type FlowStep,
} from '@/components/paisa/primitives';

export const metadata: Metadata = {
  title: 'How it works — Paisa',
  description:
    'Follow a bank SMS through Paisa: how accounts are discovered, how each new message becomes a transaction, how balances are worked out, and how you correct anything it gets wrong.',
};

const setup: FlowStep[] = [
  {
    title: 'Set a PIN',
    body: '4 to 12 digits. If your phone has a strong fingerprint sensor, you can unlock with that from then on.',
  },
  {
    title: 'Allow SMS access',
    body: 'Two permissions: read SMS (to find your accounts once) and receive SMS (to catch each new message).',
    branches: [
      { when: 'Declined', then: 'Paisa waits on this screen — it cannot work without SMS access.', tone: 'warn' },
    ],
  },
  {
    title: 'Paisa reads your inbox once',
    body: 'Every message is run through the parser, but only to learn which accounts and cards exist. No old transaction is saved.',
  },
  {
    title: 'Tracking starts from now',
    body: 'The newest message seen becomes the starting line. Only messages after it ever count.',
  },
  {
    title: 'Debit cards are linked',
    body: 'A debit card is attached to the bank account it spends from, so its spending lowers that balance.',
  },
  {
    title: 'Fill in what the inbox never said',
    body: 'Type a balance for any account marked “needs a balance”, and the credit limit for each card.',
    branches: [
      { when: 'Optional', then: 'Allow background activity, on phones that stop apps to save battery.', tone: 'info' },
    ],
  },
];

const ingest: FlowStep[] = [
  {
    title: 'A bank SMS arrives',
    body: 'Android hands it to Paisa — only the system can deliver this. Multi-part messages are joined into one. This works while the app is locked.',
  },
  {
    title: 'Is it from a bank Paisa knows?',
    body: 'The sender ID is matched against HDFC, ICICI, SBI, SBI Card, Kotak, Axis and UCO.',
    branches: [{ when: 'No', then: 'Ignored completely. Personal texts are never saved or logged.', tone: 'bad' }],
  },
  {
    title: 'Is it new?',
    branches: [
      { when: 'Older than the starting line', then: 'Not counted.', tone: 'bad' },
      { when: 'Same text already saved', then: '“Already recorded” — never counted twice.', tone: 'warn' },
    ],
  },
  {
    title: 'Did you mark this kind of message as “not a transaction”?',
    branches: [{ when: 'Yes', then: 'Skipped, as you asked.', tone: 'warn' }],
  },
  {
    title: 'Read it',
    body: 'OTPs, offers and notices are dropped. Otherwise the card rules, then the bank rules, then a generic reader pull out the amount, direction, account, payee and any balance the bank stated.',
    branches: [{ when: 'Nothing to read', then: 'Logged as “not a transaction”.', tone: 'bad' }],
  },
  {
    title: 'Find the account',
    body: 'The account is the bank plus the last four digits. A new one is created on sight, unless you deleted it on purpose.',
  },
  {
    title: 'Save it',
    branches: [
      { when: 'Confident', then: 'Saved and counted in your balances right away.', tone: 'ok' },
      {
        when: 'Unsure — unknown kind, low confidence or no account',
        then: 'Saved to Review, waiting for you. Not counted until you fix it.',
        tone: 'warn',
      },
    ],
  },
  {
    title: 'Everything updates',
    body: 'Balances, insights and both widgets refresh. If this spend crossed a budget, you get one notification. The message log records what happened.',
  },
];

const balance: FlowStep[] = [
  {
    title: 'Start from the anchor',
    body: 'The last known-good balance: stated by your bank in an SMS, or typed by you.',
    branches: [{ when: 'None yet', then: 'The account shows “needs a balance”.', tone: 'warn' }],
  },
  {
    title: 'Add up everything after it',
    body: 'Bank account: money out subtracts, money in adds. Credit card: spends add to what you owe; payments and refunds reduce it.',
  },
  {
    title: 'Check against the bank',
    body: 'When a later SMS states a balance (or a card’s available limit), Paisa compares it with its own total.',
    branches: [
      { when: 'Match', then: 'The balance is confirmed.', tone: 'ok' },
      {
        when: 'Differ by more than ₹1',
        then: 'The gap is shown as unrecorded activity — usually cash, a charge, or a lost SMS. The bank’s figure becomes the new anchor.',
        tone: 'warn',
      },
    ],
  },
  {
    title: 'Show the status',
    branches: [
      { when: 'Confirmed', then: 'The bank stated this in its latest message.', tone: 'ok' },
      { when: 'Estimated', then: 'Worked out from the anchor plus later transactions.', tone: 'info' },
    ],
  },
];

const correct: FlowStep[] = [
  {
    title: 'Open the Review tab',
    body: 'A badge shows how many messages Paisa was unsure about. Tap “Show full message” to see the original SMS.',
  },
  {
    title: 'Choose what to do',
    branches: [
      {
        when: 'Fix it',
        then: 'Pick the account, the kind and the amount. It now counts in your balances.',
        tone: 'ok',
      },
      {
        when: 'Not a transaction',
        then: 'Hidden, along with every message like it — now and in future. Undo is offered.',
        tone: 'warn',
      },
      { when: 'Remove this one', then: 'Just this row is hidden. Undo is offered.', tone: 'info' },
    ],
  },
  {
    title: 'Change your mind any time',
    body: 'Setup → Ignored message types lists every rule. Delete one and the messages it hid count again.',
  },
];

const manual = [
  {
    title: 'Type a balance',
    body: 'Accounts → tap an account → type the figure from your bank app. It becomes the new anchor.',
  },
  {
    title: 'Paste a missed SMS',
    body: 'Setup → Message log → Add a message by hand. Read and saved like a live message.',
  },
  {
    title: 'Mark a subscription',
    body: 'Activity → long-press a payment → Mark as subscription. Name it and pick how often it repeats.',
  },
  {
    title: 'Set a budget',
    body: 'Setup → Budgets → weekly and/or monthly amount. Set 0 to turn it off.',
  },
];

export default function PaisaHowItWorksPage() {
  return (
    <PaisaShell>
      <PageHero pill={'How it works'} title={'From bank SMS to balance, step by step'}>
        What happens the first time you open Paisa, what happens to every message after that, and how the numbers are
        worked out.
      </PageHero>
      <SubNav
        items={[
          { href: '#setup', label: 'First run' },
          { href: '#ingest', label: 'A new SMS' },
          { href: '#balance', label: 'Balances' },
          { href: '#review', label: 'Corrections' },
          { href: '#manual', label: 'By hand' },
        ]}
      />

      <Section>
        <SectionHeading id={'setup'} eyebrow={'First run'} title={'Two minutes to set up'}>
          Paisa learns your accounts from the SMS you already have — without importing old history into your balances.
        </SectionHeading>
        <div className={'mt-12 max-w-3xl mx-auto'}>
          <Flow steps={setup} />
        </div>
      </Section>

      <Section className={'mt-28'}>
        <SectionHeading id={'ingest'} eyebrow={'Every new message'} title={'What happens when your bank texts you'}>
          Live messages, messages caught up from the inbox, and messages you paste all go through the same steps.
        </SectionHeading>
        <div className={'mt-12 max-w-3xl mx-auto'}>
          <Flow steps={ingest} />
        </div>
        <Panel className={'mt-8 max-w-3xl mx-auto'}>
          <h3 className={'text-lg font-semibold'}>If the phone drops a message</h3>
          <p className={'mt-2 text-sm leading-6 text-muted-foreground'}>
            Some phones stop background apps to save battery, and a lost message can&apos;t be noticed from inside the
            app. So every time you open Paisa, it quietly re-reads the inbox from the starting line and adds anything it
            missed. Because each message is recognised by its text, running this again never creates duplicates.
          </p>
        </Panel>
      </Section>

      <Section className={'mt-28'}>
        <SectionHeading id={'balance'} eyebrow={'The money math'} title={'How a balance is worked out'}>
          The same rule for every account and card, and the same code for the app and the widgets — so they never
          disagree.
        </SectionHeading>
        <div className={'mt-12 max-w-3xl mx-auto'}>
          <Flow steps={balance} />
        </div>
        <Panel className={'mt-8 max-w-3xl mx-auto'}>
          <h3 className={'text-lg font-semibold'}>Card bills are counted once</h3>
          <p className={'mt-2 text-sm leading-6 text-muted-foreground'}>
            Paying a credit card bill sends two messages: a debit from your bank and a payment on your card. The
            purchases were already counted when you made them, so Paisa matches the bank debit to the card payment (same
            amount, within three days) and leaves it out of your spending.
          </p>
        </Panel>
      </Section>

      <Section className={'mt-28'}>
        <SectionHeading id={'review'} eyebrow={'Corrections'} title={'When Paisa isn’t sure, it asks'} />
        <div className={'mt-12 max-w-3xl mx-auto'}>
          <Flow steps={correct} />
        </div>
      </Section>

      <Section className={'mt-28'}>
        <SectionHeading id={'manual'} eyebrow={'By hand'} title={'The few things you might do yourself'} />
        <div className={'mt-12'}>
          <Pipeline stages={manual} />
        </div>
      </Section>
    </PaisaShell>
  );
}
