import type { VercelRequest, VercelResponse } from '@vercel/node';
import jwt from 'jsonwebtoken';

type JwtPayload = { role?: string };

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return;
  }

  // Stateless logout: clients can delete token locally.
  // Endpoint kept for future extensibility.
  const JWT_SECRET = process.env.JWT_SECRET;
  const header = req.headers.authorization;
  const token = header?.startsWith('Bearer ') ? header.slice('Bearer '.length) : null;

  if (!token) {
    res.status(200).json({ ok: true });
    return;
  }

  try {
    if (JWT_SECRET) {
      jwt.verify(token, JWT_SECRET) as JwtPayload;
    }
    res.status(200).json({ ok: true });
  } catch {
    res.status(200).json({ ok: true });
  }
}

