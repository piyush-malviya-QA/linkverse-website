import { redirect } from 'next/navigation';
import { createClient } from '@/utils/supabase/server';
import { LibraryClient } from '@/library/web/LibraryClient';

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) {
    redirect('/linkverse/login');
  }
  return <LibraryClient />;
}
