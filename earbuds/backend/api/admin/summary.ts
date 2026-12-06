import type { VercelRequest, VercelResponse } from '@vercel/node';
import jwt from 'jsonwebtoken';
import { ensureAdminSummaryTable, insertAdminSummary, getLatestAdminSummary } from '../../db';

type JwtPayload = {
  sub: string;
  email: string;
  role: string;
  iat?: number;
  exp?: number;
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return;
  }

  const JWT_SECRET = process.env.JWT_SECRET;
  const DATABASE_URL = process.env.DATABASE_URL;

  if (!JWT_SECRET || !DATABASE_URL) {
    res.status(500).json({ ok: false, error: 'Server misconfigured' });
    return;
  }

  const header = req.headers.authorization;
  const token = header?.startsWith('Bearer ') ? header.slice('Bearer '.length) : null;
  if (!token) {
    res.status(401).json({ ok: false, error: 'Missing token' });
    return;
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
    if (decoded.role !== 'admin') {
      res.status(403).json({ ok: false, error: 'Forbidden' });
      return;
    }

    // Persist summary to Postgres and return the inserted/latest row
    await ensureAdminSummaryTable();

    const inserted = await insertAdminSummary({
      uptimeSeconds: Math.floor(process.uptime()),
      adminEmail: decoded.email,
      generatedAt: new Date().toISOString(),
    });

    // Keep response consistent with the existing frontend expectations
    res.status(200).json({
      ok: true,
      summary: {
        uptimeSeconds: inserted.uptime_seconds,
        adminEmail: inserted.admin_email,
        generatedAt: inserted.generated_at,
      },
    });
  } catch (e) {
    // If token is invalid, keep original behavior
    res.status(401).json({ ok: false, error: 'Invalid token' });
  }
}

// Fallback: if you later want "latest without inserting", you can use getLatestAdminSummary()

