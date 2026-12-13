-- 505 Canada: schema, RLS, triggers, storage.

-- ---------------------------------------------------------------- tables

create table public.fleets (
  id bigint generated always as identity primary key,
  slug text not null unique,
  name text not null,
  region text,
  description text,
  captain_name text,
  contact_email text
);

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  home_fleet_id bigint references public.fleets (id) on delete set null,
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);
create index profiles_home_fleet_idx on public.profiles (home_fleet_id);

create table public.profile_private (
  id uuid primary key references public.profiles (id) on delete cascade,
  birth_date date,
  phone text
);

create table public.membership_tiers (
  code text primary key,
  name text not null,
  description text,
  price_cents int not null check (price_cents >= 0),
  sort int not null default 0,
  stripe_payment_link text
);

create table public.memberships (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  tier text not null references public.membership_tiers (code),
  season int not null,
  paid_until date not null,
  amount_cents int,
  source text not null default 'manual' check (source in ('stripe', 'manual')),
  stripe_session_id text unique,
  created_at timestamptz not null default now()
);
create index memberships_user_idx on public.memberships (user_id, paid_until);

create table public.boats (
  id bigint generated always as identity primary key,
  sail_number text not null unique
    check (sail_number ~ '^[A-Z0-9]+$'),
  name text,
  builder text,
  year_built int,
  hull_colour text,
  notes text,
  created_by uuid default auth.uid() references public.profiles (id) on delete set null,
  created_at timestamptz not null default now()
);
create index boats_sail_number_prefix_idx on public.boats (sail_number text_pattern_ops);

