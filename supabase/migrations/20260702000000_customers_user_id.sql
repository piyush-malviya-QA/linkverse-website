-- Link Paddle customers to the Supabase auth user they belong to, so
-- mobile/extension (which only ever hold a Supabase JWT, not Paddle API
-- access) can look up their own subscription status directly, and so RLS can
-- be scoped per-user instead of "any authenticated user can read everything".

alter table public.customers
  add column user_id uuid references auth.users (id);

create index if not exists customers_user_id_idx on public.customers (user_id);

drop policy if exists "Enable read access for authenticated users to customers" on public.customers;
create policy "Users can read their own customer row" on public.customers as permissive for select to authenticated using (user_id = auth.uid ());

drop policy if exists "Enable read access for authenticated users to subscriptions" on public.subscriptions;
create policy "Users can read their own subscriptions" on public.subscriptions as permissive for select to authenticated using (
  customer_id in (
    select customer_id
    from public.customers
    where user_id = auth.uid ()
  )
);

-- Single RPC for app/extension to fetch "am I Pro" without needing direct
-- table access beyond what RLS already scopes to auth.uid().
create or replace function public.get_my_subscription ()
returns table (
  subscription_id text,
  subscription_status text,
  price_id text,
  product_id text,
  scheduled_change text
)
language sql
security definer
set search_path = public
as $$
  select s.subscription_id, s.subscription_status, s.price_id, s.product_id, s.scheduled_change
  from public.subscriptions s
  join public.customers c on c.customer_id = s.customer_id
  where c.user_id = auth.uid()
  order by s.updated_at desc
  limit 1;
$$;

grant execute on function public.get_my_subscription () to authenticated;
