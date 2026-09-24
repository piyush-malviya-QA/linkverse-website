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
      'One-click save from the extension or the app share sheet',
      'Rich auto previews',
      'Collections, tags & full-text search',
      'No account needed — but account creation is encouraged',
      'Links stored on your device only — never on our servers, no sync between devices',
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
    price: '$7',
    priceSuffix: 'per month',
    description:
      'Everything in Free, plus sync. Your links are stored on our servers so they can follow you to every device.',
    features: [
      'Everything in Free',
      'Real-time sync between the extension, Android app, and web',
      'Web library in any browser',
      'Dead-link monitoring',
      'Resurface reminders',
      'Import from Chrome, Firefox & Safari',
      'Links stored on our servers, private to your account',
      'See and sign out your devices from anywhere',
      'Requires an account',
    ],
    featured: true,
    priceId: PRO_PRICE_ID,
    comingSoon: false,
    monthlyPrice: '$7/month',
    yearlyPrice: '$70/year',
    monthlyPriceId: PRO_PRICE_ID,
    yearlyPriceId: PRO_PRICE_ID,
  },
];
