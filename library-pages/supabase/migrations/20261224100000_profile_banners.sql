-- Expand the public profile banner allowlist. Existing orbit/lagoon/dusk/glacier
-- values stay valid; new scenic banners save through the same RPC.
create or replace function public.save_orbiz_profile(
  p_token text, p_display_name text, p_bio text, p_banner text, p_avatar text
) returns jsonb
language plpgsql security definer set search_path = pg_catalog, orbiz, pg_temp as $$
declare
  u orbiz.users := orbiz.require_user(p_token);
begin
  if p_display_name is null or length(p_display_name)>32 or p_display_name ~ '[[:cntrl:]]'
     or p_bio is null or length(p_bio)>190
     or p_banner is null or p_banner not in ('orbit','lagoon','dusk','glacier','alpine','neon','ocean','aurora','forest','ember','nebula')
     or p_avatar is null or length(p_avatar)>85000
     or (p_avatar<>'' and p_avatar !~ '^data:image/jpeg;base64,/9j/[A-Za-z0-9+/]+={0,2}$') then
    raise exception 'Проверьте поля профиля и формат аватара.' using errcode='PT400';
  end if;
  update orbiz.users set display_name=btrim(p_display_name), bio=btrim(p_bio),
    avatar=p_avatar,banner=p_banner where id=u.id and not blocked;
  return public.profile(u.nick);
end $$;
revoke all on function public.save_orbiz_profile(text,text,text,text,text) from public;
grant execute on function public.save_orbiz_profile(text,text,text,text,text) to anon,authenticated;
notify pgrst,'reload schema';
