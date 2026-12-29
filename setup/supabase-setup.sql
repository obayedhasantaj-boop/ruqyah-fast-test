-- Ruqyah Connect — অ্যাডমিন প্যানেলের ডেটাবেস
-- Supabase → SQL Editor → New query → পুরোটা পেস্ট → Run
-- একাধিকবার চালালেও সমস্যা নেই

-- ১) কারা অ্যাডমিন
create table if not exists public.admins (
  email text primary key,
  added_at timestamptz not null default now()
);
insert into public.admins (email) values ('masnoonpoint@gmail.com')
  on conflict (email) do nothing;
alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean
language sql stable security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admins
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

drop policy if exists "admins: admin can read" on public.admins;
create policy "admins: admin can read" on public.admins
  for select to authenticated using (public.is_admin());

-- ২) সাইটের সেটিংস (একটাই সারি)
create table if not exists public.site_settings (
  id int primary key default 1 check (id = 1),
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by text
);
insert into public.site_settings (id) values (1) on conflict (id) do nothing;
alter table public.site_settings enable row level security;

drop policy if exists "settings: everyone can read" on public.site_settings;
create policy "settings: everyone can read" on public.site_settings
  for select to anon, authenticated using (true);

drop policy if exists "settings: admin can update" on public.site_settings;
create policy "settings: admin can update" on public.site_settings
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

revoke insert, delete on public.site_settings from anon, authenticated;
grant select on public.site_settings to anon, authenticated;
grant update on public.site_settings to authenticated;

-- ৩) ছবি রাখার জায়গা (লোগো, ব্যানার) — সবাই দেখতে পারবে, শুধু অ্যাডমিন আপলোড করবে
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 2097152, array['image/png','image/jpeg','image/webp','image/svg+xml'])
on conflict (id) do update set public = true, file_size_limit = 2097152,
  allowed_mime_types = array['image/png','image/jpeg','image/webp','image/svg+xml'];

drop policy if exists "media: admin insert" on storage.objects;
create policy "media: admin insert" on storage.objects
  for insert to authenticated with check (bucket_id = 'media' and public.is_admin());
drop policy if exists "media: admin update" on storage.objects;
create policy "media: admin update" on storage.objects
  for update to authenticated using (bucket_id = 'media' and public.is_admin());
drop policy if exists "media: admin delete" on storage.objects;
create policy "media: admin delete" on storage.objects
  for delete to authenticated using (bucket_id = 'media' and public.is_admin());

-- শেষে "Success. No rows returned" দেখালে কাজ হয়ে গেছে
