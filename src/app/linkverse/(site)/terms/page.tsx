import type { Metadata } from 'next';
import { LegalShell } from '@/components/legal/legal-shell';
import { SUPPORT_EMAIL } from '@/constants/links';

export const metadata: Metadata = {
  title: 'Terms of Service — LinkVerse',
  description: 'The terms that govern your use of LinkVerse.',
};

export default function TermsPage() {
  return (
    <LegalShell title={'Terms of Service'} updated={'July 2, 2026'}>
      <p>
        These Terms of Service (“Terms”) govern your use of the LinkVerse browser extension, mobile apps, and website
        (together, the “Service”). By creating an account or using the Service, you agree to these Terms.
      </p>

      <h2>Your account</h2>
      <p>
        You are responsible for keeping your account credentials secure and for all activity under your account. You
        must be old enough to form a binding contract in your jurisdiction to use the Service.
      </p>

      <h2>Acceptable use</h2>
      <ul>
        <li>Don’t use the Service to break the law or infringe others’ rights.</li>
        <li>Don’t attempt to disrupt, reverse engineer, or gain unauthorized access to the Service.</li>
        <li>Don’t use the Service to store or distribute malicious or unlawful content.</li>
      </ul>

      <h2>Subscriptions and billing</h2>
      <p>
        LinkVerse offers a free plan and may offer paid plans. Paid subscriptions are sold and processed by{' '}
        <strong>Paddle</strong>, our merchant of record. By purchasing a subscription you also agree to Paddle’s
        buyer terms. Subscriptions renew automatically until cancelled; you can cancel at any time and will retain
        access until the end of the current billing period. Refunds are governed by our{' '}
        <a href={'/refund'}>Refund Policy</a>.
      </p>

      <h2>Your content</h2>
      <p>
        You retain ownership of the links and content you save. You grant us the limited rights needed to store,
        process, and display that content back to you across your devices as part of providing the Service.
      </p>

      <h2>Availability &amp; disclaimers</h2>
      <p>
        The Service is provided “as is” without warranties of any kind. Link enrichment, dead-link monitoring, and
        reminders are provided on a best-effort basis. We do not guarantee that the Service will be uninterrupted or
        error-free.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law, LinkVerse is not liable for any indirect, incidental, or
        consequential damages arising from your use of the Service.
      </p>

      <h2>Termination</h2>
      <p>
        You may stop using the Service and delete your account at any time. We may suspend or terminate access if you
        violate these Terms.
      </p>

      <h2>Changes</h2>
      <p>We may update these Terms from time to time. Continued use of the Service constitutes acceptance of the updated Terms.</p>

      <h2>Contact</h2>
      <p>
        Questions about these Terms? Email us at <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>
    </LegalShell>
  );
}
