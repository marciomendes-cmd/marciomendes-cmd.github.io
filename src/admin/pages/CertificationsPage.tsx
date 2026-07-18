import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import FieldEditor from '../components/FieldEditor';
import SaveButton from '../components/SaveButton';
import ConfirmDeleteDialog from '../components/ConfirmDeleteDialog';
import { useAdminSave } from '../hooks/useAdminSave';
import { usePortfolioData } from '../../context/PortfolioDataContext';
import type { Certification, CertCategory } from '../../types/portfolio';
import { Plus, ChevronDown, ChevronUp } from 'lucide-react';

const CATEGORIES: CertCategory[] = ['vulnerability', 'risk', 'offensive', 'compliance'];

export default function CertificationsPage() {
  const { data } = usePortfolioData();
  const { save, saving } = useAdminSave('certifications');
  const [entries, setEntries] = useState<Certification[]>([...data.certifications.entries]);
  const [expanded, setExpanded] = useState<number | null>(null);

  function update(id: number, field: keyof Certification, value: unknown) {
    setEntries(prev => prev.map(e => e.id === id ? { ...e, [field]: value } : e));
  }

  function remove(id: number) {
    setEntries(prev => prev.filter(e => e.id !== id));
  }

  function add() {
    const newId = Date.now();
    setEntries(prev => [...prev, {
      id: newId, name: '', issuer: '', year: new Date().getFullYear().toString(),
      category: 'vulnerability', description: '', verified: true,
    }]);
    setExpanded(newId);
  }

  return (
    <div>
      <PageHeader title="Certifications" description="Manage your certifications" />

      <div className="p-8 max-w-2xl space-y-3">
        {entries.map(cert => (
          <div key={cert.id} className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
            <button
              onClick={() => setExpanded(expanded === cert.id ? null : cert.id)}
              className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-800/50"
            >
              <div>
                <p className="text-white font-medium text-sm">{cert.name || '(untitled)'}</p>
                <p className="text-gray-500 text-xs mt-0.5">{cert.issuer} · {cert.year} · {cert.category}</p>
              </div>
              <div className="flex items-center gap-2">
                <ConfirmDeleteDialog label={cert.name || 'this cert'} onConfirm={() => remove(cert.id)} />
                {expanded === cert.id ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
              </div>
            </button>

            {expanded === cert.id && (
              <div className="px-5 pb-5 space-y-4 border-t border-gray-800 pt-4">
                <FieldEditor label="Name" value={cert.name} onChange={v => update(cert.id, 'name', v)} />
                <div className="grid grid-cols-2 gap-4">
                  <FieldEditor label="Issuer" value={cert.issuer} onChange={v => update(cert.id, 'issuer', v)} />
                  <FieldEditor label="Year" value={cert.year} onChange={v => update(cert.id, 'year', v)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1.5">Category</label>
                  <select
                    value={cert.category}
                    onChange={e => update(cert.id, 'category', e.target.value as CertCategory)}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5
                               text-white focus:outline-none focus:border-blue-500 text-sm"
                  >
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <FieldEditor label="Description" value={cert.description} onChange={v => update(cert.id, 'description', v)} multiline rows={2} />
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={cert.verified}
                    onChange={e => update(cert.id, 'verified', e.target.checked)}
                    className="w-4 h-4 accent-blue-500"
                  />
                  <span className="text-sm text-gray-300">Verified</span>
                </label>
              </div>
            )}
          </div>
        ))}

        <button onClick={add} className="flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm py-2">
          <Plus className="w-4 h-4" /> Add certification
        </button>

        <SaveButton onClick={() => save({ entries })} loading={saving} />
      </div>
    </div>
  );
}
