import { CheckoutGradients } from '@/components/gradients/checkout-gradients';
import '../../styles/checkout.css';
import { CheckoutHeader } from '@/components/checkout/checkout-header';
import { Pricing } from '@/components/home/pricing/pricing';
import { createClient } from '@/utils/supabase/server';
import { getSubscriptions } from '@/utils/paddle/get-subscriptions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CircleCheck, AlertCircle } from 'lucide-react';

export default async function PricingPage({
  searchParams,
}: {
  searchParams: Promise<{ subscribed?: string; error?: string }>;
}) {
  const { subscribed, error } = await searchParams;
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();

  // Live Paddle lookup (same source of truth the dashboard uses), not the
  // Supabase mirror — so this reflects payment status immediately rather
  // than waiting on webhook delivery.
  const { data: subscriptions } = data.user ? await getSubscriptions() : { data: null };
  const alreadySubscribed = Boolean(subscriptions && subscriptions.length > 0);

  return (
    <div className={'w-full min-h-screen relative overflow-hidden'}>
      <CheckoutGradients />
      <div
        className={'mx-auto max-w-6xl relative px-[16px] md:px-[32px] py-[24px] flex flex-col gap-6 justify-between'}
      >
        <CheckoutHeader />

        {subscribed === 'true' && (
          <Alert className="border-green-600 bg-green-950/30">
            <CircleCheck className="h-4 w-4 text-green-500" />
            <AlertTitle>Payment complete</AlertTitle>
            <AlertDescription>
              LinkVerse Pro is active on your account and will sync to your app and extension automatically.
            </AlertDescription>
          </Alert>
        )}

        {error === 'checkout_error' && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Checkout failed</AlertTitle>
            <AlertDescription>
              We couldn&apos;t complete the payment. Please try again or contact support if the problem persists.
            </AlertDescription>
          </Alert>
        )}

        {alreadySubscribed ? (
          <div className={'rounded-lg border border-border bg-background/80 backdrop-blur-[24px] p-6 text-center'}>
            <div className={'text-2xl font-medium pb-2'}>You&apos;re already subscribed</div>
            <p className={'text-secondary pb-6'}>You have an active LinkVerse Pro subscription.</p>
          </div>
        ) : (
          <Pricing />
        )}
      </div>
    </div>
  );
}
