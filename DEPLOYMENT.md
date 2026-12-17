# Deployment & Environment Documentation

## 1. Environment Variables

Configure all variables below in your hosting provider (Vercel Project Settings, AWS Parameter Store / ECS Task Definition, or `.env.production`):

| Variable | Required | Description | Example |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_COMPANY_NAME` | No | Brand name displayed across site & metadata | `SerabTech` |
| `NEXT_PUBLIC_SITE_URL` | **Yes (Prod)** | Canonical HTTPS origin for Open Graph, `sitemap.xml`, and `robots.txt` | `https://serabtech.in` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | No | Public contact email | `info@serabtech.in` |
| `NEXT_PUBLIC_CONTACT_PHONE` | Optional | Public phone number (omitted when blank) | `""` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Optional | Digits-only WhatsApp number for `wa.me` links (omitted when blank) | `""` |
| `DATABASE_URL` | **Yes (Prod)** | Standard PostgreSQL connection URI (`node-postgres`). Leave blank only for local embedded PGlite dev. | `postgresql://user:pass@host:5432/serabtech_db?sslmode=require` |
| `PGLITE_DATA_DIR` | No | Local disk directory when `DATABASE_URL` is blank | `./data/pglite` |
| `AUTH_SECRET` | **Yes (Prod)** | 32+ byte cryptographic secret for signing Admin JWT cookies (`openssl rand -base64 32`) | `(secret)` |
| `ADMIN_SEED_EMAIL` | Recommended | Initial admin email created when database is empty | `admin@serabtech.in` |
| `ADMIN_SEED_PASSWORD` | Recommended | Strong initial admin password (**rotate immediately after first login**) | `(strong-password)` |
| `ADMIN_SEED_NAME` | No | Display name for seeded admin | `Platform Administrator` |
| `SMTP_HOST` | Optional | Outbound SMTP hostname (AWS SES, Resend, Postmark, SendGrid) | `smtp.resend.com` |
| `SMTP_PORT` | Optional | Outbound SMTP port (`587` or `465`) | `587` |
| `SMTP_SECURE` | Optional | `"true"` for implicit TLS (`465`), `"false"` for STARTTLS (`587`) | `false` |
| `SMTP_USER` | Optional | SMTP username | `resend` |
| `SMTP_PASS` | Optional | SMTP password / API key | `(secret)` |
| `SMTP_FROM` | Optional | Sender address header | `SerabTech <no-reply@serabtech.in>` |
| `ENQUIRY_NOTIFY_EMAIL` | Optional | Inbox receiving new contact/quote/internship/career alerts | `info@serabtech.in` |

---

## 2. Database Setup (PostgreSQL)

The application uses `drizzle-orm` with a unified PostgreSQL schema (`src/db/schema.ts`):
- `admin_users`
- `services`
- `projects`
- `case_studies`
- `blog_posts`
- `enquiries`

On startup, `getDb()` automatically runs idempotent `CREATE TABLE IF NOT EXISTS` statements and seeds initial services, demo projects, case studies, blog posts, and the initial admin user if tables are empty.

To pre-initialize a remote PostgreSQL instance manually from CI or locally:
```bash
DATABASE_URL="postgresql://..." npm run db:seed
```

---

## 3. Deploying to Vercel (Recommended)

1. Provision a managed PostgreSQL database (Vercel Postgres / Neon / Supabase / AWS RDS).
2. Push this repository to GitHub/GitLab and import it into Vercel.
3. Add the required Environment Variables (`NEXT_PUBLIC_SITE_URL`, `DATABASE_URL`, `AUTH_SECRET`, `ADMIN_SEED_EMAIL`, `ADMIN_SEED_PASSWORD`, and optional `SMTP_*`).
4. Vercel builds with `npm run build` and serves App Router pages and API routes automatically.
5. Verify `/api/health` returns `{ "ok": true, "database": "PostgreSQL (node-postgres)" }`.

---

## 4. Deploying on AWS / Self-Hosted Node.js

```bash
npm ci
npm run build
NODE_ENV=production npm run start
```
Place behind an HTTPS reverse proxy (AWS ALB, Nginx, or Caddy) with `X-Forwarded-For` headers enabled for accurate per-IP rate limiting on `/api/enquiries` and `/api/auth/login`.
