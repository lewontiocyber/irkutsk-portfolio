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

insert into users (id, nick, password_hash, role)
values (
  'levomemo000000000000000000000001',
  'levomemo',
  'scrypt$16384$8$1$38ded82e6257c66d5e389b93917b3f17$73482f6593f08da90d5e4c82664d871a13c87b36b53d3df2cd26804881cbe5b7dd39789548ecc649d102be4fc30f338f3a9ef91d8d24507f95927875da040bd7',
  'admin'
);
