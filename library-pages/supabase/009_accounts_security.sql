-- Orbiz Library: свободные места регистрации, защита входа, квоты хранилища, удаление аккаунтов.
-- Аддитивная миграция: существующие аккаунты, файлы и данные не изменяются.
-- Запускать после 001–008. Повторный запуск безопасен.

begin;

-- ───────────────────────────── Свободные места регистрации ─────────────────────────────

create table if not exists orbiz.registration (
  id boolean primary key default true check (id),
  open_slots int not null default 10 check (open_slots between 0 and 10000),
  updated_at timestamptz not null default now(),
  updated_by uuid references orbiz.users (id) on delete set null
);
insert into orbiz.registration (id) values (true) on conflict (id) do nothing;
alter table orbiz.registration enable row level security;
revoke all on orbiz.registration from public, anon, authenticated;

-- Индивидуальная квота (null = по умолчанию для роли).
alter table orbiz.users add column if not exists quota_bytes bigint
  check (quota_bytes is null or quota_bytes between 0 and 10737418240);

create index if not exists orbiz_assets_uploader on orbiz.assets (uploader_id, status);
create index if not exists orbiz_invites_created_by on orbiz.invites (created_by);
create index if not exists orbiz_invites_used_by on orbiz.invites (used_by);
create index if not exists orbiz_pit_chat_uid on orbiz.pit_chat (uid);
create index if not exists orbiz_pit_presence_uid on orbiz.pit_presence (uid);

-- ───────────────────────────── Вспомогательные функции ─────────────────────────────

-- IP клиента из заголовков PostgREST. Без заголовка — 'unknown': тогда лимит по IP не применяется,
-- иначе все клиенты попали бы в одну корзину и снова могли бы заблокировать вход друг другу.
create or replace function orbiz.client_ip() returns text
language plpgsql stable set search_path = pg_catalog, pg_temp as $$
declare
  h json;
  v text;
begin
  begin
    h := nullif(current_setting('request.headers', true), '')::json;
  exception when others then
    h := null;
  end;
  v := btrim(coalesce(h->>'cf-connecting-ip', h->>'x-real-ip', split_part(h->>'x-forwarded-for', ',', 1), ''));
  if v = '' or length(v) > 64 then
    return 'unknown';
  end if;
  return lower(v);
end
$$;

create or replace function orbiz.hits(p_bucket text, p_window interval) returns int
language sql stable security definer set search_path = pg_catalog, orbiz, pg_temp as $$
  select count(*)::int from orbiz.login_attempts where bucket = p_bucket and created_at > now() - p_window
$$;

create or replace function orbiz.quota_for(p_role text, p_quota bigint) returns bigint
language sql immutable set search_path = pg_catalog, pg_temp as $$
  select coalesce(p_quota, case when p_role = 'admin' then 2147483648 else 209715200 end)
$$;

create or replace function orbiz.used_bytes(p_user uuid) returns bigint
language sql stable security definer set search_path = pg_catalog, orbiz, pg_temp as $$
  select coalesce(sum(size_bytes), 0)::bigint from orbiz.assets where uploader_id = p_user and status in ('pending', 'ready')
$$;

-- Полное удаление аккаунта со связанными данными. Возвращает пути файлов для удаления из хранилища.
-- Закладки, сессии, друзья, комнаты, чат и приглашения в игры удаляются каскадом.
create or replace function orbiz.purge_user(p_id uuid) returns jsonb
language plpgsql volatile security definer set search_path = pg_catalog, orbiz, pg_temp as $$
declare
  v_paths jsonb;
  v_ids text[];
begin
  select coalesce(jsonb_agg(path), '[]'::jsonb), coalesce(array_agg(id::text), '{}')
    into v_paths, v_ids
  from orbiz.assets where uploader_id = p_id and status <> 'deleted';
  update orbiz.assets set status = 'deleted', deleted_at = now()
  where uploader_id = p_id and status <> 'deleted';
  delete from orbiz.unlisted where asset_id = any (v_ids);
  delete from orbiz.stars where user_id = p_id or asset_id = any (v_ids);
  delete from orbiz.reports where reporter = p_id;
  delete from orbiz.actions where owner_id = p_id;
  delete from orbiz.users where id = p_id;
  return v_paths;
end
$$;

-- ───────────────────────────── Вход ─────────────────────────────
-- Лимиты по паре «ник + IP», по IP и по нику. Общего счётчика больше нет:
-- раньше 300 ошибок с любых ников закрывали вход всем.

