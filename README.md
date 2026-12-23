# Фронтенд «Приоритет-2030» ДВГУПС

Отдельный фронтенд о программе развития Дальневосточного государственного университета путей сообщения.

Публикация этого репозитория: [https://dusha01.github.io/Priority-VUZ/](https://dusha01.github.io/Priority-VUZ/).

## О проекте

Статический сайт на **SvelteKit**:

- главная страница с разделами программы развития
- страница документов `/documents`
- адаптивная вёрстка на **Tailwind CSS**

Документы и отчёты открываются внешними PDF на `dvgups.ru`. Своего backend и базы данных нет.

## Архитектура

```
src/
├── lib/
│   ├── components/
│   │   ├── common/          # Header, Footer, SeoHead
│   │   ├── home/            # Секции главной страницы
│   │   │   ├── ui/
│   │   │   └── StrategicProjects/
│   │   └── documents/
│   ├── layouts/
│   ├── pages/
│   ├── site.ts              # Адрес публикации для canonical и Open Graph
│   └── index.ts
├── routes/                  # Маршруты SvelteKit
static/                      # favicon, robots.txt, sitemap.xml, og.png
```

## Технологии

- SvelteKit 2 и Svelte 5
- TypeScript
- Tailwind CSS 4
- Vite 6
- `@sveltejs/adapter-static`

## Запуск

Нужен Node.js 22 LTS и npm. Файл `.nvmrc` фиксирует версию 22.

```bash
npm ci
npm run dev
```

Режим разработки: `http://localhost:5173`.

Проверка типов:

```bash
npm run check
```

Сборка и локальный просмотр:

```bash
npm run build
npm run preview
```

Сборка для GitHub Pages:

```bash
BASE_PATH=/Priority-VUZ npm run build
```

Тогда сайт открывается с префиксом `/Priority-VUZ/`.

## Docker

```bash
docker compose up --build
```

Контейнер отдаёт ту же статику на `http://localhost:8080/` и `http://localhost:8080/documents`. Образ собирается на Node.js 22 и раздаёт результат через nginx. Секреты для запуска не нужны.

## GitHub Actions

- `.github/workflows/ci.yml` — `npm ci`, `npm run check` и сборка на Node.js 22
- `.github/workflows/pages.yml` — сборка с `BASE_PATH=/Priority-VUZ` и публикация на GitHub Pages

После первого push в `main` в настройках репозитория нужно включить Pages с источником **GitHub Actions**. Отдельный персональный токен для этого workflow не требуется: используется штатный `GITHUB_TOKEN`.

## Секреты

В приложении нет ключей API, паролей и обязательных переменных окружения. Файлы `.env` и `.env.*` не коммитятся.

- Локальный Docker секретов не читает.
- GitHub Pages публикуется через `GITHUB_TOKEN` workflow.
- Если позже появятся ключи, их хранят в GitHub Actions secrets или в локальном `.env` вне git. Значения в репозиторий и в README не записывают.

Каталог `.idea` в git не входит.

## Маршруты

- `/` — главная страница
- `/documents` — положения о проектах

На GitHub Pages те же страницы доступны как `/Priority-VUZ/` и `/Priority-VUZ/documents`.

## Лицензия

MIT. См. [LICENSE](LICENSE).
