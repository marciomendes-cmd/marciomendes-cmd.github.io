import { createHmac } from 'crypto';
import type { Request, Response, NextFunction } from 'express';

const TOKEN_EXPIRY_MS = 8 * 60 * 60 * 1000; // 8 hours

const ALLOWED_IPS = ['127.0.0.1', '::1', '::ffff:127.0.0.1', 'localhost'];

function makeToken(password: string, timestamp: number): string {
  const secret = process.env.TOKEN_SECRET ?? 'fallback-dev-secret';
  return createHmac('sha256', secret)
    .update(`${password}:${timestamp}`)
    .digest('hex');
}

export function generateToken(password: string): string {
  const ts = Date.now();
  const hmac = makeToken(password, ts);
  return Buffer.from(`${hmac}:${ts}`).toString('base64');
}

export function verifyToken(token: string): boolean {
  try {
    const decoded = Buffer.from(token, 'base64').toString('utf-8');
    const [hmac, tsStr] = decoded.split(':');
    const ts = parseInt(tsStr, 10);

    if (isNaN(ts) || Date.now() - ts > TOKEN_EXPIRY_MS) return false;

    const expected = makeToken(process.env.ADMIN_PASSWORD ?? '', ts);
    return hmac === expected;
  } catch {
    return false;
  }
}

export function localhostOnly(req: Request, res: Response, next: NextFunction) {
  const ip = req.ip ?? req.socket.remoteAddress ?? '';
  if (ALLOWED_IPS.includes(ip)) {
    return next();
  }
  return res.status(403).json({ error: 'Access restricted to localhost' });
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token || !verifyToken(token)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  return next();
}
