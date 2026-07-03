'use server';

import { redirect } from 'next/navigation';

interface PaddleCheckoutResponse {
  data: {
    id: string;
    url: string;
  };
}

export async function createPaddleCheckout(formData: FormData) {
  const priceId = formData.get('priceId') as string;
  const successUrl = formData.get('successUrl') as string;

  if (!priceId) {
    redirect('/pricing?error=checkout_error');
  }

  const paddleApiBase =
    process.env.NEXT_PUBLIC_PADDLE_ENV === 'production' ? 'https://api.paddle.com' : 'https://api.sandbox.paddle.com';

  const successUrlFull = successUrl.startsWith('http')
    ? successUrl
    : `${process.env.NEXT_PUBLIC_SITE_URL ?? 'https://geassforge.com'}${successUrl}`;

  let checkoutUrl: string;

  try {
    const response = await fetch(`${paddleApiBase}/checkouts`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.PADDLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        items: [{ price_id: priceId, quantity: 1 }],
        success_url: successUrlFull,
        redirect_mode: 'direct',
      }),
    });

    if (!response.ok) {
      console.error('Paddle checkout creation failed:', response.status, await response.text());
      redirect('/pricing?error=checkout_error');
    }

    const result = (await response.json()) as PaddleCheckoutResponse;
    checkoutUrl = result.data.url;
  } catch (e) {
    console.error('Error creating Paddle checkout:', e);
    redirect('/pricing?error=checkout_error');
  }

  redirect(checkoutUrl!);
}
