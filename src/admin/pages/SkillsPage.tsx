import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import FieldEditor from '../components/FieldEditor';
import TagsEditor from '../components/TagsEditor';
import SaveButton from '../components/SaveButton';
import ConfirmDeleteDialog from '../components/ConfirmDeleteDialog';
import { useAdminSave } from '../hooks/useAdminSave';
import { usePortfolioData } from '../../context/PortfolioDataContext';
import type { SkillsData, SkillCategory, Skill } from '../../types/portfolio';
import { Plus, ChevronDown, ChevronUp, Trash2 } from 'lucide-react';

const COLOR_OPTIONS: Array<SkillCategory['color']> = ['green', 'cyan', 'purple', 'yellow'];

export default function SkillsPage() {
  const { data } = usePortfolioData();
  const { save, saving } = useAdminSave('skills');
  const [skillsData, setSkillsData] = useState<SkillsData>({
    categories: data.skills.categories.map(c => ({ ...c, skills: [...c.skills] })),
    tools: [...data.skills.tools],
    languages: [...data.skills.languages],
  });
  const [expanded, setExpanded] = useState<string | null>(null);

  function updateCategory(id: string, field: keyof SkillCategory, value: unknown) {
    setSkillsData(prev => ({
      ...prev,
      categories: prev.categories.map(c => c.id === id ? { ...c, [field]: value } : c),
    }));
  }

  function removeCategory(id: string) {
    setSkillsData(prev => ({ ...prev, categories: prev.categories.filter(c => c.id !== id) }));
  }

  function addCategory() {
    const newId = `cat-${Date.now()}`;
    setSkillsData(prev => ({
      ...prev,
      categories: [...prev.categories, { id: newId, name: '', icon: '⚡', color: 'green', skills: [] }],
    }));
    setExpanded(newId);
  }

  function updateSkill(catId: string, skillId: string, field: keyof Skill, value: unknown) {
    setSkillsData(prev => ({
      ...prev,
      categories: prev.categories.map(c =>
        c.id === catId
          ? { ...c, skills: c.skills.map(s => s.id === skillId ? { ...s, [field]: value } : s) }
          : c
      ),
    }));
  }

  function removeSkill(catId: string, skillId: string) {
    setSkillsData(prev => ({
      ...prev,
      categories: prev.categories.map(c =>
        c.id === catId ? { ...c, skills: c.skills.filter(s => s.id !== skillId) } : c
      ),
    }));
  }

  function addSkill(catId: string) {
    const newSkill: Skill = { id: `s-${Date.now()}`, name: '', level: 80 };
    setSkillsData(prev => ({
      ...prev,
      categories: prev.categories.map(c =>
        c.id === catId ? { ...c, skills: [...c.skills, newSkill] } : c
      ),
    }));
  }

  return (
    <div>
      <PageHeader title="Skills" description="Manage skill categories, tools and languages" />

      <div className="p-8 max-w-2xl space-y-6">
        {/* Categories */}
        <div>
          <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wide mb-3">Skill Categories</h2>
          <div className="space-y-3">
            {skillsData.categories.map(cat => (
              <div key={cat.id} className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                <button
                  onClick={() => setExpanded(expanded === cat.id ? null : cat.id)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-800/50"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{cat.icon}</span>
                    <div>
                      <p className="text-white font-medium text-sm">{cat.name || '(untitled)'}</p>
                      <p className="text-gray-500 text-xs">{cat.skills.length} skills · {cat.color}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <ConfirmDeleteDialog label={cat.name || 'this category'} onConfirm={() => removeCategory(cat.id)} />
                    {expanded === cat.id ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
                  </div>
                </button>

                {expanded === cat.id && (
                  <div className="px-5 pb-5 space-y-4 border-t border-gray-800 pt-4">
                    <div className="grid grid-cols-3 gap-4">
                      <FieldEditor label="Name" value={cat.name} onChange={v => updateCategory(cat.id, 'name', v)} />
                      <FieldEditor label="Icon (emoji)" value={cat.icon} onChange={v => updateCategory(cat.id, 'icon', v)} />
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1.5">Color</label>
                        <select
                          value={cat.color}
                          onChange={e => updateCategory(cat.id, 'color', e.target.value as SkillCategory['color'])}
                          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5
                                     text-white focus:outline-none focus:border-blue-500 text-sm"
                        >
                          {COLOR_OPTIONS.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </div>
                    </div>

                    {/* Skills */}
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Skills</label>
                      <div className="space-y-2">
                        {cat.skills.map(skill => (
                          <div key={skill.id} className="flex items-center gap-3">
                            <input
                              type="text"
                              value={skill.name}
                              onChange={e => updateSkill(cat.id, skill.id, 'name', e.target.value)}
                              placeholder="Skill name"
                              className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2
                                         text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 text-sm"
                            />
                            <div className="flex items-center gap-2 w-32">
                              <input
                                type="range"
                                min={1}
                                max={100}
                                value={skill.level}
                                onChange={e => updateSkill(cat.id, skill.id, 'level', parseInt(e.target.value))}
                                className="flex-1 accent-blue-500"
                              />
                              <span className="text-gray-400 text-xs w-8 text-right">{skill.level}%</span>
                            </div>
                            <button onClick={() => removeSkill(cat.id, skill.id)} className="text-gray-500 hover:text-red-400">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                        <button onClick={() => addSkill(cat.id)} className="flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm mt-1">
                          <Plus className="w-4 h-4" /> Add skill
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
            <button onClick={addCategory} className="flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm py-1">
              <Plus className="w-4 h-4" /> Add category
            </button>
          </div>
        </div>

        {/* Tools */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <TagsEditor
            label="Tools & Platforms"
            tags={skillsData.tools}
            onChange={v => setSkillsData(prev => ({ ...prev, tools: v }))}
          />
        </div>

        <SaveButton onClick={() => save(skillsData)} loading={saving} />
      </div>
    </div>
  );
}
