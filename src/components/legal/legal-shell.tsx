import Link from 'next/link';
import Image from 'next/image';
import { ReactNode } from 'react';
import { Footer } from '@/components/home/footer/footer';

interface Props {
  title: string;
  updated: string;
  children: ReactNode;
}

export function LegalShell({ title, updated, children }: Props) {
  return (
    <div>
      <nav className={'mx-auto max-w-7xl px-[32px] py-[18px]'}>
        <Link className={'flex items-center w-fit'} href={'/'}>
          <Image src={'/logo.svg'} width={150} height={28} alt={'LinkVerse'} />
        </Link>
      </nav>
      <article className={'mx-auto max-w-3xl px-[32px] mt-10'}>
        <h1 className={'text-[36px] leading-[42px] tracking-[-0.8px] font-semibold'}>{title}</h1>
        <p className={'mt-3 text-sm text-muted-foreground'}>Last updated: {updated}</p>
        <div className={'legal-prose mt-10 flex flex-col gap-6 text-[15px] leading-7 text-muted-foreground'}>
          {children}
        </div>
      </article>
      <Footer />
    </div>
  );
}
