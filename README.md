# Razlozhis.ru MVP

Рабочий каркас интернет-магазина на Next.js, TypeScript, Payload CMS, PostgreSQL и Tailwind CSS.

## Требования

- Node.js 20.9 или новее
- pnpm 9 или новее
- Docker с Docker Compose

## Быстрый запуск

```bash
cp .env.example .env
docker compose up -d postgres
pnpm install
pnpm seed
pnpm dev
```

Откройте `http://localhost:3000/admin`. При первом входе Payload предложит создать администратора. Первый пользователь получает роль `admin`; после этого можно создать пользователя с ролью `owner`.

В режиме разработки Payload автоматически синхронизирует схему PostgreSQL.

## Команды

```bash
pnpm dev                 # режим разработки
pnpm build               # production-сборка
pnpm start               # запуск production-сборки
pnpm seed                # демо-данные каталога, лидов и задач
pnpm typecheck           # проверка TypeScript
pnpm lint                # ESLint
pnpm generate:types      # обновить типы Payload
pnpm generate:importmap  # обновить import map админки
pnpm migrate:create      # создать миграцию
pnpm migrate             # применить миграции
docker compose down      # остановить PostgreSQL
docker compose down -v   # остановить и удалить локальные данные
```

## URL

- `http://localhost:3000` — публичный сайт
- `http://localhost:3000/catalog` — каталог
- `http://localhost:3000/admin` — Payload Admin
- `http://localhost:3000/management` — CRM-light
- `http://localhost:3000/api/<collection>` — REST API Payload
- `http://localhost:3000/api/graphql` — GraphQL API
- `http://localhost:3000/api/graphql-playground` — GraphQL Playground

## Management CRM-light

CRM-light — внутренняя панель для работы с заявками, статусами, задачами и базовыми метриками.

Локально откройте:

```text
http://localhost:3000/management?key=local-management-key
```

Ключ задаётся переменной `MANAGEMENT_ACCESS_KEY`. В development, если переменная не задана, используется fallback `local-management-key`. В production fallback отключён: если `MANAGEMENT_ACCESS_KEY` не задан, доступ к `/management` и `/api/management/*` закрыт.

Страницы:

- `/management` — дашборд собственника: лиды, суммы расчётов, средний чек, проблемные лиды, просроченные задачи, топ товаров и опций.
- `/management/leads` — список лидов с фильтрами.
- `/management/leads/[id]` — карточка лида, читаемая комплектация и быстрые действия.
- `/management/tasks` — задачи менеджеров с выделением просроченных.

Действия с лидом:

- взять в работу;
- сменить статус;
- назначить ответственного;
- добавить комментарий менеджера;
- создать задачу по лиду;
- закрыть в отказ с обязательной причиной.

Перед production нужно заменить временный key-доступ на Payload auth/session для пользователей админки.

## Роли

- `owner` и `admin` — полный доступ.
- `marketer` — каталог, медиа, контент карточек и SEO.
- `manager` — лиды, клиенты, заказы и задачи; без изменения каталога, цен, SEO и медиа.
- `accountant` — просмотр заказов, оплат, документов и финансовых полей.

Критичные изменения цены, статуса лида, статуса заказа, роли пользователя и публикации товара сохраняются в неизменяемой коллекции `audit-logs`.

## Перед production

- Заменить `PAYLOAD_SECRET`.
- Вынести пароли PostgreSQL из Compose.
- Задать сильный `MANAGEMENT_ACCESS_KEY` или заменить временную защиту на Payload auth.
- Создать и зафиксировать миграции.
- Настроить внешнее хранилище медиа.
- Настроить резервные копии, HTTPS и мониторинг.