create or replace function public.login(p_nick text, p_password text) returns jsonb
language plpgsql volatile security definer set search_path = pg_catalog, orbiz, extensions, pg_temp as $$
declare
  v_key text := lower(btrim(left(coalesce(p_nick, ''), 24)));
  v_ip text := orbiz.client_ip();
  v_pair text := orbiz.sha('login-pair:' || v_key || '|' || v_ip);
  v_by_ip text := orbiz.sha('login-ip:' || v_ip);
  v_by_nick text := orbiz.sha('login-nick:' || v_key);
  v_user orbiz.users;
  v_ok boolean;
  v_dummy text := '$2a$10$CwTycUXWue0Thq9StjUM0uJ8DvVJ0mPkJPzHkPYBNPb/MmBBBKGyO';
begin
  if orbiz.hits(v_pair, interval '15 minutes') >= 8
     or (v_ip <> 'unknown' and orbiz.hits(v_by_ip, interval '15 minutes') >= 40)
     or orbiz.hits(v_by_nick, interval '15 minutes') >= 60 then
    return jsonb_build_object('error', 'Слишком много попыток. Подождите четверть часа.', 'status', 429);
  end if;
  delete from orbiz.login_attempts where created_at < now() - interval '1 day';
  select * into v_user from orbiz.users where lower(nick) = v_key;
  v_ok := extensions.crypt(left(coalesce(p_password, ''), 72), coalesce(v_user.password_hash, v_dummy)) = v_user.password_hash;
  if v_user.id is null or not coalesce(v_ok, false) or v_user.blocked then
    insert into orbiz.login_attempts (bucket) values (v_pair), (v_by_ip), (v_by_nick);
    return jsonb_build_object('error', 'Неверный ник или пароль.', 'status', 401);
  end if;
  return jsonb_build_object('token', orbiz.new_session(v_user), 'user', orbiz.public_user(v_user));
end
$$;

-- ───────────────────────────── Регистрация ─────────────────────────────
-- Без кода — пока есть свободные места; затем только по коду приглашения (автора или администратора).
-- Каждая попытка, включая успешную, учитывается в лимите по IP.

create or replace function public.register_with_invite(p_nick text, p_password text, p_code text) returns jsonb
language plpgsql volatile security definer set search_path = pg_catalog, orbiz, extensions, pg_temp as $$
declare
  v_nick text;
  v_role text;
  v_invite orbiz.invites;
  v_user orbiz.users;
  v_code text := btrim(coalesce(p_code, ''));
  v_ip text := orbiz.client_ip();
  v_by_ip text := orbiz.sha('register-ip:' || v_ip);
begin
  if v_ip <> 'unknown' and orbiz.hits(v_by_ip, interval '1 hour') >= 10 then
    return jsonb_build_object('error', 'Слишком много попыток регистрации. Попробуйте через час.', 'status', 429);
  end if;
  insert into orbiz.login_attempts (bucket) values (v_by_ip);
  begin
    v_nick := orbiz.clean_nick(p_nick);
    perform orbiz.check_password(p_password);
    if octet_length(p_password) > 72 then
      raise exception 'Пароль длиннее 72 байт.' using errcode = 'PT400';
    end if;
    if exists (select 1 from orbiz.users where lower(nick) = lower(v_nick)) then
      raise exception 'Этот ник уже занят.' using errcode = 'PT409';
    end if;
    if v_code = '' then
      update orbiz.registration set open_slots = open_slots - 1, updated_at = now()
      where id and open_slots > 0;
      if not found then
        raise exception 'Свободные места закончились. Регистрация открыта по коду приглашения.' using errcode = 'PT403';
      end if;
      v_role := 'author';
    else
      if v_code !~ '^[A-Za-z0-9_-]{20,80}$' then
        raise exception 'Код приглашения недействителен.' using errcode = 'PT400';
      end if;
      select * into v_invite from orbiz.invites
      where code_hash = orbiz.sha(v_code) and used_at is null and revoked_at is null
      for update;
      if v_invite.id is null then
        raise exception 'Код приглашения недействителен.' using errcode = 'PT400';
      end if;
      v_role := v_invite.role;
    end if;
    begin
      insert into orbiz.users (nick, password_hash, role)
      values (v_nick, extensions.crypt(p_password, extensions.gen_salt('bf', 10)), v_role)
      returning * into v_user;
    exception when unique_violation then
      raise exception 'Этот ник уже занят.' using errcode = 'PT409';
    end;
    if v_invite.id is not null then
      update orbiz.invites set used_by = v_user.id, used_at = now()
      where id = v_invite.id and used_at is null;
      if not found then
        raise exception 'Код приглашения недействителен.' using errcode = 'PT400';
      end if;
    end if;
  exception
    when sqlstate 'PT400' or sqlstate 'PT403' or sqlstate 'PT409' then
      return jsonb_build_object('error', sqlerrm, 'status',
        case sqlstate when 'PT409' then 409 when 'PT403' then 403 else 400 end);
  end;
  return jsonb_build_object('token', orbiz.new_session(v_user), 'user', orbiz.public_user(v_user));
