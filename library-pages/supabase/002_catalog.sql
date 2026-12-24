begin;
create table if not exists orbiz.unlisted(asset_id text primary key);
create table if not exists orbiz.actions(id uuid primary key default gen_random_uuid(),asset_id text,title text,owner_id uuid,moderator text,action text,reason text,created bigint default extract(epoch from now()),read_at timestamptz,dismissed boolean default false,cleared boolean default false);
create table if not exists orbiz.reports(id uuid primary key default gen_random_uuid(),asset_id text,title text,reporter uuid,category text,details text,created bigint default extract(epoch from now()),resolved_at timestamptz,moderator text);
create unique index if not exists open_report on orbiz.reports(asset_id,reporter) where resolved_at is null;
create table if not exists orbiz.stars(asset_id text,user_id uuid,primary key(asset_id,user_id));
alter table orbiz.unlisted enable row level security;
alter table orbiz.actions enable row level security;
alter table orbiz.reports enable row level security;
alter table orbiz.stars enable row level security;
create or replace function public.register_with_invite(p_nick text, p_password text, p_code text) returns jsonb
language plpgsql volatile security definer set search_path = pg_catalog, orbiz, extensions, pg_temp as $$
declare
  v_nick text;
  v_invite orbiz.invites;
  v_user orbiz.users;
  v_code text := btrim(coalesce(p_code, ''));
begin
  begin
    perform orbiz.throttle('register', 30);
  exception when sqlstate 'PT429' then
    return jsonb_build_object('error', 'Слишком много попыток регистрации. Подождите четверть часа.', 'status', 429);
  end;
  begin
    v_nick := orbiz.clean_nick(p_nick);
    perform orbiz.check_password(p_password);
    if octet_length(p_password)>72 then raise exception 'Пароль длиннее 72 байт.' using errcode='PT400'; end if;
    if v_code = '' then
      v_invite.role := 'author';
    else
    if v_code !~ '^[A-Za-z0-9_-]{20,80}$' then
      raise exception 'Код приглашения недействителен.' using errcode = 'PT400';
    end if;
    select * into v_invite from orbiz.invites
    where code_hash = orbiz.sha(v_code) and used_at is null and revoked_at is null
    for update;
    if v_invite.id is null or v_invite.role <> 'admin' then
      raise exception 'Код приглашения недействителен.' using errcode = 'PT400';
    end if;
    end if;
    if exists (select 1 from orbiz.users where lower(nick) = lower(v_nick)) then
      raise exception 'Этот ник уже занят.' using errcode = 'PT409';
    end if;
    begin
      insert into orbiz.users (nick, password_hash, role)
      values (v_nick, extensions.crypt(p_password, extensions.gen_salt('bf', 10)), v_invite.role)
      returning * into v_user;
    exception when unique_violation then
      raise exception 'Этот ник уже занят.' using errcode = 'PT409';
    end;
    if v_code <> '' then
      update orbiz.invites set used_by = v_user.id, used_at = now()
    where id = v_invite.id and used_at is null;
    if not found then
      raise exception 'Код приглашения недействителен.' using errcode = 'PT400';
    end if;
  end if;
  exception
    when sqlstate 'PT400' or sqlstate 'PT409' then
      perform orbiz.fail('register');
      return jsonb_build_object('error', sqlerrm, 'status', case when sqlstate = 'PT409' then 409 else 400 end);
  end;
  return jsonb_build_object('token', orbiz.new_session(v_user), 'user', orbiz.public_user(v_user));
end
$$;
create or replace function public.list_assets(p_offset int default 0, p_limit int default 200) returns jsonb
language plpgsql stable security definer set search_path = pg_catalog, orbiz, extensions, pg_temp as $$
declare
  v_offset int := least(greatest(coalesce(p_offset, 0), 0), 100000);
  v_limit int := least(greatest(coalesce(p_limit, 200), 1), 500);
