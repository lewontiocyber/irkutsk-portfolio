-- Создание / смена пароля администратора levomemo.
-- Запускать в Supabase → SQL Editor ПОСЛЕ 001_orbiz.sql.
-- Замените ЗАМЕНИТЕ_НА_ПАРОЛЬ на пароль от 10 до 72 символов, затем удалите пароль из истории запросов.
-- Функция не создаётся: команда выполняется один раз от имени владельца базы.
-- Повторный запуск меняет пароль и завершает все сессии администратора.

do $$
declare
  v_password text := 'ЗАМЕНИТЕ_НА_ПАРОЛЬ';
  v_id uuid;
begin
  if char_length(v_password) < 10 or char_length(v_password) > 72 or left(v_password, 8) = 'ЗАМЕНИТЕ' then
    raise exception 'Укажите пароль администратора от 10 до 72 символов вместо ЗАМЕНИТЕ_НА_ПАРОЛЬ';
  end if;
  insert into orbiz.users (nick, password_hash, role)
  values ('levomemo', extensions.crypt(v_password, extensions.gen_salt('bf', 10)), 'admin')
  on conflict ((lower(nick))) do update
    set password_hash = excluded.password_hash, role = 'admin', blocked = false
  returning id into v_id;
  delete from orbiz.sessions where user_id = v_id;
end
$$;
