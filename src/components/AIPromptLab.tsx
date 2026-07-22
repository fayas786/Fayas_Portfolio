import React, { useState } from 'react';
import { PROMPT_PRESETS } from '../data/portfolioData';
import { Sparkles, Terminal, Send, Copy, Check, RefreshCw, Cpu, Zap, Shield, HelpCircle } from 'lucide-react';

export const AIPromptLab: React.FC = () => {
  const [selectedPresetId, setSelectedPresetId] = useState<string>('p1');
  const [customPrompt, setCustomPrompt] = useState<string>(PROMPT_PRESETS[0].prompt);
  const [taskType, setTaskType] = useState<string>('Optimization');
  const [loading, setLoading] = useState<boolean>(false);
  const [outputResult, setOutputResult] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const handleSelectPreset = (preset: typeof PROMPT_PRESETS[0]) => {
    setSelectedPresetId(preset.id);
    setCustomPrompt(preset.prompt);
    setTaskType(preset.category);
    setOutputResult(null);
    setErrorMsg(null);
  };

  const handleRunPromptLab = async () => {
    if (!customPrompt.trim()) return;

    setLoading(true);
    setErrorMsg(null);
    setOutputResult(null);

    try {
      const response = await fetch('/api/prompt-lab', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: customPrompt,
          taskType: taskType,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate output from AI Prompt Lab.');
      }

      setOutputResult(data.result);
    } catch (err: any) {
      console.error('Error running AI Prompt Lab:', err);
      setErrorMsg(err.message || 'Error executing AI model call.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyOutput = () => {
    if (!outputResult) return;
    navigator.clipboard.writeText(outputResult);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="ai-lab" className="py-20 bg-[#050505] border-b border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="space-y-2 mb-12 text-left">
          <h3 className="text-xs font-bold text-blue-500 uppercase tracking-[0.2em] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-blue-500" />
            <span>Live Gemini 3.6 Flash Playground</span>
          </h3>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight uppercase">
            Interactive AI Engineering <span className="text-slate-500">Prompt Lab</span>
          </h2>
          <p className="text-sm text-slate-400 font-sans max-w-2xl leading-relaxed">
            Test Mohammed Fayas's prompt engineering patterns and system directive optimizations in real-time. Powered by server-side Gemini 3.6 Flash.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Preset Selector & Prompt Input */}
          <div className="lg:col-span-5 space-y-5">
            
            {/* Presets List */}
            <div className="space-y-2">
              <label className="text-[11px] font-mono text-slate-400 uppercase tracking-widest font-bold flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-blue-400" />
                Select Engineering Preset:
              </label>
              <div className="grid grid-cols-1 gap-2">
                {PROMPT_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => handleSelectPreset(preset)}
                    className={`p-3 text-left border transition-all flex items-start justify-between ${
                      selectedPresetId === preset.id
                        ? 'bg-[#080808] border-blue-600 shadow-lg'
                        : 'bg-[#080808] border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                        {preset.title}
                        <span className="text-[9px] px-1.5 py-0.2 bg-blue-950 text-blue-300 font-mono border border-blue-800">
                          {preset.category}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 font-sans line-clamp-1">{preset.description}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Input Textarea */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-mono text-slate-400 uppercase tracking-widest font-bold">
                  Prompt Input / Directive:
                </label>
                <span className="text-[10px] font-mono text-blue-400 uppercase">Gemini 3.6 Flash</span>
              </div>
              <textarea
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                rows={5}
                className="w-full p-3.5 bg-black border border-slate-800 text-slate-200 text-xs font-mono focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none leading-relaxed resize-none"
                placeholder="Type or customize your prompt engineering query..."
              />
            </div>

            {/* Submit Button */}
            <button
              id="btn-run-prompt-lab"
              onClick={handleRunPromptLab}
              disabled={loading || !customPrompt.trim()}
              className="w-full py-3 px-4 bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all disabled:opacity-50 flex items-center justify-center gap-2 shadow-md"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Synthesizing System Directive...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Execute Gemini Optimization</span>
                </>
              )}
            </button>

          </div>

          {/* Right Column: Output Viewer */}
          <div className="lg:col-span-7">
            <div className="bg-[#080808] border border-slate-800 overflow-hidden shadow-2xl min-h-[420px] flex flex-col">
              
              {/* Output Header */}
              <div className="px-5 py-3 bg-[#050505] border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Terminal className="w-4 h-4 text-blue-400" />
                  <span className="font-mono text-xs font-bold text-white uppercase tracking-widest">
                    System Architecture Output Console
                  </span>
                </div>

                {outputResult && (
                  <button
                    onClick={handleCopyOutput}
                    className="flex items-center gap-1.5 px-3 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs font-mono uppercase tracking-wider transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy Directive'}</span>
                  </button>
                )}
              </div>

              {/* Output Body */}
              <div className="p-5 flex-1 bg-black font-mono text-xs text-slate-300 leading-relaxed overflow-y-auto max-h-[480px]">
                {loading && (
                  <div className="h-64 flex flex-col items-center justify-center space-y-3 text-slate-400">
                    <RefreshCw className="w-8 h-8 text-blue-400 animate-spin" />
                    <p className="text-xs font-mono text-blue-300 animate-pulse uppercase tracking-wider">
                      Invoking Gemini 3.6 Flash API...
                    </p>
                  </div>
                )}

                {errorMsg && (
                  <div className="p-4 bg-rose-950/80 border border-rose-800 text-rose-200 text-xs">
                    <strong>Error executing prompt:</strong> {errorMsg}
                  </div>
                )}

                {!loading && !outputResult && !errorMsg && (
                  <div className="h-64 flex flex-col items-center justify-center space-y-3 text-slate-500 text-center">
                    <HelpCircle className="w-10 h-10 text-slate-600" />
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">No output generated yet.</p>
                      <p className="text-[11px]">Select a preset on the left and click "Execute Gemini Optimization".</p>
                    </div>
                  </div>
                )}

                {!loading && outputResult && (
                  <div className="whitespace-pre-wrap text-slate-200 font-mono text-xs leading-relaxed space-y-2">
                    {outputResult}
                  </div>
                )}
              </div>

              {/* Output Footer */}
              <div className="px-5 py-2.5 bg-[#050505] border-t border-slate-800 text-[10px] font-mono text-slate-500 uppercase tracking-wider flex items-center justify-between">
                <span>API Header: user-agent="aistudio-build"</span>
                <span className="text-green-400 font-bold">● Live Gemini SDK Route</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
