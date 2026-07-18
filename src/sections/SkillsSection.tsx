import { useState, useEffect } from 'react';
import TerminalWindow from '../components/TerminalWindow';
import MatrixProgress from '../components/MatrixProgress';
import HolographicCard from '../components/HolographicCard';
import { usePortfolioData } from '../context/PortfolioDataContext';

const SkillsSection = () => {
  const { data } = usePortfolioData();
  const { categories, tools } = data.skills;

  const [activeCategory, setActiveCategory] = useState<string>('');
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    if (categories.length > 0 && !activeCategory) {
      setActiveCategory(categories[0].name);
    }
  }, [categories, activeCategory]);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const activeSkills = categories.find(c => c.name === activeCategory);

  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block border border-[#00ff41]/50 px-4 py-2 mb-4 bg-[#00ff41]/5">
            <span className="text-[#00ff41] font-mono text-sm">MODULE_01: SKILL_MATRIX</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#00ff41] neon-glow mb-4">
            TECHNICAL ARSENAL
          </h2>
          <p className="text-[#00ff41]/70 text-lg max-w-2xl mx-auto font-mono">
            Comprehensive skill set in vulnerability management, offensive security,
            and enterprise risk assessment.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(cat.name)}
              className={`px-6 py-3 font-mono text-sm border transition-all duration-300 ${
                activeCategory === cat.name
                  ? 'bg-[#00ff41]/20 border-[#00ff41] text-[#00ff41]'
                  : 'border-[#00ff41]/30 text-[#00ff41]/60 hover:border-[#00ff41] hover:text-[#00ff41]'
              }`}
            >
              <span className="mr-2">{cat.icon}</span>
              {cat.name}
            </button>
          ))}
        </div>

        {/* Skills Display */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Progress Bars */}
          <TerminalWindow title={`skills@matrix:~/${activeCategory.toLowerCase().replace(/\s+/g, '_')}`}>
            {showContent && activeSkills && (
              <div className="space-y-6">
                {activeSkills.skills.map((skill, index) => (
                  <MatrixProgress
                    key={skill.name}
                    label={skill.name}
                    targetValue={skill.level}
                    duration={1500 + index * 200}
                  />
                ))}
              </div>
            )}
          </TerminalWindow>

          {/* Skill Cards */}
          <div className="grid grid-cols-1 gap-4">
            {activeSkills && (
              <HolographicCard
                title={activeSkills.name}
                icon={activeSkills.icon}
                glowColor={activeSkills.color}
              >
                <div className="space-y-4">
                  <p className="text-[#00ff41]/80">
                    Expert-level proficiency with hands-on experience in enterprise environments.
                    Proven track record of reducing MTTR and implementing risk-based prioritization.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeSkills.skills.slice(0, 3).map((skill) => (
                      <span
                        key={skill.name}
                        className="px-3 py-1 text-xs border border-[#00ff41]/30 text-[#00ff41]/70"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              </HolographicCard>
            )}

            {/* Tools Grid */}
            <div className="p-6 border border-[#00ffff]/30 bg-[#00ffff]/5 rounded-lg">
              <h3 className="text-[#00ffff] font-bold mb-4 flex items-center gap-2">
                <span>🛠️</span>
                <span>TOOLS & PLATFORMS</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1 text-xs border border-[#00ffff]/30 text-[#00ffff]/70
                             hover:border-[#00ffff] hover:text-[#00ffff] transition-all cursor-default"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Languages */}
        <div className="flex flex-wrap justify-center gap-8">
          {data.skills.languages.map((lang) => (
            <div
              key={lang.id}
              className={`text-center p-6 border rounded-lg ${
                lang.color === 'yellow'
                  ? 'border-[#ffff00]/30 bg-[#ffff00]/5'
                  : 'border-[#00ffff]/30 bg-[#00ffff]/5'
              }`}
            >
              <div className="text-3xl mb-2">{lang.flag}</div>
              <div className={`font-bold ${lang.color === 'yellow' ? 'text-[#ffff00]' : 'text-[#00ffff]'}`}>
                {lang.name}
              </div>
              <div className="text-[#00ff41]/60 text-sm">{lang.level}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
