export const PROFILE = {
  name: 'J Puneeth',
  role: 'Information Science & Engineering Student & Full-Stack Developer',
  availability: 'Open to Software & Full-Stack Internships • 2026–27',
  pitch:
    'Building production-grade full-stack web applications, pragmatic AI integrations, and high-efficiency C++ DSA solutions. Focused on clean architecture, resilient APIs, and responsive Command Showroom interfaces.',
  college: 'Sir M. Visvesvaraya Institute of Technology (Sir MVIT), Bengaluru',
  scheme: 'VTU 2022 Scheme • B.E. Information Science & Engineering (5th Semester)',
  location: 'Bengaluru, India',
  email: 'jpuneeth.dev@gmail.com',
  github: 'https://github.com/jpuneeth-dev',
  linkedin: 'https://www.linkedin.com/in/jpuneeth-dev',
  resumeUrl: '/J_Puneeth_Resume.pdf'
};

export const STAT_STRIP = [
  { label: 'Sem 1–3 SGPAs', value: '8.65 / 8.90 / 8.76', accent: 'cyan' },
  { label: 'Products Engineered', value: '120+', sub: 'Shop-Mate Catalog', accent: 'gold' },
  { label: 'Core Focus', value: 'Full-Stack + AI/ML', accent: 'cyan' },
  { label: 'Placement Prep', value: 'C++ DSA', accent: 'gold' }
];

export const SKILLS_MATRIX = [
  {
    category: 'Frontend',
    accent: 'cyan',
    items: [
      'React.js',
      'Tailwind CSS',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Framer Motion',
      'GSAP'
    ]
  },
  {
    category: 'Backend',
    accent: 'gold',
    items: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'SSE',
      'MongoDB Atlas',
      'PostgreSQL'
    ]
  },
  {
    category: 'Languages & Core',
    accent: 'cyan',
    items: [
      'C++',
      'Java',
      'C',
      'Python',
      'Data Structures & Algorithms',
      'Git/GitHub'
    ]
  },
  {
    category: 'Tools & AI',
    accent: 'gold',
    items: ['VS Code', 'Vercel', 'Render', 'OpenAI API', 'Zod', 'Brevo API']
  }
];

export const FALLBACK_PROJECTS = [
  {
    id: 'shop-mate',
    title: 'Shop-Mate — AI-Powered E-Commerce Platform',
    tagline: 'Command Showroom e-commerce engine with JARVIS AI assistant & SSE telemetry.',
    category: 'Full-Stack',
    featured: true,
    year: '2026',
    status: 'Production / Exhibited at Innovista 3.0',
    problem:
      'Traditional e-commerce storefronts suffer from static search, zero real-time operational visibility, and brittle third-party AI dependencies.',
    summary:
      'Full-stack commerce platform engineered with 120+ catalog items, OpenAI-powered JARVIS shopping assistant with deterministic heuristic fallback, live SSE telemetry, and Brevo OTP verification.',
    architecture:
      'React + Vite + Tailwind CSS + Framer Motion + GSAP frontend communicating with a hardened Express REST & SSE backend backed by MongoDB Atlas, LRU caching, and Zod validation.',
    features: [
      'JARVIS AI shopping assistant with OpenAI API + deterministic heuristic fallback',
      'Real-time Server-Sent Events (SSE) telemetry & order status stream',
      'Brevo transactional OTP authentication & rate-limited endpoints',
      '120+ structured products with instant faceted filtering and Command Showroom HUD'
    ],
    techStack: [
      'React',
      'Node.js',
      'Express',
      'MongoDB Atlas',
      'OpenAI API',
      'SSE',
      'Brevo OTP',
      'Tailwind CSS',
      'Framer Motion',
      'GSAP'
    ],
    metrics: '120+ Products • SSE Live Telemetry • Heuristic AI Fallback',
    liveUrl: 'https://shop-mate-demo.vercel.app',
    githubUrl: 'https://github.com/jpuneeth-dev/shop-mate'
  },
  {
    id: 'smartfin',
    title: 'SmartFin — Full-Stack Fintech Web App',
    tagline: 'Personal finance tracking, budgeting & transaction analytics platform.',
    category: 'Full-Stack',
    featured: true,
    year: '2026',
    status: 'Completed • Internship Build',
    problem:
      'Students and young professionals lack lightweight, transparent expense and budget tracking without bloated banking integrations.',
    summary:
      'Full-stack fintech application built during internship/certification milestones featuring RESTful transaction APIs, server-rendered EJS views, and MongoDB persistence.',
    architecture:
      'Modular Express MVC architecture with REST APIs, EJS templating, MongoDB schema validation, and responsive Bootstrap/Tailwind UI.',
    features: [
      'Categorized income & expense ledger with monthly budget thresholds',
      'RESTful API endpoints for real-time balance and category summaries',
      'Responsive dashboard built with Bootstrap/Tailwind and vanilla JS',
      'Persistent MongoDB storage with clean validation and error handling'
    ],
    techStack: [
      'Node.js',
      'Express',
      'MongoDB',
      'EJS',
      'REST APIs',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Bootstrap'
    ],
    metrics: 'Full MVC + REST API • Persistent MongoDB Ledger',
    liveUrl: 'https://smartfin-app.onrender.com',
    githubUrl: 'https://github.com/jpuneeth-dev/smartfin'
  },
  {
    id: 'multimodal-disease-diagnosis',
    title: 'Multimodal Disease Diagnosis (Biomedical ML)',
    tagline: 'Automated preprocessing & ML pipeline for chest X-ray & ECG diagnostics.',
    category: 'AI / ML',
    featured: true,
    year: '2026',
    status: 'Research & Academic Prototype',
    problem:
      'Single-modality clinical models often miss correlated cardiopulmonary indicators across imaging and physiological signals.',
    summary:
      'End-to-end Python preprocessing pipeline (preprocess.py) and machine learning classification workflow fusing chest X-ray features with ECG signal representations.',
    architecture:
      'Python data ingestion and normalization pipeline (preprocess.py) feeding multimodal feature extraction and supervised classification models.',
    features: [
      'Automated image resizing, normalization, and ECG signal cleaning in preprocess.py',
      'Multimodal feature alignment across imaging and time-series datasets',
      'Reproducible train/validation split and evaluation metrics',
      'Modular pipeline structure ready for deep learning or ensemble extensions'
    ],
    techStack: [
      'Python',
      'Scikit-Learn',
      'NumPy',
      'Pandas',
      'OpenCV',
      'Biomedical ML'
    ],
    metrics: 'X-Ray + ECG Multimodal Pipeline • preprocess.py',
    liveUrl: '',
    githubUrl: 'https://github.com/jpuneeth-dev/multimodal-disease-diagnosis'
  },
  {
    id: 'aiml-competition-solution',
    title: 'AI/ML Competition Solution',
    tagline: '4-week competitive ML workflow for feature engineering & model ensembling.',
    category: 'Academic / Systems',
    featured: false,
    year: '2026',
    status: '4-Week College AI/ML Competition',
    problem:
      'Noisy tabular competition datasets require systematic EDA, leak-free cross-validation, and disciplined model tuning under tight deadlines.',
    summary:
      'Structured Jupyter Notebook workflow (solution.ipynb) developed over a 4-week college AI/ML competition covering EDA, feature engineering, cross-validation, and ensemble scoring.',
    architecture:
      'Reproducible Python notebook pipeline (solution.ipynb) with stratified k-fold validation, feature importance analysis, and gradient-boosted ensembles.',
    features: [
      'Exploratory data analysis and missing-value imputation strategies',
      'Engineered domain features validated via stratified cross-validation',
      'Hyperparameter-tuned tree & gradient boosting models in solution.ipynb',
      'Clean inference export pipeline for competition leaderboard submission'
    ],
    techStack: [
      'Python',
      'Jupyter Notebook',
      'Pandas',
      'Scikit-Learn',
      'Matplotlib',
      'Feature Engineering'
    ],
    metrics: '4-Week Competition • Reproducible solution.ipynb',
    liveUrl: '',
    githubUrl: 'https://github.com/jpuneeth-dev/aiml-competition-solution'
  }
];

