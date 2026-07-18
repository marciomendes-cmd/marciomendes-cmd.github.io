import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import FieldEditor from '../components/FieldEditor';
import ListItemEditor from '../components/ListItemEditor';
import SaveButton from '../components/SaveButton';
import ConfirmDeleteDialog from '../components/ConfirmDeleteDialog';
import { useAdminSave } from '../hooks/useAdminSave';
import { usePortfolioData } from '../../context/PortfolioDataContext';
import type { Education } from '../../types/portfolio';
import { Plus, ChevronDown, ChevronUp } from 'lucide-react';

export default function EducationPage() {
  const { data } = usePortfolioData();
  const { save, saving } = useAdminSave('education');
  const [entries, setEntries] = useState<Education[]>([...data.education.entries]);
  const [expanded, setExpanded] = useState<number | null>(null);

  function update(id: number, field: keyof Education, value: unknown) {
    setEntries(prev => prev.map(e => e.id === id ? { ...e, [field]: value } : e));
  }

  function remove(id: number) {
    setEntries(prev => prev.filter(e => e.id !== id));
  }

  function add() {
    const newId = Date.now();
    setEntries(prev => [...prev, {
      id: newId, degree: '', institution: '', location: '', period: '', description: '', highlights: [],
    }]);
    setExpanded(newId);
  }

  return (
    <div>
      <PageHeader title="Education" description="Manage your academic background" />

      <div className="p-8 max-w-2xl space-y-3">
        {entries.map(edu => (
          <div key={edu.id} className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
            <button
              onClick={() => setExpanded(expanded === edu.id ? null : edu.id)}
              className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-800/50"
            >
              <div>
                <p className="text-white font-medium text-sm">{edu.degree || '(untitled)'}</p>
                <p className="text-gray-500 text-xs mt-0.5">{edu.institution} · {edu.period}</p>
              </div>
              <div className="flex items-center gap-2">
                <ConfirmDeleteDialog label={edu.degree || 'this entry'} onConfirm={() => remove(edu.id)} />
                {expanded === edu.id ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
              </div>
            </button>

            {expanded === edu.id && (
              <div className="px-5 pb-5 space-y-4 border-t border-gray-800 pt-4">
                <FieldEditor label="Degree / Course" value={edu.degree} onChange={v => update(edu.id, 'degree', v)} />
                <FieldEditor label="Institution" value={edu.institution} onChange={v => update(edu.id, 'institution', v)} />
                <div className="grid grid-cols-2 gap-4">
                  <FieldEditor label="Location" value={edu.location} onChange={v => update(edu.id, 'location', v)} />
                  <FieldEditor label="Period" value={edu.period} onChange={v => update(edu.id, 'period', v)} placeholder="01/2004 – 12/2007" />
                </div>
                <FieldEditor label="Description" value={edu.description} onChange={v => update(edu.id, 'description', v)} multiline rows={3} />
                <ListItemEditor
                  label="Highlights"
                  items={edu.highlights}
                  onChange={v => update(edu.id, 'highlights', v)}
                  placeholder="Add highlight..."
                />
              </div>
            )}
          </div>
        ))}

        <button onClick={add} className="flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm py-2">
          <Plus className="w-4 h-4" /> Add education
        </button>

        <SaveButton onClick={() => save({ entries })} loading={saving} />
      </div>
    </div>
  );
}
