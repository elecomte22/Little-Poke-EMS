-- Little Poke EMS: foundation schema (alpha)
-- Accounts, profiles, cert map, questions, attempts/progress, peer flagging, friends.

create extension if not exists "pgcrypto";

-- ---------- Certification map ----------
create table public.certifications (
  id text primary key,                 -- e.g. 'EMR','EMT','AEMT','PARAMEDIC','CCP-C'
  name text not null,
  issuer text not null check (issuer in ('NREMT','IBSC')),
  rank int not null,                   -- higher = more advanced; used for flag rights
  sort_order int not null default 0
);

create table public.domains (
  id uuid primary key default gen_random_uuid(),
  cert_id text not null references public.certifications(id) on delete cascade,
  name text not null,
  weight_min numeric,                  -- exam weight %, low
  weight_max numeric,                  -- exam weight %, high
  sort_order int not null default 0,
  unique (cert_id, name)
);

-- ---------- Profiles ----------
create type public.profile_visibility as enum ('public','friends','private');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique check (username ~ '^[a-z0-9_]{3,24}$'),
  display_name text,
  avatar_url text,
  bio text,
  agency text,
  current_cert_id text references public.certifications(id),
  target_cert_id text references public.certifications(id),
  exam_date date,
  visibility public.profile_visibility not null default 'public',
  is_admin boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Create a profile row whenever a user signs up.
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1)));
  return new;
end $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- License verification ----------
create type public.verification_status as enum ('pending','verified','rejected');

create table public.license_verifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  cert_id text not null references public.certifications(id),
  registry_number text not null,        -- NREMT or IBSC cert number
  expires_on date,
  status public.verification_status not null default 'pending',
  reviewed_by uuid references public.profiles(id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  unique (user_id, cert_id)
);

-- Highest verified rank for a user (0 if none).
create function public.verified_rank(uid uuid) returns int
language sql stable security definer set search_path = public as $$
  select coalesce(max(c.rank), 0)
  from public.license_verifications v
  join public.certifications c on c.id = v.cert_id
  where v.user_id = uid and v.status = 'verified'
    and (v.expires_on is null or v.expires_on >= current_date);
$$;

create function public.is_admin(uid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select is_admin from public.profiles where id = uid), false);
$$;

-- ---------- Literature references ----------
create table public.literature (
  id uuid primary key default gen_random_uuid(),
  citation text not null,
  url text,
  summary text,
  guideline_version text,
  created_at timestamptz not null default now()
);

-- ---------- Questions ----------
create type public.question_type as enum ('single','multi','ordering','matching');
create type public.question_status as enum ('draft','reviewed','published','hidden','retired');

