import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import FieldEditor from '../components/FieldEditor';
import ListItemEditor from '../components/ListItemEditor';
import TagsEditor from '../components/TagsEditor';
import SaveButton from '../components/SaveButton';
import ConfirmDeleteDialog from '../components/ConfirmDeleteDialog';
import { useAdminSave } from '../hooks/useAdminSave';
import { usePortfolioData } from '../../context/PortfolioDataContext';
import type { Experience } from '../../types/portfolio';
import { Plus, ChevronDown, ChevronUp } from 'lucide-react';

export default function ExperiencePage() {
  const { data } = usePortfolioData();
  const { save, saving } = useAdminSave('experience');
  const [entries, setEntries] = useState<Experience[]>([...data.experience.entries]);
  const [expanded, setExpanded] = useState<number | null>(null);

  function update(id: number, field: keyof Experience, value: unknown) {
    setEntries(prev => prev.map(e => e.id === id ? { ...e, [field]: value } : e));
  }

  function remove(id: number) {
    setEntries(prev => prev.filter(e => e.id !== id));
  }

  function add() {
    const newId = Date.now();
    setEntries(prev => [...prev, {
      id: newId, title: '', company: '', location: '', period: '',
      type: 'previous', responsibilities: [], achievements: [], technologies: [],
    }]);
    setExpanded(newId);
  }

  return (
    <div>
      <PageHeader title="Experience" description="Manage your work history" />

      <div className="p-8 max-w-2xl space-y-3">
        {entries.map(exp => (
          <div key={exp.id} className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
            <button
              onClick={() => setExpanded(expanded === exp.id ? null : exp.id)}
              className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-800/50"
            >
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-white font-medium text-sm">{exp.title || '(untitled)'}</p>
                  {exp.type === 'current' && (
                    <span className="text-xs bg-green-900/50 text-green-400 px-2 py-0.5 rounded-full">Current</span>
                  )}
                </div>
                <p className="text-gray-500 text-xs mt-0.5">{exp.company} · {exp.period}</p>
              </div>
              <div className="flex items-center gap-2">
                <ConfirmDeleteDialog label={exp.title || 'this entry'} onConfirm={() => remove(exp.id)} />
                {expanded === exp.id ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
              </div>
            </button>

            {expanded === exp.id && (
              <div className="px-5 pb-5 space-y-5 border-t border-gray-800 pt-4">
                <FieldEditor label="Title / Role" value={exp.title} onChange={v => update(exp.id, 'title', v)} />
                <div className="grid grid-cols-2 gap-4">
                  <FieldEditor label="Company" value={exp.company} onChange={v => update(exp.id, 'company', v)} />
                  <FieldEditor label="Location" value={exp.location} onChange={v => update(exp.id, 'location', v)} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <FieldEditor label="Period" value={exp.period} onChange={v => update(exp.id, 'period', v)} placeholder="01/2023 – 12/2025" />
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1.5">Type</label>
                    <select
                      value={exp.type}
                      onChange={e => update(exp.id, 'type', e.target.value as 'current' | 'previous')}
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5
                                 text-white focus:outline-none focus:border-blue-500 text-sm"
                    >
                      <option value="current">Current</option>
                      <option value="previous">Previous</option>
                    </select>
                  </div>
                </div>
                <ListItemEditor
                  label="Responsibilities"
                  items={exp.responsibilities}
                  onChange={v => update(exp.id, 'responsibilities', v)}
                  placeholder="Add responsibility..."
                />
                <ListItemEditor
                  label="Achievements"
                  items={exp.achievements}
                  onChange={v => update(exp.id, 'achievements', v)}
                  placeholder="Add achievement..."
                />
                <TagsEditor
                  label="Technologies"
                  tags={exp.technologies}
                  onChange={v => update(exp.id, 'technologies', v)}
                />
              </div>
            )}
          </div>
        ))}

        <button onClick={add} className="flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm py-2">
          <Plus className="w-4 h-4" /> Add experience
        </button>

        <SaveButton onClick={() => save({ entries })} loading={saving} />
      </div>
    </div>
  );
}
