import React, { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { Cpu, Server, Code, Sparkles, CheckCircle, Search, Layers } from 'lucide-react';

export const TechStack: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredCategories = SKILL_CATEGORIES.map((cat) => ({
    ...cat,
    skills: cat.skills.filter((s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.description.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter((cat) => activeCategory === 'all' || cat.category === activeCategory);

  return (
    <section id="stack" className="py-20 bg-[#080808] border-b border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-blue-500 uppercase tracking-[0.2em] flex items-center gap-2">
              <Cpu className="w-4 h-4 text-blue-500" />
              <span>Full Engineering Stack</span>
            </h3>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight uppercase">
              Technical Capabilities & <span className="text-slate-500">Framework Matrix</span>
            </h2>
            <p className="text-sm text-slate-400 font-sans max-w-xl leading-relaxed">
              Deep expertise in neural model deployment, custom agent frameworks, low-latency search engines, and modern full-stack web applications.
            </p>
          </div>

          {/* Search & Filter bar */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search stack..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-3 py-1.5 bg-[#050505] border border-slate-800 text-slate-200 text-xs font-mono focus:border-blue-500 outline-none w-full sm:w-48 uppercase tracking-wider"
              />
            </div>

            <div className="flex flex-wrap gap-1 p-1 bg-[#050505] border border-slate-800">
              <button
                onClick={() => setActiveCategory('all')}
                className={`px-3 py-1 text-xs font-mono font-bold uppercase tracking-wider transition-all ${
                  activeCategory === 'all'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                All
              </button>
              {SKILL_CATEGORIES.map((cat, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveCategory(cat.category)}
                  className={`px-3 py-1 text-xs font-mono font-bold uppercase tracking-wider transition-all ${
                    activeCategory === cat.category
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {cat.category.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Stack Categories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {filteredCategories.map((cat, idx) => (
            <div
              key={idx}
              className="bg-[#050505] border border-slate-800 p-6 space-y-6 flex flex-col shadow-2xl"
            >
              <div className="flex items-center space-x-3 border-b border-slate-800 pb-4">
                <div className="w-9 h-9 bg-slate-900 border border-slate-800 flex items-center justify-center text-blue-400 font-bold">
                  {idx === 0 ? <Cpu className="w-5 h-5" /> : idx === 1 ? <Server className="w-5 h-5" /> : <Code className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">{cat.category}</h3>
                  <p className="text-[10px] font-mono text-slate-500 uppercase">{cat.skills.length} Directives</p>
                </div>
              </div>

              <div className="space-y-5 flex-1">
                {cat.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-200 uppercase tracking-wider">{skill.name}</span>
                        {skill.badge && (
                          <span className="text-[9px] px-1.5 py-0.2 bg-blue-950 text-blue-400 border border-blue-800 uppercase font-bold">
                            {skill.badge}
                          </span>
                        )}
                      </div>
                      <span className="text-blue-400 font-bold">{skill.level}%</span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-1 bg-slate-900 overflow-hidden border border-slate-800">
                      <div
                        className="h-full bg-blue-600 transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>

                    <p className="text-[11px] font-sans text-slate-400 leading-relaxed">{skill.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