create table public.questions (
  id uuid primary key default gen_random_uuid(),
  cert_id text not null references public.certifications(id),
  domain_id uuid references public.domains(id),
  type public.question_type not null default 'single',
  stem text not null,
  explanation text,                    -- overall rationale
  difficulty smallint check (difficulty between 1 and 5),
  status public.question_status not null default 'draft',
  green_flags int not null default 0,
  red_flags int not null default 0,
  author_id uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on public.questions (cert_id, domain_id, status);

create table public.question_choices (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references public.questions(id) on delete cascade,
  label text not null,
  is_correct boolean not null default false,
  correct_position int,                -- for ordering questions
  rationale text,                      -- why this choice is right/wrong
  sort_order int not null default 0
);

create table public.question_literature (
  question_id uuid references public.questions(id) on delete cascade,
  literature_id uuid references public.literature(id) on delete cascade,
  primary key (question_id, literature_id)
);

-- ---------- Peer flagging ----------
create type public.flag_color as enum ('green','red');
create type public.flag_reason as enum ('outdated','wrong_answer','unclear','off_protocol','other');

create table public.question_flags (
  question_id uuid not null references public.questions(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  color public.flag_color not null,
  reason public.flag_reason,
  note text,
  created_at timestamptz not null default now(),
  primary key (question_id, user_id)
);

-- Tunable thresholds (spec: hide after 3 red flags when red > 30% of flags).
create table public.app_settings (
  key text primary key,
  value numeric not null
);
insert into public.app_settings values ('red_flag_min', 3), ('red_flag_ratio', 0.30);

-- Recount flags and auto-hide a published question that crosses the threshold.
create function public.apply_flag_rules() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  qid uuid := coalesce(new.question_id, old.question_id);
  g int; r int;
  min_red numeric := (select value from app_settings where key = 'red_flag_min');
  ratio numeric := (select value from app_settings where key = 'red_flag_ratio');
begin
  select count(*) filter (where color = 'green'), count(*) filter (where color = 'red')
    into g, r from question_flags where question_id = qid;
  update questions set green_flags = g, red_flags = r,
    status = case when status = 'published' and r >= min_red and r::numeric / greatest(g + r, 1) > ratio
                  then 'hidden'::question_status else status end
  where id = qid;
  return null;
end $$;

create trigger question_flags_changed
  after insert or update or delete on public.question_flags
  for each row execute function public.apply_flag_rules();

-- ---------- Attempts and progress ----------
create type public.attempt_mode as enum ('practice_exam','level_up','module','custom','matching');

create table public.attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  cert_id text not null references public.certifications(id),
  mode public.attempt_mode not null,
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  score numeric,                       -- 0..1
  xp int not null default 0
);
create index on public.attempts (user_id, started_at desc);

create table public.attempt_answers (
  id uuid primary key default gen_random_uuid(),
  attempt_id uuid not null references public.attempts(id) on delete cascade,
  question_id uuid not null references public.questions(id) on delete cascade,
  selected_choice_ids uuid[] not null default '{}',
  is_correct boolean not null,
  seconds_spent int,
  answered_at timestamptz not null default now()
);
create index on public.attempt_answers (question_id);

-- Spaced review of missed questions.
create table public.review_queue (
  user_id uuid not null references public.profiles(id) on delete cascade,
  question_id uuid not null references public.questions(id) on delete cascade,
  due_at timestamptz not null default now(),
  interval_days int not null default 1,
  primary key (user_id, question_id)
);

-- Per-user accuracy by domain (feeds the progress dashboard).
create view public.domain_progress with (security_invoker = true) as
select a.user_id, q.cert_id, q.domain_id, d.name as domain_name,
       count(*) as answered,
       count(*) filter (where aa.is_correct) as correct
from public.attempt_answers aa
join public.attempts a on a.id = aa.attempt_id
join public.questions q on q.id = aa.question_id
left join public.domains d on d.id = q.domain_id
group by a.user_id, q.cert_id, q.domain_id, d.name;

-- ---------- Friends ----------
create type public.friendship_status as enum ('pending','accepted');

create table public.friendships (
  requester_id uuid not null references public.profiles(id) on delete cascade,
  addressee_id uuid not null references public.profiles(id) on delete cascade,
  status public.friendship_status not null default 'pending',
  created_at timestamptz not null default now(),
  primary key (requester_id, addressee_id),
  check (requester_id <> addressee_id)
);

create function public.are_friends(a uuid, b uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from friendships f where f.status = 'accepted'
    and ((f.requester_id = a and f.addressee_id = b) or (f.requester_id = b and f.addressee_id = a)));
$$;

-- ---------- Media library ----------
create table public.media_topics (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid references public.media_topics(id) on delete cascade,
  name text not null,
  sort_order int not null default 0
);

create table public.media_items (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('youtube','podcast')),
  title text not null,
  url text not null unique,
  channel text,
  topic_id uuid references public.media_topics(id),
  cert_ids text[] not null default '{}',
  approved boolean not null default true,
  created_at timestamptz not null default now()
);

-- ---------- Row-level security ----------
alter table public.certifications enable row level security;
alter table public.domains enable row level security;
alter table public.profiles enable row level security;
alter table public.license_verifications enable row level security;
alter table public.literature enable row level security;
alter table public.questions enable row level security;
alter table public.question_choices enable row level security;
alter table public.question_literature enable row level security;
alter table public.question_flags enable row level security;
alter table public.app_settings enable row level security;
alter table public.attempts enable row level security;
alter table public.attempt_answers enable row level security;
alter table public.review_queue enable row level security;
alter table public.friendships enable row level security;
alter table public.media_topics enable row level security;
alter table public.media_items enable row level security;

