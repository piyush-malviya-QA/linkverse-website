import type { Metadata } from 'next';
import Link from 'next/link';
import { PaisaLegal } from '@/components/paisa/paisa-shell';
import { SUPPORT_EMAIL } from '@/constants/links';

export const metadata: Metadata = {
  title: 'Privacy Policy — Paisa',
  description:
    'How the Paisa Android app handles your SMS and financial information: everything stays on your phone, encrypted, nothing is collected by us, and the only internet use is an update check and exchange rates.',
};

const permissions = [
  [
    'READ_SMS',
    'Reads your inbox once to find your accounts, and re-reads newer messages to catch any the phone missed.',
  ],
  ['RECEIVE_SMS', 'Reads each new SMS as it arrives so bank transactions are logged automatically.'],
  [
    'INTERNET',
    'Used only for the update check and exchange-rate lookups described under “Internet access”. Nothing about your money is sent.',
  ],
  [
    'USE_BIOMETRIC',
    'Lets you unlock Paisa with your fingerprint. Android checks the fingerprint; Paisa never sees it.',
  ],
  ['POST_NOTIFICATIONS', 'Optional. Shows a budget alert when you cross a limit you set.'],
  [
    'REQUEST_IGNORE_BATTERY_OPTIMIZATIONS',
    'Optional. Opens the system screen that lets you stop Android from pausing Paisa in the background.',
  ],
];

