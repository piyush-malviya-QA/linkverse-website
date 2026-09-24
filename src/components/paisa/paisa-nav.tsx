import Image from 'next/image';

// Shared by the client-side header and the server-rendered footer, so it lives
// outside the 'use client' module: a plain value exported from one arrives in a
// server component as a client reference, not as the array.
export const PAISA_NAV = [
  { href: '/paisa', label: 'Overview' },
  { href: '/paisa/features', label: 'Features' },
  { href: '/paisa/how-it-works', label: 'How it works' },
  { href: '/paisa/security', label: 'Security' },
  { href: '/paisa/download', label: 'Download' },
];

export function PaisaLogo() {
  return (
    <span className={'flex items-center gap-2.5'}>
      <Image src={'/paisa-icon.svg'} alt={''} width={30} height={30} className={'rounded-[8px]'} />
      <span className={'paisa-font-display text-[20px] font-semibold tracking-[-0.5px]'}>Paisa</span>
    </span>
  );
}
