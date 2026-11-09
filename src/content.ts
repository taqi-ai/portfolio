// All site copy lives here. Edit this file to update the portfolio; push to deploy.

export const profile = {
  name: 'Mohd Taqi Abbas Haideri',
  first: 'Mohd Taqi',
  last: 'Abbas Haideri',
  role: 'AI/ML and Full-Stack Developer',
  email: 'mohdtaqiabbashaideri@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mohd-taqi-abbas-haideri-480625255',
  github: 'https://github.com/taqi-ai',
  instagram: 'https://www.instagram.com/mohd_taqi_abbas_haideri_9/',
  resume: '/Mohd_Taqi_Abbas_Haideri_Resume.pdf',
}

export const rotating = ['AI products', 'computer vision', '3D cities', 'ML pipelines']

export type Milestone = {
  id: string
  tab: string
  date: string
  stat: string
  statLabel: string
  title: string
  org: string
  body: string
  facts: string[]
  image?: string
  imageTall?: boolean
  link?: { label: string; href: string }
}

// Chronological. The Journey page opens on the latest one.
export const milestones: Milestone[] = [
  {
    id: 'icse',
    tab: 'Class X',
    date: '2022',
    stat: '96%',
    statLabel: 'ICSE, best of 5',
    title: 'ICSE Class X',
    org: 'City Montessori School, Lucknow',
    body: 'Finished Class X with 96% in the ICSE board (best of five subjects), studying Physics, Chemistry, Maths, Biology and Computer Science.',
    facts: ['ICSE board', 'PCMB with Computer Science', 'Best-of-5 method'],
  },
  {
    id: 'isc',
    tab: 'Class XII',
    date: '2024',
    stat: '94.75%',
    statLabel: 'ISC, best of 4',
    title: 'ISC Class XII',
    org: 'City Montessori School, Lucknow',
    body: 'Scored 94.75% in the ISC board (best of four subjects) with Physics, Chemistry, Maths and Computer Science, then started B.Tech CSE (AI and ML) at Chandigarh University.',
    facts: ['ISC board', 'PCM with Computer Science', 'Best-of-4 method'],
  },
  {
    id: 'scifusion',
    tab: 'Sci Fusion Nexus',
    date: 'Mar 2026',
    stat: '#3',
    statLabel: 'University level',
    title: 'Sci Fusion Nexus',
    org: 'Chandigarh University, Uttar Pradesh',
    body: 'Placed 3rd at the university-level Sci Fusion Nexus with RideShield AI, our computer-vision system that checks whether two-wheeler riders are wearing helmets.',
    facts: ['Project: RideShield AI', 'Computer vision', 'First award of 2026'],
    image: '/img/rideshield-detection.webp',
  },
  {
    id: 'innovatex',
    tab: 'InnovateX',
    date: 'Apr 2026',
    stat: '#1',
    statLabel: 'of 38 teams',
    title: 'InnovateX, Grant Thornton Bharat x CU UP',
    org: 'Chandigarh University, Uttar Pradesh with Grant Thornton Bharat',
    body: 'Won 1st prize among 38 teams and 190 students. I led the AI/ML pipeline: dataset preparation in Roboflow, YOLO training and model optimisation for real-time helmet detection.',
    facts: ['Rank 1 of 38 teams', 'Led the AI/ML pipeline', 'Judged with Grant Thornton Bharat'],
    image: '/img/innovatex-win.webp',
  },
  {
    id: 'technovate',
    tab: 'Technovate',
    date: 'Oct 2026',
    stat: '#1',
    statLabel: 'in domain, #2 overall',
    title: 'Technovate',
    org: 'Chandigarh University, Uttar Pradesh',
    body: 'Technovate is the university-level competition and showcase of the best projects. Terralyt Lucknow, our 3D digital twin of the city, ranked 1st in its domain and 2nd overall.',
    facts: ['Project: Terralyt Lucknow', 'Rank 1 in domain', 'Rank 2 university-wide'],
    image: '/img/terralyt-live.webp',
    link: { label: 'Open Terralyt', href: 'https://terralyt.onrender.com' },
  },
  {
    id: 'hx-campus',
    tab: 'HacXLerate campus',
    date: 'Oct 2026',
    stat: '#1',
    statLabel: 'Campus round',
    title: 'HacXLerate 2026, campus round',
    org: 'byteXL at Chandigarh University, Uttar Pradesh',
    body: 'Our team won the CU UP campus round of HacXLerate 2026 with Ascora and a Rs. 5,000 prize, which qualified us for the national stage in Hyderabad.',
    facts: ['Rank 1 on campus', 'Rs. 5,000 prize', 'Qualified for nationals'],
    image: '/img/ascora-student.webp',
  },
  {
    id: 'hx-national',
    tab: 'HacXLerate national',
    date: 'Oct 2026',
    stat: 'AIR 3',
    statLabel: 'of 800+ teams',
    title: 'HacXLerate 2026, National Grand Finale',
    org: 'byteXL, KPMG in India challenge, T-Hub Hyderabad',
    body: 'As team lead, I took Ascora through five evaluation rounds to the Grand Finale at T-Hub, Hyderabad. We finished 3rd in India out of 800+ teams and 1st in our problem statement.',
    facts: ['All India Rank 3', 'Rank 1 in problem statement', 'Team lead of 5'],
    image: '/img/hx-finale-team.webp',
    imageTall: true,
    link: { label: 'Open Ascora', href: 'https://ascora-five.vercel.app' },
  },
]

