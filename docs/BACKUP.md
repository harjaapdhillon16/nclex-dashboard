# Operations: backups, restores, changes and secrets

## What holds data

| Data | Where | Backed up by |
|---|---|---|
| Everything: users, questions and versions, tests and answers, payments, settings, audit log | Neon Postgres (`DATABASE_URL`) | Neon point-in-time restore + your own dumps (below) |
| Uploaded files, while R2 is not connected | `media_blobs` table in the same database | Same as the database |
| Uploaded files, once R2 is connected | Cloudflare R2 bucket bound as `MEDIA` | R2 copy (below) |
| Code | This Git repository | Git remote |
| Secrets | Cloudflare Worker secrets and `.env.local` | Keep a copy in your password manager |

## Database backups

### 1. Neon point-in-time restore (automatic)
Neon keeps a history of every change for a retention window that depends on your plan (Neon console → project → **Settings → Storage / History retention**). Check that value, and raise it on a paid plan if you need more than a day or two.

To recover: Neon console → **Branches → Create branch**, choose "from a point in time" just before the problem. This makes a copy without touching production. Inspect it, then either copy the rows you need back, or (for a full restore) make that branch the primary one and update `DATABASE_URL`.

### 2. Your own dump (recommended weekly and before big changes)
Needs the Postgres client tools (`pg_dump`, same major version as the Neon database or newer). From the repository folder:

```bash
set -a; source .env.local; set +a; pg_dump "$DATABASE_URL" --format=custom --no-owner --file="backup-$(date +%F).dump"
```

Store the file somewhere off this machine (encrypted: it contains student emails and password hashes). Restore into an **empty** database:

```bash
pg_restore --no-owner --dbname="$RESTORE_DATABASE_URL" backup-YYYY-MM-DD.dump
```

Never restore over the live database; restore into a new Neon branch and switch to it.

### 3. Quick content export
**Admin → Import & export** downloads all questions, case studies and results as Excel/CSV/JSON. Useful as a readable copy, but it is not a full backup.

## File storage

Until R2 is enabled, files up to 4 MB are stored in the database and are covered by database backups.

To turn on R2: Cloudflare dashboard → **R2 → Enable** (accept the terms), then:

```bash
npx wrangler r2 bucket create nclex-media
```

Add to `wrangler.jsonc`: `"r2_buckets": [{ "binding": "MEDIA", "bucket_name": "nclex-media" }]`, and deploy. New uploads then go to R2; files already in the database keep working.

Backing up R2: enable a second bucket and copy with `rclone` (R2 is S3-compatible), or use R2's object lifecycle and versioning features in the dashboard.

## Changing the database

The live database is shared by everyone. Rules:

1. **Additive only.** Add tables, columns (nullable or with a default) and indexes. Don't drop, rename or change the type of anything in place. To retire a column, stop using it in code first and remove it much later, after a backup.
2. **Build indexes with `CREATE INDEX CONCURRENTLY`** so tables aren't locked.
3. Update `lib/db/schema.ts` to match, then `npm run docs:schema` to refresh [SCHEMA.md](SCHEMA.md).
4. **Do not run `npm run db:push` against production.** Drizzle push can propose destructive changes. Apply changes with explicit `IF NOT EXISTS` SQL instead.
5. Take a dump (above) before any change that rewrites data.

## Secrets

Set on the Worker with `npx wrangler secret put NAME` (you'll be prompted for the value; it is never stored in the repository). For local development they go in `.env.local`, which must not be committed.

| Name | Purpose |
|---|---|
| `DATABASE_URL` | Neon connection string. |
| `AUTH_SECRET` | Signs session cookies. Changing it signs everyone out. |
| `APP_URL` | Public URL, used for links in emails. |
| `ANTHROPIC_API_KEY` | AI generation, translation, study assistant. Optional (offline tutor without it). |
| `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` | Payments. |
| `RAZORPAY_WEBHOOK_SECRET` | Verifies the Razorpay webhook. Must match the secret entered in the Razorpay dashboard. |
| `NEXT_PUBLIC_LEGAL_*` | Business name, address, email and jurisdiction shown on legal pages and invoices. |
| `SEED_PASSWORD` | Only for the seed script in development. |

If a secret leaks: create a new one at the provider, `wrangler secret put` it, deploy, then revoke the old one.

## Deploying

```bash
npm run cf:deploy
```

(builds with OpenNext and deploys the `nclex-master` Worker; needs `wrangler login` or `CLOUDFLARE_API_TOKEN` and the account id). Before deploying: `npx tsc --noEmit -p .` and `npx eslint`. Roll back with Cloudflare dashboard → Workers → nclex-master → **Deployments → Rollback**, or:

```bash
npx wrangler rollback
```

Rolling back code does not undo database changes, which is why they must stay additive.
