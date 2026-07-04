-- Run this in Supabase Dashboard → SQL Editor

-- Contact form messages
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  fullname text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;

create policy "Service role full access on contact_messages"
  on public.contact_messages
  for all
  to service_role
  using (true)
  with check (true);
