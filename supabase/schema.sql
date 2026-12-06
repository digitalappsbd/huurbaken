-- Huurbaken lead storage (Supabase / Postgres)
-- Run once in the Supabase SQL editor.

create table if not exists public.leads (
  id                 uuid primary key default gen_random_uuid(),
  reference          text not null unique,
  created_at         timestamptz not null default now(),
  locale             text not null check (locale in ('nl', 'en')),
  status             text not null default 'new' check (status in ('new', 'contacted', 'offer_sent', 'won', 'lost')),

  -- Property
  property_type      text not null,
  postcode           text not null,
  house_number       text not null,
  city               text not null,
  units              int  not null check (units between 1 and 500),

  -- Rental situation
  rental_status      text not null,
  rent_segment       text not null,
  monthly_rent       text,
  condition          text not null,

  -- Seller situation
  reason             text not null,
  timeline           text not null,
  asking_price       text,
  notes              text,

  -- Contact (personal data, GDPR)
  first_name         text not null,
  last_name          text not null,
  email              text not null,
  phone              text not null,
  contact_preference text not null,
  consent_at         timestamptz not null
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_status_idx on public.leads (status);

-- Lock the table down: no anon/authenticated access at all.
-- The website inserts server-side with the service role key, which bypasses RLS.
alter table public.leads enable row level security;
