import React from 'react';
import { EXPERIENCE_ITEMS, EDUCATION_ITEMS, CERTIFICATION_ITEMS } from '../data/portfolioData';
import { Briefcase, Calendar, MapPin, CheckCircle, TrendingUp, GraduationCap, Award } from 'lucide-react';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-[#050505] border-b border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="space-y-2 text-left">
          <h3 className="text-xs font-bold text-blue-500 uppercase tracking-[0.2em] flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-blue-500" />
            <span>Career & Education Journey</span>
          </h3>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight uppercase">
            Experience, Education & <span className="text-slate-500">Certifications</span>
          </h2>
          <p className="text-sm text-slate-400 font-sans max-w-2xl leading-relaxed">
            Hands-on experience in Frontend Development, Generative AI application engineering, and academic qualifications in AI & Data Science.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="space-y-6">
          <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
            <Briefcase className="w-4 h-4 text-blue-400" />
            <span>Work & Project Experience</span>
          </h3>

          <div className="relative border-l border-slate-800 ml-4 sm:ml-8 space-y-10">
            {EXPERIENCE_ITEMS.map((item) => (
              <div key={item.id} className="relative pl-6 sm:pl-10 group">
                
                {/* Timeline Node Icon */}
                <div className="absolute -left-[17px] top-1 w-8 h-8 bg-[#050505] border border-blue-600 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-md">
                  <Briefcase className="w-4 h-4" />
                </div>

                {/* Experience Card */}
                <div className="bg-[#080808] border border-slate-800 p-6 sm:p-8 space-y-5 hover:border-slate-700 transition-colors shadow-2xl">
                  
                  {/* Header info */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-bold text-white uppercase tracking-tight">{item.role}</h3>
                        <span className="text-[10px] px-2 py-0.5 bg-blue-950 text-blue-400 border border-blue-800 font-mono font-bold uppercase tracking-wider">
                          {item.type}
                        </span>
                      </div>
                      <p className="text-xs font-bold text-blue-400 font-mono mt-0.5 uppercase tracking-wider">{item.company}</p>
                    </div>

                    <div className="flex flex-col sm:items-end text-xs font-mono text-slate-400 space-y-1">
                      <span className="flex items-center gap-1.5 text-slate-300 font-bold uppercase tracking-wider">
                        <Calendar className="w-3.5 h-3.5 text-blue-400" />
                        {item.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-500" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm font-sans text-slate-300 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Key Achievements Bullet points */}
                  <div className="space-y-2.5">
                    <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest block">
                      Key Deliverables & Outcomes:
                    </span>
                    {item.highlights.map((h, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs font-mono text-slate-300 leading-relaxed">
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  {/* Impact Metric Badge & Tech list */}
                  <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-950 border border-blue-800 text-blue-300 font-mono text-xs uppercase tracking-wider font-bold">
                      <TrendingUp className="w-4 h-4 text-blue-400" />
                      <span>{item.impactMetric}</span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {item.technologies.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 bg-slate-900 text-slate-300 border border-slate-800 text-[10px] font-mono uppercase tracking-wider"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            ))}
          </div>
        </div>

        {/* Education & Certifications Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-6 border-t border-slate-800">
          
          {/* Education Block */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
              <GraduationCap className="w-4 h-4 text-blue-400" />
              <span>Education Credentials</span>
            </h3>

            <div className="space-y-3">
              {EDUCATION_ITEMS.map((edu) => (
                <div key={edu.id} className="bg-[#080808] border border-slate-800 p-4 space-y-1.5 hover:border-slate-700 transition-colors">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-bold text-white uppercase font-mono tracking-tight">{edu.degree}</h4>
                    <span className="text-[10px] font-mono text-blue-400 font-bold uppercase tracking-wider shrink-0 bg-blue-950 px-2 py-0.5 border border-blue-900">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 font-sans">{edu.institution}</p>
                  {(edu.grade || edu.status) && (
                    <div className="text-[10px] font-mono text-green-400 font-bold uppercase tracking-wider pt-1">
                      {edu.grade || edu.status}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Block */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
              <Award className="w-4 h-4 text-blue-400" />
              <span>Professional Certifications</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CERTIFICATION_ITEMS.map((cert) => (
                <div key={cert.id} className="bg-[#080808] border border-slate-800 p-4 space-y-1 hover:border-slate-700 transition-colors flex flex-col justify-between">
                  <div>
                    <span className="text-[9px] font-mono font-bold text-blue-400 uppercase tracking-widest block mb-1">
                      Verified Certificate
                    </span>
                    <h4 className="text-xs font-bold text-white uppercase font-mono leading-snug">{cert.title}</h4>
                  </div>
                  <p className="text-[11px] text-slate-400 font-sans pt-2 border-t border-slate-900">
                    Issuer: <span className="text-slate-200 font-bold">{cert.issuer}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
