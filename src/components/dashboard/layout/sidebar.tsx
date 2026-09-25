'use client';

import { Album, ArrowLeft, CreditCard, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const sidebarItems = [
  {
    title: 'Subscriptions',
    icon: <Album className="h-6 w-6" />,
    href: '/linkverse/dashboard/subscriptions',
  },
  {
    title: 'Payments',
    icon: <CreditCard className="h-6 w-6" />,
    href: '/linkverse/dashboard/payments',
  },
  {
    title: 'Delete account',
    icon: <Trash2 className="h-6 w-6" />,
    href: '/linkverse/dashboard/delete-account',
  },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <nav className="flex flex-col grow justify-between items-start px-2 text-sm font-medium lg:px-4">
      <div className={'w-full'}>
        {/* The library is a separate root layout, so this is a full page load. */}
        <a
          href="/linkverse/dashboard"
          className="flex items-center text-base gap-3 px-4 py-3 rounded-xxs dashboard-sidebar-items"
        >
          <ArrowLeft className="h-6 w-6" />
          Library
        </a>
        {sidebarItems.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            className={cn('flex items-center text-base gap-3 px-4 py-3 rounded-xxs dashboard-sidebar-items', {
              'dashboard-sidebar-items-active': pathname.includes(item.href),
            })}
          >
            {item.icon}
            {item.title}
          </Link>
        ))}
      </div>
    </nav>
  );
}
