create table orbiz.review_queue(asset_id text primary key references orbiz.unlisted(asset_id) on delete cascade, submitted timestamptz not null default now());
alter table orbiz.review_queue enable row level security;
revoke all on orbiz.review_queue from public,anon,authenticated;
create function orbiz.queue_ready() returns trigger language plpgsql security definer set search_path=pg_catalog,orbiz,pg_temp as $$
begin
 if new.status='ready' and (tg_op='INSERT' or old.status is distinct from new.status) then
  insert into unlisted values(new.id::text) on conflict do nothing;
  insert into review_queue values(new.id::text,now()) on conflict do nothing;
 end if;
 return new;
end $$;
create trigger require_review after insert or update of status on orbiz.assets for each row execute function orbiz.queue_ready();
create function public.orbiz_review(p_token text,p_action text,p_data jsonb default '{}') returns jsonb language plpgsql security definer set search_path=pg_catalog,orbiz,pg_temp as $$
declare me orbiz.users:=orbiz.session_user(p_token); k text:=p_data->>'id'; a orbiz.assets;
begin
 if me.id is not null and not me.blocked and p_action='mine' then
  return coalesce((select jsonb_agg(q.asset_id) from review_queue q join assets x on x.id::text=q.asset_id where x.uploader_id=me.id and x.status='ready'),'[]');
 end if;
 if me.id is null or me.role is distinct from 'admin' or me.blocked then raise exception 'Только для администратора';end if;
 if p_action='list' then
  return coalesce((select jsonb_agg(jsonb_build_object('id',x.id,'title',x.title,'description',x.description,'author',u.nick,'ext',x.ext,'kind',x.kind,'size',x.size_bytes,'path',x.path,'mime',x.mime,'created_at',x.created_at) order by q.submitted)
   from review_queue q join assets x on x.id::text=q.asset_id join users u on u.id=x.uploader_id where x.status='ready'),'[]');
 end if;
 select * into a from assets where id::text=k and status='ready';
 delete from review_queue where asset_id=k;
 if not found or a.id is null then raise exception 'Уже проверено';end if;
 if p_action='approve' then delete from unlisted where asset_id=k;
 elsif p_action is distinct from 'reject' or nullif(trim(p_data->>'reason'),'') is null then raise exception 'Нужна причина';end if;
 insert into actions(asset_id,title,owner_id,moderator,action,reason) values(k,a.title,a.uploader_id,me.nick,case when p_action='approve' then 'restored' else 'removed' end,case when p_action='approve' then 'Работа одобрена' else left(p_data->>'reason',500) end);
 return '{}';
end $$;
revoke all on function public.orbiz_review(text,text,jsonb) from public;
grant execute on function public.orbiz_review(text,text,jsonb) to anon,authenticated;
create function orbiz.prune_rooms() returns trigger language plpgsql security definer set search_path=pg_catalog,orbiz,pg_temp as $$
begin
 delete from pit_rooms r where not exists(select from pit_presence s where s.room=r.id and s.seen>now()-interval '10 minutes') and r.expires<now()+interval '7 hours 50 minutes';
 return null;
end $$;
create trigger prune_inactive after insert on orbiz.pit_rooms for each statement execute function orbiz.prune_rooms();