export default function PaisaPrivacyPage() {
  return (
    <PaisaLegal title={'Privacy Policy'} updated={'September 26, 2026'}>
      <p>
        This Privacy Policy explains how the Paisa Android app (“Paisa”, “the app”) handles your information. Paisa
        is built and operated by an independent developer trading as GeassForge — not a registered company —
        referred to as “we” or “us” in this policy. It applies to the app.
      </p>

      <h2>The short version</h2>
      <ul>
        <li>
          <strong>We collect nothing.</strong> Paisa has no account, no analytics and no server that holds your data.
          We never receive your messages, balances or transactions.
        </li>
        <li>
          <strong>Everything stays on your phone,</strong> in an encrypted database that only the app on that phone can
          open.
        </li>
        <li>
          <strong>Nothing is shared</strong> unless you choose to share a diagnostics file yourself, and even then the
          numbers in it are masked.
        </li>
        <li>
          <strong>Two small internet requests.</strong> Paisa goes online only to check for a newer version and to fetch
          an exchange rate when a card is charged in a foreign currency. Neither sends any financial data, SMS content or
          personal information.
        </li>
      </ul>

      <h2>What Paisa reads on your phone</h2>
      <p>
        Paisa reads SMS messages on your phone, because that is how it works: it turns the messages your bank sends you
        into transactions and balances. Specifically:
      </p>
      <ul>
        <li>
          <strong>Once, at setup,</strong> it reads your SMS inbox to find which bank accounts, credit cards, debit
          cards and FASTag accounts your banks have messaged you about. No old transaction is saved during this step.
        </li>
        <li>
          <strong>After setup,</strong> it reads each new SMS as it arrives, and re-reads messages newer than setup each
          time you open the app, to catch any the phone failed to deliver.
        </li>
        <li>
          Only messages from a supported bank (HDFC, ICICI, SBI, SBI Card, Kotak, Axis and UCO) are kept. Any other SMS,
          such as a personal text or a delivery update, is ignored completely: it is not saved and not logged. Bank
          one-time passwords, offers and notices are logged but never turned into transactions.
        </li>
      </ul>

      <h2>What Paisa stores, on your phone only</h2>
      <ul>
        <li>
          <strong>Accounts and cards:</strong> the bank name, the last four digits, the name you give it, its type, and
          any credit limit you enter.
        </li>
        <li>
          <strong>Transactions:</strong> for each bank message counted, the amount, direction, payee, date, any balance
          the bank stated, and the full text of the message.
        </li>
        <li>
          <strong>What you enter:</strong> balances you type, corrections you make in Review, message types you mark as
          “not a transaction”, subscriptions and budgets.
        </li>
        <li>
          <strong>A message log:</strong> the last 200 bank messages the app received after setup, with what it did with
          each one, so you can see why something was or wasn’t counted. It never contains personal texts or messages
          from other senders. You can clear it at any time from Setup → Message log.
        </li>
        <li>
          <strong>Your PIN:</strong> never stored. Only a salted, slow hash of it is kept, to check the PIN you type.
        </li>
        <li>
          <strong>Preferences:</strong> such as whether amounts are hidden and how quickly the app locks.
        </li>
      </ul>

      <h2>How it is protected</h2>
      <p>
        Paisa’s database is encrypted with SQLCipher. The key is 32 random bytes created on your phone and sealed by a
        key held in the Android Keystore, so a copy of the file taken off the phone cannot be read. The app asks for
        your fingerprint or PIN every time it opens, blocks screenshots and screen recording, and its home screen
        widgets hide amounts by default. See <Link href={'/paisa/security'}>Security</Link> for the details.
      </p>

      <h2>What we collect</h2>
      <p>
        Nothing. Paisa contains no advertising, analytics or crash-reporting software, uses no advertising ID or cookies,
        and there is no Paisa account. We do not sell, rent or share your data, because we never have it.
      </p>

      <h2>Internet access</h2>
      <p>
        Paisa connects to the internet for two purposes only. No financial data, SMS content, transaction history or
        personal information is ever sent in either.
      </p>
      <ul>
        <li>
          <strong>Update check.</strong> When you unlock the app, it asks Paisa’s download server (a file hosted on
          Vercel for geassforge.com) whether a newer version exists. This is a single request with no body and no
          parameters, and no cookies, account, device ID or advertising ID. What comes back is the latest version
          number, a link to the download page and release notes; the comparison happens on your phone. If a newer
          version exists, Paisa shows a notice, and “View release” opens{' '}
          <Link href={'/paisa/download'}>geassforge.com/paisa/download</Link> in your browser. The app never downloads or
          installs anything by itself. You can turn this off in Setup → Updates → “Check for updates”; it is on by
          default.
        </li>
        <li>
          <strong>Exchange rates.</strong> When a card is charged in a foreign currency (for example USD or EUR), Paisa
          fetches that day’s European Central Bank reference rate from Frankfurter (api.frankfurter.dev), a free,
          open-source third-party service, so it can count the charge in rupees. The request contains only a currency
          code and a date. Amounts, merchants, card or account numbers, balances and SMS text are never sent. This only
          happens when such a charge exists — never if all your transactions are in rupees — and it cannot be turned off,
          because without it a foreign charge would be counted as rupees. If the lookup fails, the transaction shows as
          “not in ₹ yet” and Paisa tries again later.
        </li>
      </ul>
      <p>
        Like any internet request, these reveal your IP address and the time of the request to the service that answers
        it, and identify the app as “Paisa”. Some earlier builds of Paisa also sent the phone model and Android version
        in these requests. Vercel and Frankfurter handle that connection data under their own privacy policies; we do
        not combine it with anything else, and Paisa itself keeps no record of it.
      </p>

      <h2>Links that open in your browser</h2>
      <p>
        Two buttons in Paisa open a page on this website in your phone’s browser: “View release” in the update notice,
        and Setup → Feedback &amp; support, which opens our <Link href={'/contact?app=paisa'}>contact form</Link>. The
        app itself sends nothing through these links. Once the page is open, it is covered by the “This website’s forms”
        section below.
      </p>

      <h2>When information leaves your phone</h2>
      <p>
        Apart from the two requests described under “Internet access”, which carry no information about you or your
        money, only when you choose to share it:
      </p>
      <ul>
        <li>
          <strong>Diagnostics file.</strong> From Setup → Message log you can share a file to report a message the app
          did not read correctly. It contains only bank messages. Before it is written, every digit in the message and
          its sender is replaced with 9 and your accounts are renamed to labels, so amounts, balances, account and card
          numbers do not leave the phone. The file keeps the bank’s wording, which is what shows why a message was
          misread. You choose where it goes through Android’s share sheet. If you send it to us, we use it only to fix
          the problem and delete it afterwards.
        </li>
        <li>
          <strong>Budget alerts.</strong> A budget notification shows the amount spent and your budget. Depending on
          your phone’s lock screen settings, it may be visible without unlocking the phone.
        </li>
      </ul>

      <h2>Backups</h2>
      <p>
        Paisa opts out of Android cloud backup and device-to-device transfer, so your data is never copied to Google’s
        servers. This also means your Paisa data does not move to a new phone; the new phone rebuilds your accounts from
        its SMS inbox.
      </p>

      <h2>Keeping and deleting your data</h2>
      <p>Your data stays on your phone until you delete it. You can:</p>
      <ul>
        <li>clear all transactions from Setup → Clear activity;</li>
        <li>delete an account and everything recorded against it from Setup → Manage accounts;</li>
        <li>clear the message log from Setup → Message log;</li>
        <li>delete everything by uninstalling the app. No copy exists anywhere else.</li>
      </ul>
      <p>
        Because we hold none of your data, we cannot access, export, correct or delete it for you — but you can do all
        of that yourself in the app.
      </p>

      <h2>Permissions</h2>
      <ul>
        {permissions.map(([name, why]) => (
          <li key={name}>
            <strong>{name}</strong> — {why}
          </li>
        ))}
      </ul>
      <p>Paisa does not send SMS, place calls, read your contacts or access your location.</p>

      <h2>SMS use</h2>
      <p>
        Paisa uses SMS access only for its core purpose: managing your money by reading bank transaction messages. SMS
        content is never used for advertising, never sold and never transferred off your phone by the app.
      </p>

      <h2>This website’s forms</h2>
      <p>The app collects nothing, but two forms on this website do, only when you fill them in:</p>
      <ul>
        <li>
          <strong>Early access.</strong> Your email address, and your name and a note if you add them. We use your email
          only to send you the app when it is ready.
        </li>
        <li>
          <strong>Contact.</strong> Your email address, your message, your name if you add it, and your browser’s user
          agent (which browser and system you used). We use them only to reply and to look into what you reported.
        </li>
      </ul>
      <p>
        These are stored in our database, hosted by our infrastructure provider Supabase. They are not sold, not shared
        for advertising and not connected to anything in the app. To have yours deleted, contact us.
      </p>
      <p>
        If UK or EU data protection law applies to you: our basis for using this data is your consent, which you can
        withdraw at any time by asking us to delete it. We keep early-access details until the app launches and up to
        12 months after, and contact-form details for as long as needed to resolve your query, typically up to 12
        months. You can ask us to access, correct, restrict, or delete this data, or to receive it in a portable
        format. Our hosting provider may process it outside the UK or the EEA; where that happens we rely on
        appropriate safeguards such as Standard Contractual Clauses. If you are not satisfied with our response, you
        can complain to your local data protection authority — in the UK, the Information Commissioner’s Office
        (ico.org.uk).
      </p>

      <h2>Children</h2>
      <p>Paisa is not directed at children and is meant for people who manage their own bank accounts.</p>

      <h2>Changes to this policy</h2>
      <p>
        If we change how Paisa handles your information, we will update this page and the date at the top before the app
        version with that change is released.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy? Use the <Link href={'/contact?app=paisa'}>contact form</Link> or email us at{' '}
        <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>
      <p>
        <strong>Grievance Officer (India).</strong> If you are in India, the individual developer behind Paisa acts
        as Grievance Officer under the Digital Personal Data Protection Act, 2023 for any complaint about how your
        personal data is handled. Reach them at the email above; grievances are acknowledged and addressed within
        the timelines the Act requires.
      </p>
    </PaisaLegal>
  );
}
