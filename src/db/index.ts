import fs from "node:fs";
import path from "node:path";
import { drizzle as drizzlePg, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { drizzle as drizzlePglite, type PgliteDatabase } from "drizzle-orm/pglite";
import { Pool } from "pg";
import { PGlite } from "@electric-sql/pglite";
import * as schema from "./schema";

export type AppDatabase = NodePgDatabase<typeof schema> | PgliteDatabase<typeof schema>;

const globalForDb = globalThis as unknown as {
  __meridianDb?: AppDatabase;
  __meridianPool?: Pool;
  __meridianPglite?: PGlite;
  __meridianInitPromise?: Promise<void>;
  __meridianSeedPromise?: Promise<void>;
};

const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS admin_users (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'ADMIN',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS services (
  id SERIAL PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  code TEXT NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  division TEXT NOT NULL DEFAULT 'enterprise',
  short_description TEXT NOT NULL,
  full_description TEXT NOT NULL,
  icon_name TEXT NOT NULL DEFAULT 'Code2',
  deliverables JSONB NOT NULL DEFAULT '[]'::jsonb,
  technologies JSONB NOT NULL DEFAULT '[]'::jsonb,
  process_steps JSONB NOT NULL DEFAULT '[]'::jsonb,
  use_cases JSONB NOT NULL DEFAULT '[]'::jsonb,
  featured BOOLEAN NOT NULL DEFAULT true,
  active BOOLEAN NOT NULL DEFAULT true,
  sort_order INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS projects (
  id SERIAL PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  industry TEXT NOT NULL,
  category TEXT NOT NULL,
  is_demo BOOLEAN NOT NULL DEFAULT true,
  technologies JSONB NOT NULL DEFAULT '[]'::jsonb,
  summary TEXT NOT NULL,
  challenge TEXT NOT NULL,
  solution TEXT NOT NULL,
  architecture_notes TEXT NOT NULL,
  outcomes JSONB NOT NULL DEFAULT '[]'::jsonb,
  featured BOOLEAN NOT NULL DEFAULT true,
  published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS case_studies (
  id SERIAL PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  industry TEXT NOT NULL,
  client_type TEXT NOT NULL,
  is_demo BOOLEAN NOT NULL DEFAULT true,
  summary TEXT NOT NULL,
  challenge TEXT NOT NULL,
  approach TEXT NOT NULL,
  solution TEXT NOT NULL,
  deliverables JSONB NOT NULL DEFAULT '[]'::jsonb,
  technologies JSONB NOT NULL DEFAULT '[]'::jsonb,
  published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS blog_posts (
  id SERIAL PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  author_name TEXT NOT NULL,
  author_role TEXT NOT NULL,
  read_time TEXT NOT NULL DEFAULT '5 min read',
  tags JSONB NOT NULL DEFAULT '[]'::jsonb,
  published BOOLEAN NOT NULL DEFAULT true,
  published_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS enquiries (
  id SERIAL PRIMARY KEY,
  type TEXT NOT NULL DEFAULT 'contact',
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL DEFAULT '',
  company TEXT NOT NULL DEFAULT '',
  service_slug TEXT NOT NULL DEFAULT '',
  budget_range TEXT NOT NULL DEFAULT '',
  timeline TEXT NOT NULL DEFAULT '',
  subject TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  status TEXT NOT NULL DEFAULT 'new',
  ip_hash TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
`;

function isRemotePostgresUrl(url?: string): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  return trimmed.startsWith("postgres://") || trimmed.startsWith("postgresql://");
}

function createDbInstance(): {
  db: AppDatabase;
  execRaw: (sqlText: string) => Promise<void>;
} {
  const databaseUrl = process.env.DATABASE_URL;

  if (isRemotePostgresUrl(databaseUrl)) {
    const pool =
      globalForDb.__meridianPool ??
      new Pool({
        connectionString: databaseUrl,
        max: 10,
      });
    globalForDb.__meridianPool = pool;
    const db = (globalForDb.__meridianDb as NodePgDatabase<typeof schema>) ?? drizzlePg(pool, { schema });
    globalForDb.__meridianDb = db;
    return {
      db,
      execRaw: async (sqlText: string) => {
        await pool.query(sqlText);
      },
    };
  }

  const isBuildPhase = process.env.NEXT_PHASE === "phase-production-build";
  const dataDir = path.resolve(
    /*turbopackIgnore: true*/ process.cwd(),
    process.env.PGLITE_DATA_DIR || "./data/pglite"
  );
  if (!isBuildPhase) {
    fs.mkdirSync(path.dirname(dataDir), { recursive: true });
  }

  const client =
    globalForDb.__meridianPglite ?? (isBuildPhase ? new PGlite() : new PGlite(dataDir));
  globalForDb.__meridianPglite = client;

  const db = (globalForDb.__meridianDb as PgliteDatabase<typeof schema>) ?? drizzlePglite(client, { schema });
  globalForDb.__meridianDb = db;

  return {
    db,
    execRaw: async (sqlText: string) => {
      await client.exec(sqlText);
    },
  };
}

export async function getDb(): Promise<AppDatabase> {
  const { db, execRaw } = createDbInstance();

  if (!globalForDb.__meridianInitPromise) {
    globalForDb.__meridianInitPromise = (async () => {
      await execRaw(SCHEMA_SQL);
    })();
  }
  await globalForDb.__meridianInitPromise;

  if (!globalForDb.__meridianSeedPromise) {
    globalForDb.__meridianSeedPromise = (async () => {
      const { seedDatabaseIfEmpty } = await import("./seed");
      await seedDatabaseIfEmpty(db);
    })();
  }
  await globalForDb.__meridianSeedPromise;

  return db;
}

export function getDatabaseEngineInfo(): {
  engine: "postgresql" | "pglite";
  label: string;
} {
  if (isRemotePostgresUrl(process.env.DATABASE_URL)) {
    return { engine: "postgresql", label: "PostgreSQL (node-postgres)" };
  }
  return { engine: "pglite", label: "PostgreSQL (Embedded PGlite)" };
}
