create unlogged table orbiz.activity(
 uid uuid references orbiz.users on delete cascade, tab uuid not null,
 seen timestamptz not null default now(), title text check(length(title)<=80),
 primary key(uid,tab)
);
create index activity_seen on orbiz.activity(seen);
alter table orbiz.activity enable row level security;
revoke all on orbiz.activity from public,anon,authenticated;

create function public.orbiz_activity(p_token text,p_action text,p_data jsonb default '{}')
returns jsonb language plpgsql security definer set search_path=pg_catalog,orbiz,pg_temp as $$
declare me orbiz.users:=orbiz.session_user(p_token); result jsonb; vid uuid;
begin
 if me.id is null or me.blocked then raise sqlstate 'PT401' using message='Войди в Orbiz';end if;
 if p_action in ('pulse','leave') then
  vid:=(p_data->>'tab')::uuid;
  if p_action='leave' then delete from activity where uid=me.id and tab=vid;
  else
   delete from activity where seen<now()-interval '2 minutes';
   if (select count(*) from activity where uid=me.id and tab<>vid)>=24 then return '{}';end if;
   insert into activity(uid,tab,title) values(me.id,vid,nullif(left(trim(regexp_replace(p_data->>'title','[[:cntrl:]]',' ','g')),80),''))
   on conflict(uid,tab) do update set seen=now(),title=excluded.title;
  end if;
  return '{}';
 end if;
 if p_action not in ('list','connect') or p_action is null then raise exception 'Неизвестная команда';end if;
 with pals as (
  select u.id,u.nick from friendships f join users u on u.id=case when f.a=me.id then f.b else f.a end
  where f.accepted and me.id in(f.a,f.b) and not u.blocked and (p_action='list' or u.nick=p_data->>'nick')
 ), states as (
  select p.nick,a.title,a.seen,h.room,h.code,h.game,h.opened,h.full_room
  from pals p
  left join lateral (select title,seen from activity where uid=p.id and seen>now()-interval '40 seconds'
   order by (title is not null) desc,seen desc limit 1) a on true
  left join lateral (
   select r.id room,r.code,s.packet->>'channel' game,
    s.packet->>'friendsOpen'='true' opened,
    (select count(*) from pit_presence m where m.room=r.id and m.uid<>me.id and m.seen>now()-interval '10 seconds')>=12 full_room
   from pit_rooms r join pit_presence s on s.room=r.id and s.uid=p.id
   where r.owner_id=p.id and r.expires>now() and s.seen>now()-interval '6 seconds' and s.packet->>'channel' in ('below','exile')
   order by s.seen desc limit 1
  ) h on true
 )
 select coalesce(jsonb_agg(case when p_action='connect' then
    jsonb_build_object('room',room,'code',code,'game',game)
   else jsonb_build_object('nick',nick,'online',seen is not null or room is not null,'title',title,'game',game,'joinable',coalesce(opened and not full_room,false),'full',coalesce(opened and full_room,false)) end),'[]')
 into result from states where p_action='list' or (opened and not full_room and game=p_data->>'game');
 if p_action='connect' then
  if jsonb_array_length(result)=0 then raise exception 'Комната уже закрыта или заполнена';end if;
  return result->0;
 end if;
 return result;
end $$;
revoke all on function public.orbiz_activity(text,text,jsonb) from public;
grant execute on function public.orbiz_activity(text,text,jsonb) to anon,authenticated;
