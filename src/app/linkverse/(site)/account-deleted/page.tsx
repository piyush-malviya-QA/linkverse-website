import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { LoginGradient } from '@/components/gradients/login-gradient';
import { LoginCardGradient } from '@/components/gradients/login-card-gradient';
import '@/styles/login.css';

export const metadata: Metadata = {
  title: 'Account deleted — LinkVerse',
  robots: { index: false },
};

export default function AccountDeletedPage() {
  return (
    <div>
      <LoginGradient />
      <div className={'flex flex-col'}>
        <div
          className={
            'mx-auto mt-[112px] bg-background/80 w-[343px] md:w-[488px] gap-5 flex-col rounded-lg login-card-border backdrop-blur-[6px]'
          }
        >
          <LoginCardGradient />
          <div className={'px-6 md:px-16 pb-10 py-8 gap-6 flex flex-col items-center justify-center'}>
            <Image src={'/assets/icons/logo/linkverse-icon.svg'} alt={'LinkVerse'} width={72} height={72} />
            <div className={'text-[24px] leading-[30px] font-medium text-center'}>Your account has been deleted</div>
            <p className={'text-sm text-muted-foreground text-center'}>
              Your LinkVerse account and the data stored on our servers have been deleted. Links saved only on your
              devices stay there until you remove the app or extension.
            </p>
            <Link href={'/linkverse'} className={'text-sm text-muted-foreground hover:text-foreground'}>
              Back to LinkVerse
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