create table public.boat_owners (
  boat_id bigint not null references public.boats (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (boat_id, user_id)
);
create index boat_owners_user_idx on public.boat_owners (user_id);

create table public.certificates (
  id bigint generated always as identity primary key,
  boat_id bigint not null references public.boats (id) on delete cascade,
  file_path text not null,
  issued_on date,
  measurer text,
  uploaded_by uuid default auth.uid() references public.profiles (id) on delete set null,
  created_at timestamptz not null default now()
);
create index certificates_boat_idx on public.certificates (boat_id, issued_on desc, created_at desc);

create table public.classifieds (
  id bigint generated always as identity primary key,
  boat_id bigint not null references public.boats (id) on delete cascade,
  seller_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  title text not null,
  price_cents int check (price_cents >= 0),
  location text,
  description text,
  contact_email text,
  contact_phone text,
  status text not null default 'active' check (status in ('active', 'sold', 'withdrawn')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index classifieds_boat_idx on public.classifieds (boat_id);
create index classifieds_seller_idx on public.classifieds (seller_id);
create index classifieds_status_idx on public.classifieds (status, created_at desc);

create table public.boat_photos (
  id bigint generated always as identity primary key,
  boat_id bigint not null references public.boats (id) on delete cascade,
  classified_id bigint references public.classifieds (id) on delete set null,
  file_path text not null,
  caption text,
  uploaded_by uuid default auth.uid() references public.profiles (id) on delete set null,
  created_at timestamptz not null default now()
);
create index boat_photos_boat_idx on public.boat_photos (boat_id);
create index boat_photos_classified_idx on public.boat_photos (classified_id);

create table public.posts (
  id bigint generated always as identity primary key,
  slug text not null unique,
  title text not null,
  excerpt text,
  body_md text not null default '',
  cover_path text,
  author_id uuid references public.profiles (id) on delete set null,
  author_name text,
  published_at timestamptz not null default now(),
  source_url text,
  created_at timestamptz not null default now()
);
create index posts_published_idx on public.posts (published_at desc);

create table public.events (
  id bigint generated always as identity primary key,
  title text not null,
  starts_on date,
  ends_on date,
  date_label text,
  venue text,
  area text,
  region text not null default 'ca' check (region in ('ca', 'na', 'world')),
  fleet_id bigint references public.fleets (id) on delete set null,
  tentative boolean not null default false,
  note text,
  url text
);
create index events_starts_idx on public.events (starts_on);
create index events_fleet_idx on public.events (fleet_id);

-- ------------------------------------------------------ helper functions

create function public.is_admin()
returns boolean
language sql stable security definer
set search_path = public
as $$
  select coalesce(
    (select p.is_admin from public.profiles p where p.id = auth.uid()),
    false
  );
$$;

create function public.is_member(uid uuid default auth.uid())
returns boolean
language sql stable security definer
set search_path = public
as $$
  select exists (
    select 1 from public.memberships m
    where m.user_id = uid and m.paid_until >= current_date
  );
$$;

create function public.owns_boat(boat_id bigint)
returns boolean
language sql stable security definer
set search_path = public
as $$
  select exists (
    select 1 from public.boat_owners o
    where o.boat_id = owns_boat.boat_id and o.user_id = auth.uid()
  );
$$;

-- Storage helper: first folder of an object key must be a boat id the caller owns.
create function public.owns_boat_path(path text)
returns boolean
language sql stable security definer
set search_path = public
as $$
  select case
    when (storage.foldername(path))[1] ~ '^[0-9]{1,18}$'
      then public.owns_boat(((storage.foldername(path))[1])::bigint)
    else false
  end;
$$;

create function public.fleet_members(fleet_id bigint)
returns table (full_name text, boats text[], is_member boolean)
language sql stable security definer
set search_path = public
as $$
  select
    p.full_name,
    coalesce(
      (select array_agg(b.sail_number order by b.sail_number)
         from public.boat_owners o
         join public.boats b on b.id = o.boat_id
        where o.user_id = p.id),
      '{}'::text[]
    ),
    public.is_member(p.id)
  from public.profiles p
  where p.home_fleet_id = fleet_members.fleet_id
    and (public.is_member() or public.is_admin())
  order by p.full_name;
$$;

-- --------------------------------------------------------------- triggers

create function public.handle_new_user()
returns trigger
language plpgsql security definer
set search_path = public
as $$
declare
  bd date;
begin
  begin
    bd := (new.raw_user_meta_data ->> 'birth_date')::date;
  exception when others then
    bd := null;
  end;

  insert into public.profiles (id, full_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name')
  );
  insert into public.profile_private (id, birth_date) values (new.id, bd);
  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

create function public.boats_normalise()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.sail_number := upper(regexp_replace(new.sail_number, '[\s-]+', '', 'g'));
  return new;
end;
$$;

create trigger boats_normalise
before insert or update of sail_number on public.boats
for each row execute function public.boats_normalise();

create function public.boats_add_creator_as_owner()
returns trigger
language plpgsql security definer
set search_path = public
as $$
begin
  if new.created_by is not null then
    insert into public.boat_owners (boat_id, user_id)
    values (new.id, new.created_by)
    on conflict do nothing;
  end if;
  return new;
end;
$$;

create trigger boats_add_creator_as_owner
after insert on public.boats
for each row execute function public.boats_add_creator_as_owner();

-- Requests with no JWT user (dashboard, service role) may change is_admin.
create function public.profiles_guard_is_admin()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if new.is_admin is distinct from old.is_admin
     and auth.uid() is not null
     and not public.is_admin() then
    new.is_admin := old.is_admin;
  end if;
  return new;
end;
$$;

create trigger profiles_guard_is_admin
before update on public.profiles
for each row execute function public.profiles_guard_is_admin();

create function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger classifieds_touch_updated_at
before update on public.classifieds
for each row execute function public.touch_updated_at();

-- -------------------------------------------------------------------- RLS

alter table public.fleets enable row level security;
alter table public.profiles enable row level security;
alter table public.profile_private enable row level security;
alter table public.membership_tiers enable row level security;
alter table public.memberships enable row level security;
alter table public.boats enable row level security;
alter table public.boat_owners enable row level security;
alter table public.certificates enable row level security;
alter table public.boat_photos enable row level security;
alter table public.classifieds enable row level security;
alter table public.posts enable row level security;
alter table public.events enable row level security;

-- fleets, membership_tiers, events: public read, admin write
create policy fleets_read on public.fleets for select using (true);
create policy fleets_admin on public.fleets for all
  using (public.is_admin()) with check (public.is_admin());

create policy tiers_read on public.membership_tiers for select using (true);
create policy tiers_admin on public.membership_tiers for all
  using (public.is_admin()) with check (public.is_admin());

create policy events_read on public.events for select using (true);
create policy events_admin on public.events for all
  using (public.is_admin()) with check (public.is_admin());

-- profiles
create policy profiles_read on public.profiles for select using (true);
create policy profiles_update on public.profiles for update
  using (id = auth.uid() or public.is_admin())
  with check (id = auth.uid() or public.is_admin());

-- profile_private
create policy profile_private_read on public.profile_private for select
  using (id = auth.uid() or public.is_admin());
create policy profile_private_insert on public.profile_private for insert
  with check (id = auth.uid() or public.is_admin());
create policy profile_private_update on public.profile_private for update
  using (id = auth.uid() or public.is_admin())
  with check (id = auth.uid() or public.is_admin());
create policy profile_private_delete on public.profile_private for delete
  using (id = auth.uid() or public.is_admin());

-- memberships: service role bypasses RLS
create policy memberships_read on public.memberships for select
  using (user_id = auth.uid() or public.is_admin());
create policy memberships_admin on public.memberships for all
  using (public.is_admin()) with check (public.is_admin());

-- boats
create policy boats_read on public.boats for select using (true);
create policy boats_insert on public.boats for insert to authenticated
  with check (created_by = auth.uid());
create policy boats_update on public.boats for update
  using (public.owns_boat(id) or public.is_admin())
  with check (public.owns_boat(id) or public.is_admin());
create policy boats_delete on public.boats for delete using (public.is_admin());

-- boat_owners
create policy boat_owners_read on public.boat_owners for select using (true);
create policy boat_owners_insert on public.boat_owners for insert to authenticated
  with check (user_id = auth.uid());
create policy boat_owners_delete on public.boat_owners for delete
  using (user_id = auth.uid() or public.is_admin());

-- certificates
create policy certificates_read on public.certificates for select using (true);
create policy certificates_insert on public.certificates for insert to authenticated
  with check (public.owns_boat(boat_id) and uploaded_by = auth.uid());
create policy certificates_delete on public.certificates for delete
  using (uploaded_by = auth.uid() or public.is_admin());

-- boat_photos
create policy boat_photos_read on public.boat_photos for select using (true);
create policy boat_photos_insert on public.boat_photos for insert to authenticated
  with check (public.owns_boat(boat_id) and uploaded_by = auth.uid());
create policy boat_photos_delete on public.boat_photos for delete
  using (uploaded_by = auth.uid() or public.is_admin());

-- classifieds
create policy classifieds_read on public.classifieds for select
  using (status = 'active' or seller_id = auth.uid() or public.is_admin());
create policy classifieds_insert on public.classifieds for insert to authenticated
  with check (public.owns_boat(boat_id) and seller_id = auth.uid());
create policy classifieds_update on public.classifieds for update
  using (seller_id = auth.uid() or public.is_admin())
  with check (seller_id = auth.uid() or public.is_admin());
create policy classifieds_delete on public.classifieds for delete
  using (seller_id = auth.uid() or public.is_admin());

-- posts
create policy posts_read on public.posts for select using (true);
create policy posts_insert on public.posts for insert to authenticated
  with check ((public.is_member() or public.is_admin()) and author_id = auth.uid());
create policy posts_update on public.posts for update
  using (author_id = auth.uid() or public.is_admin())
  with check (author_id = auth.uid() or public.is_admin());
create policy posts_delete on public.posts for delete
  using (author_id = auth.uid() or public.is_admin());

-- ----------------------------------------------------------------- grants

grant usage on schema public to anon, authenticated, service_role;

grant select on
  public.fleets, public.profiles, public.membership_tiers, public.boats,
  public.boat_owners, public.certificates, public.boat_photos,
  public.classifieds, public.posts, public.events
to anon, authenticated;

grant select on public.profile_private, public.memberships to authenticated;

grant insert, update, delete on all tables in schema public to authenticated;
revoke insert, update, delete on public.profiles from authenticated;
grant update on public.profiles to authenticated;

grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;

grant execute on function
  public.is_admin(), public.is_member(uuid), public.owns_boat(bigint),
  public.owns_boat_path(text), public.fleet_members(bigint)
to anon, authenticated, service_role;

-- ---------------------------------------------------------------- storage

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('boat-photos', 'boat-photos', true, 5242880, array['image/jpeg', 'image/png', 'image/webp']),
  ('certificates', 'certificates', true, 10485760, array['application/pdf', 'image/jpeg', 'image/png', 'image/webp']),
  ('post-images', 'post-images', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create policy site_media_read on storage.objects for select
  using (bucket_id in ('boat-photos', 'certificates', 'post-images'));

create policy boat_media_insert on storage.objects for insert to authenticated
  with check (
    bucket_id in ('boat-photos', 'certificates')
    and public.owns_boat_path(name)
  );

create policy boat_media_delete on storage.objects for delete to authenticated
  using (
    bucket_id in ('boat-photos', 'certificates')
    and (owner_id = auth.uid()::text or public.is_admin())
  );

create policy post_images_insert on storage.objects for insert to authenticated
  with check (
    bucket_id = 'post-images'
    and (public.is_member() or public.is_admin())
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy post_images_delete on storage.objects for delete to authenticated
  using (
    bucket_id = 'post-images'
    and (owner_id = auth.uid()::text or public.is_admin())
  );
