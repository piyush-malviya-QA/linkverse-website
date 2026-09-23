import { NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  const type = searchParams.get('type');
  // Signup confirmations land on /auth/confirmed and password resets on
  // /reset-password; this route handles any other Supabase-issued redirect
  // that asks for a server-side code exchange.
  const next = type === 'recovery' ? '/linkverse/reset-password' : (searchParams.get('next') ?? '/linkverse');

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  // return the user to an error page with instructions
  return NextResponse.redirect(`${origin}/linkverse/auth/auth-code-error`);
}
