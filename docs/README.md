# QREXq / NCLEX MASTER: documentation

| Document | For | What's in it |
|---|---|---|
| [ADMIN-GUIDE.md](ADMIN-GUIDE.md) | Admins and staff | How to run the platform day to day: content workflow, imports, exams, payments, translations, people and roles. |
| [API.md](API.md) | Developers | Every HTTP endpoint: method, who may call it, request and response. |
| [SCHEMA.md](SCHEMA.md) | Developers | Every database table and column, generated from the code. |
| [BACKUP.md](BACKUP.md) | Whoever runs production | Backups, restores, database change rules, secrets, deploys. |

## System at a glance

- **App:** Next.js 16 (app router, server components and server actions), in this repository.
- **Hosting:** Cloudflare Workers through OpenNext (`npm run cf:deploy`). Worker name `nclex-master`.
- **Database:** Neon Postgres, reached over HTTP with Drizzle ORM (`lib/db`). No multi-statement transactions.
- **Files:** Cloudflare R2 bucket bound as `MEDIA` when enabled; until then files up to 4 MB are kept in the `media_blobs` table. Served from `/api/media/…`.
- **Payments:** Razorpay (orders, checkout, webhook, refunds) in `lib/billing.ts`.
- **AI:** Anthropic Claude for question generation, translation, the study assistant and writing feedback (`ANTHROPIC_API_KEY`).
- **Auth:** email and password, a signed session cookie (`qrexq_session`, signed with `AUTH_SECRET`). Staff permissions are role → module → action (`lib/permissions.ts`), editable under Admin → People & access → Roles.
