-- ============================================================================
-- 0001_init.sql — Kuhlman-White Oak initial schema
-- White Oak Pet Memorials: profiles, orders, pets, journey timeline.
-- Row Level Security is ON for every table. Webhooks/staff use the service role.
-- ============================================================================

create extension if not exists "pgcrypto";

-- ---------- enums ----------
do $$ begin
  create type journey_status as enum ('received', 'in_care', 'complete', 'ready');
exception when duplicate_object then null; end $$;

do $$ begin
  create type order_status as enum ('pending', 'paid', 'fulfilled', 'cancelled');
exception when duplicate_object then null; end $$;

-- ---------- profiles (portal users) ----------
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  email       text,
  full_name   text,
  created_at  timestamptz not null default now()
);

-- ---------- orders ----------
create table if not exists public.orders (
  id                    uuid primary key default gen_random_uuid(),
  created_at            timestamptz not null default now(),
  user_id               uuid references auth.users(id) on delete set null,
  email                 text not null,
  full_name             text,
  package_id            text not null,
  amount_cents          integer not null default 0,
  currency              text not null default 'usd',
  status                order_status not null default 'pending',
  stripe_session_id     text unique,
  stripe_payment_intent text
);

-- ---------- pets ----------
create table if not exists public.pets (
  id                  uuid primary key default gen_random_uuid(),
  created_at          timestamptz not null default now(),
  order_id            uuid references public.orders(id) on delete set null,
  owner_id            uuid references auth.users(id) on delete set null,
  name                text not null,
  species             text,
  breed               text,
  sex                 text,
  birth_date          date,
  passing_date        date,
  description         text,
  photo_path          text,
  obituary_slug       text unique,
  obituary_published  boolean not null default false,
  journey_status      journey_status not null default 'received'
);

-- ---------- journey events (timeline) ----------
create table if not exists public.journey_events (
  id          uuid primary key default gen_random_uuid(),
  pet_id      uuid not null references public.pets(id) on delete cascade,
  status      journey_status not null,
  note        text,
  created_at  timestamptz not null default now()
);

create index if not exists pets_owner_idx     on public.pets(owner_id);
create index if not exists orders_user_idx    on public.orders(user_id);
create index if not exists journey_pet_idx    on public.journey_events(pet_id);

-- ---------- auto-create a profile row on signup ----------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- Row Level Security ----------
alter table public.profiles       enable row level security;
alter table public.orders         enable row level security;
alter table public.pets           enable row level security;
alter table public.journey_events enable row level security;

-- profiles: a user sees and edits only their own
create policy "profiles_select_own" on public.profiles for select using (auth.uid() = id);
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id);

-- orders: a user reads their own orders
create policy "orders_select_own" on public.orders for select using (auth.uid() = user_id);

-- pets: owners read/update/insert their own; published obituaries are public
create policy "pets_select_own"       on public.pets for select using (auth.uid() = owner_id);
create policy "pets_select_published" on public.pets for select using (obituary_published = true);
create policy "pets_update_own"       on public.pets for update using (auth.uid() = owner_id);
create policy "pets_insert_own"       on public.pets for insert with check (auth.uid() = owner_id);

-- journey events: the pet's owner can read its timeline
create policy "journey_select_own" on public.journey_events for select using (
  exists (select 1 from public.pets p where p.id = pet_id and p.owner_id = auth.uid())
);

-- NOTE: Stripe webhooks and staff tools write with the service-role key, which
-- bypasses RLS. Do not add public insert/update policies for orders here.

-- ---------- storage: private pet photos ----------
insert into storage.buckets (id, name, public)
values ('pet-photos', 'pet-photos', false)
on conflict (id) do nothing;

create policy "pet_photos_owner_read" on storage.objects
  for select using (bucket_id = 'pet-photos' and owner = auth.uid());
create policy "pet_photos_owner_write" on storage.objects
  for insert with check (bucket_id = 'pet-photos' and owner = auth.uid());