export const MILESTONES = [
  {
    period: 'Dec 2026',
    title: 'Innovista 3.0 Exhibition — Shop-Mate Presentation',
    org: 'Sir M. Visvesvaraya Institute of Technology (Sir MVIT)',
    description:
      'Presented Shop-Mate, an AI-powered Command Showroom e-commerce platform with 120+ engineered products, JARVIS assistant, and live SSE telemetry.'
  },
  {
    period: 'Nov 2026',
    title: 'Technical Certification & SmartFin Internship Build',
    org: 'Full-Stack Engineering Milestone',
    description:
      'Delivered SmartFin, a full-stack fintech web application with Node.js, Express, EJS, REST APIs, and MongoDB persistence.'
  },
  {
    period: 'Jun 2026',
    title: '4-Week AI/ML Competition & Biomedical ML Project',
    org: 'Competitive ML & Research',
    description:
      'Built a reproducible competition workflow (solution.ipynb) and engineered a multimodal chest X-ray + ECG preprocessing & ML pipeline (preprocess.py).'
  },
  {
    period: '2024 – Present',
    title: 'B.E. Information Science & Engineering',
    org: 'Sir MVIT, Bengaluru (VTU 2022 Scheme)',
    description:
      'Currently in 5th Semester with consistent academic performance (SGPAs: 8.65, 8.90, 8.76) alongside active C++ DSA placement preparation.'
  }
];

export const PRESET_QUESTIONS = [
  'Best project?',
  'Tech stack?',
  'Education & SGPA?',
  'How to hire/contact?'
];

export function localAnswerQuestion(question) {
  const q = question.toLowerCase();
  if (q.includes('best project') || q.includes('shop-mate') || q.includes('flagship')) {
    return 'My flagship project is Shop-Mate — an AI-powered e-commerce platform with 120+ products, a JARVIS assistant (OpenAI API + heuristic fallback), real-time SSE telemetry, and Brevo OTP auth, exhibited at Innovista 3.0 (Sir MVIT).';
  }
  if (q.includes('stack') || q.includes('tech') || q.includes('skill')) {
    return 'My core stack spans React, Tailwind CSS, Framer Motion, and GSAP on the frontend; Node.js, Express, MongoDB Atlas, PostgreSQL, SSE, and Zod on the backend; plus C++ (DSA), Java, Python (ML), OpenAI API, and Brevo API.';
  }
  if (q.includes('education') || q.includes('sgpa') || q.includes('college')) {
    return 'I am pursuing a B.E. in Information Science & Engineering at Sir MVIT, Bengaluru (VTU 2022 Scheme, 5th Semester), with SGPAs of 8.65, 8.90, and 8.76 across Semesters 1–3.';
  }
  if (q.includes('hire') || q.includes('contact') || q.includes('intern')) {
    return 'I am actively open to Software & Full-Stack Internships for 2026–27! Use the Contact form below, email jpuneeth.dev@gmail.com, or connect via LinkedIn and GitHub.';
  }
  return 'I am J Puneeth, an ISE student at Sir MVIT Bengaluru (SGPAs: 8.65 / 8.90 / 8.76) specializing in Full-Stack Web Development (React, Node.js, Express, MongoDB), AI integration, and C++ DSA.';
}
