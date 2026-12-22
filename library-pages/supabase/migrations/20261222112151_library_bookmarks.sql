-- Private cross-device bookmarks use the existing Orbiz accounts, separate from public ratings.
create table orbiz.library_bookmarks (
  owner_id uuid not null references orbiz.users(id) on delete cascade,
  item_id text not null check (char_length(item_id) between 1 and 150),
  saved_at timestamptz not null default now(),
  primary key (owner_id,item_id)
);
alter table orbiz.library_bookmarks enable row level security;
revoke all on table orbiz.library_bookmarks from public, anon, authenticated;

-- Only the validated session, never a caller-provided user id, determines the owner.
create function orbiz.bookmarks_for_session(p_token text, p_id text, p_saved boolean)
returns text[] language plpgsql security definer set search_path = '' as $$
declare
  account orbiz.users := orbiz.require_user(p_token);
begin
  if account.id is null then raise sqlstate 'PT401' using message='Войди в Orbiz.'; end if;
  if p_id is not null or p_saved is not null then
    if p_saved is null or p_id is null or p_id !~ '^[a-zA-Z0-9._:-]{1,150}$' then
      raise exception 'Неизвестный формат закладки.';
    end if;
    perform 1 from orbiz.users where id=account.id for update;
    if p_saved then
      if not exists(select from orbiz.library_bookmarks where owner_id=account.id and item_id=p_id)
         and (select count(*) from orbiz.library_bookmarks where owner_id=account.id)>=1000 then
        raise exception 'Достигнут предел закладок.';
      end if;
      insert into orbiz.library_bookmarks(owner_id,item_id) values(account.id,p_id) on conflict do nothing;
    else
      delete from orbiz.library_bookmarks where owner_id=account.id and item_id=p_id;
    end if;
  end if;
  return array(select item_id from orbiz.library_bookmarks where owner_id=account.id order by saved_at desc,item_id);
end
$$;
revoke all on function orbiz.bookmarks_for_session(text,text,boolean) from public;
grant execute on function orbiz.bookmarks_for_session(text,text,boolean) to anon,authenticated;

-- Resolve the private function at definition time. No schema usage or direct table access.
create function public.orbiz_bookmarks(p_token text,p_id text default null,p_saved boolean default null)
returns text[] language sql security invoker set search_path = ''
begin atomic
  select orbiz.bookmarks_for_session(p_token,p_id,p_saved);
end;
revoke all on function public.orbiz_bookmarks(text,text,boolean) from public;
grant execute on function public.orbiz_bookmarks(text,text,boolean) to anon,authenticated;
notify pgrst,'reload schema';
