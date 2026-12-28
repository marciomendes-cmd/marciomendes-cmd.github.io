import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import FieldEditor from '../components/FieldEditor';
import ListItemEditor from '../components/ListItemEditor';
import TagsEditor from '../components/TagsEditor';
import SaveButton from '../components/SaveButton';
import ConfirmDeleteDialog from '../components/ConfirmDeleteDialog';
import { useAdminSave } from '../hooks/useAdminSave';
import { usePortfolioData } from '../../context/PortfolioDataContext';
import type { Article, ArticleType } from '../../types/portfolio';
import { Plus, ChevronDown, ChevronUp, Star } from 'lucide-react';

const ARTICLE_TYPES: ArticleType[] = ['peerspot', 'casestudy', 'bugbounty', 'writeup'];

export default function ArticlesPage() {
  const { data } = usePortfolioData();
  const { save, saving } = useAdminSave('articles');
  const [sectionDescription, setSectionDescription] = useState(data.articles.sectionDescription);
  const [articles, setArticles] = useState<Article[]>([...data.articles.articles]);
  const [expanded, setExpanded] = useState<string | null>(null);

  function update(id: string, field: keyof Article, value: unknown) {
    setArticles(prev => prev.map(a => a.id === id ? { ...a, [field]: value } : a));
  }

  function remove(id: string) {
    setArticles(prev => prev.filter(a => a.id !== id));
  }

  function add() {
    const newId = `article-${Date.now()}`;
    setArticles(prev => [...prev, {
      id: newId, title: '', type: 'writeup', excerpt: '',
      content: [], date: new Date().getFullYear().toString(), tags: [], featured: false, draft: true,
    }]);
    setExpanded(newId);
  }

  return (
    <div>
      <PageHeader title="Articles" description="Manage published articles and reviews" />

      <div className="p-8 max-w-2xl space-y-3">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 mb-6">
          <FieldEditor
            label="Section Description"
            value={sectionDescription}
            onChange={setSectionDescription}
            multiline
            rows={3}
            hint="Text shown below the ARTICLES & REVIEWS heading"
          />
        </div>

        {articles.map(article => (
          <div key={article.id} className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
            <button
              onClick={() => setExpanded(expanded === article.id ? null : article.id)}
              className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-800/50"
            >
              <div>
                <div className="flex items-center gap-2">
                  {article.featured && <Star className="w-3.5 h-3.5 text-yellow-400 flex-shrink-0" />}
                  {article.draft && <span className="px-2 py-0.5 text-xs border border-yellow-500 text-yellow-400">DRAFT</span>}
                  <p className="text-white font-medium text-sm">{article.title || '(untitled)'}</p>
                </div>
                <p className="text-gray-500 text-xs mt-0.5">{article.type} · {article.date}</p>
              </div>
              <div className="flex items-center gap-2">
                <ConfirmDeleteDialog label={article.title || 'this article'} onConfirm={() => remove(article.id)} />
                {expanded === article.id ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
              </div>
            </button>

            {expanded === article.id && (
              <div className="px-5 pb-5 space-y-4 border-t border-gray-800 pt-4">
                <FieldEditor label="ID (unique, no spaces)" value={article.id} onChange={v => update(article.id, 'id', v)} hint="Used in URLs — use dashes e.g. my-article-title" />
                <FieldEditor label="Title" value={article.title} onChange={v => update(article.id, 'title', v)} />
                <FieldEditor label="Excerpt (summary)" value={article.excerpt} onChange={v => update(article.id, 'excerpt', v)} multiline rows={2} />
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1.5">Type</label>
                    <select
                      value={article.type}
                      onChange={e => update(article.id, 'type', e.target.value as ArticleType)}
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5
                                 text-white focus:outline-none focus:border-blue-500 text-sm"
                    >
                      {ARTICLE_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <FieldEditor label="Date" value={article.date} onChange={v => update(article.id, 'date', v)} placeholder="2024" />
                  <FieldEditor label="External Link (optional)" value={article.link ?? ''} onChange={v => update(article.id, 'link', v || undefined)} />
                </div>
                {article.link && (
                  <FieldEditor
                    label="Link Label (optional)"
                    value={article.linkLabel ?? ''}
                    onChange={v => update(article.id, 'linkLabel', v || undefined)}
                    placeholder="e.g. VIEW FEATURED POST ON LINKEDIN"
                    hint="Leave empty to auto-detect from URL domain"
                  />
                )}
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={article.draft ?? false}
                    onChange={e => update(article.id, 'draft', e.target.checked)}
                    className="w-4 h-4 accent-yellow-500"
                  />
                  <span className="text-sm text-gray-300">Draft (hidden from public portfolio)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={article.featured}
                    onChange={e => update(article.id, 'featured', e.target.checked)}
                    className="w-4 h-4 accent-yellow-500"
                  />
                  <span className="text-sm text-gray-300">Featured article</span>
                </label>
                <TagsEditor label="Tags" tags={article.tags} onChange={v => update(article.id, 'tags', v)} />
                <ListItemEditor
                  label="Content (Markdown supported; one block per item)"
                  items={article.content}
                  onChange={v => update(article.id, 'content', v)}
                  placeholder="Write paragraph..."
                />
              </div>
            )}
          </div>
        ))}

        <button onClick={add} className="flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm py-2">
          <Plus className="w-4 h-4" /> Add article
        </button>

        <SaveButton onClick={() => save({ sectionDescription, articles })} loading={saving} />
      </div>
    </div>
  );
}
