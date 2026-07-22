export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  grade?: string;
  status?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'agents' | 'rag' | 'finetuning' | 'multimodal' | 'realtime';
  description: string;
  longDescription: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  imageUrl: string;
  githubUrl?: string;
  liveUrl?: string;
  architectureDetails: string[];
  featured: boolean;
}

export interface SkillCategory {
  category: string;
  iconName: string;
  skills: {
    name: string;
    level: number; // 0-100
    experienceYears: number;
    description: string;
    badge?: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: 'Full-time' | 'Contract' | 'Research';
  description: string;
  highlights: string[];
  technologies: string[];
  impactMetric: string;
}

export interface ResearchPaper {
  id: string;
  title: string;
  conference: string;
  year: string;
  abstract: string;
  citations: number;
  pdfUrl?: string;
  codeUrl?: string;
  tags: string[];
}

export interface BenchmarkData {
  modelName: string;
  ttftMs: number;
  tokensPerSec: number;
  accuracyScore: number;
  costPer1M: number;
  isCustomTuned: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  isStreaming?: boolean;
}

export interface PromptPreset {
  id: string;
  title: string;
  category: string;
  prompt: string;
  description: string;
}
