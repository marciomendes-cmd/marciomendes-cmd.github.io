import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import SaveButton from '../components/SaveButton';
import { SortableList } from '../components/SortableList';
import { useAdminSave } from '../hooks/useAdminSave';
import { usePortfolioData } from '../../context/PortfolioDataContext';
import type { SectionLayout } from '../../types/portfolio';
import { Eye, EyeOff } from 'lucide-react';

export default function LayoutPage() {
  const { data } = usePortfolioData();
  const { save, saving } = useAdminSave('layout');
  const [sections, setSections] = useState<SectionLayout[]>(
    [...data.layout.sections].sort((a, b) => a.order - b.order)
  );

  function handleReorder(newSections: SectionLayout[]) {
    setSections(newSections.map((s, i) => ({ ...s, order: i })));
  }

  function toggleVisible(id: string) {
    setSections(prev => prev.map(s => s.id === id ? { ...s, visible: !s.visible } : s));
  }

  function handleSave() {
    save({ sections: sections.map((s, i) => ({ ...s, order: i })) });
  }

  return (
    <div>
      <PageHeader
        title="Layout & Order"
        description="Drag sections to reorder them. Toggle visibility with the eye icon."
      />

      <div className="p-8 max-w-lg">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-6">
          <p className="text-gray-400 text-sm mb-6">
            Drag the handle to reorder. Changes take effect after saving.
          </p>

          <SortableList
            items={sections}
            onReorder={handleReorder}
            renderItem={(section) => (
              <div className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-3
                              flex items-center justify-between">
                <span className="text-gray-200 font-medium text-sm">{section.label}</span>
                <button
                  onClick={() => toggleVisible(section.id)}
                  className={`transition-colors p-1 ${
                    section.visible ? 'text-green-400 hover:text-green-300' : 'text-gray-600 hover:text-gray-400'
                  }`}
                  title={section.visible ? 'Hide section' : 'Show section'}
                >
                  {section.visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>
              </div>
            )}
          />
        </div>

        <SaveButton onClick={handleSave} loading={saving} />
      </div>
    </div>
  );
}