export type Project = {
  id: string
  name: string
  kicker: string
  status?: string
  award?: string
  summary: string
  metrics: { value: string; label: string }[]
  points: string[]
  stack: string[]
  gallery: { src: string; alt: string }[]
  links: { label: string; href: string }[]
  role: string
  funFact: string
}

export const projects: Project[] = [
  {
    id: 'ascora',
    name: 'Ascora',
    kicker: 'AI student success platform',
    award: 'AIR 3, HacXLerate 2026',
    role: 'Team lead of 5',
    summary: 'Turns seven messy campus systems into one early-warning view of every student, with explainable risk scores and a weekly mentor plan.',
    metrics: [
      { value: '0.881', label: 'ROC-AUC, academic risk' },
      { value: '1.00', label: 'Matching precision' },
      { value: '62,927', label: 'Rows unified' },
    ],
    points: [
      '12-step data pipeline that matches students across 7 sources, with a human review queue',
      'Calibrated LightGBM risk models explained in plain language with SHAP',
      'Web dashboard with row-level security, ML service on Azure, Android app, 56 tests in CI',
    ],
    stack: ['Next.js', 'FastAPI', 'LightGBM', 'SHAP', 'Supabase', 'Azure', 'React Native'],
    gallery: [
      { src: '/img/ascora-dashboard.webp', alt: 'Ascora campus overview dashboard' },
      { src: '/img/ascora-landing.webp', alt: 'Ascora landing page with the mobile app' },
      { src: '/img/ascora-student.webp', alt: 'Ascora student 360 view' },
      { src: '/img/hx-finale-team.webp', alt: 'Team Ascora at the HacXLerate Grand Finale' },
    ],
    links: [{ label: 'Live app', href: 'https://ascora-five.vercel.app' }],
    funFact: 'Some evaluation rounds ran until 1 or 2 AM. Ascora stayed up, and so did we.',
  },
  {
    id: 'rideshield',
    name: 'RideShield AI',
    kicker: 'Real-time helmet detection',
    award: '1st, InnovateX 2026',
    role: 'Led the AI/ML pipeline',
    summary: 'Computer vision that checks helmet compliance in real time, built to run on edge devices and fully inside the browser.',
    metrics: [
      { value: '~700', label: 'Images, custom dataset' },
      { value: '3', label: 'YOLO models shipped' },
      { value: '0', label: 'Frames sent to a server' },
    ],
    points: [
      'YOLO11 trained on a Roboflow-annotated dataset, improved from a YOLOv8 baseline',
      'Runs in the browser with ONNX Runtime on WebGPU, so video never leaves the device',
      'Offline Windows app with alerts, snapshots and SQLite logs; nano model aimed at Raspberry Pi',
    ],
    stack: ['Python', 'YOLO11', 'Roboflow', 'OpenCV', 'ONNX Runtime', 'PyQt6'],
    gallery: [
      { src: '/img/rideshield-brand.webp', alt: 'RideShield AI brand' },
      { src: '/img/rideshield-detection.webp', alt: 'Helmet detection in traffic' },
      { src: '/img/innovatex-win.webp', alt: 'InnovateX prize ceremony' },
    ],
    links: [
      { label: 'Live app', href: 'https://rideshield-ai.vercel.app' },
      { label: 'Code', href: 'https://github.com/taqi-ai/RideShieldAI' },
    ],
    funFact: 'Around 700 helmet photos, annotated one box at a time. I now notice every helmet on every road.',
  },
  {
    id: 'terralyt',
    name: 'Terralyt Lucknow',
    kicker: '3D digital twin of a city',
    award: '#1 in domain, Technovate 2026',
    role: 'Built with a team of 4',
    summary: 'The whole of Lucknow rebuilt as a real-time 3D city in the browser, with routing, emergency services and an AI city analyst.',
    metrics: [
      { value: '959k', label: 'Real map features' },
      { value: '6,900+', label: 'Streamed tiles' },
      { value: '1.5 ms', label: 'A* route, client-side' },
    ],
    points: [
      'Dynamic LOD and HLOD, frustum culling and instanced rendering keep it smooth',
      'Web Workers stream GeoJSON tiles progressively as the camera moves',
      'Docker and Node/Express backend with GitHub-to-Render CI/CD',
    ],
    stack: ['React 19', 'Three.js', 'WebGL', 'TypeScript', 'Docker', 'Node.js'],
    gallery: [
      { src: '/img/terralyt-day.webp', alt: 'Terralyt 3D view of the Gomti, Ekana stadium and the planetarium' },
      { src: '/img/terralyt-horizon.webp', alt: 'Terralyt panorama of Lucknow to the horizon' },
      { src: '/img/terralyt-street.webp', alt: 'Terralyt street-level view with trees and labels' },
      { src: '/img/terralyt-night.webp', alt: 'Terralyt night view of the whole city' },
      { src: '/img/terralyt-live.webp', alt: 'Terralyt app with the AI city analyst' },
    ],
    links: [
      { label: 'Live app', href: 'https://terralyt.onrender.com' },
      { label: 'Code', href: 'https://github.com/taqi-ai/Lucknow-LENS' },
    ],
    funFact: 'I can now say I know Lucknow inside out. All 959,000 pieces of it.',
  },
  {
    id: 'lawyerup',
    name: 'LawyerUP',
    kicker: 'AI legal guidance for India',
    status: 'In development',
    role: 'Solo build',
    summary: 'Bilingual legal help for citizens: answers grounded in the new criminal laws (BNS, BNSS, BSA) through retrieval-augmented generation.',
    metrics: [
      { value: '3', label: 'New criminal codes indexed' },
      { value: '2', label: 'Languages, EN and HI' },
      { value: 'RAG', label: 'Hybrid search + re-rank' },
    ],
    points: [
      'Hybrid search: PostgreSQL full-text plus pgvector embeddings, re-ranked with a cross-encoder',
      'FastAPI backend with Celery workers and Redis, Next.js web app, Docker Compose',
      "Built around India's DPDP privacy rules from day one",
    ],
    stack: ['FastAPI', 'Next.js', 'pgvector', 'Celery', 'Redis', 'Docker'],
    gallery: [
      { src: '/img/lawyerup-hero.webp', alt: 'LawyerUP landing page' },
      { src: '/img/lawyerup-assistant.webp', alt: 'LawyerUP AI legal assistant dashboard' },
      { src: '/img/lawyerup-signin.webp', alt: 'LawyerUP sign-in page' },
    ],
    links: [],
    funFact: "Understands English, Hindi and Hinglish, because nobody asks 'bail kaise milegi?' in legalese.",
  },
  {
    id: 'lafda',
    name: 'Lafda Central',
    kicker: 'Cinematic entertainment web app',
    role: 'Semester project',
    summary: 'A tongue-in-cheek booking app with a movie-poster look: auth, roles, mock payments, live tracking and an admin console.',
    metrics: [
      { value: '7', label: 'Step booking flow' },
      { value: 'RBAC', label: 'JWT auth with roles' },
      { value: 'CI', label: 'Tests on every push' },
    ],
    points: [
      'React 19 SPA with Framer Motion and procedural Web Audio sound effects',
      'FastAPI and SQLAlchemy backend with rate limiting, CSRF checks and audit logs',
      'pytest suite and GitHub Actions build on every push',
    ],
    stack: ['React', 'FastAPI', 'SQLAlchemy', 'JWT', 'pytest'],
    gallery: [{ src: '/img/lafda.webp', alt: 'Lafda Central home page' }],
    links: [{ label: 'Live app', href: 'https://lafda-central.vercel.app' }],
    funFact: '100% fictional. No squads were dispatched in the making of this app.',
  },
  {
    id: 'brainrot',
    name: 'Brainrot Tester',
    kicker: 'Gamified focus quiz',
    role: 'Team lead of 4',
    summary: 'A playful quiz that scores attention span and dopamine habits, then roasts you with charts and auto-written poetry.',
    metrics: [
      { value: '5', label: 'Focus dimensions' },
      { value: '10-40', label: 'Score scale' },
      { value: 'Flask', label: 'Python backend' },
    ],
    points: [
      'Flask backend with JSON-driven questions, memes and scoring rules',
      'Matplotlib radar chart generated for every result',
      'Deployed on Render, built with a 4-person team I led',
    ],
    stack: ['Flask', 'Python', 'Matplotlib', 'JavaScript'],
    gallery: [{ src: '/img/brainrot-hero.webp', alt: 'Brainrot Score home page' }],
    links: [{ label: 'Code', href: 'https://github.com/taqi-ai/Brainrot_tester' }],
    funFact: 'Ten questions, one score, zero mercy. It is more honest with you than your screen-time report.',
  },
]

