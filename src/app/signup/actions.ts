'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

import { createClient } from '@/utils/supabase/server';

interface FormData {
  email: string;
  password: string;
}

// Same confirmation landing page mobile/extension already use, so signup
// confirmation looks and behaves identically across all three surfaces.
const EMAIL_REDIRECT_TO = 'https://wiydzctrxqkwasmbouzt.supabase.co/functions/v1/auth-callback';

export async function signup(data: FormData) {
  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    ...data,
    options: { emailRedirectTo: EMAIL_REDIRECT_TO },
  });

  if (error) {
    return { error: true };
  }

  revalidatePath('/', 'layout');
  redirect('/');
}
