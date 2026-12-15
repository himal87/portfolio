-- Private contact-form submissions. No public or authenticated client access.
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  ip_hash text not null,
  email_status text not null default 'pending'
    check (email_status in ('pending', 'sent', 'failed')),
  email_error text,
  created_at timestamptz not null default now()
);

create index if not exists contact_messages_ip_created_at_idx
  on public.contact_messages (ip_hash, created_at desc);

alter table public.contact_messages enable row level security;
revoke all on table public.contact_messages from public, anon, authenticated;
grant all on table public.contact_messages to service_role;