end
$$;

create or replace function public.registration_status() returns jsonb
language sql stable security definer set search_path = pg_catalog, orbiz, pg_temp as $$
  select jsonb_build_object('slots', coalesce((select open_slots from orbiz.registration where id), 0))
$$;

-- ───────────────────────────── Админка ─────────────────────────────

create or replace function public.admin_registration(p_token text, p_slots int default null) returns jsonb
language plpgsql volatile security definer set search_path = pg_catalog, orbiz, pg_temp as $$
declare
  v_admin orbiz.users := orbiz.require_admin(p_token);
begin
  if p_slots is not null then
    if p_slots < 0 or p_slots > 10000 then
      raise exception 'Число мест: от 0 до 10000.' using errcode = 'PT400';
    end if;
    update orbiz.registration set open_slots = p_slots, updated_at = now(), updated_by = v_admin.id where id;
  end if;
  return jsonb_build_object('slots', (select open_slots from orbiz.registration where id));
end
$$;

-- Квота в мегабайтах; null — вернуть квоту по умолчанию.
create or replace function public.admin_set_quota(p_token text, p_nick text, p_mb int) returns jsonb
language plpgsql volatile security definer set search_path = pg_catalog, orbiz, pg_temp as $$
declare
  v_user orbiz.users;
begin
  perform orbiz.require_admin(p_token);
  if p_mb is not null and (p_mb < 0 or p_mb > 10240) then
    raise exception 'Квота: от 0 до 10240 МБ.' using errcode = 'PT400';
  end if;
  update orbiz.users set quota_bytes = p_mb::bigint * 1048576
  where lower(nick) = lower(btrim(coalesce(p_nick, '')))
  returning * into v_user;
  if v_user.id is null then
    raise exception 'Такого аккаунта нет.' using errcode = 'PT404';
  end if;
  return jsonb_build_object('used', orbiz.used_bytes(v_user.id), 'quota', orbiz.quota_for(v_user.role, v_user.quota_bytes));
end
$$;

