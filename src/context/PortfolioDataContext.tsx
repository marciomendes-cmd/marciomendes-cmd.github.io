import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { PortfolioData, DataKey } from '../types/portfolio';

// Static fallback imports (used when API is unavailable / production build)
import heroFallback from '../data/hero.json';
import skillsFallback from '../data/skills.json';
import experienceFallback from '../data/experience.json';
import certificationsFallback from '../data/certifications.json';
import educationFallback from '../data/education.json';
import articlesFallback from '../data/articles.json';
import contactFallback from '../data/contact.json';
import navigationFallback from '../data/navigation.json';
import layoutFallback from '../data/layout.json';

const FALLBACK_DATA: PortfolioData = {
  hero: heroFallback as PortfolioData['hero'],
  skills: skillsFallback as PortfolioData['skills'],
  experience: experienceFallback as PortfolioData['experience'],
  certifications: certificationsFallback as PortfolioData['certifications'],
  education: educationFallback as PortfolioData['education'],
  articles: articlesFallback as PortfolioData['articles'],
  contact: contactFallback as PortfolioData['contact'],
  navigation: navigationFallback as PortfolioData['navigation'],
  layout: layoutFallback as PortfolioData['layout'],
};

const DATA_KEYS: DataKey[] = [
  'hero', 'skills', 'experience', 'certifications',
  'education', 'articles', 'contact', 'navigation', 'layout',
];

interface PortfolioDataContextType {
  data: PortfolioData;
  isLoading: boolean;
  refresh: (key: DataKey) => Promise<void>;
  updateLocal: (key: DataKey, value: unknown) => void;
}

const PortfolioDataContext = createContext<PortfolioDataContextType | null>(null);

async function fetchOne<T>(key: DataKey): Promise<T | null> {
  try {
    const res = await fetch(`/api/${key}`, { signal: AbortSignal.timeout(3000) });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export function PortfolioDataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<PortfolioData>(FALLBACK_DATA);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function loadAll() {
      const results = await Promise.all(
        DATA_KEYS.map(key => fetchOne(key).then(v => ({ key, v })))
      );

      if (cancelled) return;

      const merged: Partial<PortfolioData> = {};
      for (const { key, v } of results) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (merged as any)[key] = v ?? FALLBACK_DATA[key];
      }

      setData(merged as PortfolioData);
      setIsLoading(false);
    }

    loadAll();
    return () => { cancelled = true; };
  }, []);

  const refresh = useCallback(async (key: DataKey) => {
    const v = await fetchOne(key);
    if (v) {
      setData(prev => ({ ...prev, [key]: v }));
    }
  }, []);

  const updateLocal = useCallback((key: DataKey, value: unknown) => {
    setData(prev => ({ ...prev, [key]: value }));
  }, []);

  return (
    <PortfolioDataContext.Provider value={{ data, isLoading, refresh, updateLocal }}>
      {children}
    </PortfolioDataContext.Provider>
  );
}

export function usePortfolioData(): PortfolioDataContextType {
  const ctx = useContext(PortfolioDataContext);
  if (!ctx) throw new Error('usePortfolioData must be used inside PortfolioDataProvider');
  return ctx;
}
