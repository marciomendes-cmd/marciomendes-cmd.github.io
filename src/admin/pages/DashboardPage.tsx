import { usePortfolioData } from '../../context/PortfolioDataContext';
import PageHeader from '../components/PageHeader';
import { User, Zap, Briefcase, Award, GraduationCap, BookOpen } from 'lucide-react';

export default function DashboardPage() {
  const { data } = usePortfolioData();

  const stats = [
    { label: 'Skills',          value: data.skills.categories.reduce((a, c) => a + c.skills.length, 0), icon: Zap,            color: 'text-yellow-400' },
    { label: 'Experience',      value: data.experience.entries.length,            icon: Briefcase,      color: 'text-blue-400' },
    { label: 'Certifications',  value: data.certifications.entries.length,        icon: Award,          color: 'text-purple-400' },
    { label: 'Education',       value: data.education.entries.length,             icon: GraduationCap,  color: 'text-green-400' },
    { label: 'Articles',        value: data.articles.articles.length,             icon: BookOpen,       color: 'text-pink-400' },
    { label: 'Nav Items',       value: data.navigation.items.length,              icon: User,           color: 'text-cyan-400' },
  ];

  const sections = data.layout.sections;
  const visible = sections.filter(s => s.visible).length;

  return (
    <div>
      <PageHeader title="Dashboard" description="Overview of your portfolio content" />

      <div className="p-8 space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {stats.map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="bg-gray-900 border border-gray-800 rounded-xl p-5">
              <div className="flex items-center gap-3 mb-3">
                <Icon className={`w-5 h-5 ${color}`} />
                <span className="text-gray-400 text-sm">{label}</span>
              </div>
              <div className="text-3xl font-bold text-white">{value}</div>
            </div>
          ))}
        </div>

        {/* Layout Status */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
          <h2 className="text-sm font-medium text-gray-300 mb-4">Sections Status</h2>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl font-bold text-white">{visible}</span>
            <span className="text-gray-400 text-sm">/ {sections.length} sections visible</span>
          </div>
          <div className="space-y-2">
            {[...sections].sort((a, b) => a.order - b.order).map(s => (
              <div key={s.id} className="flex items-center justify-between py-1.5">
                <span className="text-gray-300 text-sm">{s.label}</span>
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                  s.visible
                    ? 'bg-green-900/40 text-green-400'
                    : 'bg-gray-800 text-gray-500'
                }`}>
                  {s.visible ? 'Visible' : 'Hidden'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick tip */}
        <div className="bg-blue-900/20 border border-blue-800/50 rounded-xl p-5">
          <h3 className="text-blue-400 font-medium text-sm mb-1">Quick Start</h3>
          <p className="text-gray-400 text-sm">
            Use <strong className="text-gray-300">Layout & Order</strong> to reorder and show/hide sections with drag-and-drop.
            Changes save immediately to disk and reflect in the portfolio.
          </p>
        </div>
      </div>
    </div>
  );
}
