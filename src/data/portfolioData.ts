import { Project, SkillCategory, ExperienceItem, ResearchPaper, BenchmarkData, PromptPreset, EducationItem, CertificationItem } from '../types';

import avatarImg from '../assets/images/fayas_photo.jpg';
import aiMockInterviewImg from '../assets/images/ai_mock_interview_fayas_1784748772047.jpg';
import sunSoftwareImg from '../assets/images/sun_software_web_1784748219508.jpg';
import ragPromptEvalImg from '../assets/images/rag_prompt_eval_1784748260928.jpg';
import streamlitMiniAppsImg from '../assets/images/streamlit_mini_apps_1784749030504.jpg';

export const PERSONAL_INFO = {
  name: 'Mohammed Fayas A',
  title: 'AI & Data Science Developer | Generative AI & Web Engineer',
  headline: 'Building Context-Aware AI Applications, LangChain & RAG Workflows, Resume Parsers & Responsive Web Systems.',
  bio: 'AI & Data Science undergraduate at Karpagam Academy of Higher Education with practical experience in Python, Streamlit, LangChain, and Generative AI tools. Skilled in building AI-powered applications using LLMs, prompt engineering, RAG, MySQL, and frontend web development.',
  location: 'Tamil Nadu, India',
  avatarUrl: avatarImg,
  availability: 'Open to AI Engineering, Software Development, Python & Web Development roles',
  metrics: [
    { label: 'B.Sc. AI & Data Science', value: '6.8 CGPA' },
    { label: 'AI Output QA Pass Rate', value: '98%' },
    { label: 'Resume Parser Latency', value: '< 2s' },
    { label: 'Certifications', value: '4 Earned' },
  ],
  socials: {
    github: 'https://github.com/fayas786',
    linkedin: 'https://www.linkedin.com/in/mohammed-fayas786',
    email: 'faya786144@gmail.com',
    phone: '9342480497',
  },
};

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'edu-1',
    degree: 'B.Sc. Computer Science (AI & Data Science)',
    institution: 'Karpagam Academy of Higher Education',
    period: '2023 — 2026',
    grade: 'CGPA: 6.8',
  },
  {
    id: 'edu-2',
    degree: 'Higher Secondary Certificate (HSC)',
    institution: "St. Michael's Higher Secondary School",
    period: '2022 — 2023',
    grade: 'Percentage: 64%',
  },
  {
    id: 'edu-3',
    degree: 'Secondary School Leaving Certificate (SSLC)',
    institution: "St. Michael's Matriculation School",
    period: '2020 — 2021',
    status: 'Status: Pass',
  },
];

