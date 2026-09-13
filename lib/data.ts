export interface Project {
  id: string;
  title: string;
  badge: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  image: string;
  featured: boolean;
  highlights: string[];
}

export interface SkillCategory {
  title: string;
  description: string;
  iconName: string;
  skills: { name: string; level?: string }[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period?: string;
  type: "Internship";
  location?: string;
  highlights: string[];
  technologies?: string[];
}

export interface JobSimulationItem {
  id: string;
  company: string;
  program: string;
  platform: string;
  description: string;
  competencies: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  category: "Software Development" | "AI & Data Analytics" | "Professional Development";
}

export interface EducationItem {
  degree: string;
  institution: string;
  university: string;
  duration: string;
  status: string;
  cgpa: string;
  location: string;
}

export interface EducationEntry {
  id: string;
  qualification: string;
  institution: string;
  board: string;
  stream?: string;
  scoreLabel: string;
  scoreValue: string;
  level: "Undergraduate" | "HSC" | "SSC";
  duration?: string;
  status?: string;
  highlights?: string[];
}

export const PERSONAL_INFO = {
  name: "KHAN SAHEEM",
  role: "Full Stack Developer | AI/ML Enthusiast",
  summary:
    "Software engineering student passionate about full-stack engineering, AI/ML systems, and backend development. Focused on architecting scalable web applications, integrating intelligent machine learning models, and building practical software that solves real-world challenges.",
  location: "Mumbai, Maharashtra, India",
  email: "ksaheem7055@gmail.com",
  phone: "+91 9967026305",
  github: "https://github.com/khansaheem786",
  linkedin: "https://www.linkedin.com/in/khan-saheem-50535a28b/",
  linkedinLabel: "LinkedIn Profile",
  resumePath: "/resume/Khan-Saheem-Resume.pdf",
};

// STRICT RULE: ONLY SafeServe and AgentGuard AI are allowed.
// No other projects exist here.
export const PROJECTS: Project[] = [
  {
    id: "safeserve",
    title: "SafeServe",
    badge: "PRIMARY FEATURED PROJECT",
    description:
      "AI-powered food safety monitoring system using computer vision and machine learning with a full-stack architecture for food safety monitoring, detections, inspections, alerts, and reporting.",
    technologies: [
      "Python",
      "Computer Vision",
      "YOLO",
      "FastAPI",
      "MongoDB",
      "Next.js",
      "TypeScript",
    ],
    githubUrl: "https://github.com/khansaheem786/Safeserve_ai",
    image: "/images/safeserve.jpg",
    featured: true,
    highlights: [
      "Real-time food inspection & hygiene monitoring using YOLO computer vision",
      "Asynchronous FastAPI backend providing low-latency inference streaming",
      "Full-stack telemetry dashboard built with Next.js & TypeScript",
      "Automated inspection reports, incident logging, and MongoDB storage",
    ],
  },
  {
    id: "agentguard-ai",
    title: "AgentGuard AI",
    badge: "FEATURED AI SECURITY PROJECT",
    description:
      "AI agent security and evaluation project focused on evaluating AI agents, guardrails, security, and reliable agent behavior.",
    technologies: [
      "Python",
      "FastAPI",
      "Next.js",
      "TypeScript",
      "LLMs",
      "AI Agents",
    ],
    githubUrl: "https://github.com/khansaheem786/AgentGuard_AI",
    image: "/images/agentguard.jpg",
    featured: true,
    highlights: [
      "Automated security evaluation framework for autonomous AI agents",
      "Prompt injection and jailbreak defense evaluation pipelines",
      "Multi-dimensional reliability and behavioral guardrails testing",
      "Interactive evaluation dashboard with Next.js & FastAPI backend",
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend Development",
    description: "Modern, responsive, accessible web interfaces and design systems",
    iconName: "Layout",
    skills: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "React" },
      { name: "Next.js" },
    ],
  },
  {
    title: "Backend Engineering",
    description: "Robust server architectures, asynchronous APIs, and microservices",
    iconName: "Server",
    skills: [
      { name: "Node.js" },
      { name: "Express" },
      { name: "Python" },
      { name: "FastAPI" },
      { name: "Flask" },
      { name: "REST APIs" },
    ],
  },
  {
    title: "Database Systems",
    description: "Document storage, relational database schemas, and data pipelines",
    iconName: "Database",
    skills: [
      { name: "MongoDB" },
      { name: "MySQL" },
      { name: "SQLite" },
    ],
  },
  {
    title: "AI & Machine Learning",
    description: "Computer vision, deep learning models, LLM agents, and generative AI",
    iconName: "BrainCircuit",
    skills: [
      { name: "Python" },
      { name: "Machine Learning" },
      { name: "Computer Vision" },
      { name: "OpenCV" },
      { name: "YOLO" },
      { name: "TensorFlow" },
      { name: "LLMs" },
      { name: "AI Agents" },
      { name: "Gemini API" },
    ],
  },
  {
    title: "Developer Tools & Workflow",
    description: "Version control, collaborative workflows, and modern toolchains",
    iconName: "Wrench",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "VS Code" },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "codesoft",
    company: "CodeSoft",
    role: "Full Stack Developer Intern",
    period: "May 2024 – July 2024",
    type: "Internship",
    highlights: [
      "Developed responsive web applications utilizing HTML, CSS, JavaScript, and Node.js.",
      "Assisted in backend development, API integration, and relational database schema design with MySQL.",
      "Collaborated on debugging, endpoint testing, and iterative feature enhancements.",
    ],
    technologies: ["JavaScript", "HTML5", "CSS3", "Node.js", "MySQL", "REST APIs"],
  },
  {
    id: "codealpha",
    company: "CodeAlpha",
    role: "Full Stack Development Intern",
    period: "Internship",
    type: "Internship",
    highlights: [
      "Contributed to full-stack web development projects, UI components, and client-server workflows.",
      "Engineered clean, modular code following standard software development methodologies.",
    ],
    technologies: ["JavaScript", "React", "Node.js", "REST APIs"],
  },
];

