import React, { useState, useEffect } from 'react';
import { Terminal, Sparkles, Command, Cpu, Code2, Briefcase, Mail, BarChart3, Menu, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  onOpenCmdMenu: () => void;
  onOpenAIAssistant: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCmdMenu, onOpenAIAssistant, activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Projects', href: '#projects', icon: Code2 },
    { name: 'AI Playground', href: '#ai-lab', icon: Sparkles },
    { name: 'Tech Stack', href: '#stack', icon: Cpu },
    { name: 'Experience', href: '#experience', icon: Briefcase },
    { name: 'Benchmarks', href: '#benchmarks', icon: BarChart3 },
    { name: 'Contact', href: '#contact', icon: Mail },
  ];

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#080808]/95 backdrop-blur-md border-b border-slate-800 shadow-2xl shadow-blue-950/20'
          : 'bg-[#080808]/80 backdrop-blur-sm border-b border-slate-800/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & Availability Beacon */}
          <div className="flex items-center space-x-3 sm:space-x-5">
            <a href="#" className="flex items-center space-x-3 group">
              <div className="w-8 h-8 bg-blue-600 rounded-sm flex items-center justify-center font-mono font-bold text-white text-xs shadow-md shadow-blue-600/30 group-hover:bg-blue-500 transition-colors">
                MF
              </div>
              <div className="flex flex-col">
                <span className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-white flex items-center gap-1.5">
                  {PERSONAL_INFO.name}
                  <span className="text-blue-500 underline decoration-2 underline-offset-4 text-[11px] hidden sm:inline-block">
                    / BSC CS(AI & DS)
                  </span>
                </span>
                <span className="text-[9px] text-slate-500 font-mono tracking-wider uppercase">Generative AI & Data Science</span>
              </div>
            </a>

            {/* Status Beacon */}
            <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full text-[10px] text-green-400 font-mono uppercase tracking-wider">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500"></span>
              </span>
              <span>Available for Q4 Projects</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-3 text-xs font-medium uppercase tracking-widest text-slate-400">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`flex items-center gap-1.5 px-3 py-1.5 transition-colors ${
                    isActive
                      ? 'text-white font-bold border-b-2 border-blue-500'
                      : 'hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 opacity-70" />
                  <span>{link.name}</span>
                </a>
              );
            })}
          </nav>

          {/* Action Buttons: Cmd+K, Ask AI, Contact CTA */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* Quick Cmd Button */}
            <button
              id="btn-cmd-k"
              onClick={onOpenCmdMenu}
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-[#050505] border border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700 text-[11px] font-mono uppercase tracking-wider transition-all"
              title="Command Palette (Ctrl+K)"
            >
              <Command className="w-3.5 h-3.5 text-blue-400" />
              <span>Cmd+K</span>
            </button>

            {/* Ask Fayas AI Button */}
            <button
              id="btn-ask-ai-nav"
              onClick={onOpenAIAssistant}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-950/40 hover:bg-blue-900/60 border border-blue-500/40 text-blue-300 hover:text-white text-xs font-mono uppercase tracking-wider transition-all shadow-md shadow-blue-950/20"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
              <span>Ask AI</span>
            </button>

            {/* Contact CTA */}
            <a
              id="nav-cta-hire"
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all shadow-md"
            >
              Connect
            </a>

            {/* Mobile Menu Toggle */}
            <button
              id="btn-mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 bg-[#050505] border border-slate-800 text-slate-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div id="mobile-nav-drawer" className="md:hidden bg-[#080808] border-b border-slate-800 px-4 pt-3 pb-6 space-y-3">
          <div className="flex items-center justify-between py-2 border-b border-slate-800">
            <span className="text-[11px] font-mono text-green-400 uppercase tracking-wider flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-green-400"></span>
              Available for Q4 Projects
            </span>
            <button
              onClick={onOpenCmdMenu}
              className="flex items-center gap-1 text-xs text-slate-400 font-mono px-2 py-1 bg-[#050505] border border-slate-800"
            >
              <Command className="w-3 h-3 text-blue-400" /> Cmd+K
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 p-2.5 bg-[#050505] border border-slate-800 text-slate-200 text-xs font-mono uppercase tracking-wider hover:border-blue-500"
                >
                  <Icon className="w-4 h-4 text-blue-400" />
                  <span>{link.name}</span>
                </a>
              );
            })}
          </div>

          <div className="pt-2 flex gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAIAssistant();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-blue-600 text-white font-bold text-xs uppercase tracking-widest hover:bg-blue-500"
            >
              <Sparkles className="w-4 h-4" />
              Chat with Mohammed Fayas's AI Agent
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
