import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import { LRUCache } from 'lru-cache';
import { z } from 'zod';
import nodemailer from 'nodemailer';
import { PROJECTS } from './data/projects.js';

const app = express();
const PORT = Number(process.env.PORT) || 5000;

// Strict CORS allowlist via .env
const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // Allow requests with no origin (e.g. curl, Postman, same-origin)
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    credentials: false
  })
);

// JSON body size limit
app.use(express.json({ limit: '100kb' }));

// LRU Cache for projects catalog (5-minute TTL)
const projectsCache = new LRUCache({
  max: 50,
  ttl: 5 * 60 * 1000
});

// Rate limiter for contact endpoint (max 5 requests per 15 min per IP)
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: 'Too many contact requests from this IP. Please try again in 15 minutes.'
  }
});

// Zod schema for contact form
const contactSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().trim().email('Please enter a valid email address').max(150),
  subject: z.string().trim().min(2, 'Subject/Role must be at least 2 characters').max(150),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(2000),
  website: z.string().optional().default('') // Hidden honeypot field
});

const askSchema = z.object({
  question: z.string().trim().min(2, 'Question is too short').max(300)
});

// 1. Health Check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    uptime: Math.round(process.uptime()),
    timestamp: new Date().toISOString()
  });
});

// 2. Projects Catalog with LRU Cache + optional ?category= or ?q=
app.get('/api/projects', (req, res) => {
  const category = typeof req.query.category === 'string' ? req.query.category.trim() : 'All';
  const q = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';
  const cacheKey = `${category}::${q}`;

  const cached = projectsCache.get(cacheKey);
  if (cached) {
    return res.json({ source: 'cache', count: cached.length, projects: cached });
  }

  let filtered = PROJECTS;

  if (category && category !== 'All') {
    filtered = filtered.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  }

  if (q) {
    filtered = filtered.filter((p) => {
      const haystack = [p.title, p.tagline, p.summary, p.category, ...p.techStack]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  projectsCache.set(cacheKey, filtered);
  return res.json({ source: 'origin', count: filtered.length, projects: filtered });
});

// Helper: Send email via Brevo API or Nodemailer, or return demo mode
async function dispatchContactEmail({ name, email, subject, message }) {
  const brevoKey = process.env.BREVO_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || 'jpuneeth.dev@gmail.com';
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || 'noreply@jpuneeth.dev';

  if (brevoKey) {
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'api-key': brevoKey,
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        sender: { name: 'Portfolio Contact', email: fromEmail },
        to: [{ email: toEmail, name: 'J Puneeth' }],
        replyTo: { email, name },
        subject: `[Portfolio] ${subject} — from ${name}`,
        textContent: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`
      })
    });

    if (!response.ok) {
      throw new Error('Brevo API delivery failed');
    }
    return { mode: 'brevo' };
  }

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();

  if (smtpHost && smtpUser && smtpPass) {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: { user: smtpUser, pass: smtpPass }
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${fromEmail}>`,
      to: toEmail,
      replyTo: email,
      subject: `[Portfolio] ${subject} — from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`
    });

    return { mode: 'smtp' };
  }

  // Graceful simulated response for local/mentor testing without credentials
  return { mode: 'demo' };
}

// 3. Contact Form Endpoint
app.post('/api/contact', contactLimiter, async (req, res, next) => {
  try {
    const parsed = contactSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        error: parsed.error.issues[0]?.message || 'Invalid form input.',
        issues: parsed.error.issues.map((i) => ({ path: i.path[0], message: i.message }))
      });
    }

    const { name, email, subject, message, website } = parsed.data;

    // Anti-bot honeypot check
    if (website && website.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Automated submission rejected.'
      });
    }

    const delivery = await dispatchContactEmail({ name, email, subject, message });

    console.info(
      `[contact] Received inquiry from ${name} <${email}> | mode=${delivery.mode}`
    );

    return res.status(200).json({
      success: true,
      mode: delivery.mode,
      message:
        delivery.mode === 'demo'
          ? 'Message validated & received in demo mode (configure BREVO_API_KEY or SMTP to send live email).'
          : 'Thank you! Your message has been delivered to J Puneeth.'
    });
  } catch (err) {
    return next(err);
  }
});

// 4. Deterministic Mini AI Portfolio Assistant
function answerPortfolioQuestion(question) {
  const q = question.toLowerCase();

  if (q.includes('best project') || q.includes('shop-mate') || q.includes('shopmate') || q.includes('flagship')) {
    return 'My flagship project is Shop-Mate — an AI-powered e-commerce platform with 120+ products, a JARVIS assistant (OpenAI API + heuristic fallback), real-time SSE telemetry, and Brevo OTP auth. It was exhibited at Innovista 3.0 (Sir MVIT).';
  }

  if (q.includes('stack') || q.includes('skill') || q.includes('tech') || q.includes('language')) {
    return 'My core stack spans React, Tailwind CSS, Framer Motion, and GSAP on the frontend; Node.js, Express, MongoDB Atlas, PostgreSQL, SSE, and Zod on the backend; plus C++ (DSA), Java, Python (ML), OpenAI API, and Brevo API.';
  }

  if (q.includes('education') || q.includes('sgpa') || q.includes('college') || q.includes('mvit') || q.includes('grade')) {
    return 'I am pursuing a B.E. in Information Science & Engineering at Sir M. Visvesvaraya Institute of Technology (Sir MVIT), Bengaluru (VTU 2022 Scheme, 5th Semester), with SGPAs of 8.65, 8.90, and 8.76 across Semesters 1–3.';
  }

  if (q.includes('hire') || q.includes('contact') || q.includes('intern') || q.includes('email') || q.includes('available')) {
    return 'I am actively open to Software & Full-Stack Internships for 2026–27! You can reach me via the Contact form below, email jpuneeth.dev@gmail.com, or connect on LinkedIn & GitHub.';
  }

  if (q.includes('smartfin') || q.includes('fintech')) {
    return 'SmartFin is a full-stack fintech web app built with Node.js, Express, EJS, MongoDB, and REST APIs for personal expense tracking and budget analytics.';
  }

  if (q.includes('ml') || q.includes('ai') || q.includes('disease') || q.includes('competition')) {
    return 'On the AI/ML side, I built a Multimodal Disease Diagnosis preprocessing & ML pipeline (preprocess.py) for chest X-ray and ECG datasets, plus a 4-week competitive ML workflow (solution.ipynb).';
  }

  return 'I am J Puneeth, an ISE student at Sir MVIT Bengaluru (SGPAs: 8.65 / 8.90 / 8.76) specializing in Full-Stack Web Development (React, Node.js, Express, MongoDB), AI integration, and C++ DSA. Ask me about my projects, tech stack, or internship availability!';
}

app.post('/api/ask', (req, res) => {
  const parsed = askSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      error: parsed.error.issues[0]?.message || 'Please enter a valid question.'
    });
  }

  return res.json({
    success: true,
    answer: answerPortfolioQuestion(parsed.data.question)
  });
});

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ success: false, error: 'Endpoint not found.' });
});

// Centralized error handler (no leaked stack traces)
app.use((err, _req, res, _next) => {
  console.error('[server-error]', err.message);
  const status = err.message === 'Not allowed by CORS' ? 403 : 500;
  res.status(status).json({
    success: false,
    error: status === 403 ? 'Origin not allowed.' : 'An unexpected server error occurred.'
  });
});

app.listen(PORT, () => {
  console.log(`Portfolio backend running on http://localhost:${PORT}`);
});
