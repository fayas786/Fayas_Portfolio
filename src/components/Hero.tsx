import React, { useState, useEffect } from 'react';
import { Terminal, Sparkles, ArrowRight, Play, CheckCircle2, Download, ShieldCheck, Cpu, Zap, Github, Linkedin, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onOpenAIAssistant: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenAIAssistant }) => {
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    'SYSTEM: Initializing LangChain AI Pipeline [Python 3.11]...',
    'PARSER: Parsing resume PDF & job description requirements...',
    'LLM_CHAIN: Connecting to OpenAI API & Gemini 3.6 Flash...',
    'PROMPT_QA: Executing context-aware interview prompt testing...',
    'STATUS: AI Mock Interview Generator ready GREEN 🟢',
  ]);

  const [activeTab, setActiveTab] = useState<'terminal' | 'telemetry'>('terminal');

  // Simulate streaming live log lines every few seconds
  useEffect(() => {
    const logPool = [
      'LANGCHAIN: Extracted candidate skills -> AI & Data Science',
      'STREAMLIT_UI: Rendering interactive question generator dashboard',
      'QA_TESTING: Validated prompt response accuracy & consistency',
      'RAG_EVAL: Document chunk retrieval verified in 1.2s',
      'FRONTEND: Sun Software responsive UI layout validated',
      'PROMPT_DEBUG: Zero hallucination verified on interview questions',
    ];

    const interval = setInterval(() => {
      const nextLog = logPool[Math.floor(Math.random() * logPool.length)];
      const timestamp = new Date().toLocaleTimeString('en-US', { hour12: false });
      setTerminalLogs((prev) => [...prev.slice(-6), `[${timestamp}] ${nextLog}`]);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative pt-24 pb-16 md:pt-32 md:pb-20 bg-[#050505] border-b border-slate-800">
      
      {/* Background Subtle Line Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b12_1px,transparent_1px),linear-gradient(to_bottom,#1e293b12_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Developer Profile & Headline */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Blue Hairline Accent */}
            <div className="w-24 h-px bg-blue-600/60" />

            {/* Top Pill Tags */}
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-wider">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-900 border border-slate-800 text-blue-400">
                <Cpu className="w-3.5 h-3.5 text-blue-500" />
                <span>Generative AI & LangChain</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-900 border border-slate-800 text-slate-300">
                <Zap className="w-3.5 h-3.5 text-blue-400" />
                <span>AI Mock Interview Generator</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-900 border border-slate-800 text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-green-400" />
                <span>Prompt QA & Web Engineering</span>
              </span>
            </div>

            {/* Main Manifesto Headline & Featured Profile Image */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="space-y-4 flex-1">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter text-white leading-[0.95] uppercase">
                  MOHAMMED <br />
                  <span className="text-slate-500">FAYAS</span> <br />
                  PORTFOLIO.
                </h1>
                <p className="text-sm sm:text-base text-slate-400 font-sans leading-relaxed max-w-md">
                  AI & Data Science undergraduate specializing in Python, LangChain, Streamlit, RAG workflows, and responsive web applications.
                </p>
              </div>

              {/* Photo right next to the name */}
              <div className="relative group shrink-0 self-start sm:self-center">
                <div className="w-40 h-56 sm:w-52 sm:h-72 bg-[#080808] border-2 border-slate-700 group-hover:border-blue-500 transition-all overflow-hidden shadow-2xl relative">
                  <img
                    src={PERSONAL_INFO.avatarUrl}
                    alt={PERSONAL_INFO.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-2 right-2 px-2 py-0.5 bg-black/85 border border-slate-800 text-[9px] font-mono font-bold text-green-400 uppercase tracking-widest backdrop-blur-md">
                    ● ACTIVE
                  </div>
                  <div className="absolute bottom-0 inset-x-0 p-2.5 bg-gradient-to-t from-black/90 via-black/60 to-transparent">
                    <p className="text-[11px] font-mono font-bold text-white uppercase tracking-wider truncate">{PERSONAL_INFO.name}</p>
                    <p className="text-[9px] font-mono text-blue-400 uppercase tracking-tight">BSC CS(AI & DS)</p>
                  </div>
                </div>
                {/* Decorative corner accent */}
                <div className="absolute -bottom-2 -right-2 w-full h-full border border-blue-600/30 -z-10 pointer-events-none" />
              </div>
            </div>

            {/* Sharp Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                id="hero-cta-projects"
                href="#projects"
                className="px-6 py-3 bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all shadow-md inline-flex items-center gap-2"
              >
                <span>View Research & Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                id="hero-cta-ask-ai"
                onClick={onOpenAIAssistant}
                className="px-6 py-3 border border-slate-700 bg-[#080808] text-slate-300 font-bold text-xs uppercase tracking-widest hover:bg-slate-800 hover:text-white transition-all inline-flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-blue-400" />
                <span>Talk with AI Agent</span>
              </button>

              <a
                id="hero-cta-lab"
                href="#ai-lab"
                className="px-5 py-3 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 font-mono text-xs uppercase tracking-wider transition-all inline-flex items-center gap-2"
              >
                <Terminal className="w-4 h-4 text-blue-400" />
                <span>Prompt Lab</span>
              </a>
            </div>

            {/* Social Links & Resume Download */}
            <div className="flex items-center space-x-6 pt-4 border-t border-slate-800/80 text-xs font-mono uppercase tracking-wider text-slate-400">
              <a href={PERSONAL_INFO.socials.github} target="_blank" rel="noreferrer" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                <Github className="w-4 h-4 text-blue-500" /> GITHUB
              </a>
              <a href={PERSONAL_INFO.socials.linkedin} target="_blank" rel="noreferrer" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                <Linkedin className="w-4 h-4 text-blue-500" /> LINKEDIN
              </a>
              <a href="#contact" className="hover:text-white transition-colors flex items-center gap-1.5 text-slate-300 ml-auto">
                <Download className="w-3.5 h-3.5 text-blue-400" /> CONTACT CV
              </a>
            </div>

          </div>

          {/* Right Column: Avatar + Live Telemetry Console */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Developer Card */}
            <div className="bg-[#080808] border border-slate-800 p-5 shadow-2xl relative">
              <div className="flex items-center space-x-4">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 overflow-hidden border border-slate-700 shrink-0">
                  <img
                    src={PERSONAL_INFO.avatarUrl}
                    alt={PERSONAL_INFO.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-1 right-1 w-3 h-3 bg-green-500 border-2 border-black" />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-base font-bold text-white uppercase tracking-wider font-mono">{PERSONAL_INFO.name}</span>
                    <span className="text-[10px] px-2 py-0.5 bg-blue-950 text-blue-400 border border-blue-800 font-mono font-bold uppercase">
                      BSC CS(AI & DS)
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed font-sans line-clamp-2">
                    {PERSONAL_INFO.headline}
                  </p>
                  <div className="flex items-center gap-3 text-[10px] font-mono text-slate-500 uppercase tracking-wider pt-1">
                    <span className="text-green-400 font-bold">● NODE ACTIVE</span>
                    <span>KAHE_NODE_01</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Live Neural Terminal Widget */}
            <div className="bg-[#080808] border border-slate-800 overflow-hidden shadow-2xl">
              
              {/* Terminal Window Header */}
              <div className="px-4 py-2.5 bg-[#050505] border-b border-slate-800 flex items-center justify-between font-mono text-xs">
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 bg-blue-600 rounded-sm"></div>
                  <span className="text-slate-300 font-bold uppercase tracking-wider text-[11px]">AEGIS_NEURAL_LOGS</span>
                </div>

                <div className="flex items-center space-x-1 bg-slate-900 p-0.5 border border-slate-800 text-[10px]">
                  <button
                    onClick={() => setActiveTab('terminal')}
                    className={`px-2 py-0.5 font-bold uppercase tracking-wider transition-colors ${activeTab === 'terminal' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}
                  >
                    Console
                  </button>
                  <button
                    onClick={() => setActiveTab('telemetry')}
                    className={`px-2 py-0.5 font-bold uppercase tracking-wider transition-colors ${activeTab === 'telemetry' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}
                  >
                    Metrics
                  </button>
                </div>
              </div>

              {/* Terminal Body */}
              {activeTab === 'terminal' ? (
                <div className="p-4 font-mono text-[11px] leading-relaxed text-slate-300 space-y-2 max-h-56 overflow-y-auto bg-black">
                  {terminalLogs.map((log, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <span className="text-blue-500 select-none font-bold">›</span>
                      <span className={idx === terminalLogs.length - 1 ? 'text-blue-300 font-bold animate-pulse' : 'text-slate-400'}>
                        {log}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-4 bg-black space-y-3 font-mono text-xs">
                  <div className="flex items-center justify-between text-slate-300 border-b border-slate-800/80 pb-2">
                    <span className="text-slate-500 uppercase tracking-wider">Model Engine:</span>
                    <span className="text-blue-400 font-bold">Gemini 3.6 Flash</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-300 border-b border-slate-800/80 pb-2">
                    <span className="text-slate-500 uppercase tracking-wider">P99 Search Latency:</span>
                    <span className="text-green-400 font-bold">14ms</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-300 border-b border-slate-800/80 pb-2">
                    <span className="text-slate-500 uppercase tracking-wider">Benchmark Pass Rate:</span>
                    <span className="text-blue-300 font-bold">99.4%</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-300">
                    <span className="text-slate-500 uppercase tracking-wider">Index Collection Size:</span>
                    <span className="text-slate-200 font-bold">50.2M vectors</span>
                  </div>
                </div>
              )}

              {/* Console Footer Status */}
              <div className="px-4 py-2 bg-[#050505] border-t border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                <span className="flex items-center gap-1.5 text-green-400 font-bold">
                  <CheckCircle2 className="w-3 h-3 text-green-400" /> STATUS: NOMINAL
                </span>
                <span>CPU: 12% | GPU: 4.2GB</span>
              </div>

            </div>

          </div>

        </div>

        {/* Live Metrics Grid Banner */}
        <div className="mt-12 sm:mt-16 grid grid-cols-2 md:grid-cols-4 gap-px bg-slate-800 border border-slate-800 overflow-hidden">
          {PERSONAL_INFO.metrics.map((m, idx) => (
            <div key={idx} className="bg-[#080808] p-5 text-left space-y-1">
              <div className="text-2xl sm:text-3xl font-bold text-white font-mono tracking-tight">
                {m.value}
              </div>
              <div className="text-[11px] text-slate-400 font-mono uppercase tracking-wider">{m.label}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
