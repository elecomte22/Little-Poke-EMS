-- Leaderboard of XP. scope: 'all' | 'friends'; cert: null for every exam, or a cert id
-- to count only XP earned on that exam; days: null for all time, or a look-back window.
-- Only profiles the caller may see are included (public, friends-only friends, self).
create function public.leaderboard(scope text default 'all', cert text default null, days int default null, max_rows int default 50)
returns table (rank bigint, user_id uuid, username text, display_name text, xp bigint, is_me boolean)
language sql stable security definer set search_path = public as $fn$
  with me as (select auth.uid() id),
  visible as (
    select p.* from profiles p, me
    where p.username is not null
      and (p.id = me.id or p.visibility = 'public'
           or (p.visibility = 'friends' and private.are_friends(p.id, me.id)))
      and (scope <> 'friends' or p.id = me.id or private.are_friends(p.id, me.id))
  ),
  totals as (
    select a.user_id, sum(a.xp)::bigint xp
    from attempts a join visible v on v.id = a.user_id
    where a.finished_at is not null
      and (cert is null or a.cert_id = cert)
      and (days is null or a.finished_at >= now() - make_interval(days => days))
    group by a.user_id
    having sum(a.xp) > 0
  )
  select rank() over (order by t.xp desc), v.id, v.username, v.display_name, t.xp, v.id = (select id from me)
  from totals t join visible v on v.id = t.user_id
  order by t.xp desc, v.username
  limit least(greatest(max_rows, 1), 200);
$fn$;

revoke execute on function public.leaderboard(text, text, int, int) from public;
grant execute on function public.leaderboard(text, text, int, int) to anon, authenticated;
