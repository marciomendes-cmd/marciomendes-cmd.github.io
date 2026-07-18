import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import { localhostOnly } from './middleware/auth';
import authRouter from './routes/auth';
import { createDataRouter } from './routes/data';

const app = express();
const PORT = parseInt(process.env.PORT ?? '3001', 10);

// ── Security: restrict to localhost ────────────────────────────────────────
app.use(localhostOnly);

// ── CORS: allow Vite dev server ─────────────────────────────────────────────
app.use(cors({
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true,
}));

// ── Body parsing ─────────────────────────────────────────────────────────────
app.use(express.json({ limit: '2mb' }));

// ── Rate limiting on login ───────────────────────────────────────────────────
const loginLimiter = rateLimit({
  windowMs: 60 * 1000,   // 1 minute
  max: 5,
  message: { error: 'Too many login attempts. Please wait 1 minute.' },
  standardHeaders: true,
  legacyHeaders: false,
});

// ── Routes ────────────────────────────────────────────────────────────────────
app.use('/api/auth/login', loginLimiter);
app.use('/api/auth', authRouter);
app.use('/api', createDataRouter());

// ── Health check ─────────────────────────────────────────────────────────────
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

app.listen(PORT, '127.0.0.1', () => {
  console.log(`[SERVER] Admin API running at http://127.0.0.1:${PORT}`);
  console.log(`[SERVER] Admin panel: http://localhost:5173/admin`);
});