begin
  return jsonb_build_object('items', coalesce((
    select jsonb_agg(jsonb_build_object(
      'id', a.id, 'title', a.title, 'description', a.description, 'kind', a.kind,
      'ext', a.ext, 'mime', a.mime, 'size', a.size_bytes, 'path', a.path,
      'author', coalesce(u.nick, 'Orbiz'), 'created_at', a.created_at
    ) order by a.created_at desc)
    from (
      select * from orbiz.assets where status = 'ready' and id::text not in (select asset_id from orbiz.unlisted)
      order by created_at desc offset v_offset limit v_limit
    ) a
    left join orbiz.users u on u.id = a.uploader_id
  ), '[]'::jsonb));
end
$$;
create or replace function public.my_assets(p_token text) returns jsonb
language plpgsql stable security definer set search_path = pg_catalog, orbiz, extensions, pg_temp as $$
declare
  v_user orbiz.users := orbiz.require_user(p_token);
begin
  return jsonb_build_object('items', coalesce((
    select jsonb_agg(jsonb_build_object(
      'id', a.id, 'title', a.title, 'kind', a.kind, 'description',a.description,'removed',exists(select from orbiz.unlisted where asset_id=a.id::text), 'ext', a.ext, 'mime', a.mime,
      'size', a.size_bytes, 'path', a.path, 'status', a.status, 'created_at', a.created_at
    ) order by a.created_at desc)
    from orbiz.assets a where a.uploader_id = v_user.id and a.status <> 'deleted'
  ), '[]'::jsonb));
end
$$;
create or replace function public.library_action(p_token text,p_action text,p_data jsonb)
returns jsonb language plpgsql security definer set search_path=pg_catalog,orbiz,pg_temp as $$
declare
 u orbiz.users;
 k text := p_data->>'id';
 x jsonb;
 t text;
 who uuid;
 n int := 0;
 why text := btrim(p_data->>'reason');
