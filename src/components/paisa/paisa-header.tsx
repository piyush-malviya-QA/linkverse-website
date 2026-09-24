'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { PAISA_EARLY_ACCESS_URL } from '@/constants/links';
import { PAISA_NAV, PaisaLogo } from '@/components/paisa/paisa-nav';

export function PaisaHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav aria-label={'Paisa'}>
      <div className={'mx-auto max-w-7xl relative px-[16px] md:px-[32px] py-[18px] flex items-center justify-between'}>
        <div className={'flex flex-1 items-center justify-start'}>
          <Link href={'/paisa'} aria-label={'Paisa home'} onClick={() => setOpen(false)}>
            <PaisaLogo />
          </Link>
        </div>
        <div className={'hidden md:flex items-center gap-8 text-sm'}>
          {PAISA_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? 'page' : undefined}
              className={pathname === item.href ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className={'flex flex-1 items-center justify-end gap-3'}>
          <Link href={'/'} className={'hidden lg:inline text-sm text-muted-foreground hover:text-foreground'}>
            GeassForge
          </Link>
          <Link
            href={PAISA_EARLY_ACCESS_URL}
            className={
              'hidden sm:inline-flex h-10 items-center rounded-lg bg-secondary px-4 text-sm font-medium text-secondary-foreground hover:bg-secondary/90'
            }
          >
            Get early access
          </Link>
          <button
            type={'button'}
            className={'md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border'}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className={'h-5 w-5'} /> : <Menu className={'h-5 w-5'} />}
          </button>
        </div>
      </div>
      {open && (
        <div className={'md:hidden mx-4 mb-4 rounded-2xl border border-border bg-card p-2 flex flex-col'}>
          {PAISA_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              aria-current={pathname === item.href ? 'page' : undefined}
              className={`rounded-lg px-4 py-3 text-[15px] ${
                pathname === item.href ? 'bg-muted text-foreground' : 'text-muted-foreground'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={PAISA_EARLY_ACCESS_URL}
            className={'mt-1 rounded-lg bg-secondary px-4 py-3 text-[15px] font-medium text-secondary-foreground'}
          >
            Get early access
          </Link>
        </div>
      )}
    </nav>
  );
}
