import { Router } from 'express';
import { readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { requireAuth } from '../middleware/auth';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = join(__dirname, '../../src/data');

function readData(filename: string): unknown {
  return JSON.parse(readFileSync(join(DATA_DIR, filename), 'utf-8'));
}

function writeData(filename: string, data: unknown): void {
  writeFileSync(join(DATA_DIR, filename), JSON.stringify(data, null, 2), 'utf-8');
}

const SECTIONS = [
  'hero',
  'skills',
  'experience',
  'certifications',
  'education',
  'articles',
  'contact',
  'navigation',
  'layout',
] as const;

type Section = typeof SECTIONS[number];

export function createDataRouter(): Router {
  const router = Router();

  for (const section of SECTIONS) {
    const file = `${section}.json`;

    // GET — public, no auth required
    router.get(`/${section}`, (_req, res) => {
      try {
        res.json(readData(file));
      } catch {
        res.status(500).json({ error: `Failed to read ${section}` });
      }
    });

    // PUT — requires auth
    router.put(`/${section}`, requireAuth, (req, res) => {
      try {
        writeData(file, req.body);
        res.json({ ok: true });
      } catch {
        res.status(500).json({ error: `Failed to write ${section}` });
      }
    });
  }

  // ── Sub-resource helpers for list sections ────────────────────────────────

  // Experience entries
  router.post('/experience/entries', requireAuth, (req, res) => {
    const data = readData('experience.json') as { entries: unknown[] };
    data.entries.push(req.body);
    writeData('experience.json', data);
    res.json({ ok: true });
  });

  router.delete('/experience/entries/:id', requireAuth, (req, res) => {
    const data = readData('experience.json') as { entries: Array<{ id: number }> };
    data.entries = data.entries.filter(e => String(e.id) !== req.params.id);
    writeData('experience.json', data);
    res.json({ ok: true });
  });

  // Certifications entries
  router.post('/certifications/entries', requireAuth, (req, res) => {
    const data = readData('certifications.json') as { entries: unknown[] };
    data.entries.push(req.body);
    writeData('certifications.json', data);
    res.json({ ok: true });
  });

  router.delete('/certifications/entries/:id', requireAuth, (req, res) => {
    const data = readData('certifications.json') as { entries: Array<{ id: number }> };
    data.entries = data.entries.filter(e => String(e.id) !== req.params.id);
    writeData('certifications.json', data);
    res.json({ ok: true });
  });

  // Education entries
  router.post('/education/entries', requireAuth, (req, res) => {
    const data = readData('education.json') as { entries: unknown[] };
    data.entries.push(req.body);
    writeData('education.json', data);
    res.json({ ok: true });
  });

  router.delete('/education/entries/:id', requireAuth, (req, res) => {
    const data = readData('education.json') as { entries: Array<{ id: number }> };
    data.entries = data.entries.filter(e => String(e.id) !== req.params.id);
    writeData('education.json', data);
    res.json({ ok: true });
  });

  // Articles
  router.post('/articles/articles', requireAuth, (req, res) => {
    const data = readData('articles.json') as { articles: unknown[] };
    data.articles.push(req.body);
    writeData('articles.json', data);
    res.json({ ok: true });
  });

  router.delete('/articles/articles/:id', requireAuth, (req, res) => {
    const data = readData('articles.json') as { articles: Array<{ id: string }> };
    data.articles = data.articles.filter(a => a.id !== req.params.id);
    writeData('articles.json', data);
    res.json({ ok: true });
  });

  // Skill categories
  router.post('/skills/categories', requireAuth, (req, res) => {
    const data = readData('skills.json') as { categories: unknown[] };
    data.categories.push(req.body);
    writeData('skills.json', data);
    res.json({ ok: true });
  });

  router.delete('/skills/categories/:id', requireAuth, (req, res) => {
    const data = readData('skills.json') as { categories: Array<{ id: string }> };
    data.categories = data.categories.filter(c => c.id !== req.params.id);
    writeData('skills.json', data);
    res.json({ ok: true });
  });

  return router;
}

export { Section };
