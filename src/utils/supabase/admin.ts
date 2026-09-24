import { createClient } from '@supabase/supabase-js';

// Service-role client with no cookie/session handling. Use this (not
// server-internal.ts) for writes from public forms: the cookie-aware client
// would forward a signed-in visitor's JWT and run the query as that user.
export function createAdminClient() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
