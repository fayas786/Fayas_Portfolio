import React, { useState, useEffect } from 'react';
import { Terminal, Github, Linkedin, Twitter, ExternalLink, ShieldAlert, Cpu } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const [timeStr, setTimeStr] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString('en-US', { timeZone: 'America/Los_Angeles', hour12: false }) + ' PST');
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer className="bg-[#050505] border-t border-slate-800 pt-12 pb-8 text-slate-400 font-mono text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Col 1: Brand & Bio */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 bg-[#080808] border border-slate-800 flex items-center justify-center text-blue-400 font-bold">
                <Terminal className="w-4 h-4" />
              </div>
              <span className="font-bold text-white text-base uppercase tracking-wider">{PERSONAL_INFO.name}</span>
            </div>
            <p className="text-slate-400 text-xs font-sans leading-relaxed max-w-sm">
              {PERSONAL_INFO.headline}
            </p>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-3 space-y-2">
            <span className="text-white font-bold uppercase tracking-widest text-[11px]">System Indexes</span>
            <ul className="space-y-1.5 text-slate-400 text-xs uppercase tracking-wider">
              <li><a href="#projects" className="hover:text-blue-400">01. AI Architectures & Projects</a></li>
              <li><a href="#ai-lab" className="hover:text-blue-400">02. Gemini Prompt Engineering Lab</a></li>
              <li><a href="#stack" className="hover:text-blue-400">03. Technical Framework Matrix</a></li>
              <li><a href="#experience" className="hover:text-blue-400">04. Engineering Leadership Track</a></li>
              <li><a href="#benchmarks" className="hover:text-blue-400">05. LLM Quantitative Benchmarks</a></li>
            </ul>
          </div>

          {/* Col 3: Live System Status */}
          <div className="md:col-span-4 space-y-2 p-4 bg-[#080808] border border-slate-800">
            <span className="text-green-400 font-bold uppercase tracking-widest text-[11px] flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Telemetry Live Node
            </span>

            <div className="space-y-1 text-[11px]">
              <div className="flex justify-between">
                <span className="text-slate-500 uppercase">SF Time:</span>
                <span className="text-slate-200">{timeStr}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 uppercase">AI Provider:</span>
                <span className="text-blue-400 font-bold">Gemini 3.6 Flash</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 uppercase">Inference Latency:</span>
                <span className="text-green-400 font-bold">14ms Avg</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-slate-500 uppercase tracking-widest">
          <div>
            © {new Date().getFullYear()} {PERSONAL_INFO.name}. Built with React 19, TypeScript & Express.
          </div>

          <div className="flex items-center space-x-4">
            <a href={PERSONAL_INFO.socials.github} target="_blank" rel="noreferrer" className="hover:text-blue-400">
              GitHub
            </a>
            <a href={PERSONAL_INFO.socials.linkedin} target="_blank" rel="noreferrer" className="hover:text-blue-400">
              LinkedIn
            </a>
            <a href={`mailto:${PERSONAL_INFO.socials.email}`} className="hover:text-blue-400">
              Email
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
