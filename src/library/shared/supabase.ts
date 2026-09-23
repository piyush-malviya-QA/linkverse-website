// Web-owned. The website's cookie-backed browser client: the library shares
// the session the user signed in with on /login, so there is no second login.
import { createClient } from '@/utils/supabase/client'

export const supabase = createClient()
