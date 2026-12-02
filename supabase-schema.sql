-- Jalankan sekali di Supabase Dashboard > SQL Editor.
create table if not exists public.neosantara_orders (
    id bigint generated always as identity primary key,
    order_data jsonb not null,
    created_at timestamptz not null default now()
);

alter table public.neosantara_orders enable row level security;

revoke all on public.neosantara_orders from anon, authenticated;
grant insert on public.neosantara_orders to anon;
grant select on public.neosantara_orders to authenticated;
grant usage, select on sequence public.neosantara_orders_id_seq to anon, authenticated;

drop policy if exists "Public can submit orders" on public.neosantara_orders;
create policy "Public can submit orders"
on public.neosantara_orders for insert to anon, authenticated
with check (jsonb_typeof(order_data) = 'object');

drop policy if exists "Signed in admins can read orders" on public.neosantara_orders;
create policy "Signed in admins can read orders"
on public.neosantara_orders for select to authenticated
using (auth.uid() is not null);
