import type { Metadata } from 'next';
import Link from 'next/link';
import { PaisaLegal } from '@/components/paisa/paisa-shell';
import { SUPPORT_EMAIL } from '@/constants/links';

export const metadata: Metadata = {
  title: 'Terms of Use — Paisa',
  description: 'The terms that govern your use of the Paisa Android app.',
};

export default function PaisaTermsPage() {
  return (
    <PaisaLegal title={'Terms of Use'} updated={'September 26, 2026'}>
      <p>
        These Terms of Use (“Terms”) govern your use of the Paisa Android app (“Paisa”, “the app”), made by GeassForge
        (“we”, “us”). By installing or using Paisa you agree to these Terms. If you do not agree, please do not use the
        app.
      </p>

      <h2>What Paisa is</h2>
      <p>
        Paisa is a personal money tracker. It reads SMS messages your bank sends to your phone and uses them to show
        transactions, balances, credit card outstanding and spending insights. It runs on your phone; the only internet
        use is an update check and exchange-rate lookups for foreign-currency charges. How it handles your information is described in the <Link href={'/paisa/privacy'}>Privacy Policy</Link>, which forms
        part of these Terms.
      </p>

      <h2>What Paisa is not</h2>
      <ul>
        <li>
          <strong>Not a bank or a payment app.</strong> Paisa cannot move money, make payments or access your bank
          account. It only reads messages already on your phone.
        </li>
        <li>
          <strong>Not affiliated with any bank.</strong> Bank names are used only to describe which SMS formats Paisa
          understands. No bank endorses or supports Paisa.
        </li>
        <li>
          <strong>Not financial advice.</strong> Figures, insights, projections and budget alerts are for your own
          information. They are not financial, tax, investment or legal advice.
        </li>
      </ul>

      <h2>Accuracy</h2>
      <p>
        Paisa works out figures from the text of bank SMS, which banks can change at any time. Messages can arrive late,
        arrive out of order, or not arrive at all, and some banks never state a balance by SMS. Paisa marks balances as
        confirmed or estimated and shows gaps it detects, but it can still be wrong or incomplete. Always check your
        bank’s own statement or app before relying on a figure, for example before making a payment or a decision about
        money.
      </p>

      <h2>Foreign-currency amounts</h2>
      <p>
        Amounts charged in foreign currencies are converted to rupees automatically, using either the rupee figure your
        card’s own messages imply or the European Central Bank reference rate for that day. They are estimates and may
        differ from your bank statement; you can correct them in the app. Exchange rates come from a third-party service
        (Frankfurter), and we do not guarantee their accuracy or availability. Until a rate is available, the charge
        shows as “not in ₹ yet”.
      </p>

      <h2>Your licence to use Paisa</h2>
      <p>
        We grant you a personal, non-exclusive, non-transferable, revocable licence to install and use Paisa on Android
        devices you own or control, for your own personal, non-commercial use, in line with these Terms and the rules of
        the store you got it from.
      </p>

      <h2>Your responsibilities</h2>
      <ul>
        <li>Use Paisa only with SMS messages and accounts that belong to you or that you are allowed to access.</li>
        <li>
          Keep your phone and your Paisa PIN secure. Anyone who can unlock Paisa can see your balances and bank
          messages.
        </li>
        <li>
          Do not copy, modify, redistribute or sell the app, or try to bypass its security, except where the law allows
          you to.
        </li>
        <li>Do not use Paisa for anything unlawful.</li>
      </ul>

      <h2>Your data</h2>
      <p>
        Your data belongs to you and stays on your phone. Because Paisa keeps no copy anywhere else and opts out of
        cloud backup, you are responsible for it: uninstalling the app, clearing its storage, resetting or losing your
        phone, or a reset of the phone’s secure key storage can delete it permanently, and we cannot recover it. Paisa
        can rebuild your accounts and newer transactions from your SMS inbox, but typed balances, corrections and
        settings would be lost.
      </p>

      <h2>Price</h2>
      <p>
        Paisa is currently free. If we ever introduce paid features, we will describe the price and terms clearly before
        you are asked to pay, and you will not be charged for anything you did not agree to.
      </p>

      <h2>Updates and availability</h2>
      <p>
        We may update Paisa to fix problems, support new message formats or add features, and we may stop offering it.
        Paisa depends on Android and on the SMS formats banks use, which we do not control, so we do not guarantee it
        will keep working with every bank, phone or Android version.
      </p>
      <p>
        Paisa can check for a newer version and tell you when one exists (you can turn this off in Setup → Updates).
        It never downloads or installs an update by itself; you choose whether to get it from{' '}
        <Link href={'/paisa/download'}>the download page</Link> or the store you installed from.
      </p>

      <h2>Disclaimer</h2>
      <p>
        Paisa is provided “as is” and “as available”, without warranties of any kind, whether express or implied,
        including warranties of accuracy, fitness for a particular purpose and non-infringement, to the fullest extent
        the law allows.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the fullest extent the law allows, GeassForge is not liable for any indirect, incidental, special or
        consequential loss, or for any loss of data, money or profit, arising from your use of or inability to use
        Paisa, including decisions made based on figures the app shows. Nothing in these Terms limits liability that
        cannot be limited by law.
      </p>

      <h2>Ending these Terms</h2>
      <p>
        You can stop using Paisa at any time by uninstalling it, which also deletes its data from your phone. Your
        licence ends automatically if you break these Terms.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these Terms. When we do, we will change the date at the top of this page. Continuing to use Paisa
        after an update means you accept the updated Terms.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these Terms? Use the <Link href={'/contact?app=paisa'}>contact form</Link> or email us at{' '}
        <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>
    </PaisaLegal>
  );
}
