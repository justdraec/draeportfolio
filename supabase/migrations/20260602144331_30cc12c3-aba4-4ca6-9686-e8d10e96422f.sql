-- Role infrastructure
create type public.app_role as enum ('admin', 'user');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role app_role not null,
  unique (user_id, role)
);

grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;

alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = _user_id and role = _role
  )
$$;

create policy "Users can view their own roles"
on public.user_roles for select to authenticated
using (user_id = auth.uid());

-- Seed admin roles for existing owners
insert into public.user_roles (user_id, role) values
  ('148649f8-4454-462b-a1cc-16f85e9f4b83', 'admin'),
  ('3205f714-7754-4561-bea3-52f14ccfb22a', 'admin')
on conflict do nothing;

-- contact_messages: restrict to admins
drop policy if exists "Authenticated can read messages" on public.contact_messages;
drop policy if exists "Authenticated can update messages" on public.contact_messages;
drop policy if exists "Authenticated can delete messages" on public.contact_messages;

create policy "Admins can read messages"
on public.contact_messages for select to authenticated
using (public.has_role(auth.uid(), 'admin'));

create policy "Admins can update messages"
on public.contact_messages for update to authenticated
using (public.has_role(auth.uid(), 'admin'))
with check (public.has_role(auth.uid(), 'admin'));

create policy "Admins can delete messages"
on public.contact_messages for delete to authenticated
using (public.has_role(auth.uid(), 'admin'));

-- site_content: restrict writes to admins
drop policy if exists "Authenticated can insert site content" on public.site_content;
drop policy if exists "Authenticated can update site content" on public.site_content;
drop policy if exists "Authenticated can delete site content" on public.site_content;

create policy "Admins can insert site content"
on public.site_content for insert to authenticated
with check (public.has_role(auth.uid(), 'admin'));

create policy "Admins can update site content"
on public.site_content for update to authenticated
using (public.has_role(auth.uid(), 'admin'))
with check (public.has_role(auth.uid(), 'admin'));

create policy "Admins can delete site content"
on public.site_content for delete to authenticated
using (public.has_role(auth.uid(), 'admin'));