import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import FieldEditor from '../components/FieldEditor';
import ListItemEditor from '../components/ListItemEditor';
import SaveButton from '../components/SaveButton';
import { useAdminSave } from '../hooks/useAdminSave';
import { usePortfolioData } from '../../context/PortfolioDataContext';
import type { HeroData, HeroStat } from '../../types/portfolio';
import { Plus, Trash2 } from 'lucide-react';

export default function HeroPage() {
  const { data } = usePortfolioData();
  const { save, saving } = useAdminSave('hero');
  const [hero, setHero] = useState<HeroData>({ ...data.hero });

  function set<K extends keyof HeroData>(key: K, value: HeroData[K]) {
    setHero(prev => ({ ...prev, [key]: value }));
  }

  function updateStat(index: number, field: keyof HeroStat, value: string) {
    const newStats = hero.stats.map((s, i) => i === index ? { ...s, [field]: value } : s);
    set('stats', newStats);
  }

  function addStat() {
    set('stats', [...hero.stats, { value: '', label: '', color: '#00ff41' }]);
  }

  function removeStat(index: number) {
    set('stats', hero.stats.filter((_, i) => i !== index));
  }

  return (
    <div>
      <PageHeader title="Hero Section" description="Edit the main header content" />

      <div className="p-8 max-w-2xl space-y-6">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-5">
          <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wide">Identity</h2>
          <FieldEditor label="Name" value={hero.name} onChange={v => set('name', v)} placeholder="MARCIO MENDES" />
          <FieldEditor label="Title (large heading)" value={hero.title} onChange={v => set('title', v)} placeholder="VULNERABILITY MANAGEMENT" />
          <FieldEditor label="Subtitle" value={hero.subtitle} onChange={v => set('subtitle', v)} placeholder="Security Operations Analyst" />
          <FieldEditor label="Description" value={hero.description} onChange={v => set('description', v)} multiline rows={3} />
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-5">
          <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wide">Contact</h2>
          <FieldEditor label="Email" value={hero.email} onChange={v => set('email', v)} />
          <FieldEditor label="Phone" value={hero.phone} onChange={v => set('phone', v)} />
          <FieldEditor label="WhatsApp (digits only, e.g. 551398140337)" value={hero.whatsapp} onChange={v => set('whatsapp', v)} />
          <FieldEditor label="Location" value={hero.location} onChange={v => set('location', v)} />
          <FieldEditor label="LinkedIn URL" value={hero.linkedinUrl} onChange={v => set('linkedinUrl', v)} />
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-5">
          <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wide">CV Download</h2>
          <FieldEditor label="CV file path (in /public)" value={hero.cvPath} onChange={v => set('cvPath', v)} placeholder="/cv-marcio-mendes.pdf" />
          <FieldEditor label="Download filename" value={hero.cvDownloadName} onChange={v => set('cvDownloadName', v)} />
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <ListItemEditor
            label="Boot sequence lines"
            items={hero.bootLines}
            onChange={v => set('bootLines', v)}
            placeholder=">>> LOADING..."
          />
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-4">
          <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wide">Stats</h2>
          {hero.stats.map((stat, i) => (
            <div key={i} className="grid grid-cols-3 gap-3 items-end">
              <FieldEditor label="Value" value={stat.value} onChange={v => updateStat(i, 'value', v)} placeholder="7+" />
              <FieldEditor label="Label" value={stat.label} onChange={v => updateStat(i, 'label', v)} placeholder="YEARS EXP" />
              <div className="flex items-end gap-2">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-300 mb-1.5">Color</label>
                  <input
                    type="color"
                    value={stat.color}
                    onChange={e => updateStat(i, 'color', e.target.value)}
                    className="w-full h-10 bg-gray-800 border border-gray-700 rounded-lg cursor-pointer"
                  />
                </div>
                <button onClick={() => removeStat(i)} className="text-gray-500 hover:text-red-400 mb-0.5">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
          <button onClick={addStat} className="flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm">
            <Plus className="w-4 h-4" /> Add stat
          </button>
        </div>

        <SaveButton onClick={() => save(hero)} loading={saving} />
      </div>
    </div>
  );
}
