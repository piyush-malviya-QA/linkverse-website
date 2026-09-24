import Image from 'next/image';

// Shared by the client-side header and the server-rendered footer, so it lives
// outside the 'use client' module: a plain value exported from one arrives in a
// server component as a client reference, not as the array.
export const LINKVERSE_NAV = [
  { href: '/linkverse', label: 'Overview' },
  { href: '/linkverse/features', label: 'Features' },
  { href: '/linkverse/how-it-works', label: 'How it works' },
  { href: '/linkverse/security', label: 'Security' },
  { href: '/linkverse#pricing', label: 'Pricing' },
];

export function LinkverseLogo() {
  return <Image className={'w-auto block'} src={'/logo.svg'} width={150} height={28} alt={'LinkVerse'} />;
}
