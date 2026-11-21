create type public.app_role as enum ('admin','user');
create table public.user_roles (id uuid primary key default gen_random_uuid(), user_id uuid references auth.users(id) on delete cascade not null, role app_role not null, unique(user_id,role));
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create or replace function public.has_role(_user_id uuid,_role app_role) returns boolean language sql stable security definer set search_path=public as $$ select exists(select 1 from public.user_roles where user_id=_user_id and role=_role) $$;
create policy "own roles" on public.user_roles for select to authenticated using (user_id = auth.uid());

-- first signed-in user may claim admin when none exists
create or replace function public.claim_first_admin() returns boolean language plpgsql security definer set search_path=public as $$
begin
  if auth.uid() is null then return false; end if;
  if exists(select 1 from public.user_roles where role='admin') then return public.has_role(auth.uid(),'admin'); end if;
  insert into public.user_roles(user_id,role) values (auth.uid(),'admin');
  return true;
end $$;
grant execute on function public.claim_first_admin() to authenticated;

create table public.categories (id uuid primary key default gen_random_uuid(), name text not null, slug text not null unique, kind text not null default 'engin' check (kind in ('engin','groupe')), sort int not null default 0, created_at timestamptz not null default now());
grant select on public.categories to anon, authenticated;
grant insert, update, delete on public.categories to authenticated;
grant all on public.categories to service_role;
alter table public.categories enable row level security;
create policy "public read cat" on public.categories for select using (true);
create policy "admin write cat" on public.categories for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

create table public.equipment (
 id uuid primary key default gen_random_uuid(),
 category_id uuid references public.categories(id) on delete set null,
 kind text not null default 'engin' check (kind in ('engin','groupe')),
 name text not null, brand text not null default '', model text not null default '', year int,
 condition text not null default 'neuf' check (condition in ('neuf','occasion')),
 offer text not null default 'vente' check (offer in ('vente','location','vente_location')),
 availability text not null default 'sur_demande' check (availability in ('disponible','sur_demande','indisponible')),
 price numeric, power_kva int, engine text, description text not null default '',
 specs jsonb not null default '[]'::jsonb, images text[] not null default '{}',
 published boolean not null default true, vendor_id uuid,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now());
grant select on public.equipment to anon, authenticated;
grant insert, update, delete on public.equipment to authenticated;
grant all on public.equipment to service_role;
alter table public.equipment enable row level security;
create policy "public read eq" on public.equipment for select using (published or public.has_role(auth.uid(),'admin'));
create policy "admin write eq" on public.equipment for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

create type public.request_type as enum ('devis','location','maintenance','formation','contact');
create type public.request_status as enum ('nouvelle','en_cours','acceptee','refusee','terminee');
create table public.requests (
 id uuid primary key default gen_random_uuid(),
 type request_type not null, status request_status not null default 'nouvelle',
 full_name text not null check (char_length(full_name) between 2 and 120),
 phone text not null check (char_length(phone) between 6 and 30),
 email text check (email is null or char_length(email) <= 255),
 company text check (company is null or char_length(company) <= 150),
 message text check (message is null or char_length(message) <= 3000),
 equipment_id uuid references public.equipment(id) on delete set null,
 equipment_label text check (equipment_label is null or char_length(equipment_label) <= 200),
 details jsonb not null default '{}'::jsonb,
 photos text[] not null default '{}',
 admin_notes text,
 created_at timestamptz not null default now());
grant insert on public.requests to anon, authenticated;
grant select, update, delete on public.requests to authenticated;
grant all on public.requests to service_role;
alter table public.requests enable row level security;
create policy "anyone submits" on public.requests for insert to anon, authenticated with check (status='nouvelle' and admin_notes is null);
create policy "admin read req" on public.requests for select to authenticated using (public.has_role(auth.uid(),'admin'));
create policy "admin update req" on public.requests for update to authenticated using (public.has_role(auth.uid(),'admin'));
create policy "admin delete req" on public.requests for delete to authenticated using (public.has_role(auth.uid(),'admin'));

create table public.site_content (key text primary key, value text not null default '', updated_at timestamptz not null default now());
grant select on public.site_content to anon, authenticated;
grant insert, update, delete on public.site_content to authenticated;
grant all on public.site_content to service_role;
alter table public.site_content enable row level security;
create policy "public read content" on public.site_content for select using (true);
create policy "admin write content" on public.site_content for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

insert into public.site_content(key,value) values ('phone',''),('whatsapp',''),('email',''),('address',''),('hours',''),
('about','ITALENGINS accompagne les entreprises de BTP, les industriels, les entrepreneurs et les particuliers au Maroc dans la vente, la location, la maintenance et la formation sur les engins de chantier et les groupes électrogènes.');

insert into public.categories(name,slug,kind,sort) values
('Pelles hydrauliques','pelles-hydrauliques','engin',1),('Tractopelles','tractopelles','engin',2),('Chargeuses','chargeuses','engin',3),('Mini-pelles','mini-pelles','engin',4),('Manitou et chariots télescopiques','chariots-telescopiques','engin',5),('Chariots élévateurs','chariots-elevateurs','engin',6),('Bulldozers','bulldozers','engin',7),('Niveleuses','niveleuses','engin',8),('Compacteurs','compacteurs','engin',9),('Autres équipements BTP','autres-btp','engin',10),
('Groupes diesel','groupes-diesel','groupe',11),('Groupes industriels','groupes-industriels','groupe',12),('Groupes insonorisés','groupes-insonorises','groupe',13),('Groupes de secours','groupes-secours','groupe',14);

-- storage policies (buckets created via tool)
create policy "public read equipment imgs" on storage.objects for select using (bucket_id='equipment');
create policy "admin write equipment imgs" on storage.objects for insert to authenticated with check (bucket_id='equipment' and public.has_role(auth.uid(),'admin'));
create policy "admin delete equipment imgs" on storage.objects for delete to authenticated using (bucket_id='equipment' and public.has_role(auth.uid(),'admin'));
create policy "anyone uploads request photos" on storage.objects for insert to anon, authenticated with check (bucket_id='request-photos');
create policy "admin read request photos" on storage.objects for select to authenticated using (bucket_id='request-photos' and public.has_role(auth.uid(),'admin'));