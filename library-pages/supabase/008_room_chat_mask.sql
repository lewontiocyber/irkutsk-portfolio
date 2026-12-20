create or replace function orbiz.mask_pit_chat() returns trigger
language plpgsql set search_path = '' as $$
begin
 new.body := regexp_replace(new.body,'\m(бля(дь|ть|т|ха-муха)?|пизд[а-яё]*|ху(й|я|ем|ём|и|йн[а-яё]*)|[её]б(ать|ан[а-яё]*|ал[аи]?|ись)|сука|fuck(ing)?|shit)\M','***','gi');
 return new;
end $$;
revoke all on function orbiz.mask_pit_chat() from public, anon, authenticated;
drop trigger if exists pit_chat_mask on orbiz.pit_chat;
create trigger pit_chat_mask before insert on orbiz.pit_chat for each row execute function orbiz.mask_pit_chat();