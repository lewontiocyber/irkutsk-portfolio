-- Orbiz Library: автоматическая очистка хранилища без cron.
-- Edge Function не чаще раза в 6 часов забирает пути брошенных загрузок и удалённых файлов и стирает их.
-- Аддитивная миграция, повторный запуск безопасен.

begin;

create table if not exists orbiz.maintenance (
  id boolean primary key default true check (id),
  last_cleanup timestamptz not null default 'epoch'
);
insert into orbiz.maintenance (id) values (true) on conflict (id) do nothing;
alter table orbiz.maintenance enable row level security;
revoke all on orbiz.maintenance from public, anon, authenticated;

create or replace function public.svc_claim_cleanup() returns jsonb
language plpgsql volatile security definer set search_path = pg_catalog, orbiz, pg_temp as $$
declare
  v_prev timestamptz;
begin
  select last_cleanup into v_prev from orbiz.maintenance where id for update skip locked;
  if v_prev is null or v_prev > now() - interval '6 hours' then
    return '[]'::jsonb;
  end if;
  update orbiz.maintenance set last_cleanup = now() where id;
  update orbiz.assets set status = 'deleted', deleted_at = now()
  where status = 'pending' and created_at < now() - interval '1 day';
  return coalesce((
    select jsonb_agg(path) from orbiz.assets
    where status = 'deleted' and deleted_at > greatest(v_prev, now() - interval '30 days') - interval '1 hour'
  ), '[]'::jsonb);
end
$$;

revoke all on function public.svc_claim_cleanup() from public, anon, authenticated;
grant execute on function public.svc_claim_cleanup() to service_role;

notify pgrst, 'reload schema';

commit;
