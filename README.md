# J Puneeth — Personal Portfolio ("Command Showroom")

A clean, responsive, recruiter-ready personal portfolio built for **J Puneeth** (Auspify Internship — Task 1), featuring the simplified **Command Showroom** obsidian-glass HUD aesthetic with a persisted Light/Dark theme toggle, interactive project inspection modal, deterministic AI portfolio assistant, and a hardened Express backend with graceful static fallback.

---

## Architecture Overview

```text
portfolio/
├── frontend/                  # React + Vite + Tailwind CSS + Framer Motion + GSAP
│   ├── public/
│   │   └── J_Puneeth_Resume.pdf
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx         # Sticky glass navbar + scroll progress + mobile drawer
│   │   │   ├── Hero.jsx           # Chamfered hero card + GSAP tech-stack orbit
│   │   │   ├── AboutSkills.jsx    # Sir MVIT academic snapshot + interactive skills matrix
│   │   │   ├── ProjectsSection.jsx# Category chips (layoutId) + search + detail modal
│   │   │   ├── TimelineSection.jsx# Education & milestones vertical timeline
│   │   │   ├── ContactSection.jsx # Zod-backed form + honeypot + direct copy cards
│   │   │   └── AskAssistant.jsx   # Floating "Ask About My Work" quick-answer drawer
│   │   ├── data/portfolioData.js  # Standalone fallback data & deterministic Q&A
│   │   └── utils/api.js           # API client with automatic static fallback
│   └── .env.example
└── backend/                   # Node.js + Express + Zod + Rate Limiter + LRU Cache
    ├── data/projects.js           # Structured project catalog
    ├── server.js                  # Hardened API server
    └── .env.example
```

---

## Local Setup

### 1. Backend (`portfolio/backend`)
```bash
cd portfolio/backend
npm install
cp .env.example .env
npm run dev
```
The Express server starts on `http://localhost:5000`.

#### Backend Endpoints
- `GET /api/health` — Returns `{ status: "ok", uptime, timestamp }`
- `GET /api/projects?category=&q=` — Serves project catalog with 5-minute `lru-cache`
- `POST /api/contact` — Validates with `zod`, checks hidden honeypot, enforces `express-rate-limit` (5 req / 15 min / IP), and sends via Brevo API / Nodemailer or returns `{ success: true, mode: "demo" }`
- `POST /api/ask` — Lightweight deterministic recruiter Q&A responder

### 2. Frontend (`portfolio/frontend`)
```bash
cd portfolio/frontend
npm install
npm run dev
```
The Vite dev server starts on `http://localhost:5173` and proxies `/api/*` to `http://localhost:5000`.

#### Production Build
```bash
cd portfolio/frontend
npm run build
```

---

## Deployment

### Frontend on Vercel
1. Set **Root Directory** to `portfolio/frontend`.
2. Build Command: `npm run build` | Output Directory: `dist`.
3. Optional Environment Variable: `VITE_API_URL=https://your-backend.onrender.com` (if omitted, the frontend still works 100% in standalone static mode).

### Backend on Render
1. Set **Root Directory** to `portfolio/backend`.
2. Build Command: `npm install` | Start Command: `npm start`.
3. Environment Variables:
   - `FRONTEND_URL=https://your-portfolio.vercel.app`
   - Optional: `BREVO_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (or `SMTP_*`).
