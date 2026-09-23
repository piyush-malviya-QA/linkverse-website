'use server';

import { redirect } from 'next/navigation';
import { getPaddleInstance } from '@/utils/paddle/get-paddle-instance';

export async function createPaddleCheckout(formData: FormData) {
  const priceId = formData.get('priceId') as string;
  const successUrl = formData.get('successUrl') as string;

  if (!priceId) {
    redirect('/linkverse/pricing?error=checkout_error');
  }

  const successUrlFull = successUrl.startsWith('http')
    ? successUrl
    : `${process.env.NEXT_PUBLIC_SITE_URL ?? 'https://geassforge.com'}${successUrl}`;

  let checkoutUrl: string;

  try {
    const paddle = getPaddleInstance();
    const transaction = await paddle.transactions.create({
      items: [{ priceId, quantity: 1 }],
      checkout: { url: successUrlFull },
    });

    if (!transaction.checkout?.url) {
      console.error('Paddle transaction created but no checkout URL returned');
      redirect('/linkverse/pricing?error=checkout_error');
    }

    checkoutUrl = transaction.checkout.url;
  } catch (e) {
    console.error('Error creating Paddle checkout:', e);
    redirect('/linkverse/pricing?error=checkout_error');
  }

  redirect(checkoutUrl!);
}
