import type { VercelRequest, VercelResponse } from '@vercel/node';
import jwt from 'jsonwebtoken';

type JwtPayload = {
  sub: string;
  email: string;
  role: string;
  iat?: number;
  exp?: number;
};

function getTokenFromAuthHeader(req: VercelRequest) {
  const header = req.headers.authorization;
  if (!header) return null;
  const [type, token] = header.split(' ');
  if (type !== 'Bearer' || !token) return null;
  return token;
}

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

  const token = getTokenFromAuthHeader(req);
  if (!token) {
    res.status(401).json({ ok: false, error: 'Missing token' });
    return;
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
    res.status(200).json({ ok: true, admin: { email: decoded.email, role: decoded.role } });
  } catch {
    res.status(401).json({ ok: false, error: 'Invalid token' });
  }
}

