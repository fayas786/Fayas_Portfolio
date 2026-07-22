import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, MapPin, Clock, MessageSquare, Phone, Github, Linkedin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'AI Engineering Role',
    message: '',
  });

  const [sending, setSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSending(true);
    setErrorMsg(null);
    setSentSuccess(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit contact inquiry.');
      }

      setSentSuccess(data.message || 'Inquiry logged successfully!');
      setFormData({ name: '', email: '', projectType: 'AI Engineering Role', message: '' });
    } catch (err: any) {
      setErrorMsg(err.message || 'An error occurred while sending your message.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-[#050505] border-b border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="space-y-2 mb-16 text-left">
          <h3 className="text-xs font-bold text-blue-500 uppercase tracking-[0.2em] flex items-center gap-2">
            <Mail className="w-4 h-4 text-blue-500" />
            <span>Initiate Direct Connection</span>
          </h3>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight uppercase">
            Let's Build Intelligent <span className="text-slate-500">AI Applications</span>
          </h2>
          <p className="text-sm text-slate-400 font-sans max-w-2xl leading-relaxed">
            Open for AI Developer, Python Software Engineer, Prompt Engineering, and Full-Stack Web Development positions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Direct Contact Details & Links */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-[#080808] border border-slate-800 p-6 space-y-6 shadow-2xl">
              <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-blue-400" />
                <span>Contact Channels</span>
              </h3>

              <div className="space-y-4 text-xs font-mono text-slate-300">
                <div className="flex items-center space-x-3.5 p-3 bg-black border border-slate-800">
                  <div className="w-9 h-9 bg-blue-950 border border-blue-800 flex items-center justify-center text-blue-400 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Direct Email</div>
                    <a href={`mailto:${PERSONAL_INFO.socials.email}`} className="text-slate-200 font-bold hover:text-blue-400 transition-colors uppercase">
                      {PERSONAL_INFO.socials.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-3.5 p-3 bg-black border border-slate-800">
                  <div className="w-9 h-9 bg-blue-950 border border-blue-800 flex items-center justify-center text-blue-400 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Phone Contact</div>
                    <a href={`tel:${PERSONAL_INFO.socials.phone}`} className="text-slate-200 font-bold hover:text-blue-400 transition-colors">
                      +91 {PERSONAL_INFO.socials.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-3.5 p-3 bg-black border border-slate-800">
                  <div className="w-9 h-9 bg-blue-950 border border-blue-800 flex items-center justify-center text-blue-400 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Base Location</div>
                    <span className="text-slate-200 font-bold uppercase">{PERSONAL_INFO.location}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3.5 p-3 bg-black border border-slate-800">
                  <div className="w-9 h-9 bg-blue-950 border border-blue-800 flex items-center justify-center text-blue-400 shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Response SLA</div>
                    <span className="text-green-400 font-bold uppercase">Within 24 Hours</span>
                  </div>
                </div>
              </div>

              {/* Social Profiles */}
              <div className="pt-2 border-t border-slate-800 space-y-2">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold block">Social & Professional Networks:</span>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={PERSONAL_INFO.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs font-mono uppercase tracking-wider transition-colors"
                  >
                    <Github className="w-3.5 h-3.5 text-blue-400" /> GitHub
                  </a>
                  <a
                    href={PERSONAL_INFO.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs font-mono uppercase tracking-wider transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5 text-blue-400" /> LinkedIn
                  </a>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="bg-[#080808] border border-slate-800 p-6 sm:p-8 space-y-5 shadow-2xl">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono text-slate-400 uppercase tracking-widest font-bold">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Hiring Manager"
                    className="w-full px-3.5 py-2.5 bg-black border border-slate-800 text-slate-200 text-xs font-mono focus:border-blue-500 outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono text-slate-400 uppercase tracking-widest font-bold">Your Email *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="manager@company.com"
                    className="w-full px-3.5 py-2.5 bg-black border border-slate-800 text-slate-200 text-xs font-mono focus:border-blue-500 outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-mono text-slate-400 uppercase tracking-widest font-bold">Engagement Type</label>
                <select
                  value={formData.projectType}
                  onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-black border border-slate-800 text-slate-200 text-xs font-mono focus:border-blue-500 outline-none uppercase tracking-wider"
                >
                  <option value="AI Engineering Role">AI Developer / LangChain Role</option>
                  <option value="Python Software Engineer">Python Software Engineer Position</option>
                  <option value="Frontend Development">Frontend Web Development Role</option>
                  <option value="Project Collaboration">Generative AI / RAG Project Build</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-mono text-slate-400 uppercase tracking-widest font-bold">Message / Role Details *</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share details about the job opportunity, tech stack requirements, or project goals..."
                  className="w-full px-3.5 py-2.5 bg-black border border-slate-800 text-slate-200 text-xs font-sans focus:border-blue-500 outline-none resize-none leading-relaxed"
                />
              </div>

              {sentSuccess && (
                <div className="p-4 bg-green-950/80 border border-green-800 text-green-300 text-xs font-mono uppercase tracking-wider flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{sentSuccess}</span>
                </div>
              )}

              {errorMsg && (
                <div className="p-4 bg-rose-950/80 border border-rose-800 text-rose-300 text-xs font-mono uppercase tracking-wider">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={sending}
                className="w-full py-3.5 px-4 bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all disabled:opacity-50 flex items-center justify-center gap-2 shadow-md"
              >
                <Send className="w-4 h-4" />
                <span>{sending ? 'Transmitting Message...' : 'Transmit Message'}</span>
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
