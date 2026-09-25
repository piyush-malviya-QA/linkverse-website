import type { Metadata } from 'next';
import { LegalShell } from '@/components/legal/legal-shell';
import { SUPPORT_EMAIL } from '@/constants/links';

export const metadata: Metadata = {
  title: 'Privacy Policy — LinkVerse',
  description:
    'How LinkVerse collects, uses, stores and protects your data. On Free your links stay on your device; on Pro they are stored on our servers so they can sync.',
};

export default function PrivacyPage() {
  return (
    <LegalShell title={'Privacy Policy'} updated={'September 25, 2026'}>
      <p>
        This Privacy Policy explains how LinkVerse (“we”, “us”) collects, uses, and protects your information when you
        use the LinkVerse browser extension, Android app, and website (together, the “Service”). LinkVerse is built and
        operated by an independent developer trading as GeassForge — not a registered company — and this policy
        applies to that individual acting as the operator of the Service. By using the Service you agree to this
        policy.
      </p>

      <h2>Where your links are stored: Free and Pro</h2>
      <p>Where your saved links live depends on your plan:</p>
      <ul>
        <li>
          <strong>Free plan — on your device only.</strong> The links you save, their previews, and your collections,
          tags, and reminders are stored only on the device where you saved them. They are not uploaded to or stored on
          our servers, and they do not sync between your devices. If you uninstall the app or extension, or clear its
          data, those links are removed and we cannot recover them.
        </li>
        <li>
          <strong>Pro plan — stored on our servers to provide sync.</strong> When you subscribe to Pro, your saved links
          and the data that goes with them (see below), including anything you saved before upgrading, are uploaded to
          and stored on our servers so we can keep them in sync across your devices and the web library. By subscribing
          to Pro you agree to this upload and storage.
        </li>
      </ul>
      <p>
        If you end your Pro subscription, your links remain on the devices you use. You can ask us to delete the copy on
        our servers at any time (see “Your rights”).
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Free plan.</strong> We do not collect your saved links. Link previews are fetched by the app directly
          from the website you saved, not through our servers. If you turn on anonymous crash reports, they are scrubbed
          of links, tokens, cookies and IP addresses before they are sent.
        </li>
        <li>
          <strong>Account information.</strong> An account is needed for Pro. When you create one we collect your email
          address and a password, which is handled by our authentication provider and never stored in plain text.
        </li>
        <li>
          <strong>Your saved content (Pro only).</strong> The links you save and their preview details (title,
          description, image, site icon, domain), along with your collections, tags, pins, archive state, and reminder
          progress.
        </li>
        <li>
          <strong>Device and session information (Pro only).</strong> Basic device and browser details used to keep your
          devices in sync and let you see and sign out the devices on your account.
        </li>
        <li>
          <strong>Android test signups.</strong> If you ask to join the Android test, we store the email address, the
          optional name and note you give us, and which page you signed up from. We use them only to send you the test
          invite and updates about it. Email us to be removed.
        </li>
        <li>
          <strong>Billing information.</strong> If you subscribe, payments are handled by Paddle, our merchant of
          record. We do not receive or store your full card details — only a subscription status and the identifiers
          needed to provide your plan.
        </li>
      </ul>

      <h2>How we use your information</h2>
      <ul>
        <li>
          To provide the Service, and on Pro, to store and sync your links across your devices and the web library.
        </li>
        <li>To send you account and security messages.</li>
        <li>To operate subscriptions and meet legal and tax obligations through our payment provider.</li>
        <li>To maintain, secure, and improve the Service.</li>
      </ul>

      <h2>Legal basis for processing (UK/EEA users)</h2>
      <p>If UK or EU data protection law applies to you, our basis for processing depends on the purpose:</p>
      <ul>
        <li><strong>Providing the Service, and Pro sync</strong> — necessary to perform our contract with you.</li>
        <li>
          <strong>Billing, taxes and fraud prevention</strong> — necessary to perform our contract and to meet legal
          obligations.
        </li>
        <li>
          <strong>Account and security messages, and keeping the Service secure</strong> — our legitimate interest in
          running a working, secure Service.
        </li>
        <li><strong>Android test signups</strong> — your consent, which you can withdraw at any time.</li>
      </ul>

      <h2>How your data is stored and protected</h2>
      <p>
        On Free, your links are kept in the app’s own storage on your device, which your operating system keeps separate
        from other apps. On Pro, your data is stored with our infrastructure provider and isolated per account using
        row-level security, so only your account can access your links and collections. Your Pro data is not end-to-end
        encrypted: our servers can process it in order to sync it. We do not sell your personal data, and we do not use
        the contents of your saved links for advertising.
      </p>

      <h2>International transfers</h2>
      <p>
        Our infrastructure and payment providers may process data outside the country you’re in, including outside
        the UK or the European Economic Area. Where that happens for UK or EEA users, we only use providers that
        offer appropriate safeguards, such as the UK and EU Standard Contractual Clauses or an equivalent approved
        transfer mechanism.
      </p>

      <h2>Data sharing</h2>
      <p>
        We share information only with service providers who help us run the Service — such as our hosting,
        authentication, and payment (Paddle) providers — and only as needed to operate the Service or as required by
        law.
      </p>

      <h2>How long we keep your data</h2>
      <p>
        On Free, data lives on your device for as long as you keep it there. On Pro, we keep your account and synced
        data while your account is active. If you delete your account, we delete your synced links and collections
        from our servers within 30 days; any remaining copies in backups are purged within 90 days. Android test
        signup details are kept until the test programme ends or you ask to be removed, whichever is sooner.
      </p>

      <h2>Your rights</h2>
      <p>
        On Free, your data is on your device, and you can export or delete it from the app at any time. On Pro, you can
        also access, export, or delete the data stored on our servers from within the app or by contacting us. You can
        sign out of individual devices or all devices, and you can delete your account, which removes your saved links
        and collections from our servers. You can delete your account from the app’s settings, from the extension’s
        account settings, or on the web at{' '}
        <a href={'/linkverse/dashboard/delete-account'}>geassforge.com/linkverse/dashboard/delete-account</a> after
        signing in. Deleting your account also cancels any active LinkVerse Pro subscription immediately.
      </p>
      <p>
        If you are in the UK or the EEA, data protection law also gives you the right to ask us to correct
        inaccurate data, restrict or object to certain processing, and receive your data in a portable format; where
        we rely on your consent (such as Android test signups), you can withdraw it at any time. To exercise any of
        these, email us at the address below. If you are not satisfied with our response, you can complain to your
        local data protection authority — in the UK, the Information Commissioner’s Office (ico.org.uk).
      </p>

      <h2>Children</h2>
      <p>
        The Service is not directed at children. Creating a Pro account requires you to be old enough to consent to
        data processing under the law of your country — in the EU this is 16 unless your country sets a lower age
        down to 13, and in the UK it is 13. We do not knowingly collect data from anyone below that age.
      </p>

      <h2>App availability</h2>
      <p>
        The LinkVerse Android app is in testing and is not yet publicly released. An iOS app is not available yet. This
        policy applies to test versions too, and we will update it as the apps are released.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this policy from time to time. If we change how or where your links are stored, we will update
        this page and, where appropriate, tell you in the app before the change applies to you.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy? Email us at <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>
      <p>
        <strong>Grievance Officer (India).</strong> If you are in India, the individual developer behind LinkVerse
        acts as Grievance Officer under the Digital Personal Data Protection Act, 2023 for any complaint about how
        your personal data is handled. Reach them at the email above; grievances are acknowledged and addressed
        within the timelines the Act requires.
      </p>
    </LegalShell>
  );
}
