import Link from 'next/link';
import { User } from '@supabase/supabase-js';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

interface Props {
  user: User | null;
}

export default function Header({ user }: Props) {
  return (
    <nav>
      <div className="mx-auto max-w-7xl relative px-[32px] py-[18px] flex items-center justify-between">
        <div className="flex flex-1 items-center justify-start">
          <Link className="flex items-center" href={'/linkverse'}>
            <Image className="w-auto block" src="/logo.svg" width={150} height={28} alt="LinkVerse" />
          </Link>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <Link className="hover:text-foreground" href={'/linkverse#features'}>
            Features
          </Link>
          <Link className="hover:text-foreground" href={'/linkverse#how-it-works'}>
            How it works
          </Link>
          <Link className="hover:text-foreground" href={'/linkverse#security'}>
            Security
          </Link>
          <Link className="hover:text-foreground" href={'/linkverse#pricing'}>
            Pricing
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-end">
          <div className="flex space-x-4">
            {user?.id ? (
              <Button variant={'secondary'} asChild={true}>
                <Link href={'/linkverse/dashboard'}>Dashboard</Link>
              </Button>
            ) : (
              <Button asChild={true} variant={'secondary'}>
                <Link href={'/linkverse/login'}>Sign in</Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
