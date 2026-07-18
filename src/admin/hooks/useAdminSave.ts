import { useState } from 'react';
import { toast } from 'sonner';
import { usePortfolioData } from '../../context/PortfolioDataContext';
import type { DataKey } from '../../types/portfolio';

export function useAdminSave(key: DataKey) {
  const [saving, setSaving] = useState(false);
  const { updateLocal } = usePortfolioData();

  async function save(data: unknown) {
    setSaving(true);
    const token = localStorage.getItem('admin_token') ?? '';
    try {
      const res = await fetch(`/api/${key}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: 'Save failed' })) as { error: string };
        throw new Error(err.error);
      }

      updateLocal(key, data);
      toast.success('Saved successfully');
    } catch (e) {
      toast.error((e as Error).message ?? 'Failed to save');
    } finally {
      setSaving(false);
    }
  }

  return { save, saving };
}
