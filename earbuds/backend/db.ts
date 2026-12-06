import { Pool } from 'pg';

const connectionString = process.env.DATABASE_URL;

export const pool = new Pool({
  connectionString: connectionString,
  ssl: connectionString?.includes('sslmode=require') ? { rejectUnauthorized: false } : undefined,
});

export async function ensureAdminSummaryTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS admin_summary (
      id SERIAL PRIMARY KEY,
      uptime_seconds INTEGER NOT NULL,
      admin_email TEXT NOT NULL,
      generated_at TIMESTAMPTZ NOT NULL
    );
  `);
}

export async function insertAdminSummary(params: {
  uptimeSeconds: number;
  adminEmail: string;
  generatedAt: string;
}) {
  const { uptimeSeconds, adminEmail, generatedAt } = params;

  const result = await pool.query(
    `
    INSERT INTO admin_summary (uptime_seconds, admin_email, generated_at)
    VALUES ($1, $2, $3)
    RETURNING uptime_seconds, admin_email, generated_at;
  `,
    [uptimeSeconds, adminEmail, generatedAt]
  );

  return result.rows[0] as {
    uptime_seconds: number;
    admin_email: string;
    generated_at: string;
  };
}

export async function getLatestAdminSummary() {
  const result = await pool.query(
    `
    SELECT uptime_seconds, admin_email, generated_at
    FROM admin_summary
    ORDER BY generated_at DESC
    LIMIT 1;
  `
  );

  return result.rows[0] as
    | {
        uptime_seconds: number;
        admin_email: string;
        generated_at: string;
      }
    | undefined;
}
