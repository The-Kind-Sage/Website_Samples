import pg from 'pg';

// Use pooled connections in serverless environments.
const { Pool } = pg;

if (!globalThis.__pg_pool) {
  globalThis.__pg_pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.DATABASE_URL?.includes('sslmode=require') ? { rejectUnauthorized: false } : undefined,
  });
}

export const pool = globalThis.__pg_pool as pg.Pool;

declare global {
  // eslint-disable-next-line no-var
  var __pg_pool: pg.Pool | undefined;
}
