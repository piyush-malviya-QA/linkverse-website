export interface Tier {
  name: string;
  id: 'free' | 'pro';
  icon: string;
  price: string;
  priceSuffix: string;
  description: string;
  features: string[];
  featured: boolean;
  // Paddle price id for paid tiers. Empty for Free. When Pro launches, flip
  // `comingSoon` to false to turn the CTA into a live /checkout link.
  priceId: string;
  comingSoon: boolean;
  // Monthly/yearly display prices and the Paddle price IDs they link to.
  // During testing both price IDs can point to the same Paddle price.
  monthlyPrice: string;
  yearlyPrice: string;
  monthlyPriceId: string;
  yearlyPriceId: string;
}

// Existing LinkVerse Paddle catalog (sandbox):
//   product pro_01kweb676jjxxsxe9q75y5scyw
//   price   pri_01kwgyp7pvzgs5xhx1xw8hc1x9
export const PRO_PRICE_ID = 'pri_01kwgyp7pvzgs5xhx1xw8hc1x9';

export const PricingTier: Tier[] = [
  {
    name: 'Free',
    id: 'free',
    icon: '/assets/icons/price-tiers/free-icon.svg',
    price: '$0',
    priceSuffix: 'forever',
    description:
      'Everything you need to capture, organize and rediscover your links. Your links are stored only on your device — nothing is sent to our servers.',
    features: [
      'Unlimited saved links',
      'One-click save + mobile share sheet',
      'Rich auto previews',
      'Collections, tags & full-text search',
      'Dead-link monitoring',
      'Resurface reminders',
      'Import from Chrome, Firefox & Safari',
      'Stored on your device only — no sync',
    ],
    featured: false,
    priceId: '',
    comingSoon: false,
    monthlyPrice: '',
    yearlyPrice: '',
    monthlyPriceId: '',
    yearlyPriceId: '',
  },
  {
    name: 'Pro',
    id: 'pro',
    icon: '/assets/icons/price-tiers/pro-icon.svg',
    price: '$0',
    priceSuffix: 'forever',
    description:
      'Everything in Free, plus sync. Your links are stored on our servers so they can follow you to every device.',
    features: [
      'Everything in Free',
      'Real-time sync across the extension, app and web',
      'Web library in any browser',
      'Priority link enrichment',
      'Advanced automation & reminders',
      'Priority support',
    ],
    featured: true,
    priceId: PRO_PRICE_ID,
    comingSoon: false,
    monthlyPrice: '$0/month',
    yearlyPrice: '$0/year',
    monthlyPriceId: PRO_PRICE_ID,
    yearlyPriceId: PRO_PRICE_ID,
  },
];
