-- Keep helper and trigger functions out of the public API.
create schema if not exists private;
grant usage on schema private to anon, authenticated;

alter function public.is_admin(uuid) set schema private;
alter function public.verified_rank(uuid) set schema private;
alter function public.are_friends(uuid, uuid) set schema private;
alter function public.handle_new_user() set schema private;
alter function public.apply_flag_rules() set schema private;

revoke execute on function private.handle_new_user() from public, anon, authenticated;
revoke execute on function private.apply_flag_rules() from public, anon, authenticated;
grant execute on function private.is_admin(uuid), private.verified_rank(uuid), private.are_friends(uuid, uuid) to anon, authenticated;