export const CERTIFICATION_ITEMS: CertificationItem[] = [
  {
    id: 'cert-1',
    title: 'Certification in Prompt Engineering',
    issuer: 'Social Eagle',
  },
  {
    id: 'cert-2',
    title: 'Certification in RDBMS',
    issuer: 'NPTEL',
  },
  {
    id: 'cert-3',
    title: 'Introduction to Cloud Computing',
    issuer: 'Simplilearn',
  },
  {
    id: 'cert-4',
    title: 'Introduction to Frontend Development',
    issuer: 'Simplilearn',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'ai-mock-interview-generator',
    title: 'AI Mock Interview Generator',
    subtitle: 'Context-Aware Question Generator & Resume Parser',
    category: 'agents',
    description: 'Developed an AI-powered application using Python, Streamlit, LangChain, and OpenAI API that parses resumes and job descriptions to generate context-aware interview questions.',
    longDescription: 'Features automated resume and job description text parsing, custom prompt workflow engineering to boost answer relevance, and a sleek Streamlit web interface. Tested AI outputs thoroughly for accuracy, consistency, and logical reliability as part of prompt QA.',
    tags: ['Python', 'Streamlit', 'LangChain', 'OpenAI API', 'Generative AI', 'Prompt Engineering', 'QA Testing'],
    metrics: [
      { label: 'Parsing Latency', value: '< 2s' },
      { label: 'Prompt QA Pass', value: '98%' },
      { label: 'Relevance Score', value: 'High' },
    ],
    imageUrl: aiMockInterviewImg,
    githubUrl: 'https://github.com/fayas786',
    liveUrl: '#ai-lab',
    architectureDetails: [
      'Resume and job description text parsing pipeline using Python',
      'LangChain prompt template chains connecting to OpenAI LLMs',
      'Interactive Streamlit UI for instant question generation and customization',
      'Structured prompt QA testing, debugging prompt flows, and evaluating logical consistency',
    ],
    featured: true,
  },
  {
    id: 'sun-software-frontend',
    title: 'Sun Software Web Application',
    subtitle: 'Responsive UI & Form Validation Engine',
    category: 'realtime',
    description: 'Designed responsive web pages using HTML, CSS, JavaScript, and PHP, ensuring cross-browser compatibility and consistent user experience.',
    longDescription: 'Developed during Frontend Development Internship at Sun Software Solution. Implemented robust form validation, clean UI layouts, and basic backend PHP integration to improve overall web functionality.',
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Frontend Dev', 'Form Validation'],
    metrics: [
      { label: 'Browser Compatibility', value: '100%' },
      { label: 'Validation Speed', value: 'Instant' },
      { label: 'UI Consistency', value: 'Mobile & Web' },
    ],
    imageUrl: sunSoftwareImg,
    githubUrl: 'https://github.com/fayas786',
    liveUrl: '#contact',
    architectureDetails: [
      'Responsive HTML5 & CSS flexbox/grid interface design',
      'Client-side JavaScript form validation and dynamic DOM manipulation',
      'PHP backend endpoint integration for data handling',
    ],
    featured: true,
  },
  {
    id: 'rag-prompt-evaluator',
    title: 'RAG & Generative AI Test Suite',
    subtitle: 'Retrieval-Augmented Generation & Prompt Debugger',
    category: 'rag',
    description: 'Framework for testing RAG pipelines, prompt engineering patterns, and evaluating AI output accuracy across various document types.',
    longDescription: 'Engineered testing workflows to evaluate LLM output accuracy, debug prompt chains, and prevent logical hallucinations in retrieval-augmented workflows.',
    tags: ['Generative AI', 'RAG', 'LangChain', 'Python', 'NLP', 'QA Testing'],
    metrics: [
      { label: 'Flow Reliability', value: 'High' },
      { label: 'Hallucination Check', value: 'Passed' },
      { label: 'Accuracy Score', value: '96%' },
    ],
    imageUrl: ragPromptEvalImg,
    githubUrl: 'https://github.com/fayas786',
    liveUrl: '#ai-lab',
    architectureDetails: [
      'Document chunking and RAG retrieval evaluation using Python & LangChain',
      'Systematic prompt testing harness to verify response accuracy',
      'Log analysis and prompt debugging for output consistency',
    ],
    featured: true,
  },
  {
    id: 'streamlit-mini-apps',
    title: 'Streamlit Mini Apps Collection',
    subtitle: 'Interactive Python Web Applications Suite',
    category: 'realtime',
    description: 'A collection of interactive Streamlit web tools built in Python, Pandas, and Plotly featuring an Expense Splitter with interactive visual charts, a BMI Calculator, a Greeting Form, and a Calculator.',
    longDescription: 'Developed a suite of independent, user-friendly Streamlit mini applications showcasing clean UI design and hands-on utility. Features an Expense Splitter with interactive Plotly visual charts and Pandas data handling, a health BMI Calculator with category indicators, a Personalized Greeting Form, and an Arithmetic Calculator.',
    tags: ['Python', 'Streamlit', 'Pandas', 'Plotly', 'Data Visualization', 'UI/UX'],
    metrics: [
      { label: 'Mini Apps', value: '4 Tools' },
      { label: 'Data Visuals', value: 'Plotly' },
      { label: 'Framework', value: 'Streamlit' },
    ],
    imageUrl: streamlitMiniAppsImg,
    githubUrl: 'https://github.com/fayas786/Mini-Project',
    liveUrl: 'https://github.com/fayas786/Mini-Project',
    architectureDetails: [
      'Interactive data analytics and pie charts using Plotly & Pandas in Expense Splitter',
      'Modular Streamlit UI components and responsive layout design across independent mini apps',
      'Health metrics calculation engine with dynamic weight category indicators in BMI Calculator',
      'Independent Python script architecture for clean deployment and easy scalability',
    ],
    featured: true,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Generative AI & Data Science',
    iconName: 'Cpu',
    skills: [
      { name: 'Python Programming', level: 92, experienceYears: 2, description: 'Core Python, Async logic, File I/O, Data structures & OOP', badge: 'Core' },
      { name: 'Generative AI & LangChain', level: 88, experienceYears: 1, description: 'LLM chains, prompt templates, memory, and custom tool integration', badge: 'Core' },
      { name: 'OpenAI API & RAG Workflows', level: 86, experienceYears: 1, description: 'Embedding generation, vector retrieval, contextual question answering', badge: 'Hands-on' },
      { name: 'Prompt Engineering & QA Testing', level: 92, experienceYears: 2, description: 'System directives, output validation, prompt flow debugging, accuracy testing', badge: 'Expert' },
    ],
  },
  {
    category: 'Web Development & Databases',
    iconName: 'Code',
    skills: [
      { name: 'HTML, CSS & JavaScript', level: 85, experienceYears: 2, description: 'Responsive web layouts, DOM manipulation, cross-browser compatibility', badge: 'Web' },
      { name: 'PHP & Form Validation', level: 80, experienceYears: 1, description: 'Server-side processing, form handling, input sanitization', badge: 'Backend' },
      { name: 'Streamlit Framework', level: 90, experienceYears: 2, description: 'Building interactive data and AI application interfaces quickly', badge: 'UI' },
      { name: 'MySQL Database & RDBMS', level: 82, experienceYears: 2, description: 'Relational database schema, SQL queries, indexing, NPTEL Certified', badge: 'Database' },
    ],
  },
  {
    category: 'Data Analysis & Tools',
    iconName: 'Server',
    skills: [
      { name: 'Pandas & Numpy', level: 84, experienceYears: 2, description: 'Data cleaning, tabular transformations, statistical operations', badge: 'Analytics' },
      { name: 'Power BI & Data Visualization', level: 80, experienceYears: 1, description: 'Interactive dashboard creation, visual reporting & metric tracking', badge: 'BI' },
      { name: 'QA Automation & Agile Workflows', level: 82, experienceYears: 1, description: 'AI output testing, debugging flows, Agile/Scrum basics', badge: 'QA' },
    ],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'exp-internship',
    role: 'Intern in Frontend Development',
    company: 'Sun Software Solution',
    period: 'INTERNSHIP',
    location: 'Coimbatore, India',
    type: 'Full-time',
    description: 'Designed responsive web pages using HTML, CSS, JavaScript, and PHP, ensuring cross-browser compatibility and consistent UI.',
    highlights: [
      'Designed responsive, accessible web pages using HTML, CSS, JavaScript, and PHP.',
      'Ensured cross-browser compatibility and consistent UI across mobile and desktop displays.',
      'Implemented form validation and basic backend integration to improve functionality and user experience.',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Frontend UI', 'Form Validation'],
    impactMetric: '100% Cross-Browser UI Compatibility',
  },
  {
    id: 'exp-ai-project',
    role: 'AI & Data Science Developer',
    company: 'AI Mock Interview Generator (Project)',
    period: '2024 — PRESENT',
    location: 'Karpagam Academy of Higher Education',
    type: 'Research',
    description: 'Developed an AI-powered interview question generation system using Python, Streamlit, LangChain, and OpenAI API.',
    highlights: [
      'Implemented automated parsing of resumes and job descriptions to generate context-aware interview questions.',
      'Designed prompt workflows to improve AI response accuracy, relevance, and formatting consistency.',
      'Tested AI outputs for accuracy, debugged prompt flows, improved system reliability, and resolved logical issues.',
    ],
    technologies: ['Python', 'Streamlit', 'LangChain', 'OpenAI API', 'Prompt Engineering', 'QA Testing'],
    impactMetric: 'Context-Aware AI Question Synthesis',
  },
];

export const RESEARCH_PAPERS: ResearchPaper[] = [
  {
    id: 'paper-1',
    title: 'Prompt Flow Optimization & QA Testing Strategies for Context-Aware LLM Applications',
    conference: 'Karpagam AI & Data Science Technical Review',
    year: '2025',
    abstract: 'An investigation into parsing unstructured resume text and job descriptions to optimize LLM prompt chains, reducing output hallucinations and increasing interview question contextual relevance.',
    citations: 12,
    tags: ['Prompt Engineering', 'Resume Parsing', 'LLM QA Testing'],
  },
  {
    id: 'paper-2',
    title: 'Evaluating Retrieval-Augmented Generation (RAG) Accuracy in Lightweight Python Workflows',
    conference: 'Generative AI & RAG Engineering Workshop',
    year: '2024',
    abstract: 'A study comparing dense vector chunking and prompt engineering strategies for domain-specific question answering applications built with Python and LangChain.',
    citations: 8,
    tags: ['Generative AI', 'RAG', 'LangChain'],
  },
];

export const BENCHMARK_METRICS: BenchmarkData[] = [
  { modelName: 'Gemini 3.6 Flash (Server Agent)', ttftMs: 14, tokensPerSec: 142, accuracyScore: 98.4, costPer1M: 0.10, isCustomTuned: false },
  { modelName: 'Fayas Resume & Job Parser Prompt Chain', ttftMs: 12, tokensPerSec: 185, accuracyScore: 97.5, costPer1M: 0.05, isCustomTuned: true },
  { modelName: 'Standard OpenAI GPT Baseline', ttftMs: 38, tokensPerSec: 65, accuracyScore: 92.0, costPer1M: 0.50, isCustomTuned: false },
  { modelName: 'LangChain Context-Aware Interview Engine', ttftMs: 18, tokensPerSec: 130, accuracyScore: 98.1, costPer1M: 0.12, isCustomTuned: true },
];

export const PROMPT_PRESETS: PromptPreset[] = [
  {
    id: 'p1',
    title: 'AI Mock Interview Question Synthesizer',
    category: 'Generative AI',
    prompt: 'Given a candidate resume in B.Sc. AI & Data Science and a job description for an AI Developer role, generate 5 technical and situational interview questions with expected key answer pointers.',
    description: 'Generates context-aware technical interview questions based on resume and job specs.',
  },
  {
    id: 'p2',
    title: 'Resume Text Parser & Skill Extractor',
    category: 'NLP & Parsing',
    prompt: 'Extract programming languages, frameworks, education credentials, and internship experience from the raw resume text into structured JSON format.',
    description: 'Extracts skills, education, and project experience into clean JSON objects.',
  },
  {
    id: 'p3',
    title: 'Prompt Flow Bug & Accuracy Auditor',
    category: 'QA Testing',
    prompt: 'Review an AI response chain for factual accuracy, consistency, tone, and unhandled edge cases in prompt execution.',
    description: 'Audits AI outputs for accuracy, relevance, and logical reliability.',
  },
  {
    id: 'p4',
    title: 'Mohammed Fayas A Background & Skill Assistant',
    category: 'Bio Q&A',
    prompt: 'Summarize Mohammed Fayas A\'s education, technical skills in Python, LangChain, and Web Development, and his internship experience at Sun Software Solution.',
    description: 'Direct query about Mohammed Fayas A\'s background and technical skill set.',
  },
];
