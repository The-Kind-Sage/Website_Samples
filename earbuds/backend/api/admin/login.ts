import type { VercelRequest, VercelResponse } from '@vercel/node';
import jwt from 'jsonwebtoken';
import { z } from 'zod';

const BodySchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return;
  }

  try {
    const body = BodySchema.parse(req.body);

    const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
    const JWT_SECRET = process.env.JWT_SECRET;

    if (!ADMIN_EMAIL || !ADMIN_PASSWORD || !JWT_SECRET) {
      res.status(500).json({ ok: false, error: 'Server misconfigured' });
      return;
    }

    if (body.email !== ADMIN_EMAIL || body.password !== ADMIN_PASSWORD) {
      res.status(401).json({ ok: false, error: 'Invalid credentials' });
      return;
    }

    const token = jwt.sign(
      {
        sub: 'admin',
        email: body.email,
        role: 'admin',
      },
      JWT_SECRET,
      { expiresIn: '7d' },
    );

    res.status(200).json({ ok: true, token });
  } catch (e) {
    res.status(400).json({ ok: false, error: 'Invalid request' });
  }
}

