create table orbiz.friendships (
 a uuid references orbiz.users on delete cascade,
 b uuid references orbiz.users on delete cascade,
 sender uuid not null, accepted boolean not null default false,
 primary key(a,b), check(a<b and sender in (a,b))
);
create index friendship_b on orbiz.friendships(b);
create table orbiz.pit_rooms (
 id uuid primary key default gen_random_uuid(), owner_id uuid not null references orbiz.users on delete cascade,
 code text unique not null default upper(left(gen_random_uuid()::text,8)),
 expires timestamptz not null default now()+interval '8 hours'
);
create index pit_owner on orbiz.pit_rooms(owner_id);
create unlogged table orbiz.pit_presence (
 room uuid references orbiz.pit_rooms on delete cascade, uid uuid references orbiz.users on delete cascade,
 player uuid not null default gen_random_uuid(), seen timestamptz not null default now(), packet jsonb,
 primary key(room,uid)
);
create table orbiz.pit_chat (
 room uuid references orbiz.pit_rooms on delete cascade, uid uuid references orbiz.users on delete cascade,
 stamp bigint generated always as identity, sent timestamptz default now(), body text not null,
 primary key(room,stamp)
);
alter table orbiz.friendships enable row level security;
alter table orbiz.pit_rooms enable row level security;
alter table orbiz.pit_presence enable row level security;
alter table orbiz.pit_chat enable row level security;
revoke all on orbiz.friendships,orbiz.pit_rooms,orbiz.pit_presence,orbiz.pit_chat from public,anon,authenticated;

create function public.orbiz_social(p_token text,p_action text,p_data jsonb default '{}')
returns jsonb language plpgsql security definer set search_path=pg_catalog,orbiz,pg_temp as $$
declare
 me orbiz.users:=orbiz.session_user(p_token);
 other_id uuid; r orbiz.pit_rooms; pid uuid; msg text; outgoing jsonb;
begin
 if me.id is null then raise sqlstate 'PT401' using message='Войди в аккаунт Orbiz'; end if;
 if p_action in ('friends','request','remove','accept') then
  if p_action<>'friends' then
   select id into other_id from orbiz.users where lower(nick)=lower(trim(p_data->>'nick')) and not blocked and id<>me.id;
   if other_id is null then raise exception 'Проверь ник друга'; end if;
   if p_action='request' then
    if (select count(*) from orbiz.friendships where sender=me.id and not accepted)>=50 then raise exception 'Слишком много заявок'; end if;
    insert into orbiz.friendships(a,b,sender) values(least(me.id,other_id),greatest(me.id,other_id),me.id) on conflict do nothing;
   elsif p_action='accept' then
    update orbiz.friendships set accepted=true where a=least(me.id,other_id) and b=greatest(me.id,other_id) and sender=other_id;
   else
    delete from orbiz.friendships where a=least(me.id,other_id) and b=greatest(me.id,other_id);
   end if;
  end if;
  return jsonb_build_object('nick',me.nick,'list',coalesce((select jsonb_agg(jsonb_build_object('nick',u.nick,'state',case when accepted then 'friend' when sender=me.id then 'sent' else 'received' end) order by u.nick)
    from orbiz.friendships f join orbiz.users u on u.id=case when a=me.id then b else a end
    where me.id in (a,b) and not u.blocked),'[]'));
 end if;
 if p_action='create' then
  delete from orbiz.pit_rooms where expires<now();
  if (select count(*) from orbiz.pit_rooms where owner_id=me.id)>=30 then raise exception 'Лимит комнат на 8 часов'; end if;
  insert into orbiz.pit_rooms(owner_id) values(me.id) returning * into r;
 else
  if p_action='resolve' then
   select * into r from orbiz.pit_rooms where code=upper(trim(p_data->>'code')) and expires>now();
  else
   select * into r from orbiz.pit_rooms where id=(p_data->>'room')::uuid and expires>now();
  end if;
  if r.id is null then raise exception 'Комната не найдена или закрыта'; end if;
  if p_action in ('resolve','join') then
   if r.owner_id=me.id then raise exception 'Ты уже ведущий этой комнаты'; end if;
   if p_action='resolve' then return jsonb_build_object('room',r.id); end if;
   perform 1 from orbiz.pit_rooms where id=r.id for update;
   if (select count(*) from orbiz.pit_presence where room=r.id and seen>now()-interval '10 seconds' and uid<>me.id)>=12 then raise exception 'Комната заполнена'; end if;
  end if;
 end if;
 if p_action in ('create','join') then
  insert into orbiz.pit_presence(room,uid) values(r.id,me.id)
   on conflict(room,uid) do update set seen=now(),player=gen_random_uuid(),packet=null returning player into pid;
  return jsonb_build_object('room',r.id,'code',r.code,'nick',me.nick,'id',pid);
 end if;
 pid:=(p_data->>'id')::uuid;
 if p_action='chat' then
  perform 1 from orbiz.pit_presence where room=r.id and uid=me.id and player=pid and seen>now()-interval '10 seconds' for update;
  if not found then raise exception 'Нет соединения'; end if;
  msg:=trim(regexp_replace(p_data->>'text','[[:cntrl:]]',' ','g'));
  if msg is null or length(msg) not between 1 and 200 then raise exception 'Нужно от 1 до 200 символов'; end if;
  if exists(select from orbiz.pit_chat where room=r.id and uid=me.id and sent>now()-interval '800 milliseconds') then raise exception 'Пиши чуть медленнее'; end if;
  insert into orbiz.pit_chat(room,uid,body) values(r.id,me.id,msg);
  delete from orbiz.pit_chat where room=r.id and stamp<(select stamp from orbiz.pit_chat where room=r.id order by stamp desc offset 49 limit 1);
  return '{}';
 end if;
 if p_action<>'sync' then raise exception 'Неизвестная команда'; end if;
 outgoing:=p_data->'packet';
 if jsonb_typeof(outgoing)<>'object' or length(outgoing::text)>262144 then raise exception 'Неверный пакет'; end if;
 if r.owner_id<>me.id then outgoing:=outgoing-'world'-'ack'; end if;
 update orbiz.pit_presence set seen=now(),packet=outgoing where room=r.id and uid=me.id and player=pid;
 if not found then raise exception 'Вход выполнен в другой вкладке'; end if;
 return jsonb_build_object('players',coalesce((select jsonb_agg(p.packet||jsonb_build_object('id',p.player,'host',p.uid=r.owner_id,'nick',u.nick))
  from orbiz.pit_presence p join orbiz.users u on u.id=p.uid
  where p.room=r.id and p.uid<>me.id and not u.blocked and p.seen>now()-interval '6 seconds' and p.packet is not null),'[]'),
  'chat',coalesce((select jsonb_agg(jsonb_build_array(c.stamp,u.nick,c.body) order by c.stamp)
  from orbiz.pit_chat c join orbiz.users u on u.id=c.uid where c.room=r.id and c.stamp>coalesce((p_data->>'after')::bigint,0) and not u.blocked),'[]'));
end $$;
revoke all on function public.orbiz_social(text,text,jsonb) from public;
grant execute on function public.orbiz_social(text,text,jsonb) to anon,authenticated;
