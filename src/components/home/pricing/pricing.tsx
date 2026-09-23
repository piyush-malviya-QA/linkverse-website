'use client';

import Link from 'next/link';
import Image from 'next/image';
import { CircleCheck } from 'lucide-react';
import { useState } from 'react';
import { PricingTier } from '@/constants/pricing-tier';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FeaturedCardGradient } from '@/components/gradients/featured-card-gradient';
import { CHROME_STORE_URL } from '@/constants/links';
import { createPaddleCheckout } from '@/app/linkverse/(site)/pricing/actions';
import { cn } from '@/lib/utils';

export function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');

  const hasPaidTier = PricingTier.some((tier) => tier.monthlyPriceId || tier.yearlyPriceId);

  return (
    <div className="mx-auto max-w-4xl relative px-[32px]">
      {hasPaidTier && (
        <div className="flex justify-center mb-8">
          <Tabs value={billingPeriod} onValueChange={(value) => setBillingPeriod(value as 'monthly' | 'yearly')}>
            <TabsList>
              <TabsTrigger value="monthly">Monthly</TabsTrigger>
              <TabsTrigger value="yearly">Yearly</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {PricingTier.map((tier) => {
          const displayPrice = tier.featured
            ? billingPeriod === 'yearly'
              ? tier.yearlyPrice || tier.price
              : tier.monthlyPrice || tier.price
            : tier.price;
          const priceId = billingPeriod === 'yearly' ? tier.yearlyPriceId : tier.monthlyPriceId;

          return (
            <div
              key={tier.id}
              className={cn('rounded-2xl bg-background/70 backdrop-blur-[6px] overflow-hidden border border-border')}
            >
              <div className={cn('relative flex gap-5 flex-col p-8')}>
                {tier.featured && <FeaturedCardGradient />}
                <div className={'flex justify-between items-center'}>
                  <div className={'flex items-center gap-[10px]'}>
                    <Image src={tier.icon} height={40} width={40} alt={tier.name} />
                    <p className={'text-[20px] leading-[30px] font-semibold'}>{tier.name}</p>
                  </div>
                  {tier.featured && (
                    <div className={'flex items-center px-3 py-1 rounded-md border border-border text-[13px]'}>
                      Popular
                    </div>
                  )}
                </div>
                <div className={'flex flex-col'}>
                  <div className={'text-[52px] leading-[60px] tracking-[-1.2px] font-medium'}>{displayPrice}</div>
                  {!tier.featured && tier.priceSuffix && (
                    <div className={'font-medium text-[13px] text-muted-foreground'}>{tier.priceSuffix}</div>
                  )}
                </div>
                <Separator className={'bg-border'} />
                <div className={'text-[15px] leading-6 text-muted-foreground'}>{tier.description}</div>
                {tier.id === 'free' ? (
                  <Button className={'w-full'} variant={'secondary'} asChild={true}>
                    <Link href={CHROME_STORE_URL} target={'_blank'}>
                      Get started free
                    </Link>
                  </Button>
                ) : (
                  <form action={createPaddleCheckout} className={'w-full'}>
                    <input type="hidden" name="priceId" value={priceId} />
                    <input type="hidden" name="successUrl" value={'/linkverse/pricing?subscribed=true'} />
                    <Button type="submit" className={'w-full'} variant={'secondary'}>
                      Subscribe
                    </Button>
                  </form>
                )}
              </div>
              <ul className={'px-8 pb-8 flex flex-col gap-4'}>
                {tier.features.map((feature) => (
                  <li key={feature} className="flex gap-x-3">
                    <CircleCheck className={'h-6 w-6 text-[#A78BFA]'} />
                    <span className={'text-[15px]'}>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
