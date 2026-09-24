import { ReactNode } from 'react';
import Header from '@/components/home/header/header';
import { Footer } from '@/components/home/footer/footer';

interface Props {
  title: string;
  updated: string;
  children: ReactNode;
}

export function LegalShell({ title, updated, children }: Props) {
  return (
    <div>
      <Header />
      <article className={'mx-auto max-w-3xl px-[16px] md:px-[32px] mt-10'}>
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
