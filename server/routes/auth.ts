import { Router } from 'express';
import { generateToken, verifyToken } from '../middleware/auth';

const router = Router();

router.post('/login', (req, res) => {
  const { password } = req.body as { password?: string };
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminPassword) {
    return res.status(500).json({ error: 'Server misconfigured: ADMIN_PASSWORD not set' });
  }

  if (!password || password !== adminPassword) {
    return res.status(401).json({ error: 'Invalid password' });
  }

  const token = generateToken(password);
  return res.json({ token });
});

router.get('/verify', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (token && verifyToken(token)) {
    return res.json({ valid: true });
  }
  return res.status(401).json({ valid: false });
});

export default router;
