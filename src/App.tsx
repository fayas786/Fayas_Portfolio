import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { AIPromptLab } from './components/AIPromptLab';
import { TechStack } from './components/TechStack';
import { Experience } from './components/Experience';
import { AIBenchmarks } from './components/AIBenchmarks';
import { Contact } from './components/Contact';
import { AskAIAssistant } from './components/AskAIAssistant';
import { CommandMenu } from './components/CommandMenu';
import { Footer } from './components/Footer';

export default function App() {
  const [cmdMenuOpen, setCmdMenuOpen] = useState(false);
  const [aiAssistantOpen, setAiAssistantOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'projects', 'ai-lab', 'stack', 'experience', 'benchmarks', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 font-sans selection:bg-blue-600 selection:text-white">
      
      {/* Top Sticky Glass Navbar */}
      <Navbar
        activeSection={activeSection}
        onOpenCmdMenu={() => setCmdMenuOpen(true)}
        onOpenAIAssistant={() => setAiAssistantOpen(true)}
      />

      <main>
        {/* Hero Section with Live Neural Console */}
        <Hero onOpenAIAssistant={() => setAiAssistantOpen(true)} />

        {/* Production AI Projects & Architecture Specs */}
        <Projects />

        {/* Live Gemini AI Prompt Engineering & Directive Lab */}
        <AIPromptLab />

        {/* Full-Stack Technical Matrix */}
        <TechStack />

        {/* Career & Leadership Track Record */}
        <Experience />

        {/* Quantitative Benchmarks & Research Papers */}
        <AIBenchmarks />

        {/* Direct Contact & Engagement Form */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Interactive AI Assistant Overlay */}
      <AskAIAssistant
        isOpen={aiAssistantOpen}
        onClose={() => setAiAssistantOpen(false)}
      />

      {/* Cmd+K Command Palette */}
      <CommandMenu
        isOpen={cmdMenuOpen}
        onClose={() => setCmdMenuOpen(false)}
        onOpenAIAssistant={() => setAiAssistantOpen(true)}
      />

    </div>
  );
}
