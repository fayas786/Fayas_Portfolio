import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, Bot, User, RefreshCw, Copy, Check, MessageSquare, Terminal } from 'lucide-react';
import { ChatMessage } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';

interface AskAIAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AskAIAssistant: React.FC<AskAIAssistantProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      content: `Hello! I am **Mohammed Fayas's AI Assistant** (powered by Gemini 3.6 Flash). Ask me anything about Fayas's education, Generative AI projects, Python & LangChain experience, or schedule a chat!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  const suggestedQuestions = [
    'Tell me about Fayas\'s AI Mock Interview Generator',
    'What is Fayas\'s experience in Generative AI & LangChain?',
    'What did Fayas do during his Sun Software Internship?',
    'What are Fayas\'s core technical skills and certifications?',
  ];

  useEffect(() => {
    if (isOpen) {
      chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query || loading) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          history: messages.slice(-6).map((m) => ({ sender: m.sender, content: m.content })),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to receive reply from AI Assistant.');
      }

      const botMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        content: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err: any) {
      console.error('Chat AI error:', err);
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'assistant',
        content: `I encountered an issue processing your query: ${err.message}. Please try again or drop a message via the contact form!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-end sm:p-6 bg-black/80 backdrop-blur-md transition-opacity"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full sm:max-w-xl h-[92vh] sm:h-[620px] bg-[#080808] border border-slate-700 sm:rounded-none shadow-2xl flex flex-col overflow-hidden"
      >
        
        {/* Chat Drawer Header */}
        <div className="px-5 py-4 bg-[#050505] border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-600 flex items-center justify-center text-white font-bold shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-white text-xs uppercase tracking-wider">{PERSONAL_INFO.name} AI Agent</span>
                <span className="text-[9px] px-1.5 py-0.2 bg-blue-950 text-blue-400 border border-blue-800 font-mono uppercase font-bold">
                  Gemini 3.6
                </span>
              </div>
              <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Interactive Technical & Career Assistant</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-red-950/60 border border-red-800/80 hover:bg-red-600 hover:border-red-500 text-red-300 hover:text-white font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-md shrink-0 cursor-pointer"
            title="Exit AI Chat"
          >
            <X className="w-4 h-4" />
            <span>EXIT CHAT</span>
          </button>
        </div>

        {/* Chat Messages Body */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-black font-sans text-xs sm:text-sm">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div
                className={`w-7 h-7 flex items-center justify-center shrink-0 text-xs font-bold ${
                  msg.sender === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-900 text-blue-400 border border-slate-800'
                }`}
              >
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div
                className={`relative max-w-[82%] p-3.5 space-y-1 ${
                  msg.sender === 'user'
                    ? 'bg-slate-900 text-white border border-slate-800 font-mono text-xs'
                    : 'bg-[#050505] text-slate-200 border border-slate-800 text-xs font-sans'
                }`}
              >
                <div className="whitespace-pre-wrap leading-relaxed">
                  {msg.content}
                </div>

                <div className="flex items-center justify-between pt-1 text-[10px] text-slate-500 font-mono uppercase">
                  <span>{msg.timestamp}</span>
                  {msg.sender === 'assistant' && (
                    <button
                      onClick={() => handleCopyText(msg.id, msg.content)}
                      className="hover:text-white transition-colors"
                    >
                      {copiedId === msg.id ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3" />}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 p-3 bg-[#050505] border border-slate-800 text-slate-400 text-xs font-mono max-w-[70%]">
              <RefreshCw className="w-3.5 h-3.5 text-blue-400 animate-spin" />
              <span className="uppercase tracking-wider">Fayas AI is analyzing query...</span>
            </div>
          )}

          <div ref={chatBottomRef} />
        </div>

        {/* Suggested Quick Questions */}
        <div className="p-2.5 bg-[#050505] border-t border-slate-800 overflow-x-auto whitespace-nowrap flex gap-2 text-xs">
          {suggestedQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              className="px-2.5 py-1 bg-[#080808] hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-[10px] font-mono uppercase tracking-wider shrink-0 transition-colors"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Chat Input Bar */}
        <div className="p-3 bg-[#050505] border-t border-slate-800 flex items-center gap-2 shrink-0">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask Mohammed Fayas's AI Agent a question..."
            className="flex-1 px-3.5 py-2.5 bg-black border border-slate-800 text-slate-200 text-xs font-mono focus:border-blue-500 outline-none"
          />

          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || loading}
            title="Send Message"
            className="p-2.5 bg-white text-black hover:bg-blue-600 hover:text-white transition-colors disabled:opacity-40 font-bold"
          >
            <Send className="w-4 h-4 font-bold" />
          </button>

          <button
            onClick={onClose}
            title="Exit Chat"
            className="px-3 py-2.5 bg-slate-900 border border-slate-800 hover:bg-red-600 hover:border-red-500 text-slate-300 hover:text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors shrink-0 flex items-center gap-1"
          >
            <X className="w-4 h-4" />
            <span className="hidden sm:inline">Close</span>
          </button>
        </div>

      </div>
    </div>
  );
};
