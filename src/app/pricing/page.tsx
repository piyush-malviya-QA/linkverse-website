import { CheckoutGradients } from '@/components/gradients/checkout-gradients';
import '../../styles/checkout.css';
import { CheckoutHeader } from '@/components/checkout/checkout-header';
import { CheckoutContents } from '@/components/checkout/checkout-contents';
import { createClient } from '@/utils/supabase/server';
import { getSubscriptions } from '@/utils/paddle/get-subscriptions';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const PRO_PRICE_ID = process.env.NEXT_PUBLIC_PADDLE_PRO_PRICE_ID ?? '';

export default async function PricingPage({
  searchParams,
}: {
  searchParams: Promise<{ subscribed?: string }>;
}) {
  const { subscribed } = await searchParams;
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

        {subscribed === 'true' ? (
          <div className={'rounded-lg border border-border bg-background/80 backdrop-blur-[24px] p-6 text-center'}>
            <div className={'text-2xl font-medium pb-2'}>You are subscribed 🎉</div>
            <p className={'text-secondary pb-6'}>
              LinkVerse Pro is active on your account and will sync to your app and extension automatically.
            </p>
            <Button asChild={true} variant={'secondary'}>
              <Link href={'/dashboard/subscriptions'}>Manage subscription</Link>
            </Button>
          </div>
        ) : alreadySubscribed ? (
          <div className={'rounded-lg border border-border bg-background/80 backdrop-blur-[24px] p-6 text-center'}>
            <div className={'text-2xl font-medium pb-2'}>You&apos;re already subscribed</div>
            <p className={'text-secondary pb-6'}>You have an active LinkVerse Pro subscription.</p>
            <Button asChild={true} variant={'secondary'}>
              <Link href={'/dashboard/subscriptions'}>Manage subscription</Link>
            </Button>
          </div>
        ) : (
          <CheckoutContents userEmail={data.user?.email} priceId={PRO_PRICE_ID} successUrl={'/pricing?subscribed=true'} />
        )}
      </div>
    </div>
  );
}