-- Reference data: readable by everyone, writable by admins.
create policy "read certs" on public.certifications for select using (true);
create policy "read domains" on public.domains for select using (true);
create policy "read literature" on public.literature for select using (true);
create policy "read media topics" on public.media_topics for select using (true);
create policy "read media" on public.media_items for select using (approved or public.is_admin(auth.uid()));
create policy "read settings" on public.app_settings for select using (true);
create policy "admin certs" on public.certifications for all using (public.is_admin(auth.uid()));
create policy "admin domains" on public.domains for all using (public.is_admin(auth.uid()));
create policy "admin literature" on public.literature for all using (public.is_admin(auth.uid()));
create policy "admin media topics" on public.media_topics for all using (public.is_admin(auth.uid()));
create policy "admin media" on public.media_items for all using (public.is_admin(auth.uid()));
create policy "admin settings" on public.app_settings for all using (public.is_admin(auth.uid()));

-- Profiles: public ones visible to all; friends-only to friends; always to self.
create policy "view profiles" on public.profiles for select using (
  visibility = 'public' or id = auth.uid()
  or (visibility = 'friends' and public.are_friends(id, auth.uid()))
  or public.is_admin(auth.uid()));
create policy "edit own profile" on public.profiles for update using (id = auth.uid())
  with check (id = auth.uid() and is_admin = (select p.is_admin from public.profiles p where p.id = auth.uid()));

-- License verification: users submit and see their own; admins review.
create policy "own verifications" on public.license_verifications for select
  using (user_id = auth.uid() or public.is_admin(auth.uid()));
create policy "submit verification" on public.license_verifications for insert
  with check (user_id = auth.uid() and status = 'pending');
create policy "admin review verification" on public.license_verifications for update
  using (public.is_admin(auth.uid()));

-- Questions: learners see published; admins see all.
create policy "read questions" on public.questions for select
  using (status = 'published' or public.is_admin(auth.uid()));
create policy "admin questions" on public.questions for all using (public.is_admin(auth.uid()));
create policy "read choices" on public.question_choices for select using (
  exists (select 1 from public.questions q where q.id = question_id
          and (q.status = 'published' or public.is_admin(auth.uid()))));
create policy "admin choices" on public.question_choices for all using (public.is_admin(auth.uid()));
create policy "read question literature" on public.question_literature for select using (true);
create policy "admin question literature" on public.question_literature for all using (public.is_admin(auth.uid()));

-- Flags: only users verified at or above the question's level.
create policy "read own flags" on public.question_flags for select
  using (user_id = auth.uid() or public.is_admin(auth.uid()));
create policy "verified can flag" on public.question_flags for insert with check (
  user_id = auth.uid() and public.verified_rank(auth.uid()) >= (
    select c.rank from public.questions q join public.certifications c on c.id = q.cert_id
    where q.id = question_id));
create policy "change own flag" on public.question_flags for update using (user_id = auth.uid());
create policy "remove own flag" on public.question_flags for delete using (user_id = auth.uid());

-- Attempts: owner only (friends see summaries through a later view).
create policy "own attempts" on public.attempts for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own answers" on public.attempt_answers for all using (
  exists (select 1 from public.attempts a where a.id = attempt_id and a.user_id = auth.uid()))
  with check (exists (select 1 from public.attempts a where a.id = attempt_id and a.user_id = auth.uid()));
create policy "own review queue" on public.review_queue for all using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Friendships: either party can see; requester creates; addressee accepts; either removes.
create policy "see friendships" on public.friendships for select
  using (auth.uid() in (requester_id, addressee_id));
create policy "send request" on public.friendships for insert
  with check (requester_id = auth.uid() and status = 'pending');
create policy "accept request" on public.friendships for update
  using (addressee_id = auth.uid()) with check (addressee_id = auth.uid());
create policy "remove friendship" on public.friendships for delete
  using (auth.uid() in (requester_id, addressee_id));
