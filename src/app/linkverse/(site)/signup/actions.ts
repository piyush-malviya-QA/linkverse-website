'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

import { createClient } from '@/utils/supabase/server';

interface FormData {
  email: string;
  password: string;
}

// Shared confirmation landing page: the mobile app and the extension point
// their signup emails here too.
const EMAIL_REDIRECT_TO = `${process.env.NEXT_PUBLIC_SITE_URL ?? 'https://geassforge.com'}/linkverse/auth/confirmed`;

export async function signup(data: FormData) {
  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    ...data,
    options: { emailRedirectTo: EMAIL_REDIRECT_TO },
  });

  if (error) {
    return { error: true };
  }

  revalidatePath('/linkverse', 'layout');
  redirect('/linkverse');
}
