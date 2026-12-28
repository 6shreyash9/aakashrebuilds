-- Server-side access only. Do not add this schema to PostgREST.
create schema if not exists press;
revoke all on schema press from public;
create table if not exists press.orders (
 id uuid primary key default gen_random_uuid(),
 created_at timestamptz not null default now(),
 buyer jsonb not null, amount integer not null check(amount>0),
 gateway text unique, dispatched_at timestamptz
);
create table if not exists press.copies (
 n smallint primary key check(n between 1 and 100),
 owner_id uuid unique references press.orders,
 expires timestamptz, check(owner_id is not null or expires is null)
);
insert into press.copies(n) select generate_series(1,100) on conflict do nothing;
create table if not exists press.captures (
 payment text primary key,
 order_id uuid not null references press.orders,
 action text not null check(action in ('email','refund')),
 created_at timestamptz not null default now(),
 lease timestamptz, delivered_at timestamptz, provider_id text
);
create unique index if not exists one_fulfilment on press.captures(order_id) where action='email';
create table if not exists press.waitlist(email text primary key,created_at timestamptz not null default now());
create table if not exists press.limits(k text primary key, hits int, until_at timestamptz);
revoke all on all tables in schema press from public;
