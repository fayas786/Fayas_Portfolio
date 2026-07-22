import React from 'react';
import { BENCHMARK_METRICS, RESEARCH_PAPERS } from '../data/portfolioData';
import { BarChart3, BookOpen, ExternalLink, Zap, Award, CheckCircle2, FileText, ArrowUpRight } from 'lucide-react';

export const AIBenchmarks: React.FC = () => {
  return (
    <section id="benchmarks" className="py-20 bg-[#080808] border-b border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="space-y-2 mb-16 text-left">
          <h3 className="text-xs font-bold text-blue-500 uppercase tracking-[0.2em] flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-blue-500" />
            <span>Quantitative Eval Suite</span>
          </h3>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight uppercase">
            LLM Benchmarks & <span className="text-slate-500">Research Papers</span>
          </h2>
          <p className="text-sm text-slate-400 font-sans max-w-2xl leading-relaxed">
            Rigorous evaluation metrics comparing custom speculative decoding and fine-tuned models against standard baselines.
          </p>
        </div>

        {/* Benchmarks Comparison Table */}
        <div className="mb-16 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider flex items-center gap-2">
              <Zap className="w-4 h-4 text-blue-400" />
              <span>Model Inference & Accuracy Benchmark Matrix</span>
            </h3>
            <span className="text-xs font-mono text-slate-500 uppercase hidden sm:inline">P99 Latency & G-Eval Reasoning</span>
          </div>

          <div className="bg-[#050505] border border-slate-800 overflow-x-auto shadow-2xl">
            <table className="w-full text-left border-collapse font-mono text-xs">
              <thead>
                <tr className="bg-[#080808] border-b border-slate-800 text-slate-400 uppercase tracking-wider">
                  <th className="p-4">Model Candidate</th>
                  <th className="p-4">TTFT (Time to First Token)</th>
                  <th className="p-4">Throughput (Tok/Sec)</th>
                  <th className="p-4">Eval Accuracy</th>
                  <th className="p-4">Est. Cost / 1M Tokens</th>
                  <th className="p-4">Type</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-200">
                {BENCHMARK_METRICS.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-900/50 transition-colors">
                    <td className="p-4 font-bold flex items-center gap-2 text-white uppercase tracking-wider">
                      {row.isCustomTuned && <span className="text-blue-400">⚡</span>}
                      {row.modelName}
                    </td>
                    <td className="p-4">
                      <span className={`font-bold ${row.ttftMs < 20 ? 'text-green-400' : 'text-slate-300'}`}>
                        {row.ttftMs}ms
                      </span>
                    </td>
                    <td className="p-4 font-bold text-slate-300">{row.tokensPerSec} t/s</td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-blue-300">{row.accuracyScore}%</span>
                        <div className="w-16 h-1 bg-slate-900 overflow-hidden border border-slate-800 hidden sm:block">
                          <div
                            className="h-full bg-blue-500"
                            style={{ width: `${row.accuracyScore}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-green-400 font-bold">${row.costPer1M.toFixed(2)}</td>
                    <td className="p-4">
                      {row.isCustomTuned ? (
                        <span className="px-2 py-0.5 bg-blue-950 text-blue-400 border border-blue-800 text-[10px] font-bold uppercase tracking-wider">
                          Fayas Tuned
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 bg-slate-900 text-slate-500 text-[10px] uppercase tracking-wider">
                          Baseline
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Research Papers Grid */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-blue-400" />
              <span>Publications & Whitepapers</span>
            </h3>
            <span className="text-xs font-mono text-slate-500 uppercase">Peer-Reviewed Conference Papers</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {RESEARCH_PAPERS.map((paper) => (
              <div
                key={paper.id}
                className="bg-[#050505] border border-slate-800 p-6 space-y-4 hover:border-slate-700 transition-all shadow-2xl flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                    <span className="text-blue-400 font-bold uppercase tracking-wider">{paper.conference} ({paper.year})</span>
                    <span className="text-slate-500 uppercase">{paper.citations} Citations</span>
                  </div>
                  <h4 className="text-base font-bold text-white leading-snug uppercase tracking-tight group-hover:text-blue-400 transition-colors">
                    {paper.title}
                  </h4>
                  <p className="text-xs font-sans text-slate-400 leading-relaxed pt-1">
                    {paper.abstract}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {paper.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="px-2 py-0.5 bg-slate-900 text-slate-400 text-[10px] font-mono uppercase tracking-wider border border-slate-800">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#"
                    className="text-xs font-mono text-blue-400 hover:text-white font-bold uppercase tracking-wider flex items-center gap-1"
                  >
                    <span>Read Paper PDF</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
