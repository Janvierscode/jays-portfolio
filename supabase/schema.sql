create extension if not exists "pgcrypto";

create table if not exists public.admin_users (
  email text primary key,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

drop policy if exists "admin users self read" on public.admin_users;
create policy "admin users self read"
on public.admin_users for select
to authenticated
using (email = auth.jwt() ->> 'email');

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'admin'
    or exists (
      select 1
      from public.admin_users
      where email = auth.jwt() ->> 'email'
    );
$$;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function public.create_cms_table(table_name text)
returns void
language plpgsql
as $$
begin
  execute format('
    create table if not exists public.%I (
      id uuid primary key default gen_random_uuid(),
      slug text unique,
      title text,
      data jsonb not null default ''{}''::jsonb,
      published boolean not null default true,
      sort_order integer not null default 0,
      created_at timestamptz not null default now(),
      updated_at timestamptz not null default now()
    )', table_name);

  execute format('drop trigger if exists set_%I_updated_at on public.%I', table_name, table_name);
  execute format('
    create trigger set_%I_updated_at
    before update on public.%I
    for each row execute function public.set_updated_at()', table_name, table_name);

  execute format('alter table public.%I enable row level security', table_name);

  execute format('drop policy if exists "%I public read published" on public.%I', table_name, table_name);
  execute format('
    create policy "%I public read published"
    on public.%I for select
    using (published = true)', table_name, table_name);

  execute format('drop policy if exists "%I admin all" on public.%I', table_name, table_name);
  execute format('
    create policy "%I admin all"
    on public.%I for all
    to authenticated
    using (public.is_admin())
    with check (public.is_admin())', table_name, table_name);
end;
$$;

select public.create_cms_table('projects');
select public.create_cms_table('experiences');
select public.create_cms_table('skills');
select public.create_cms_table('certifications');
select public.create_cms_table('testimonials');
select public.create_cms_table('blog_posts');
select public.create_cms_table('social_links');
select public.create_cms_table('resume_assets');
select public.create_cms_table('achievements');
select public.create_cms_table('timeline_events');
select public.create_cms_table('contact_profiles');
select public.create_cms_table('chatbot_knowledge');
select public.create_cms_table('project_tasks');

create table if not exists public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  type text not null,
  path text not null,
  label text,
  referrer text,
  user_agent text,
  created_at timestamptz not null default now()
);

alter table public.analytics_events enable row level security;

drop policy if exists "analytics admin read" on public.analytics_events;
create policy "analytics admin read"
on public.analytics_events for select
to authenticated
using (public.is_admin());

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  budget text,
  message text not null,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;

drop policy if exists "contact admin all" on public.contact_messages;
create policy "contact admin all"
on public.contact_messages for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

insert into storage.buckets (id, name, public)
values
  ('portfolio-media', 'portfolio-media', true),
  ('resume', 'resume', true),
  ('certificates', 'certificates', true)
on conflict (id) do nothing;

drop policy if exists "public read portfolio storage" on storage.objects;
create policy "public read portfolio storage"
on storage.objects for select
using (bucket_id in ('portfolio-media', 'resume', 'certificates'));

drop policy if exists "admin manage portfolio storage" on storage.objects;
create policy "admin manage portfolio storage"
on storage.objects for all
to authenticated
using (bucket_id in ('portfolio-media', 'resume', 'certificates') and public.is_admin())
with check (bucket_id in ('portfolio-media', 'resume', 'certificates') and public.is_admin());

drop function if exists public.create_cms_table(text);
