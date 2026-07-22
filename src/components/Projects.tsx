import React, { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { Code2, Github, ExternalLink, Sparkles, Check, ChevronRight, X, Cpu, Server, Layers, BarChart } from 'lucide-react';

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeProjectModal, setActiveProjectModal] = useState<Project | null>(null);

  const categories = [
    { id: 'all', name: 'All AI Projects' },
    { id: 'agents', name: 'Autonomous Agents' },
    { id: 'rag', name: 'Graph & Vector RAG' },
    { id: 'finetuning', name: 'Fine-Tuning & MLOps' },
    { id: 'realtime', name: 'Voice & Real-Time' },
  ];

  const filteredProjects = selectedCategory === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-20 bg-[#080808] border-b border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-blue-500 uppercase tracking-[0.2em] flex items-center gap-2">
              <Code2 className="w-4 h-4 text-blue-500" />
              <span>Production AI Systems Portfolio</span>
            </h3>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight uppercase">
              Featured Research & <span className="text-slate-500">Architectures</span>
            </h2>
            <p className="text-sm text-slate-400 max-w-xl font-sans leading-relaxed">
              Production-ready multi-agent swarms, hybrid GraphRAG engines, and low-latency inference pipelines scaled for real enterprise workloads.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-1 p-1 bg-[#050505] border border-slate-800 self-start md:self-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 text-xs font-mono font-bold uppercase tracking-wider transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative bg-[#050505] border border-slate-800 hover:border-slate-700 transition-all duration-300 flex flex-col shadow-2xl"
            >
              {/* Project Cover Image */}
              <div className="relative h-56 sm:h-60 overflow-hidden bg-black border-b border-slate-800">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const target = e.currentTarget;
                    target.onerror = null;
                    target.src = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80';
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80" />

                {/* Badge Overlay */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-2.5 py-1 bg-[#050505] text-blue-400 border border-slate-700 text-[10px] font-mono font-bold uppercase tracking-wider">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="px-2.5 py-1 bg-blue-950 text-blue-300 border border-blue-800 text-[10px] font-mono font-bold uppercase tracking-wider">
                      ★ Featured
                    </span>
                  )}
                </div>

                {/* Quick inspect button overlay */}
                <button
                  onClick={() => setActiveProjectModal(project)}
                  className="absolute bottom-4 right-4 px-3.5 py-1.5 bg-[#050505] hover:bg-blue-600 hover:text-white text-slate-300 border border-slate-700 text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-lg"
                >
                  <Sparkles className="w-3.5 h-3.5 text-blue-400 group-hover:text-white" />
                  <span>Inspect Spec</span>
                </button>
              </div>

              {/* Project Content */}
              <div className="p-6 flex-1 flex flex-col space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-slate-500 uppercase">01 / ARCHITECTURE</span>
                  <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors uppercase tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-xs font-mono text-blue-400 font-medium">{project.subtitle}</p>
                </div>

                <p className="text-sm text-slate-400 line-clamp-3 leading-relaxed">
                  {project.description}
                </p>

                {/* Key Metrics Row */}
                <div className="grid grid-cols-3 gap-px bg-slate-800 border border-slate-800 font-mono text-center">
                  {project.metrics.map((m, idx) => (
                    <div key={idx} className="bg-[#080808] p-2 space-y-0.5">
                      <div className="text-xs font-bold text-blue-300">{m.value}</div>
                      <div className="text-[9px] text-slate-500 uppercase tracking-wider truncate">{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 bg-slate-900 text-slate-300 border border-slate-800 text-[10px] font-mono uppercase tracking-wider"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Footer Buttons */}
                <div className="pt-3 mt-auto border-t border-slate-800/80 flex items-center justify-between">
                  <button
                    onClick={() => setActiveProjectModal(project)}
                    className="text-xs font-mono text-blue-400 hover:text-white font-bold uppercase tracking-wider flex items-center gap-1"
                  >
                    <span>System Architecture</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center space-x-3 text-slate-400">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-white transition-colors"
                        title="GitHub Repository"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        className="hover:text-blue-400 transition-colors"
                        title="Live Demo"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Project Specs Inspection Modal */}
      {activeProjectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-3xl bg-[#080808] border border-slate-700 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            
            {/* Modal Header */}
            <div className="px-6 py-4 bg-[#050505] border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Cpu className="w-5 h-5 text-blue-400" />
                <span className="font-mono text-xs font-bold text-white uppercase tracking-widest">
                  Architecture Specs // {activeProjectModal.title}
                </span>
              </div>
              <button
                onClick={() => setActiveProjectModal(null)}
                className="p-1 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6 text-slate-300">
              
              {/* Top Banner */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono px-2.5 py-0.5 bg-blue-950 text-blue-400 border border-blue-800 uppercase tracking-wider font-bold">
                    {activeProjectModal.category.toUpperCase()}
                  </span>
                  <span className="text-xs font-mono text-slate-400">{activeProjectModal.subtitle}</span>
                </div>
                <h3 className="text-2xl font-bold text-white uppercase tracking-tight">{activeProjectModal.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed font-sans">
                  {activeProjectModal.longDescription}
                </p>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-3 gap-px bg-slate-800 border border-slate-800 font-mono">
                {activeProjectModal.metrics.map((m, idx) => (
                  <div key={idx} className="bg-[#050505] p-3 text-center">
                    <div className="text-lg font-bold text-blue-400">{m.value}</div>
                    <div className="text-[10px] text-slate-500 uppercase tracking-wider">{m.label}</div>
                  </div>
                ))}
              </div>

              {/* Key Architecture Innovations */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold font-mono text-blue-400 uppercase tracking-widest flex items-center gap-2">
                  <Layers className="w-4 h-4 text-blue-500" />
                  <span>Key Architectural Innovations</span>
                </h4>
                <div className="space-y-2 font-mono text-xs text-slate-300">
                  {activeProjectModal.architectureDetails.map((detail, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 p-3 bg-[#050505] border border-slate-800">
                      <Check className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack List */}
              <div className="space-y-2">
                <h4 className="text-[10px] font-bold font-mono text-slate-500 uppercase tracking-widest">Technologies & SDKs Used</h4>
                <div className="flex flex-wrap gap-2">
                  {activeProjectModal.tags.map((t, idx) => (
                    <span key={idx} className="px-2.5 py-1 bg-slate-900 text-blue-300 text-xs font-mono border border-slate-800 uppercase tracking-wider">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-[#050505] border-t border-slate-800 flex items-center justify-between font-mono text-xs">
              <span className="text-slate-500 uppercase tracking-wider">Benchmark Verified</span>
              <button
                onClick={() => setActiveProjectModal(null)}
                className="px-5 py-2.5 bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all"
              >
                Close Spec Inspector
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
