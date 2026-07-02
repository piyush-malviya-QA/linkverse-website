import type { Metadata } from 'next';
import { LegalShell } from '@/components/legal/legal-shell';
import { SUPPORT_EMAIL } from '@/constants/links';

export const metadata: Metadata = {
  title: 'Refund Policy — LinkVerse',
  description: 'How refunds and cancellations work for LinkVerse subscriptions.',
};

export default function RefundPage() {
  return (
    <LegalShell title={'Refund Policy'} updated={'July 2, 2026'}>
      <p>
        LinkVerse subscriptions are sold and processed by <strong>Paddle</strong>, our merchant of record. This
        policy explains how refunds and cancellations work.
      </p>

      <h2>Free plan</h2>
      <p>The LinkVerse Free plan is free to use and does not involve any charge or refund.</p>

      <h2>Subscription refunds</h2>
      <p>
        If you are not satisfied with a paid subscription, you may request a refund within{' '}
        <strong>14 days</strong> of your purchase. Approved refunds are issued to your original payment method by
        Paddle.
      </p>

      <h2>Cancellations</h2>
      <p>
        You can cancel your subscription at any time from your account dashboard. When you cancel, you keep access to
        paid features until the end of your current billing period, and you will not be charged again.
      </p>

      <h2>How to request a refund</h2>
      <ul>
        <li>
          Email us at <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> with the email address used at
          checkout, or
        </li>
        <li>Use the payment receipt from Paddle, which includes a link to manage your order and request support.</li>
      </ul>

      <h2>Exceptions</h2>
      <p>
        Refunds may be declined where there is evidence of abuse of this policy or of the Service. Any statutory
        consumer rights you have under applicable law are unaffected by this policy.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about refunds? Email us at <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>
    </LegalShell>
  );
}
