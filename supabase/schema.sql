create extension if not exists pgcrypto;

create table public.disciplines (
  code text primary key,
  format text not null check (format in ('memory_league', 'classical')),
  name_en text not null,
  name_ja text not null,
  sort_order smallint not null,
  active boolean not null default true
);

create table public.competition_formats (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null,
  scoring_version text not null,
  rules jsonb not null default '{}'::jsonb,
  valid_from date not null
);

insert into public.competition_formats (code, name, scoring_version, valid_from) values
  ('iam-bali-2026', 'IAM World Memory Championship Bali 2026', 'iam-2026-v1', '2026-01-01'),
  ('memory-league-user-v1', 'Memory League personal log', 'ml-user-v1', '2026-01-01');

insert into public.disciplines (code, format, name_en, name_ja, sort_order) values
  ('images','memory_league','Images','イメージ',1), ('cards','memory_league','Cards','カード',2),
  ('international_names','memory_league','International Names','世界の顔と名前',3), ('names','memory_league','Names','顔と名前',4),
  ('numbers','memory_league','Numbers','ランダムナンバー',5), ('words','memory_league','Words','単語',6),
  ('names_faces','classical','15-minute Names & Faces','15分顔と名前',7), ('binary','classical','30-minute Binary','30分二進数',8),
  ('hour_numbers','classical','Hour Numbers','60分ランダムナンバー',9), ('speed_numbers','classical','5-minute Numbers','5分ランダムナンバー',10),
  ('dates','classical','Fictional Dates','架空の年号',11), ('hour_cards','classical','Hour Cards','60分カード',12),
  ('spoken_numbers','classical','Spoken Numbers','スポークンナンバー',13), ('speed_cards','classical','Speed Cards','スピードカード',14);

create table public.attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  format text not null check (format in ('memory_league', 'classical')),
  discipline text not null,
  recalled numeric not null check (recalled >= 0),
  duration_ms integer check (duration_ms is null or duration_ms > 0),
  attempted_at date not null default current_date,
  note text not null default '',
  scoring_version text not null default 'ml-user-v1',
  created_at timestamptz not null default now()
);

create index attempts_user_discipline_date_idx
  on public.attempts (user_id, discipline, attempted_at desc, created_at desc);

alter table public.attempts enable row level security;
create policy "Users read own attempts" on public.attempts for select using (auth.uid() = user_id);
create policy "Users insert own attempts" on public.attempts for insert with check (auth.uid() = user_id);
create policy "Users update own attempts" on public.attempts for update using (auth.uid() = user_id);
create policy "Users delete own attempts" on public.attempts for delete using (auth.uid() = user_id);

create table public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  locale text not null default 'ja' check (locale in ('ja', 'en')),
  theme text not null default 'dark' check (theme in ('light', 'dark')),
  goals jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
create policy "Users read own profile" on public.profiles for select using (auth.uid() = user_id);
create policy "Users insert own profile" on public.profiles for insert with check (auth.uid() = user_id);
create policy "Users update own profile" on public.profiles for update using (auth.uid() = user_id);

create table public.targets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  discipline text references public.disciplines(code),
  target_recalled numeric check (target_recalled is null or target_recalled >= 0),
  target_duration_ms integer check (target_duration_ms is null or target_duration_ms > 0),
  target_points numeric check (target_points is null or target_points >= 0),
  target_date date,
  created_at timestamptz not null default now()
);
alter table public.targets enable row level security;
create policy "Users manage own targets" on public.targets for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create table public.world_records (
  id uuid primary key default gen_random_uuid(),
  discipline text not null references public.disciplines(code),
  version text not null,
  reference_recalled numeric not null,
  reference_duration_ms integer,
  amount_share numeric not null check (amount_share between 0 and 1),
  valid_from date not null,
  unique (discipline, version)
);

insert into public.world_records (discipline, version, reference_recalled, reference_duration_ms, amount_share, valid_from) values
 ('images','ml-user-v1',30,7380,.20,'2026-01-01'), ('cards','ml-user-v1',52,15260,.70,'2026-01-01'),
 ('international_names','ml-user-v1',30,null,1,'2026-01-01'), ('names','ml-user-v1',30,20000,.85,'2026-01-01'),
 ('numbers','ml-user-v1',80,11260,.40,'2026-01-01'), ('words','ml-user-v1',50,20470,.90,'2026-01-01');
