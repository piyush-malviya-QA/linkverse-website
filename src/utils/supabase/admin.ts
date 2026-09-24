import { createClient } from '@supabase/supabase-js';

// Service-role client with no cookie/session handling. Use this (not
// server-internal.ts) for writes from public forms: the cookie-aware client
// would forward a signed-in visitor's JWT and run the query as that user.
export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    throw new Error(
      `createAdminClient: missing ${[!url && 'NEXT_PUBLIC_SUPABASE_URL', !key && 'SUPABASE_SERVICE_ROLE_KEY']
        .filter(Boolean)
        .join(' and ')}`,
    );
  }
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
