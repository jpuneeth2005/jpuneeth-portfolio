export const PROJECTS = [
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