begin
 if p_action='catalog' then
   if coalesce(p_token,'')<>'' then
     begin u:=orbiz.require_user(p_token); exception when sqlstate 'PT401' then null; end;
   end if;
   return jsonb_build_object('hidden',array(select asset_id from orbiz.unlisted),
    'starred',array(select asset_id from orbiz.stars where user_id=u.id),
    'counts',(select jsonb_object_agg(asset_id,c) from (select asset_id,count(*) c from orbiz.stars group by asset_id) a));
 end if;
 u:=orbiz.require_user(p_token);
 if p_action='summary' then
   return jsonb_build_object('pending',0,'reports',case when u.role='admin' then (select count(*) from orbiz.reports where resolved_at is null) else 0 end,
   'messages',(select count(*) from orbiz.actions where owner_id=u.id and read_at is null and not dismissed));
 elsif p_action='messages' then
   return jsonb_build_object('items',coalesce((select jsonb_agg(to_jsonb(a)-'moderator'-'owner_id' order by created desc) from orbiz.actions a where owner_id=u.id and not dismissed),'[]'));
 elsif p_action='read' then
   update orbiz.actions set read_at=now() where owner_id=u.id and read_at is null;
 elsif p_action='dismiss' then
   update orbiz.actions set dismissed=true where owner_id=u.id and id=k::uuid;
 elsif p_action in ('star','report') then
   select title,uploader_id into t,who from orbiz.assets where id::text=k and status='ready';
   if t is null or exists(select from orbiz.unlisted where asset_id=k) then raise exception 'Публикация недоступна.'; end if;
   if p_action='star' then
     if who=u.id then raise exception 'Нельзя оценить свою игру.'; end if;
     if (p_data->>'enabled')::boolean then insert into orbiz.stars values(k,u.id) on conflict do nothing;
     else delete from orbiz.stars where asset_id=k and user_id=u.id; end if;
     return jsonb_build_object('stars',(select count(*) from orbiz.stars where asset_id=k),'enabled',p_data->'enabled');
   end if;
   if coalesce(length(btrim(p_data->>'details')),0) not between 8 and 1000 then raise exception 'Опишите нарушение подробнее.'; end if;
   if (select count(*) from orbiz.reports where reporter=u.id and resolved_at is null)>=20 then raise exception 'Слишком много открытых жалоб.'; end if;
   insert into orbiz.reports(asset_id,title,reporter,category,details) values(k,t,u.id,left(p_data->>'category',32),p_data->>'details') on conflict do nothing;
 else
   u:=orbiz.require_admin(p_token);
   if p_action in ('removed','restored') then
    if p_action='removed' and coalesce(length(why),0) not between 1 and 500 then raise exception 'Укажите причину.'; end if;
    for x in select value from jsonb_array_elements(p_data->'entries') order by value->>'id' loop
     k:=x->>'id';
     if coalesce(length(k),0) not between 1 and 160 then raise exception 'Не указан идентификатор.'; end if;
     select title,uploader_id into t,who from orbiz.assets where id::text=k and status='ready';
     if t is null then t:=left(x->>'title',100); end if;
     if p_action='removed' then insert into orbiz.unlisted values(k) on conflict do nothing;
     else delete from orbiz.unlisted where asset_id=k; end if;
     if found then
      n:=n+1;
      insert into orbiz.actions(asset_id,title,owner_id,moderator,action,reason) values(k,t,who,u.nick,p_action,left(why,500));
     end if;
    end loop;
    return jsonb_build_object('removed',n);
   elsif p_action='trash' then
    return jsonb_build_object('removed',array(select asset_id from orbiz.unlisted),'items',coalesce((select jsonb_agg(jsonb_build_object('id',a.id,'title',a.title,'description',a.description,'author',b.nick,'ext',a.ext,'kind',a.kind,'size',a.size_bytes,'path',a.path,'mime',a.mime,'created_at',a.created_at)) from orbiz.assets a join orbiz.users b on b.id=a.uploader_id join orbiz.unlisted h on h.asset_id=a.id::text where a.status='ready'),'[]'));
   elsif p_action='history' then
    return jsonb_build_object('items',coalesce((select jsonb_agg(to_jsonb(a) order by created desc) from orbiz.actions a where not cleared),'[]'));
   elsif p_action='clear' and p_data->>'confirm'='ОЧИСТИТЬ' then
    update orbiz.actions set cleared=true,moderator=null where not cleared;
    get diagnostics n=row_count;
    delete from orbiz.actions where cleared and (owner_id is null or dismissed);
    return jsonb_build_object('deleted',n);
   elsif p_action='reports' then
    return jsonb_build_object('items',coalesce((select jsonb_agg(to_jsonb(a) order by resolved_at nulls first, created desc) from orbiz.reports a),'[]'));
   elsif p_action='resolve' then
    update orbiz.reports set resolved_at=now(),moderator=u.nick where id=k::uuid and resolved_at is null;
   else raise exception 'Проверьте действие и подтверждение.'; end if;
 end if;
 return jsonb_build_object('ok',true);
end $$;
revoke all on function public.library_action(text,text,jsonb) from public;
grant execute on function public.library_action(text,text,jsonb) to anon,authenticated;
-- Public profile fields only. Account permissions stay on the server.
alter table orbiz.users
  add column if not exists display_name text not null default '',
  add column if not exists bio text not null default '',
  add column if not exists banner text not null default 'orbit',
  add column if not exists avatar text not null default '';

create or replace function public.profile(p_nick text) returns jsonb
language plpgsql stable security definer set search_path = pg_catalog, orbiz, pg_temp as $$
declare
  u orbiz.users;
begin
  select * into u from orbiz.users
    where lower(nick)=lower(btrim(p_nick)) and not blocked;
  if u.id is null then
    raise exception 'Профиль недоступен.' using errcode='PT404';
  end if;
  return jsonb_build_object('profile',orbiz.public_user(u)||jsonb_build_object(
    'display_name',u.display_name,'bio',u.bio,'banner',u.banner,
    'avatar',u.avatar,'joined',to_char(u.created_at,'YYYY-MM')));
end $$;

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
commit;