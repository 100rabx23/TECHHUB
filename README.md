# SerabTech (`serabtech.in`) — Full-Service IT Solutions Platform

A production-oriented corporate website, service catalog, SerabTech Academy division portal, PostgreSQL backend, and role-protected Admin Console built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Drizzle ORM (PostgreSQL)**.

---

## Implemented Pages & Routes

### Public Pages (15+ Routes)
- `/` — Home (Hero with architectural stack visual, Trust pillars, 12 Services overview, Why Choose Us, Technologies, Demonstration Portfolio, Industries, Contact CTA form)
- `/about` — About Us & Target Segments
- `/services` — Complete 12 IT Service Categories + Meridian Academy Division callout
- `/services/[slug]` — Individual Service Detail pages with deliverables, process methodology, stack, JSON-LD Service schema, and embedded service enquiry form
- `/industries` — Industries We Serve (Healthcare, Education, E-commerce, Finance, Real Estate, Manufacturing, Hospitality, Startups)
- `/technologies` — Categorized Technology Ecosystem
- `/portfolio` — Interactive Filterable Portfolio (clearly tagged Demonstration Projects)
- `/portfolio/[slug]` — Detailed Project Architecture Showcase
- `/case-studies` & `/case-studies/[slug]` — Reference Blueprints & Case Studies
- `/internships-training` — **SerabTech Academy** (Separate Internship & Training Business Division with track directory & application form)
- `/careers` — Open Roles & Career Application Form
- `/blog` & `/blog/[slug]` — Live Searchable & Filterable Engineering Insights Blog
- `/contact` — Direct Contact Channels, WhatsApp Desk, Global Operations & Contact Form
- `/quote` — Detailed Request-a-Quote Workflow (Budget, Timeline, Service Scope)
- `/privacy-policy` & `/terms-and-conditions` — Legal & Governance Pages
- `/sitemap.xml` & `/robots.txt` — Automated SEO Sitemap & Crawler Rules

### Admin Console & APIs
- `/admin/login` — Role-protected Admin Authentication (`HttpOnly` JWT session cookie)
- `/admin` — Admin Operations Console (Manage Enquiries, Projects CRUD, Blog Posts CRUD, Service Editing)
- `POST /api/enquiries` — Validated, rate-limited, honeypot-protected enquiry persistence + SMTP email dispatch
- `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/session`
- `GET/PATCH/DELETE /api/admin/enquiries`, `/projects`, `/blogs`, `/services`
- `GET /api/health` — Database connectivity verification

---

## Local Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env.local` (a working `.env.local` is included for local dev).
   By default, when `DATABASE_URL` is left blank, the application runs an embedded **PostgreSQL (PGlite)** database in `./data/pglite` using the exact PostgreSQL Drizzle schema (`src/db/schema.ts`), so zero external database setup is required locally.

3. **Seed database & run dev server**
   ```bash
   npm run db:seed
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

4. **Admin Console Access**
   - URL: `http://localhost:3000/admin/login`
   - Default seeded local credentials (configurable via `.env.local`):
     - Email: `admin@serabtech.in`
     - Password: `ChangeMe!2026`

5. **Run Tests, Lint, and Production Build**
   ```bash
   npm test
   npm run lint
   npm run build
   ```

---

## Production Deployment & Environment Guide

See [DEPLOYMENT.md](./DEPLOYMENT.md) for complete environment variable documentation and step-by-step instructions for deploying with managed PostgreSQL on Vercel, AWS, or Docker.
