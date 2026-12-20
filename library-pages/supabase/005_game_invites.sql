create table orbiz.game_invites(
 id uuid primary key default gen_random_uuid(),
 room uuid not null references orbiz.pit_rooms on delete cascade,
 recipient uuid not null references orbiz.users on delete cascade,
 game text not null check(game in ('below','exile')),
 sent timestamptz not null default now(), dismissed boolean not null default false,
 unique(room,recipient)
);
create index game_mail on orbiz.game_invites(recipient,sent);
alter table orbiz.game_invites enable row level security;
revoke all on orbiz.game_invites from public,anon,authenticated;
create function public.orbiz_mail(p_token text,p_action text,p_data jsonb default '{}')
returns jsonb language plpgsql security definer set search_path=pg_catalog,orbiz,pg_temp as $$
declare me orbiz.users:=orbiz.session_user(p_token); target uuid; r uuid; result jsonb;
begin
 if me.id is null or me.blocked then raise sqlstate 'PT401' using message='Войди в Orbiz'; end if;
 if p_action='invite' then
  select id into r from pit_rooms where owner_id=me.id and id=(p_data->>'room')::uuid and expires>now();
  select u.id into target from users u join friendships f on f.a=least(u.id,me.id) and f.b=greatest(u.id,me.id)
   where lower(u.nick)=lower(p_data->>'nick') and f.accepted and not u.blocked;
  if r is null or target is null then raise exception 'Нужны активная комната и друг в Orbiz'; end if;
  insert into game_invites(room,recipient,game) values(r,target,p_data->>'game')
  on conflict(room,recipient) do update set sent=now(),dismissed=false where game_invites.sent<now()-interval '30 seconds';
  if not found then raise exception 'Приглашение уже отправлено'; end if;
  return '{}';
 elsif p_action='inbox' then
  select coalesce(jsonb_agg(jsonb_build_object('id',i.id,'nick',u.nick,'game',i.game,'room',i.room,'code',p.code) order by i.sent desc),'[]') into result
  from game_invites i join pit_rooms p on p.id=i.room join users u on u.id=p.owner_id
   join friendships f on f.a=least(u.id,me.id) and f.b=greatest(u.id,me.id) and f.accepted
   where i.recipient=me.id and not i.dismissed and i.sent>now()-interval '10 minutes' and p.expires>now() and not u.blocked
    and exists(select from pit_presence s where s.room=i.room and s.uid=u.id and s.seen>now()-interval '25 seconds');
  return jsonb_build_object('invites',result,'requests',coalesce((select jsonb_agg(u.nick) from friendships f join users u on u.id=f.sender where me.id in(f.a,f.b) and f.sender<>me.id and not f.accepted and not u.blocked),'[]'));
 elsif p_action='dismiss' then
  update game_invites set dismissed=true where recipient=me.id and id=(p_data->>'id')::uuid;
  return '{}';
 end if;
 raise exception 'Неизвестная команда';
end $$;
revoke all on function public.orbiz_mail(text,text,jsonb) from public;
grant execute on function public.orbiz_mail(text,text,jsonb) to anon,authenticated;
