create table if not exists users (
  id text primary key,
  nick text not null unique,
  password_hash text not null,
  role text not null check (role in ('author', 'admin')),
  created_at timestamptz not null default now()
);

create unique index if not exists users_nick_lower on users (lower(nick));

create table if not exists sessions (
  token_hash text primary key,
  user_id text not null references users (id),
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

create index if not exists sessions_user on sessions (user_id);

create table if not exists invites (
  code_hash text primary key,
  role text not null check (role in ('author', 'admin')),
  created_by text not null references users (id),
  used_by text references users (id),
  used_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists login_attempts (
  id bigint generated always as identity primary key,
  nick_hash text not null,
  ip_hash text not null,
  created_at timestamptz not null default now()
);

create index if not exists login_attempts_recent on login_attempts (created_at);
