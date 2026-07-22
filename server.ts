import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Initialize Gemini API client on server-side
  let ai: GoogleGenAI | null = null;
  function getGeminiClient(): GoogleGenAI {
    if (!ai) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error('GEMINI_API_KEY is not configured in environment variables.');
      }
      ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    }
    return ai;
  }

  // --- API ROUTES ---

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
      service: 'Mohammed Fayas A AI Developer Portfolio API',
      hasGeminiKey: Boolean(process.env.GEMINI_API_KEY),
    });
  });

  // Interactive AI Assistant Endpoint (Ask Mohammed Fayas A's AI Agent)
  app.post('/api/chat', async (req, res) => {
    try {
      const { message, history } = req.body;

      if (!message || typeof message !== 'string') {
        res.status(400).json({ error: 'Message field is required.' });
        return;
      }

      const client = getGeminiClient();

      const systemInstruction = `You are "Mohammed Fayas A AI Assistant", an intelligent AI representation of Mohammed Fayas A — AI & Data Science Developer & Web Engineer.
Your job is to answer questions from portfolio visitors, recruiters, hiring managers, and developers about Mohammed Fayas A's education, experience, technical skills, and projects.

Mohammed Fayas A's Background Summary:
- Role: AI & Data Science Developer / Undergraduate (B.Sc. CS in AI & Data Science at Karpagam Academy of Higher Education, 2023 - 2026, CGPA: 6.8).
- Email: faya786144@gmail.com | Phone: 9342480497 | GitHub: https://github.com/fayas786 | LinkedIn: https://www.linkedin.com/in/mohammed-fayas786
- Core Projects:
  * AI Mock Interview Generator: Developed using Python, Streamlit, LangChain, and OpenAI API to parse resumes and job descriptions to generate context-aware interview questions, with rigorous prompt testing & QA debugging.
  * Sun Software Web Application: Responsive web pages using HTML, CSS, JavaScript, and PHP with form validation and cross-browser compatibility.
  * RAG & Prompt Test Suite: Testing RAG pipelines and prompt flows for response accuracy and reliability.
- Experience: Intern in Frontend Development at Sun Software Solution.
- Technical Skills: Python, Generative AI, LangChain, OpenAI API, RAG, NLP, Streamlit, HTML, CSS, JavaScript, PHP, MySQL, Pandas, Numpy, Power BI, Prompt QA & Testing, Agile/Scrum.
- Certifications: Prompt Engineering (Social Eagle), RDBMS (NPTEL), Cloud Computing (Simplilearn), Frontend Development (Simplilearn).
- Tone: Professional, enthusiastic, articulate, helpful, and direct.

Guidelines:
1. Speak knowledgeably about Mohammed Fayas A's projects, education, internship, skills, and certifications.
2. If asked about contact or hiring, share his email (faya786144@gmail.com) or phone (9342480497) or encourage them to submit the contact form.
3. Keep answers concise, formatted with clear markdown bullets or short paragraphs.`;

      // Build conversation contents
      let contentsPrompt = message;
      if (Array.isArray(history) && history.length > 0) {
        const formattedHistory = history.map((item: { sender: string; content: string }) => 
          `${item.sender === 'user' ? 'Visitor' : 'Fayas AI'}: ${item.content}`
        ).join('\n\n');
        contentsPrompt = `Previous Conversation History:\n${formattedHistory}\n\nCurrent Visitor Question: ${message}`;
      }

      const response = await client.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: contentsPrompt,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        },
      });

      const replyText = response.text || 'I analyzed your query, but could not produce a response at this moment.';

      res.json({
        reply: replyText,
        timestamp: new Date().toISOString(),
      });
    } catch (error: any) {
      console.error('Error in /api/chat endpoint:', error);
      res.status(500).json({
        error: error.message || 'Failed to generate AI response.',
      });
    }
  });

  // Live Prompt & System Directive Lab Endpoint
  app.post('/api/prompt-lab', async (req, res) => {
    try {
      const { prompt, taskType } = req.body;

      if (!prompt) {
        res.status(400).json({ error: 'Prompt is required.' });
        return;
      }

      const client = getGeminiClient();

      const systemInstruction = `You are the "AI Systems Optimizer" built by Mohammed Fayas A.
Your job is to act as a senior AI prompt engineer and systems architect.
When a user provides a prompt or architecture query, respond with a multi-part breakdown:
1. **Production-Grade Refined System Directive**: Standardized prompt with role, constraints, XML tags, and schema rules.
2. **Architectural Analysis**: Key considerations for latency, token budget, and failure recovery.
3. **Guardrails & Evaluation Test Cases**: 3 specific edge cases or prompt injection test vectors to verify safety.

Keep formatting clean, sleek, and formatted in markdown code blocks where helpful.`;

      const response = await client.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Task Type: ${taskType || 'General Prompt Refinement'}\n\nUser Input:\n${prompt}`,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.4,
        },
      });

      res.json({
        result: response.text || 'No result generated.',
        timestamp: new Date().toISOString(),
      });
    } catch (error: any) {
      console.error('Error in /api/prompt-lab endpoint:', error);
      res.status(500).json({
        error: error.message || 'Failed to process prompt in AI Lab.',
      });
    }
  });

  // Contact Form Submission
  app.post('/api/contact', async (req, res) => {
    try {
      const { name, email, projectType, message } = req.body;

      if (!name || !email || !message) {
        res.status(400).json({ error: 'Name, email, and message are required.' });
        return;
      }

      // Simulate sending inquiry & returning automated acknowledgment
      console.log(`New Contact Inquiry from ${name} (${email}) [Type: ${projectType}]: ${message}`);

      res.json({
        success: true,
        message: 'Your inquiry has been logged successfully. Mohammed Fayas or his AI Assistant will respond within 24 hours.',
        inquiryId: `INQ-${Math.floor(100000 + Math.random() * 900000)}`,
        receivedAt: new Date().toISOString(),
      });
    } catch (error: any) {
      res.status(500).json({ error: 'Failed to process contact inquiry.' });
    }
  });

  // --- VITE / STATIC SERVING ---

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
