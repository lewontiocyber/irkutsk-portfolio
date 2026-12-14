-- Публичный bucket для файлов библиотеки. Запускать после 001_orbiz.sql.
-- Bucket публичный на чтение: ссылки вида
--   <SUPABASE_URL>/storage/v1/object/public/orbiz-library/<path>
-- Пути содержат случайную часть, их нельзя угадать.
-- Загружать и удалять файлы может только Edge Function с ключом service_role,
-- поэтому политик на запись для anon нет.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'orbiz-library', 'orbiz-library', true, 52428800,
  array['image/png', 'image/gif', 'image/webp', 'image/jpeg',
        'model/gltf-binary', 'model/gltf+json', 'application/json', 'application/octet-stream']
)
on conflict (id) do update
  set public = true,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;
