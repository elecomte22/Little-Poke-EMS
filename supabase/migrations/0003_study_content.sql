-- Study content: topic modules (lessons), matching games, richer media library.

-- ---------- Topic modules ----------
create table public.modules (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  cert_id text not null references public.certifications(id) on delete cascade,
  domain_id uuid references public.domains(id) on delete set null,
  title text not null,
  summary text,
  body text not null,                  -- lightweight markdown (##, -, **bold**)
  sort_order int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);
create index on public.modules (cert_id, domain_id, sort_order);

-- Level-up quiz questions belong to a module.
alter table public.questions add column module_id uuid references public.modules(id) on delete set null;
-- Stable key so content files can be re-imported without duplicates.
alter table public.questions add column external_key text unique;
create index on public.questions (module_id);

-- ---------- Matching games ----------
create table public.matching_sets (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  cert_id text not null references public.certifications(id) on delete cascade,
  domain_id uuid references public.domains(id) on delete set null,
  module_id uuid references public.modules(id) on delete set null,
  title text not null,
  description text,
  sort_order int not null default 0,
  published boolean not null default true
);

create table public.matching_pairs (
  id uuid primary key default gen_random_uuid(),
  set_id uuid not null references public.matching_sets(id) on delete cascade,
  term text not null,
  match text not null,
  sort_order int not null default 0
);

-- ---------- Media library additions ----------
alter table public.media_topics add column slug text unique;
alter table public.media_items add column description text;
alter table public.media_items add column item_type text not null default 'video'
  check (item_type in ('video','channel','playlist','search'));
alter table public.media_items add column suggested_by uuid references public.profiles(id) on delete set null;

-- ---------- RLS ----------
alter table public.modules enable row level security;
alter table public.matching_sets enable row level security;
alter table public.matching_pairs enable row level security;

create policy "read modules" on public.modules for select using (published or private.is_admin(auth.uid()));
create policy "admin modules" on public.modules for all using (private.is_admin(auth.uid()));
create policy "read matching sets" on public.matching_sets for select using (published or private.is_admin(auth.uid()));
create policy "admin matching sets" on public.matching_sets for all using (private.is_admin(auth.uid()));
create policy "read matching pairs" on public.matching_pairs for select using (
  exists (select 1 from public.matching_sets s where s.id = set_id and (s.published or private.is_admin(auth.uid()))));
create policy "admin matching pairs" on public.matching_pairs for all using (private.is_admin(auth.uid()));

-- Any signed-in user can suggest a video; it stays hidden until an admin approves it.
create policy "suggest media" on public.media_items for insert to authenticated
  with check (suggested_by = auth.uid() and approved = false);
