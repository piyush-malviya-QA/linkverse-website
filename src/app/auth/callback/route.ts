import { NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  const type = searchParams.get('type');
  // Signup confirmation now redirects to the shared Edge Function
  // (auth-callback) that mobile/extension already use, so the only traffic
  // expected here is password-recovery links from resetPasswordForEmail().
  // The "next" fallback is kept for any other Supabase-issued redirect.
  const next = type === 'recovery' ? '/reset-password' : (searchParams.get('next') ?? '/');

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  // return the user to an error page with instructions
  return NextResponse.redirect(`${origin}/auth/auth-code-error`);
}
