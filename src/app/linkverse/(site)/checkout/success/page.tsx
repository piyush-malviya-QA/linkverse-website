import { SuccessPageGradients } from '@/components/gradients/success-page-gradients';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import '@/styles/checkout.css';
import { createClient } from '@/utils/supabase/server';
import { APP_SCHEME } from '@/constants/links';

export default async function SuccessPage() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();

  return (
    <main>
      <div className={'relative h-screen overflow-hidden'}>
        <SuccessPageGradients />
        <div className={'absolute inset-0 px-6 flex items-center justify-center'}>
          <div className={'flex flex-col items-center text-white text-center max-w-xl'}>
            <Image
              className={'pb-10'}
              src={'/assets/icons/logo/linkverse-icon.svg'}
              alt={'LinkVerse'}
              height={88}
              width={88}
            />
            <h1 className={'text-4xl md:text-[72px] leading-9 md:leading-[72px] font-medium pb-6'}>Thank you!</h1>
            <p className={'text-lg text-white/80 pb-4'}>
              Your payment is complete. LinkVerse Pro activates on your account as soon as we confirm the payment —
              usually within a few moments.
            </p>
            <p className={'text-sm text-white/60 pb-12'}>You can head back to LinkVerse on any of your devices.</p>
            <div className={'flex flex-col sm:flex-row gap-4'}>
              <Button variant={'secondary'} asChild={true}>
                <a href={`${APP_SCHEME}checkout-complete`}>Return to LinkVerse app</a>
              </Button>
              <Button variant={'outline'} className={'border-border'} asChild={true}>
                {data.user ? (
                  <Link href={'/linkverse/dashboard'}>Go to dashboard</Link>
                ) : (
                  <Link href={'/linkverse'}>Go to home</Link>
                )}
              </Button>
            </div>
          </div>
        </div>
        <div className={'absolute bottom-0 w-full text-center pb-6 text-sm text-white/50'}>
          Payments securely processed by Paddle, our merchant of record.
        </div>
      </div>
    </main>
  );
}
