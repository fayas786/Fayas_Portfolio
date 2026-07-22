import React, { useState, useEffect } from 'react';
import { Search, Code2, Sparkles, Cpu, Briefcase, BarChart3, Mail, Command, X, Copy, Check } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface CommandMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAIAssistant: () => void;
}

export const CommandMenu: React.FC<CommandMenuProps> = ({ isOpen, onClose, onOpenAIAssistant }) => {
  const [query, setQuery] = useState('');
  const [emailCopied, setEmailCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          setQuery('');
          // open handled by parent
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const commandItems = [
    {
      title: 'Talk to Mohammed Fayas\'s AI Agent',
      category: 'AI Interactive',
      icon: Sparkles,
      action: () => {
        onClose();
        onOpenAIAssistant();
      },
    },
    {
      title: 'Jump to AI Projects',
      category: 'Navigation',
      icon: Code2,
      action: () => {
        onClose();
        window.location.hash = 'projects';
      },
    },
    {
      title: 'Open AI Prompt Lab Playground',
      category: 'Interactive Lab',
      icon: Sparkles,
      action: () => {
        onClose();
        window.location.hash = 'ai-lab';
      },
    },
    {
      title: 'Inspect Technical Stack Matrix',
      category: 'Navigation',
      icon: Cpu,
      action: () => {
        onClose();
        window.location.hash = 'stack';
      },
    },
    {
      title: 'View Career Experience Timeline',
      category: 'Navigation',
      icon: Briefcase,
      action: () => {
        onClose();
        window.location.hash = 'experience';
      },
    },
    {
      title: 'View LLM Benchmark Metrics',
      category: 'Navigation',
      icon: BarChart3,
      action: () => {
        onClose();
        window.location.hash = 'benchmarks';
      },
    },
    {
      title: 'Copy Email to Clipboard',
      category: 'Action',
      icon: Copy,
      action: () => {
        navigator.clipboard.writeText(PERSONAL_INFO.socials.email);
        setEmailCopied(true);
        setTimeout(() => setEmailCopied(false), 2000);
      },
    },
  ];

  const filteredItems = commandItems.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-lg bg-[#080808] border border-slate-700 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Command Search Header */}
        <div className="p-4 bg-[#050505] border-b border-slate-800 flex items-center gap-3">
          <Search className="w-4 h-4 text-blue-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or jump to section..."
            className="w-full bg-transparent text-slate-100 text-xs font-mono outline-none placeholder:text-slate-500 uppercase tracking-wider"
          />
          <button
            onClick={onClose}
            className="p-1 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Command List */}
        <div className="p-2 max-h-80 overflow-y-auto space-y-1">
          {emailCopied && (
            <div className="p-2.5 mx-1 bg-green-950/80 border border-green-800 text-green-300 text-xs font-mono uppercase tracking-wider flex items-center gap-2">
              <Check className="w-4 h-4 text-green-400" />
              <span>Copied {PERSONAL_INFO.socials.email} to clipboard!</span>
            </div>
          )}

          {filteredItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <button
                key={idx}
                onClick={item.action}
                className="w-full p-2.5 hover:bg-slate-900 flex items-center justify-between text-left transition-colors group border border-transparent hover:border-slate-800"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-[#050505] border border-slate-800 flex items-center justify-center text-blue-400 group-hover:border-blue-500">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-200 group-hover:text-blue-400 uppercase tracking-wider">
                      {item.title}
                    </div>
                    <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">{item.category}</div>
                  </div>
                </div>

                <span className="text-[10px] font-mono text-slate-500 group-hover:text-slate-300 uppercase">Select ↵</span>
              </button>
            );
          })}

          {filteredItems.length === 0 && (
            <div className="p-6 text-center text-xs font-mono text-slate-500 uppercase tracking-wider">
              No matching commands found. Try searching "AI" or "Projects".
            </div>
          )}
        </div>

        {/* Command Footer */}
        <div className="px-4 py-2 bg-[#050505] border-t border-slate-800 text-[10px] font-mono text-slate-500 uppercase tracking-wider flex items-center justify-between">
          <span>Navigate with Arrow keys</span>
          <span>Press ESC to exit</span>
        </div>

      </div>
    </div>
  );
};
