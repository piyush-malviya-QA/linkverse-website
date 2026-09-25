'use server';

import { redirect } from 'next/navigation';
import { createClient } from '@/utils/supabase/server';

export async function deleteAccount(): Promise<{ error: string }> {
  const supabase = await createClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) return { error: 'You are not signed in.' };

  // The edge function verifies the JWT itself, so the unverified cookie session is fine here.
  let resp: Response;
  try {
    resp = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/delete-account`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${session.access_token}` },
    });
  } catch (e) {
    console.log('Error deleting account', e);
    return { error: 'Something went wrong, please try again later' };
  }
  if (!resp.ok) {
    const body = (await resp.json().catch(() => null)) as { error?: string } | null;
    console.log('Error deleting account', resp.status, body?.error);
    return { error: 'Something went wrong, please try again later' };
  }

  await supabase.auth.signOut({ scope: 'local' });
  redirect('/linkverse/account-deleted');
}