export const JOB_SIMULATIONS: JobSimulationItem[] = [
  {
    id: "deloitte",
    company: "Deloitte Australia",
    program: "Data Analytics Job Simulation",
    platform: "Forage Virtual Experience Program",
    description:
      "Completed a practical simulation of data analytics consulting workflows, focusing on exploring client business problems, statistical data analysis, and deriving actionable business intelligence.",
    competencies: [
      "Data Analytics & Exploration",
      "Business Intelligence",
      "Data Visualization",
      "Executive Communication",
    ],
  },
  {
    id: "cba",
    company: "Commonwealth Bank",
    program: "Software Engineering Job Simulation",
    platform: "Forage Virtual Experience Program",
    description:
      "Engaged in simulated software engineering challenges reflecting banking technology standards, analyzing architectural requirements, security practices, and reliable application design.",
    competencies: [
      "Software Architecture",
      "Code Quality & Review",
      "API Design Principles",
      "Security Best Practices",
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "cert-udemy-html-css",
    name: "HTML5 & CSS3 Complete Course",
    issuer: "Udemy",
    category: "Software Development",
  },
  {
    id: "cert-linkedin-html",
    name: "HTML for Programmers",
    issuer: "LinkedIn Learning",
    category: "Software Development",
  },
  {
    id: "cert-codealpha",
    name: "Full Stack Development Internship Certificate",
    issuer: "CodeAlpha",
    category: "Software Development",
  },
  {
    id: "cert-hplife-ds",
    name: "Data Science & Analytics",
    issuer: "HP LIFE",
    category: "AI & Data Analytics",
  },
  {
    id: "cert-hplife-leadership",
    name: "Effective Leadership",
    issuer: "HP LIFE",
    category: "Professional Development",
  },
  {
    id: "cert-hplife-networking",
    name: "Professional Networking for Career Growth",
    issuer: "HP LIFE",
    category: "Professional Development",
  },
  {
    id: "cert-icat",
    name: "Internship Common Aptitude Test (iCAT)",
    issuer: "iCAT",
    category: "Professional Development",
  },
];

export const EDUCATION: EducationItem = {
  degree: "Bachelor of Engineering (Computer Engineering)",
  institution: "Anjuman-I-Islam's Kalsekar Technical Campus (AIKTC)",
  university: "Mumbai University",
  duration: "2023 – 2027",
  status: "Final Year (Semester VII)",
  cgpa: "6.39 / 10",
  location: "Navi Mumbai / Mumbai, India",
};

export const EDUCATION_LIST: EducationEntry[] = [
  {
    id: "be-degree",
    qualification: "Bachelor of Engineering (Computer Engineering)",
    institution: "Anjuman-I-Islam's Kalsekar Technical Campus (AIKTC)",
    board: "Mumbai University",
    scoreLabel: "CGPA",
    scoreValue: "6.39 / 10",
    level: "Undergraduate",
    duration: "2023 – 2027",
    status: "Final Year (Semester VII)",
    highlights: [
      "Core coursework: Data Structures, Algorithms, Operating Systems, Database Management Systems, Computer Networks, and Machine Learning.",
      "Focus on applied computer vision, modern web engineering frameworks, and backend architectural design.",
    ],
  },
  {
    id: "hsc",
    qualification: "Higher Secondary Certificate (HSC)",
    institution: "Ramniranjan Jhunjhunwala College of Commerce, Arts and Science",
    board: "Maharashtra State Board",
    stream: "Science",
    scoreLabel: "Percentage",
    scoreValue: "60%",
    level: "HSC",
  },
  {
    id: "ssc",
    qualification: "Secondary School Certificate (SSC)",
    institution: "Karthika High School & Jr. College",
    board: "Maharashtra State Board",
    scoreLabel: "Percentage",
    scoreValue: "81.60%",
    level: "SSC",
  },
];