create or replace function public.admin_list_users(p_token text, p_q text default '', p_role text default '', p_offset int default 0) returns jsonb
language plpgsql stable security definer set search_path = pg_catalog, orbiz, extensions, pg_temp as $$
declare
  v_q text := left(btrim(coalesce(p_q, '')), 24);
  v_like text := '%' || replace(replace(replace(left(btrim(coalesce(p_q, '')), 24), '\', '\\'), '%', '\%'), '_', '\_') || '%';
  v_role text := case when p_role in ('admin', 'author') then p_role else '' end;
  v_offset int := least(greatest(coalesce(p_offset, 0), 0), 10000);
begin
  perform orbiz.require_admin(p_token);
  return jsonb_build_object(
    'total', (select count(*) from orbiz.users),
    'admins', (select count(*) from orbiz.users where role = 'admin'),
    'slots', (select open_slots from orbiz.registration where id),
    'items', coalesce((
      select jsonb_agg(jsonb_build_object('nick', s.nick, 'role', s.role, 'blocked', s.blocked,
        'used', orbiz.used_bytes(s.id), 'quota', orbiz.quota_for(s.role, s.quota_bytes), 'custom_quota', s.quota_bytes is not null) order by s.nick)
      from (
        select * from orbiz.users
        where (v_q = '' or nick ilike v_like) and (v_role = '' or role = v_role)
        order by nick limit 40 offset v_offset
      ) s
    ), '[]'::jsonb),
    'more', exists (
      select 1 from orbiz.users
      where (v_q = '' or nick ilike v_like) and (v_role = '' or role = v_role)
      order by nick limit 1 offset v_offset + 40
    )
  );
end
$$;

-- ───────────────────────────── Загрузки: лимиты и квоты ─────────────────────────────

create or replace function public.svc_prepare_upload(
  p_token text, p_title text, p_description text, p_filename text, p_mime text, p_size bigint
) returns jsonb
language plpgsql volatile security definer set search_path = pg_catalog, orbiz, extensions, pg_temp as $$
declare
  v_user orbiz.users := orbiz.require_user(p_token);
  v_ext text := lower(substring(coalesce(p_filename, '') from '\.([A-Za-z0-9]+)$'));
  v_kind text;
  v_mime text := lower(split_part(coalesce(p_mime, ''), ';', 1));
  v_title text := btrim(coalesce(p_title, ''));
  v_id uuid := gen_random_uuid();
  v_path text;
  v_used bigint;
  v_quota bigint;
begin
  v_kind := case v_ext
    when 'png' then 'sprite' when 'gif' then 'sprite' when 'webp' then 'sprite'
    when 'jpg' then 'sprite' when 'jpeg' then 'sprite'
    when 'glb' then 'model' when 'gltf' then 'model'
    when 'orbiz' then 'project'
  end;
  if v_kind is null then
    raise exception 'Можно загружать PNG, GIF, WebP, JPEG, GLB, GLTF и ORBIZ.' using errcode = 'PT415';
  end if;
  if not (
    (v_ext = 'png' and v_mime = 'image/png') or
    (v_ext = 'gif' and v_mime = 'image/gif') or
    (v_ext = 'webp' and v_mime = 'image/webp') or
    (v_ext in ('jpg', 'jpeg') and v_mime = 'image/jpeg') or
    (v_ext = 'glb' and v_mime in ('model/gltf-binary', 'application/octet-stream')) or
    (v_ext = 'gltf' and v_mime in ('model/gltf+json', 'application/json', 'application/octet-stream')) or
    (v_ext = 'orbiz' and v_mime in ('application/json', 'application/octet-stream'))
  ) then
    raise exception 'Тип файла не совпадает с расширением.' using errcode = 'PT415';
  end if;
  if p_size is null or p_size <= 0 or p_size > 52428800 then
    raise exception 'Файл должен быть не больше 50 МБ.' using errcode = 'PT413';
  end if;
  if char_length(v_title) < 1 or char_length(v_title) > 80 then
    raise exception 'Название: от 1 до 80 символов.' using errcode = 'PT400';
  end if;
  perform 1 from orbiz.users where id = v_user.id for update;
  update orbiz.assets set status = 'deleted', deleted_at = now()
  where uploader_id = v_user.id and status = 'pending' and created_at < now() - interval '1 hour';
  if (select count(*) from orbiz.assets where uploader_id = v_user.id and status = 'pending') >= 3 then
    raise exception 'Дождитесь окончания текущих загрузок.' using errcode = 'PT429';
  end if;
  if (select count(*) from orbiz.assets where uploader_id = v_user.id and created_at > now() - interval '1 hour') >= 20
     or (select count(*) from orbiz.assets where uploader_id = v_user.id and created_at > now() - interval '1 day') >= 60 then
    raise exception 'Слишком много загрузок. Попробуйте позже.' using errcode = 'PT429';
  end if;
  v_used := orbiz.used_bytes(v_user.id);
  v_quota := orbiz.quota_for(v_user.role, v_user.quota_bytes);
  if v_used + p_size > v_quota then
    raise exception 'Хранилище заполнено: занято % из % МБ.', round(v_used / 1048576.0, 1), round(v_quota / 1048576.0)
      using errcode = 'PT413';
  end if;
  v_path := 'uploads/' || replace(v_id::text, '-', '') || '/' || orbiz.random_token(16) || '.' || v_ext;
  insert into orbiz.assets (id, title, description, kind, ext, mime, size_bytes, path, uploader_id)
  values (v_id, v_title, left(btrim(coalesce(p_description, '')), 500), v_kind, v_ext,
          case when v_ext = 'glb' then 'model/gltf-binary' when v_ext = 'gltf' then 'model/gltf+json' else v_mime end,
          p_size, v_path, v_user.id);
  return jsonb_build_object('id', v_id, 'path', v_path, 'kind', v_kind);
end
$$;

create or replace function public.my_assets(p_token text) returns jsonb
language plpgsql stable security definer set search_path = pg_catalog, orbiz, extensions, pg_temp as $$
declare
  v_user orbiz.users := orbiz.require_user(p_token);
begin
  return jsonb_build_object(
    'used', orbiz.used_bytes(v_user.id),
    'quota', orbiz.quota_for(v_user.role, v_user.quota_bytes),
    'items', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', a.id, 'title', a.title, 'kind', a.kind, 'description', a.description,
        'removed', exists (select from orbiz.unlisted where asset_id = a.id::text), 'ext', a.ext, 'mime', a.mime,
        'size', a.size_bytes, 'path', a.path, 'status', a.status, 'created_at', a.created_at
      ) order by a.created_at desc)
      from orbiz.assets a where a.uploader_id = v_user.id and a.status <> 'deleted'
    ), '[]'::jsonb));
