# Orbiz Library на GitHub Pages + Supabase

Версия без Node-сервера: статический сайт лежит на GitHub Pages, а аккаунты, коды приглашений и загруженные файлы хранятся в Supabase. Оба сервиса должны открываться из России без VPN, но заранее это гарантировать нельзя: если какой-то из них недоступен, вход и загрузка работать не будут, а встроенная коллекция Orbiz всё равно покажется.

Папка `library-server/` не менялась.

## Что внутри

| Файл | Зачем |
| --- | --- |
| `public/` | Сайт. Его и публикуем на GitHub Pages. |
| `public/config.js` | Адрес проекта Supabase и публичный anon-ключ. |
| `supabase/001_orbiz.sql` | Схема `orbiz`, таблицы, закрытые RLS, и RPC-функции. Миграция только добавляет новое. |
| `supabase/002_admin.sql` | Создаёт администратора `levomemo` и задаёт ему пароль. |
| `supabase/003_storage.sql` | Публичный bucket `orbiz-library` для файлов (до 50 МБ на файл). |
| `supabase/functions/orbiz-library/index.ts` | Edge Function: загрузка файлов и удаление администратором. |

Что умеет:
- вход по нику и паролю, регистрация по одноразовому коду приглашения;
- сессии на 30 дней: токен хранится в браузере (localStorage), в базе лежит только его SHA-256;
- админ создаёт коды автора и администратора, видит список кодов и аккаунтов, может отозвать неиспользованный код и заблокировать аккаунт;
- админка удобна на телефоне, у кода есть кнопка «Скопировать», в аккаунте есть кнопка «Выйти»;
- любой вошедший пользователь может загрузить PNG, GIF, WebP, JPEG, GLB, GLTF или ORBIZ до 50 МБ, и файл сразу появляется в каталоге;
- удалить загруженный файл может только администратор, при этом файл стирается и из хранилища;
- картинки показываются как изображения, GLB можно покрутить встроенным 3D-просмотрщиком (он лежит в самом сайте, без CDN);
- защита от подбора пароля: после 8 неудачных попыток на один ник вход закрыт на 15 минут.

Чего нет по сравнению с Node-версией: очереди проверки публикаций, жалоб, сообщений, звёзд и скрытия встроенных работ. Загруженные файлы публикуются сразу.

## 1. Supabase: база

1. Откройте проект на https://supabase.com → **SQL Editor** → **New query**.
2. Вставьте целиком `supabase/001_orbiz.sql` и нажмите **Run**.
3. Откройте `supabase/002_admin.sql`, замените `ЗАМЕНИТЕ_НА_ПАРОЛЬ` на пароль администратора (10–72 символа), выполните. Потом удалите этот запрос, чтобы пароль не остался в истории.
4. Выполните `supabase/003_storage.sql`.
5. Проверьте: **Project Settings → API → Exposed schemas**. Там должны быть только `public` и `graphql_public`, схемы `orbiz` там быть не должно.

Повторный запуск `001_orbiz.sql` безопасен: он использует `if not exists` и `create or replace`.

## 2. Supabase: Edge Function

Через CLI (на компьютере с установленным Node):

```bash
npx supabase login
npx supabase link --project-ref <project-ref>
npx supabase functions deploy orbiz-library --no-verify-jwt --project-ref <project-ref>
```

Запускать из папки `library-pages/`, предварительно скопировав `supabase/functions` туда, где CLI ищет функции, либо указать путь. `--no-verify-jwt` нужен потому, что сайт использует свои токены сессий, а не JWT Supabase. Функция сама проверяет токен через SQL.

Без CLI: **Edge Functions → Deploy a new function → Via editor**, имя `orbiz-library`, вставить `index.ts`, выключить проверку JWT (**Verify JWT**).

Необязательно: секрет `ORBIZ_ALLOWED_ORIGINS` (Edge Functions → Secrets), например `https://lewontiocyber.github.io`.

Ключ `service_role` функция получает сама из окружения Supabase. В сайт его вставлять нельзя.

## 3. Настройка сайта

В `public/config.js` впишите:
- `supabaseUrl`: **Project Settings → API → Project URL**, вида `https://xxxx.supabase.co`;
- `supabaseAnonKey`: публичный ключ **anon public** (или publishable key).

## 4. GitHub Pages

Вариант через ветку (проще всего):
1. Скопируйте содержимое `library-pages/public/` в папку, например `library/`, в ветке, которую публикует Pages (обычно `main`), и сделайте коммит. Это изменение `main`, поэтому только после «ок» от владельца.
2. **Settings → Pages**: Source = Deploy from a branch, ветка `main`, папка `/ (root)`.
3. Сайт откроется по адресу `https://lewontiocyber.github.io/irkutsk-portfolio/library/`.

Все пути внутри сайта относительные, поэтому он работает в любой подпапке.

Отдельный репозиторий, например `orbiz-library`: положите содержимое `public/` в корень, включите Pages, адрес будет `https://lewontiocyber.github.io/orbiz-library/`.

Размер `public/` около 5,7 МБ, это намного меньше лимита GitHub Pages (1 ГБ).

## Безопасность

- Таблицы в схеме `orbiz` закрыты RLS без политик, у `anon` нет доступа к схеме. Всё идёт только через RPC с `security definer` и фиксированным `search_path`.
- Служебные функции `svc_*` может вызывать только `service_role`, то есть Edge Function.
- Права администратора проверяются в SQL по токену сессии.
- Edge Function проверяет размер, расширение, MIME и первые байты файла.
