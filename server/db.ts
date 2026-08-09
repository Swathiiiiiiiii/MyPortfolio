import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import * as schema from "@shared/schema";

type Db = ReturnType<typeof drizzle>;

let _db: Db | null = null;

/**
 * Lazily create the database client. This avoids crashing the whole server at
 * import time when DATABASE_URL is not configured (e.g. in preview), while
 * still using the real database whenever the variable is present. The error is
 * only surfaced if a route actually tries to touch the database.
 */
export function getDb(): Db {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL environment variable is not set");
  }
  if (!_db) {
    const sql = neon(process.env.DATABASE_URL);
    _db = drizzle(sql, { schema });
  }
  return _db;
}

// Backwards-compatible lazy proxy so existing `db.select(...)` calls keep working.
export const db = new Proxy({} as Db, {
  get(_target, prop) {
    const real = getDb() as unknown as Record<string | symbol, unknown>;
    const value = real[prop];
    return typeof value === "function" ? (value as Function).bind(real) : value;
  },
});
