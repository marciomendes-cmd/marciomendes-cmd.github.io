import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import FieldEditor from '../components/FieldEditor';
import SaveButton from '../components/SaveButton';
import ConfirmDeleteDialog from '../components/ConfirmDeleteDialog';
import { useAdminSave } from '../hooks/useAdminSave';
import { usePortfolioData } from '../../context/PortfolioDataContext';
import type { NavigationData, NavItem } from '../../types/portfolio';
import { Plus } from 'lucide-react';

export default function NavigationPage() {
  const { data } = usePortfolioData();
  const { save, saving } = useAdminSave('navigation');
  const [nav, setNav] = useState<NavigationData>({ ...data.navigation, items: [...data.navigation.items] });

  function setField<K extends keyof NavigationData>(key: K, value: NavigationData[K]) {
    setNav(prev => ({ ...prev, [key]: value }));
  }

  function updateItem(id: string, field: keyof NavItem, value: string) {
    setNav(prev => ({
      ...prev,
      items: prev.items.map(item => item.id === id ? { ...item, [field]: value } : item),
    }));
  }

  function removeItem(id: string) {
    setNav(prev => ({ ...prev, items: prev.items.filter(i => i.id !== id) }));
  }

  function addItem() {
    const newId = `nav-${Date.now()}`;
    setNav(prev => ({
      ...prev,
      items: [...prev.items, { id: newId, label: '', href: '#' }],
    }));
  }

  return (
    <div>
      <PageHeader title="Navigation" description="Edit nav bar brand and menu items" />

      <div className="p-8 max-w-xl space-y-6">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-5">
          <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wide">Brand</h2>
          <FieldEditor label="Brand prefix" value={nav.brandPrefix} onChange={v => setField('brandPrefix', v)} placeholder="⚡" />
          <FieldEditor label="Brand name" value={nav.brandName} onChange={v => setField('brandName', v)} placeholder="MARCIO_MENDES" />
          <FieldEditor label="Status text" value={nav.statusText} onChange={v => setField('statusText', v)} placeholder="AVAILABLE" />
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-4">
          <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wide">Menu Items</h2>
          {nav.items.map(item => (
            <div key={item.id} className="grid grid-cols-2 gap-3 items-end">
              <FieldEditor label="Label" value={item.label} onChange={v => updateItem(item.id, 'label', v)} placeholder="SKILLS" />
              <div className="flex items-end gap-2">
                <div className="flex-1">
                  <FieldEditor label="Href (anchor)" value={item.href} onChange={v => updateItem(item.id, 'href', v)} placeholder="#skills" />
                </div>
                <div className="mb-0.5">
                  <ConfirmDeleteDialog label={item.label} onConfirm={() => removeItem(item.id)} />
                </div>
              </div>
            </div>
          ))}
          <button onClick={addItem} className="flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm">
            <Plus className="w-4 h-4" /> Add item
          </button>
        </div>

        <SaveButton onClick={() => save(nav)} loading={saving} />
      </div>
    </div>
  );
}
