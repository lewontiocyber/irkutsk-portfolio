-- Orbiz Library: бэкенд на Supabase без Node-сервера.
-- Аддитивная миграция: создаёт только новую схему orbiz и новые функции в public.
-- Существующие таблицы и функции не удаляются и не изменяются.
-- Запускать в Supabase → SQL Editor целиком, один раз.

create schema if not exists extensions;
create extension if not exists pgcrypto with schema extensions;

create schema if not exists orbiz;
revoke all on schema orbiz from public;

-- ───────────────────────────── Таблицы (закрыты RLS, без политик) ─────────────────────────────

create table if not exists orbiz.users (
  id uuid primary key default gen_random_uuid(),
  nick text not null,
  password_hash text not null,
  role text not null check (role in ('author', 'admin')),
  blocked boolean not null default false,
  created_at timestamptz not null default now()
);
create unique index if not exists orbiz_users_nick_lower on orbiz.users (lower(nick));

create table if not exists orbiz.sessions (
  token_hash text primary key,
  user_id uuid not null references orbiz.users (id) on delete cascade,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);
create index if not exists orbiz_sessions_user on orbiz.sessions (user_id);

create table if not exists orbiz.invites (
  id uuid primary key default gen_random_uuid(),
  code_hash text not null unique,
  role text not null check (role in ('author', 'admin')),
  created_by uuid not null references orbiz.users (id) on delete cascade,
  used_by uuid references orbiz.users (id) on delete set null,
  used_at timestamptz,
  revoked_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists orbiz.login_attempts (
  id bigint generated always as identity primary key,
  bucket text not null,
  created_at timestamptz not null default now()
);
create index if not exists orbiz_login_attempts_bucket on orbiz.login_attempts (bucket, created_at);

create table if not exists orbiz.assets (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  kind text not null check (kind in ('sprite', 'model', 'project')),
  ext text not null,
  mime text not null,
  size_bytes bigint not null check (size_bytes > 0 and size_bytes <= 52428800),
  path text not null unique,
  uploader_id uuid references orbiz.users (id) on delete set null,
  status text not null default 'pending' check (status in ('pending', 'ready', 'deleted')),
  created_at timestamptz not null default now(),
  ready_at timestamptz,
  deleted_at timestamptz,
  deleted_by uuid references orbiz.users (id) on delete set null
);
create index if not exists orbiz_assets_status on orbiz.assets (status, created_at desc);

alter table orbiz.users enable row level security;
alter table orbiz.sessions enable row level security;
alter table orbiz.invites enable row level security;
alter table orbiz.login_attempts enable row level security;
alter table orbiz.assets enable row level security;

revoke all on all tables in schema orbiz from public;
revoke all on all sequences in schema orbiz from public;

-- ───────────────────────────── Вспомогательные функции (недоступны извне) ─────────────────────────────

create or replace function orbiz.sha(p_value text) returns text
language sql immutable set search_path = pg_catalog, extensions, pg_temp as $$
  select encode(extensions.digest(convert_to(p_value, 'utf8'), 'sha256'), 'hex')
$$;

create or replace function orbiz.random_token(p_bytes int) returns text
language sql volatile set search_path = pg_catalog, extensions, pg_temp as $$
  select rtrim(translate(encode(extensions.gen_random_bytes(p_bytes), 'base64'), '+/', '-_'), '=')
$$;

-- Пользователь по токену сессии; null, если токена нет, он истёк или аккаунт заблокирован.
create or replace function orbiz.session_user(p_token text) returns orbiz.users
language plpgsql stable security definer set search_path = pg_catalog, orbiz, extensions, pg_temp as $$
declare
  v_user orbiz.users;
begin
  if p_token is null or p_token !~ '^[A-Za-z0-9_-]{43}$' then
    return null;
  end if;
  select u.* into v_user
  from orbiz.sessions s join orbiz.users u on u.id = s.user_id
  where s.token_hash = orbiz.sha(p_token) and s.expires_at > now() and not u.blocked;
  return v_user;
end
$$;

create or replace function orbiz.require_user(p_token text) returns orbiz.users
language plpgsql stable security definer set search_path = pg_catalog, orbiz, extensions, pg_temp as $$
declare
  v_user orbiz.users := orbiz.session_user(p_token);
begin
  if v_user.id is null then
    raise exception 'Войдите в аккаунт.' using errcode = 'PT401';
  end if;
  return v_user;
end
$$;

create or replace function orbiz.require_admin(p_token text) returns orbiz.users
language plpgsql stable security definer set search_path = pg_catalog, orbiz, extensions, pg_temp as $$
declare
  v_user orbiz.users := orbiz.require_user(p_token);
begin
  if v_user.role <> 'admin' then
    raise exception 'Этот раздел доступен администраторам.' using errcode = 'PT403';
  end if;
  return v_user;
end
$$;

-- Счётчик попыток: не больше p_limit за 15 минут в одном «ведре».
create or replace function orbiz.throttle(p_bucket text, p_limit int) returns void
language plpgsql volatile security definer set search_path = pg_catalog, orbiz, extensions, pg_temp as $$
declare
  v_n int;
begin
  delete from orbiz.login_attempts where created_at < now() - interval '1 day';
  select count(*) into v_n from orbiz.login_attempts
  where bucket = p_bucket and created_at > now() - interval '15 minutes';
  if v_n >= p_limit then
    raise exception 'Слишком много попыток. Подождите четверть часа.' using errcode = 'PT429';
  end if;
end
$$;

create or replace function orbiz.fail(p_bucket text) returns void
language sql volatile security definer set search_path = pg_catalog, orbiz, extensions, pg_temp as $$
  insert into orbiz.login_attempts (bucket) values (p_bucket)
$$;

create or replace function orbiz.clean_nick(p_nick text) returns text
language plpgsql immutable set search_path = pg_catalog, pg_temp as $$
declare
  v_nick text := btrim(coalesce(p_nick, ''));
begin
  if v_nick !~ '^[[:alnum:]_-]{3,24}$' then
    raise exception 'Ник: от 3 до 24 букв, цифр, _ или -.' using errcode = 'PT400';
  end if;
  return v_nick;
end
$$;

create or replace function orbiz.check_password(p_password text) returns void
language plpgsql immutable set search_path = pg_catalog, pg_temp as $$
begin
  -- bcrypt учитывает только первые 72 байта, поэтому длиннее не принимаем.
  if p_password is null or char_length(p_password) < 10 or char_length(p_password) > 72 then
    raise exception 'Пароль: от 10 до 72 символов.' using errcode = 'PT400';
  end if;
end
$$;

create or replace function orbiz.new_session(p_user orbiz.users) returns text
language plpgsql volatile security definer set search_path = pg_catalog, orbiz, extensions, pg_temp as $$
declare
  v_token text := orbiz.random_token(32);
begin
  delete from orbiz.sessions where expires_at <= now();
  insert into orbiz.sessions (token_hash, user_id, expires_at)
  values (orbiz.sha(v_token), p_user.id, now() + interval '30 days');
  return v_token;
end
$$;

create or replace function orbiz.public_user(p_user orbiz.users) returns jsonb
language sql immutable set search_path = pg_catalog, orbiz, pg_temp as $$
  select jsonb_build_object('nick', p_user.nick, 'role', p_user.role)
$$;

-- ───────────────────────────── RPC для сайта (anon) ─────────────────────────────

-- Важно: неудачные попытки должны сохраниться, поэтому функция НЕ бросает исключение
-- (оно откатило бы запись счётчика), а возвращает {"error": ..., "status": ...}.
create or replace function public.login(p_nick text, p_password text) returns jsonb
language plpgsql volatile security definer set search_path = pg_catalog, orbiz, extensions, pg_temp as $$
declare
  v_bucket text := orbiz.sha('login:' || lower(btrim(left(coalesce(p_nick, ''), 24))));
  v_user orbiz.users;
  v_ok boolean;
  v_dummy text := '$2a$10$CwTycUXWue0Thq9StjUM0uJ8DvVJ0mPkJPzHkPYBNPb/MmBBBKGyO';
begin
  begin
    perform orbiz.throttle(v_bucket, 8);
    perform orbiz.throttle('login:global', 300);
  exception when sqlstate 'PT429' then
    return jsonb_build_object('error', 'Слишком много попыток. Подождите четверть часа.', 'status', 429);
  end;
  select * into v_user from orbiz.users where lower(nick) = lower(btrim(coalesce(p_nick, '')));
  v_ok := extensions.crypt(left(coalesce(p_password, ''), 72), coalesce(v_user.password_hash, v_dummy)) = v_user.password_hash;
  if v_user.id is null or not coalesce(v_ok, false) or v_user.blocked then
    perform orbiz.fail(v_bucket);
    perform orbiz.fail('login:global');
    return jsonb_build_object('error', 'Неверный ник или пароль.', 'status', 401);
  end if;
  return jsonb_build_object('token', orbiz.new_session(v_user), 'user', orbiz.public_user(v_user));
end
$$;

-- Как и login, возвращает ошибки регистрации в JSON, чтобы счётчик попыток сохранялся.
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
    if v_code !~ '^[A-Za-z0-9_-]{20,80}$' then
      raise exception 'Код приглашения недействителен.' using errcode = 'PT400';
    end if;
    select * into v_invite from orbiz.invites
    where code_hash = orbiz.sha(v_code) and used_at is null and revoked_at is null
    for update;
    if v_invite.id is null then
      raise exception 'Код приглашения недействителен.' using errcode = 'PT400';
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
    update orbiz.invites set used_by = v_user.id, used_at = now()
    where id = v_invite.id and used_at is null;
    if not found then
      raise exception 'Код приглашения недействителен.' using errcode = 'PT400';
    end if;
  exception
    when sqlstate 'PT400' or sqlstate 'PT409' then
      perform orbiz.fail('register');
      return jsonb_build_object('error', sqlerrm, 'status', case when sqlstate = 'PT409' then 409 else 400 end);
  end;
  return jsonb_build_object('token', orbiz.new_session(v_user), 'user', orbiz.public_user(v_user));
end
$$;

create or replace function public.logout(p_token text) returns jsonb
language plpgsql volatile security definer set search_path = pg_catalog, orbiz, extensions, pg_temp as $$
begin
  if p_token ~ '^[A-Za-z0-9_-]{43}$' then
    delete from orbiz.sessions where token_hash = orbiz.sha(p_token);
  end if;
  return jsonb_build_object('ok', true);
end
$$;

create or replace function public.me(p_token text) returns jsonb
language plpgsql stable security definer set search_path = pg_catalog, orbiz, extensions, pg_temp as $$
declare
  v_user orbiz.users := orbiz.session_user(p_token);
begin
  return jsonb_build_object('user', case when v_user.id is null then null else orbiz.public_user(v_user) end);
end
$$;

create or replace function public.admin_create_invite(p_token text, p_role text default 'author') returns jsonb
language plpgsql volatile security definer set search_path = pg_catalog, orbiz, extensions, pg_temp as $$
declare
  v_admin orbiz.users := orbiz.require_admin(p_token);
  v_code text;
  v_open int;
begin
  if p_role is null or p_role not in ('author', 'admin') then
    raise exception 'Неизвестная роль.' using errcode = 'PT400';
  end if;
  select count(*) into v_open from orbiz.invites
  where role = p_role and used_at is null and revoked_at is null and created_by = v_admin.id;
  if v_open >= 12 then
    raise exception 'Слишком много неиспользованных кодов. Сначала передайте уже созданные.' using errcode = 'PT429';
  end if;
  v_code := orbiz.random_token(18);
  insert into orbiz.invites (code_hash, role, created_by) values (orbiz.sha(v_code), p_role, v_admin.id);
  return jsonb_build_object('code', v_code, 'role', p_role);
end
$$;

create or replace function public.admin_list_invites(p_token text) returns jsonb
language plpgsql stable security definer set search_path = pg_catalog, orbiz, extensions, pg_temp as $$
begin
  perform orbiz.require_admin(p_token);
  return jsonb_build_object('items', coalesce((
    select jsonb_agg(jsonb_build_object(
      'id', i.id, 'role', i.role, 'created_at', i.created_at,
      'created_by', c.nick, 'used_by', u.nick, 'used_at', i.used_at,
      'revoked', i.revoked_at is not null
    ) order by i.created_at desc)
    from (select * from orbiz.invites order by created_at desc limit 200) i
    join orbiz.users c on c.id = i.created_by
    left join orbiz.users u on u.id = i.used_by
  ), '[]'::jsonb));
end
$$;

-- Отзыв неиспользованного кода. Использованный код отозвать нельзя (аккаунт уже создан).
create or replace function public.admin_revoke_invite(p_token text, p_id uuid) returns jsonb
language plpgsql volatile security definer set search_path = pg_catalog, orbiz, extensions, pg_temp as $$
begin
  perform orbiz.require_admin(p_token);
  update orbiz.invites set revoked_at = now()
  where id = p_id and used_at is null and revoked_at is null;
  if not found then
    raise exception 'Код не найден или уже использован.' using errcode = 'PT404';
  end if;
  return jsonb_build_object('ok', true);
end
$$;

create or replace function public.admin_list_users(p_token text, p_q text default '', p_role text default '', p_offset int default 0) returns jsonb
language plpgsql stable security definer set search_path = pg_catalog, orbiz, extensions, pg_temp as $$
declare
  v_q text := left(btrim(coalesce(p_q, '')), 24);
  v_role text := case when p_role in ('admin', 'author') then p_role else '' end;
  v_offset int := least(greatest(coalesce(p_offset, 0), 0), 10000);
begin
  perform orbiz.require_admin(p_token);
  return jsonb_build_object(
    'total', (select count(*) from orbiz.users),
    'admins', (select count(*) from orbiz.users where role = 'admin'),
    'items', coalesce((
      select jsonb_agg(jsonb_build_object('nick', s.nick, 'role', s.role, 'blocked', s.blocked) order by s.nick)
      from (
        select nick, role, blocked from orbiz.users
        where (v_q = '' or nick ilike '%' || replace(replace(replace(v_q, '\', '\\'), '%', '\%'), '_', '\_') || '%')
          and (v_role = '' or role = v_role)
        order by nick limit 40 offset v_offset
      ) s
    ), '[]'::jsonb),
    'more', (
      select count(*) from (
        select 1 from orbiz.users
        where (v_q = '' or nick ilike '%' || replace(replace(replace(v_q, '\', '\\'), '%', '\%'), '_', '\_') || '%')
          and (v_role = '' or role = v_role)
        order by nick limit 1 offset v_offset + 40
      ) m
    ) = 1
  );
end
$$;

-- Блокировка аккаунта: вход запрещён, все его сессии удаляются. Админа заблокировать нельзя.
create or replace function public.admin_set_blocked(p_token text, p_nick text, p_blocked boolean) returns jsonb
language plpgsql volatile security definer set search_path = pg_catalog, orbiz, extensions, pg_temp as $$
declare
  v_id uuid;
begin
  perform orbiz.require_admin(p_token);
  select id into v_id from orbiz.users where lower(nick) = lower(btrim(coalesce(p_nick, ''))) and role <> 'admin';
  if v_id is null then
    raise exception 'Такого аккаунта нет или это администратор.' using errcode = 'PT404';
  end if;
  update orbiz.users set blocked = coalesce(p_blocked, true) where id = v_id;
  if coalesce(p_blocked, true) then
    delete from orbiz.sessions where user_id = v_id;
  end if;
  return jsonb_build_object('ok', true);
end
$$;

create or replace function public.profile(p_nick text) returns jsonb
language plpgsql stable security definer set search_path = pg_catalog, orbiz, extensions, pg_temp as $$
declare
  v_user orbiz.users;
begin
  select * into v_user from orbiz.users where lower(nick) = lower(btrim(coalesce(p_nick, ''))) and not blocked;
  if v_user.id is null then
    raise exception 'Такого аккаунта нет.' using errcode = 'PT404';
  end if;
  return jsonb_build_object('profile', orbiz.public_user(v_user));
end
$$;

-- Каталог загруженных файлов (только готовые). Путь ведёт в публичный bucket orbiz-library.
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
      select * from orbiz.assets where status = 'ready'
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
      'id', a.id, 'title', a.title, 'kind', a.kind, 'ext', a.ext, 'mime', a.mime,
      'size', a.size_bytes, 'path', a.path, 'status', a.status, 'created_at', a.created_at
    ) order by a.created_at desc)
    from orbiz.assets a where a.uploader_id = v_user.id and a.status <> 'deleted'
  ), '[]'::jsonb));
end
$$;

-- ───────────────────────────── RPC только для Edge Function (service_role) ─────────────────────────────

-- Проверка типа/размера и резервирование записи. Возвращает путь в bucket.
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
  v_recent int;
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
  select count(*) into v_recent from orbiz.assets
  where uploader_id = v_user.id and created_at > now() - interval '1 hour';
  if v_recent >= 60 then
    raise exception 'Слишком много загрузок за час. Попробуйте позже.' using errcode = 'PT429';
  end if;
  -- Брошенные незавершённые загрузки этого пользователя старше суток убираем из списка.
  update orbiz.assets set status = 'deleted', deleted_at = now()
  where uploader_id = v_user.id and status = 'pending' and created_at < now() - interval '1 day';
  v_path := 'uploads/' || replace(v_id::text, '-', '') || '/' || orbiz.random_token(16) || '.' || v_ext;
  insert into orbiz.assets (id, title, description, kind, ext, mime, size_bytes, path, uploader_id)
  values (v_id, v_title, left(btrim(coalesce(p_description, '')), 500), v_kind, v_ext,
          case when v_ext = 'glb' then 'model/gltf-binary' when v_ext = 'gltf' then 'model/gltf+json' else v_mime end,
          p_size, v_path, v_user.id);
  return jsonb_build_object('id', v_id, 'path', v_path, 'kind', v_kind);
end
$$;

-- Путь незавершённой загрузки (только своей или для админа), чтобы Edge Function проверила файл.
create or replace function public.svc_upload_info(p_token text, p_id uuid) returns jsonb
language plpgsql stable security definer set search_path = pg_catalog, orbiz, extensions, pg_temp as $$
declare
  v_user orbiz.users := orbiz.require_user(p_token);
  v_asset orbiz.assets;
begin
  select * into v_asset from orbiz.assets where id = p_id and status = 'pending';
  if v_asset.id is null or (v_asset.uploader_id <> v_user.id and v_user.role <> 'admin') then
    raise exception 'Загрузка не найдена.' using errcode = 'PT404';
  end if;
  return jsonb_build_object('path', v_asset.path, 'ext', v_asset.ext, 'size', v_asset.size_bytes);
end
$$;

-- Подтверждение: файл реально загружен и его размер совпадает с заявленным.
create or replace function public.svc_finish_upload(p_token text, p_id uuid, p_actual_size bigint) returns jsonb
language plpgsql volatile security definer set search_path = pg_catalog, orbiz, extensions, pg_temp as $$
declare
  v_user orbiz.users := orbiz.require_user(p_token);
  v_asset orbiz.assets;
begin
  select * into v_asset from orbiz.assets where id = p_id and status = 'pending' for update;
  if v_asset.id is null or (v_asset.uploader_id <> v_user.id and v_user.role <> 'admin') then
    raise exception 'Загрузка не найдена.' using errcode = 'PT404';
  end if;
  if p_actual_size is null or p_actual_size <= 0 or p_actual_size > 52428800 or p_actual_size <> v_asset.size_bytes then
    update orbiz.assets set status = 'deleted', deleted_at = now() where id = p_id;
    return jsonb_build_object('ok', false, 'path', v_asset.path, 'error', 'Размер загруженного файла не совпадает.');
  end if;
  update orbiz.assets set status = 'ready', ready_at = now() where id = p_id;
  return jsonb_build_object('ok', true, 'id', p_id, 'path', v_asset.path);
end
$$;

-- Удаление: только админ. Помечает запись удалённой и возвращает путь, чтобы Edge Function стёрла объект.
create or replace function public.svc_admin_delete_asset(p_token text, p_id uuid) returns jsonb
language plpgsql volatile security definer set search_path = pg_catalog, orbiz, extensions, pg_temp as $$
declare
  v_admin orbiz.users := orbiz.require_admin(p_token);
  v_path text;
begin
  update orbiz.assets set status = 'deleted', deleted_at = now(), deleted_by = v_admin.id
  where id = p_id and status <> 'deleted'
  returning path into v_path;
  if v_path is null then
    raise exception 'Файл не найден.' using errcode = 'PT404';
  end if;
  return jsonb_build_object('ok', true, 'path', v_path);
end
$$;

-- Пути брошенных загрузок (для очистки хранилища служебным вызовом).
create or replace function public.svc_stale_uploads() returns jsonb
language sql stable security definer set search_path = pg_catalog, orbiz, extensions, pg_temp as $$
  select coalesce(jsonb_agg(path), '[]'::jsonb) from orbiz.assets
  where (status = 'pending' and created_at < now() - interval '1 day')
     or (status = 'deleted' and deleted_at > now() - interval '30 days')
$$;

-- ───────────────────────────── Права ─────────────────────────────

revoke all on all functions in schema orbiz from public, anon, authenticated;

revoke all on function public.login(text, text) from public;
revoke all on function public.register_with_invite(text, text, text) from public;
revoke all on function public.logout(text) from public;
revoke all on function public.me(text) from public;
revoke all on function public.admin_create_invite(text, text) from public;
revoke all on function public.admin_list_invites(text) from public;
revoke all on function public.admin_revoke_invite(text, uuid) from public;
revoke all on function public.admin_list_users(text, text, text, int) from public;
revoke all on function public.admin_set_blocked(text, text, boolean) from public;
revoke all on function public.profile(text) from public;
revoke all on function public.list_assets(int, int) from public;
revoke all on function public.my_assets(text) from public;
revoke all on function public.svc_prepare_upload(text, text, text, text, text, bigint) from public, anon, authenticated;
revoke all on function public.svc_upload_info(text, uuid) from public, anon, authenticated;
revoke all on function public.svc_finish_upload(text, uuid, bigint) from public, anon, authenticated;
revoke all on function public.svc_admin_delete_asset(text, uuid) from public, anon, authenticated;
revoke all on function public.svc_stale_uploads() from public, anon, authenticated;

grant execute on function public.login(text, text) to anon, authenticated;
grant execute on function public.register_with_invite(text, text, text) to anon, authenticated;
grant execute on function public.logout(text) to anon, authenticated;
grant execute on function public.me(text) to anon, authenticated;
grant execute on function public.admin_create_invite(text, text) to anon, authenticated;
grant execute on function public.admin_list_invites(text) to anon, authenticated;
grant execute on function public.admin_revoke_invite(text, uuid) to anon, authenticated;
grant execute on function public.admin_list_users(text, text, text, int) to anon, authenticated;
grant execute on function public.admin_set_blocked(text, text, boolean) to anon, authenticated;
grant execute on function public.profile(text) to anon, authenticated;
grant execute on function public.list_assets(int, int) to anon, authenticated;
grant execute on function public.my_assets(text) to anon, authenticated;

grant execute on function public.svc_prepare_upload(text, text, text, text, text, bigint) to service_role;
grant execute on function public.svc_upload_info(text, uuid) to service_role;
grant execute on function public.svc_finish_upload(text, uuid, bigint) to service_role;
grant execute on function public.svc_admin_delete_asset(text, uuid) to service_role;
grant execute on function public.svc_stale_uploads() to service_role;

-- Схема orbiz не должна быть открыта через API: в Supabase в Settings → API
-- в списке Exposed schemas оставьте только public (и graphql_public).
