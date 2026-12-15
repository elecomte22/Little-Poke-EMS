-- Gamification stats for a profile. Attempts are private to their owner, so this
-- security-definer function returns only aggregates, and only when the caller may
-- see the profile (same rules as the profiles RLS policy).
create function public.profile_stats(target uuid) returns jsonb
language plpgsql stable security definer set search_path = public as $fn$
declare
  me uuid := auth.uid();
  vis profile_visibility;
  result jsonb;
begin
  select visibility into vis from profiles where id = target;
  if vis is null then return null; end if;
  if not (target = me or vis = 'public'
          or (vis = 'friends' and private.are_friends(target, me))
          or private.is_admin(me)) then
    return null;
  end if;

  with a as (
    select * from attempts where user_id = target and finished_at is not null
  ), days as (
    select distinct (finished_at at time zone 'utc')::date d from a
  ), islands as (
    select d, d - (row_number() over (order by d))::int grp from days
  ), runs as (
    select min(d) first_day, max(d) last_day, count(*) len from islands group by grp
  ), answers as (
    select aa.question_id, bool_or(aa.is_correct) ever_correct, count(*) n, count(*) filter (where aa.is_correct) c
    from attempt_answers aa join a on a.id = aa.attempt_id group by aa.question_id
  ), mastery as (
    select m.id from modules m
    where exists (select 1 from questions q where q.module_id = m.id)
      and not exists (
        select 1 from questions q left join answers x on x.question_id = q.id
        where q.module_id = m.id and q.status = 'published' and coalesce(x.ever_correct, false) = false)
  )
  select jsonb_build_object(
    'xp', coalesce((select sum(xp) from a), 0),
    'quizzes', (select count(*) from a where mode in ('level_up','custom','module')),
    'exams', (select count(*) from a where mode = 'practice_exam'),
    'exams_passed', (select count(*) from a where mode = 'practice_exam' and score >= 0.7),
    'games', (select count(*) from a where mode = 'matching'),
    'flawless_games', (select count(*) from a where mode = 'matching' and score >= 1),
    'perfect_quizzes', (select count(*) from a where mode <> 'matching' and score >= 1),
    'answered', coalesce((select sum(n) from answers), 0),
    'correct', coalesce((select sum(c) from answers), 0),
    'active_days', (select count(*) from days),
    'best_streak', coalesce((select max(len) from runs), 0),
    'current_streak', coalesce((select len from runs
       where last_day >= (now() at time zone 'utc')::date - 1 order by last_day desc limit 1), 0),
    'modules_mastered', (select count(*) from mastery),
    'modules_total', (select count(*) from modules m where exists (select 1 from questions q where q.module_id = m.id)),
    'recent', coalesce((select jsonb_agg(r) from (
       select mode, round(score::numeric, 2) score, xp, finished_at from a order by finished_at desc limit 5) r), '[]')
  ) into result;
  return result;
end $fn$;

revoke execute on function public.profile_stats(uuid) from public;
grant execute on function public.profile_stats(uuid) to anon, authenticated;
