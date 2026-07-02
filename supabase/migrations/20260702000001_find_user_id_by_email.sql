-- Service-role-only lookup used by the Paddle webhook to resolve a
-- customer's email to their Supabase auth user id (avoids paginating
-- auth.admin.listUsers()). Not exposed to anon/authenticated.
create or replace function public.find_user_id_by_email (p_email text)
returns uuid
language sql
security definer
set search_path = public, auth
as $$
  select id from auth.users where lower(email) = lower(p_email) limit 1;
$$;

revoke all on function public.find_user_id_by_email (text) from public;
revoke all on function public.find_user_id_by_email (text) from anon;
revoke all on function public.find_user_id_by_email (text) from authenticated;
grant execute on function public.find_user_id_by_email (text) to service_role;
