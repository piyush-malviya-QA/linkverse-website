import type { Metadata } from 'next';
import { LegalShell } from '@/components/legal/legal-shell';
import { SUPPORT_EMAIL } from '@/constants/links';

export const metadata: Metadata = {
  title: 'Privacy Policy — LinkVerse',
  description: 'How LinkVerse collects, uses, stores and protects your data.',
};

export default function PrivacyPage() {
  return (
    <LegalShell title={'Privacy Policy'} updated={'July 2, 2026'}>
      <p>
        This Privacy Policy explains how LinkVerse (“we”, “us”) collects, uses, and protects your information when
        you use the LinkVerse browser extension, mobile apps, and website (together, the “Service”). By using the
        Service you agree to this policy.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Account information.</strong> When you create an account we collect your email address and an
          encrypted password managed by our authentication provider.
        </li>
        <li>
          <strong>Your saved content.</strong> The links you save and the metadata we fetch for them (title,
          description, image, favicon, domain), along with your collections, tags, and read/archive state.
        </li>
        <li>
          <strong>Device &amp; session information.</strong> Basic device and browser details used to keep your
          sessions in sync and let you manage which devices are signed in.
        </li>
        <li>
          <strong>Billing information.</strong> If you subscribe, payments are handled by Paddle, our merchant of
          record. We do not receive or store your full card details — only a subscription status and identifiers
          needed to provide your plan.
        </li>
      </ul>

      <h2>How we use your information</h2>
      <ul>
        <li>To provide the Service: saving, organizing, searching, monitoring, and syncing your links.</li>
        <li>To send you account, security, and (if enabled) resurface-reminder notifications.</li>
        <li>To operate subscriptions and comply with legal and tax obligations via our payment processor.</li>
        <li>To maintain, secure, and improve the Service.</li>
      </ul>

      <h2>How your data is stored and protected</h2>
      <p>
        Your data is stored with our infrastructure provider and isolated on a per-account basis using row-level
        security, so that only you can access your own links and collections. We do not sell your personal data, and
        we do not use the contents of your saved links for advertising.
      </p>

      <h2>Data sharing</h2>
      <p>
        We share information only with service providers who help us run the Service — such as our hosting,
        authentication, and payment (Paddle) providers — and only as needed to operate the Service or as required by
        law.
      </p>

      <h2>Your rights</h2>
      <p>
        You can access, export, or delete your data at any time from within the app, or by contacting us. You may
        sign out of individual devices or all devices, and you may delete your account, which removes your saved
        links and collections.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy? Email us at <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>
    </LegalShell>
  );
}