export const funFacts = [
  'Has rebuilt Lucknow twice: once in 3D for Terralyt, once as the road map on this badge.',
  'Fluent in English, Hindi and stack traces.',
  'Believes a demo that works beats a slide that promises.',
  'Ships with AI agents. Owns every decision they make.',
]

export type Skill = { name: string; icon?: string; usedIn: string[] }

// icon = key in the logo map on the Stack page. usedIn = where the skill was actually used.
export const skillGroups: { id: string; name: string; blurb: string; skills: Skill[] }[] = [
  {
    id: 'ai',
    name: 'AI and ML',
    blurb: 'Models I have trained, evaluated, explained and shipped.',
    skills: [
      { name: 'Python', icon: 'python', usedIn: ['Ascora', 'RideShield AI', 'Brainrot Tester'] },
      { name: 'PyTorch', icon: 'pytorch', usedIn: ['RideShield AI'] },
      { name: 'Ultralytics YOLO', icon: 'ultralytics', usedIn: ['RideShield AI'] },
      { name: 'OpenCV', icon: 'opencv', usedIn: ['RideShield AI'] },
      { name: 'scikit-learn', icon: 'scikitlearn', usedIn: ['Ascora'] },
      { name: 'LightGBM + SHAP', usedIn: ['Ascora'] },
      { name: 'ONNX Runtime', icon: 'onnx', usedIn: ['RideShield AI'] },
      { name: 'Roboflow', icon: 'roboflow', usedIn: ['RideShield AI'] },
      { name: 'RAG + pgvector', usedIn: ['LawyerUP'] },
    ],
  },
  {
    id: 'web',
    name: 'Web and 3D',
    blurb: 'Interfaces from dashboards to a whole city in WebGL.',
    skills: [
      { name: 'React', icon: 'react', usedIn: ['Terralyt Lucknow', 'Lafda Central', 'RideShield AI'] },
      { name: 'Next.js', icon: 'nextdotjs', usedIn: ['Ascora', 'LawyerUP'] },
      { name: 'TypeScript', icon: 'typescript', usedIn: ['Ascora', 'Terralyt Lucknow'] },
      { name: 'Three.js', icon: 'threedotjs', usedIn: ['Terralyt Lucknow'] },
      { name: 'WebGL / WebGPU', icon: 'webgl', usedIn: ['Terralyt Lucknow', 'RideShield AI'] },
      { name: 'Tailwind CSS', icon: 'tailwindcss', usedIn: ['Ascora', 'Terralyt Lucknow'] },
      { name: 'React Native', icon: 'expo', usedIn: ['Ascora'] },
    ],
  },
  {
    id: 'backend',
    name: 'Backend and data',
    blurb: 'APIs, databases and pipelines behind the products.',
    skills: [
      { name: 'FastAPI', icon: 'fastapi', usedIn: ['Ascora', 'LawyerUP', 'Lafda Central'] },
      { name: 'Flask', icon: 'flask', usedIn: ['Brainrot Tester'] },
      { name: 'Node.js', icon: 'nodedotjs', usedIn: ['Terralyt Lucknow'] },
      { name: 'PostgreSQL', icon: 'postgresql', usedIn: ['Ascora', 'LawyerUP'] },
      { name: 'Supabase', icon: 'supabase', usedIn: ['Ascora'] },
      { name: 'MySQL', icon: 'mysql', usedIn: ['DBMS lab'] },
      { name: 'Redis + Celery', icon: 'redis', usedIn: ['LawyerUP'] },
      { name: 'Pandas + NumPy', icon: 'pandas', usedIn: ['Ascora'] },
    ],
  },
  {
    id: 'ship',
    name: 'Ship and tools',
    blurb: 'How the work gets tested, deployed and kept running.',
    skills: [
      { name: 'Microsoft Azure', icon: 'azure', usedIn: ['Ascora: App Service, Blob Storage, Azure OpenAI', 'LawyerUP: VM + PostgreSQL Flexible Server plan'] },
      { name: 'Docker', icon: 'docker', usedIn: ['Terralyt Lucknow', 'LawyerUP'] },
      { name: 'GitHub Actions', icon: 'githubactions', usedIn: ['Ascora', 'Lafda Central'] },
      { name: 'Vercel', icon: 'vercel', usedIn: ['Ascora', 'RideShield AI', 'Lafda Central'] },
      { name: 'Git', icon: 'git', usedIn: ['Every project'] },
      { name: 'pytest', icon: 'pytest', usedIn: ['Ascora', 'Lafda Central'] },
      { name: 'C++ / Java / C', icon: 'cplusplus', usedIn: ['Coursework'] },
      { name: 'Claude Code + Gemini', icon: 'claude', usedIn: ['Every project'] },
    ],
  },
]
