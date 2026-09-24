'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { createClient } from '@/utils/supabase/client';
import { useUserInfo } from '@/hooks/useUserInfo';
import { LINKVERSE_NAV, LinkverseLogo } from '@/components/home/header/linkverse-nav';

interface Props {
  // Used on pages with a dark gradient backdrop (e.g. login), where the
  // default muted-foreground nav text is hard to read.
  light?: boolean;
}

// Same layout as the Paisa header: logo, centred page links, studio link and
// account button on the right, and a drop-down menu on small screens.
export default function Header({ light = false }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const supabase = createClient();
  const { user } = useUserInfo(supabase);

  const account = user?.id
    ? { href: '/linkverse/dashboard', label: 'Dashboard' }
    : { href: '/linkverse/login', label: 'Sign in' };

  const navLinkClass = (active: boolean) =>
    light ? (active ? 'text-white' : 'text-white/80 hover:text-white') : active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground';

  return (
    <nav aria-label={'LinkVerse'}>
      <div className={'mx-auto max-w-7xl relative px-[16px] md:px-[32px] py-[18px] flex items-center justify-between'}>
        <div className={'flex flex-1 items-center justify-start'}>
          <Link href={'/linkverse'} aria-label={'LinkVerse home'} onClick={() => setOpen(false)}>
            <LinkverseLogo />
          </Link>
        </div>
        <div className={'hidden md:flex items-center gap-8 text-sm'}>
          {LINKVERSE_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? 'page' : undefined}
              className={navLinkClass(pathname === item.href)}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className={'flex flex-1 items-center justify-end gap-3'}>
          <Link
            href={'/'}
            className={`hidden lg:inline text-sm ${light ? 'text-white/80 hover:text-white' : 'text-muted-foreground hover:text-foreground'}`}
          >
            GeassForge
          </Link>
          <Link
            href={account.href}
            className={
              'hidden sm:inline-flex h-10 items-center rounded-lg bg-secondary px-4 text-sm font-medium text-secondary-foreground hover:bg-secondary/90'
            }
          >
            {account.label}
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
          {LINKVERSE_NAV.map((item) => (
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
            href={account.href}
            onClick={() => setOpen(false)}
            className={'mt-1 rounded-lg bg-secondary px-4 py-3 text-[15px] font-medium text-secondary-foreground'}
          >
            {account.label}
          </Link>
        </div>
      )}
    </nav>
  );
}
