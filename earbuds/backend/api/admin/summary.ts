import type { VercelRequest, VercelResponse } from '@vercel/node';
import jwt from 'jsonwebtoken';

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
  if (!JWT_SECRET) {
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

    // Placeholder data (safe for now)
    res.status(200).json({
      ok: true,
      summary: {
        uptimeSeconds: Math.floor(process.uptime()),
        adminEmail: decoded.email,
        generatedAt: new Date().toISOString(),
      },
    });
  } catch {
    res.status(401).json({ ok: false, error: 'Invalid token' });
  }
}