end
$$;

-- ───────────────────────────── Удаление аккаунтов (через Edge Function) ─────────────────────────────

-- Удаление своего аккаунта: нужен пароль и ник. Администратор свой аккаунт так удалить не может.
-- Ошибки пароля возвращаются в JSON, чтобы счётчик попыток сохранялся.
create or replace function public.svc_delete_account(p_token text, p_password text, p_confirm text) returns jsonb
language plpgsql volatile security definer set search_path = pg_catalog, orbiz, extensions, pg_temp as $$
declare
  v_user orbiz.users := orbiz.require_user(p_token);
  v_bucket text := orbiz.sha('delete-account:' || v_user.id::text);
begin
  if v_user.role = 'admin' then
    return jsonb_build_object('error', 'Аккаунт администратора нельзя удалить из профиля. Это защищает от случайной потери доступа.', 'status', 403);
  end if;
  if orbiz.hits(v_bucket, interval '15 minutes') >= 5 then
    return jsonb_build_object('error', 'Слишком много попыток. Подождите четверть часа.', 'status', 429);
  end if;
  if lower(btrim(coalesce(p_confirm, ''))) <> lower(v_user.nick) then
    return jsonb_build_object('error', 'Введите свой ник для подтверждения.', 'status', 400);
  end if;
  if extensions.crypt(left(coalesce(p_password, ''), 72), v_user.password_hash) <> v_user.password_hash then
    insert into orbiz.login_attempts (bucket) values (v_bucket);
    return jsonb_build_object('error', 'Неверный пароль.', 'status', 401);
  end if;
  return jsonb_build_object('ok', true, 'paths', orbiz.purge_user(v_user.id));
end
$$;

create or replace function public.svc_admin_delete_user(p_token text, p_nick text) returns jsonb
language plpgsql volatile security definer set search_path = pg_catalog, orbiz, extensions, pg_temp as $$
declare
  v_admin orbiz.users := orbiz.require_admin(p_token);
  v_id uuid;
begin
  select id into v_id from orbiz.users
  where lower(nick) = lower(btrim(coalesce(p_nick, ''))) and role <> 'admin' and id <> v_admin.id;
  if v_id is null then
    raise exception 'Такого аккаунта нет или это администратор.' using errcode = 'PT404';
  end if;
  return jsonb_build_object('ok', true, 'paths', orbiz.purge_user(v_id));
end
$$;

-- ───────────────────────────── Права ─────────────────────────────

revoke all on function orbiz.client_ip(), orbiz.hits(text, interval), orbiz.quota_for(text, bigint),
  orbiz.used_bytes(uuid), orbiz.purge_user(uuid) from public, anon, authenticated;
revoke all on function orbiz.queue_ready(), orbiz.prune_rooms() from public, anon, authenticated;

revoke all on function public.registration_status() from public;
revoke all on function public.admin_registration(text, int) from public;
revoke all on function public.admin_set_quota(text, text, int) from public;
revoke all on function public.svc_delete_account(text, text, text) from public, anon, authenticated;
revoke all on function public.svc_admin_delete_user(text, text) from public, anon, authenticated;
revoke all on function public.svc_prepare_upload(text, text, text, text, text, bigint) from public, anon, authenticated;

grant execute on function public.registration_status() to anon, authenticated;
grant execute on function public.admin_registration(text, int) to anon, authenticated;
grant execute on function public.admin_set_quota(text, text, int) to anon, authenticated;
grant execute on function public.svc_delete_account(text, text, text) to service_role;
grant execute on function public.svc_admin_delete_user(text, text) to service_role;
grant execute on function public.svc_prepare_upload(text, text, text, text, text, bigint) to service_role;

notify pgrst, 'reload schema';

commit;
