import { NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';

// Lands here from app/extension's "Get Pro" button, carrying a one-time
// token_hash minted by the create-handoff Edge Function (see
// Linkverse/supabase/functions/create-handoff). Exchanging it via verifyOtp
// establishes a real session (sets cookies), so the browser tab opens on
// `next` already signed in as the same account — no login prompt.
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const tokenHash = searchParams.get('token_hash');
  const next = searchParams.get('next') ?? '/linkverse/pricing';

  if (tokenHash) {
    const supabase = await createClient();
    const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type: 'magiclink' });
    if (!error) {
      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  return NextResponse.redirect(`${origin}/linkverse/auth/auth-code-error`);
}
