-- Plume Panic: global high scores.
-- Paste all of this into Supabase → SQL Editor → New query, and click Run. Safe to run again.

create table if not exists public.scores (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  name        text    not null,
  score       integer not null,
  distance    integer not null,
  passed      integer not null default 0,
  items       integer not null default 0,
  seconds     real    not null,
  seafloor    text    not null default '',
  seen        jsonb   not null default '{}'::jsonb,

  -- sanity checks: stop obviously fake scores (a determined cheat can still post a believable one)
  constraint name_ok     check (char_length(btrim(name)) between 1 and 24),
  constraint score_ok    check (score between 1 and 10000000),
  constraint distance_ok check (distance between 0 and 1000000),
  constraint seconds_ok  check (seconds > 0 and seconds < 36000),
  constraint speed_ok    check (distance <= seconds * 100 + 50),      -- top speed with turbo is ~90 m/s
  constraint points_ok   check (score <= distance * 300 + 5000),     -- far more than real dives reach per metre
  constraint counts_ok   check (passed between 0 and 100000 and items between 0 and 100000),
  constraint seafloor_ok check (char_length(seafloor) <= 100),
  constraint seen_ok     check (jsonb_typeof(seen) = 'object' and pg_column_size(seen) < 4000)
);

create index if not exists scores_score_idx on public.scores (score desc);

-- Difficulty (added later): one list per setting; scores from before it count as medium.
alter table public.scores add column if not exists difficulty text not null default 'medium';
alter table public.scores drop constraint if exists difficulty_ok;
alter table public.scores add constraint difficulty_ok check (difficulty in ('easy', 'medium', 'hard'));
create index if not exists scores_difficulty_score_idx on public.scores (difficulty, score desc);

-- Anyone may read scores and add new ones; nobody (from the browser) may change or delete them.
alter table public.scores enable row level security;

drop policy if exists "scores are public" on public.scores;
create policy "scores are public" on public.scores for select to anon, authenticated using (true);

drop policy if exists "anyone can add a score" on public.scores;
create policy "anyone can add a score" on public.scores for insert to anon, authenticated with check (true);

revoke update, delete, truncate on public.scores from anon, authenticated;
grant select, insert on public.scores to anon, authenticated;

-- Flood guard: at most 60 new scores per minute from everyone together.
create or replace function public.scores_flood_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.scores where created_at > now() - interval '1 minute') >= 60 then
    raise exception 'too many scores right now, try again in a minute';
  end if;
  new.created_at := now();
  new.name := btrim(new.name);
  return new;
end $$;

drop trigger if exists scores_flood_guard on public.scores;
create trigger scores_flood_guard before insert on public.scores
  for each row execute function public.scores_flood_guard();
