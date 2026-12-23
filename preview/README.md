# Самостоятельные превью-сайты для бизнесов

Здесь лежат 3 готовых нишевых шаблона (`preview/templates/`) и генератор `preview/build.py`.
Каждый сайт в `preview/<slug>/` полностью автономен: без ссылок на портфолио и без упоминаний других компаний.

## Как быстро собрать сайт под новый бизнес

1. Откройте `preview/businesses.json` и добавьте новый объект (или замените существующий):
   - `slug` — имя папки в URL (например, `my-business` -> `/preview/my-business/`)
   - `theme` — тема оформления: `auto` (тёмная для авто/детейлинга/барбершопов), `beauty` (светлая редакционная для салонов и SPA), `coffee` (тёплая крафтовая для кофеен и пекарен)
   - `name`, `subtitle`, `address`, `hours`, `phone`, `rating`, `reviews_text`, `twogis_url`, `categories`, `gallery`
2. Положите фотографии бизнеса в `preview/<slug>/img/` (`hero.jpg`, `work1.jpg`, ...).
3. Запустите:

```bash
python3 preview/build.py
```

Чтобы пересобрать только один бизнес:

```bash
python3 preview/build.py --only autobox38
```
