# KHAN SAHEEM — Full-Stack Developer & AI/ML Portfolio

<div align="center">

[![Next.js](https://img.shields.io/badge/Next.js-16.3.5-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.0.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Deployment](https://img.shields.io/badge/Deployment-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://my-portfolio-mbnt.vercel.app/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

<br />

**A production-grade, full-stack personal developer portfolio showcasing software engineering, AI/ML systems, and verified credentials.**

### 🌐 **Live Website**: [https://my-portfolio-mbnt.vercel.app/](https://my-portfolio-mbnt.vercel.app/)

[Explore Live Demo](https://my-portfolio-mbnt.vercel.app/) • [View Projects](#-featured-projects) • [Contact Me](mailto:ksaheem7055@gmail.com) • [LinkedIn](https://www.linkedin.com/in/khan-saheem-50535a28b/)

</div>

---

## 🌐 Live Deployment

- **Live URL**: [https://my-portfolio-mbnt.vercel.app/](https://my-portfolio-mbnt.vercel.app/)
- **Hosting Platform**: [Vercel](https://vercel.com/)
- **Deployment Status**: Production Ready

---

## 🏛️ Design Philosophy & Aesthetics

This portfolio is engineered with a **Classic, Editorial Software Engineering Aesthetic**:
- **Typography**: Refined editorial serif (`Newsreader`) paired with high-legibility interface sans (`Inter`) and technical monospace (`JetBrains Mono`).
- **Architectural Layout**: Hairline borders, structured metadata headers (`[ 01 // ABOUT ]`, `[ 02 // TECHNICAL SKILLS ]`), clean typographic hierarchies, and subtle micro-interactions powered by Framer Motion.
- **Dual-Theme Support**: Dark mode (deep obsidian with warm muted parchment borders) and Light mode (crisp warm paper with high-contrast slate text) with persistent state across sessions.
- **Responsive Engineering**: Seamless layout adaptation from 375px mobile screens up to ultrawide desktop displays.

---

## 🚀 Flagship Projects

### 1. [SafeServe](https://github.com/khansaheem786/Safeserve_ai) — AI Food Safety Monitoring System
> **Primary Featured Project** | Computer Vision & Full-Stack Application

SafeServe is an automated, AI-driven inspection platform that continuously monitors food safety protocols in commercial kitchens and food service facilities. Using computer vision models (YOLO), SafeServe detects compliance violations (such as hairnet, gloves, and hygienic handling), triggers instant alerts, and generates comprehensive audit reports for quality managers.

- **Key Highlights**: Real-time object detection, hygiene violation alerts, analytical dashboard, inspection logs.
- **Tech Stack**: Python, Computer Vision, YOLO, FastAPI, Next.js, TypeScript, Tailwind CSS, MongoDB
- **GitHub Repository**: [https://github.com/khansaheem786/Safeserve_ai](https://github.com/khansaheem786/Safeserve_ai)

---

### 2. [AgentGuard AI](https://github.com/khansaheem786/AgentGuard_AI) — Autonomous AI Security & Guardrails
> **Featured AI Project** | Security Evaluation & LLM Guardrails

AgentGuard AI is an AI safety, evaluation, and red-teaming framework designed to assess and enforce safety constraints on autonomous AI agents. It intercepts prompt injection attacks, detects hallucination drifts, monitors unauthorized tool invocations, and guarantees deterministic and reliable behavior for production LLM pipelines.

- **Key Highlights**: Adversarial prompt mitigation, agent behavioral auditing, real-time safety telemetry, policy enforcement.
- **Tech Stack**: Python, FastAPI, Next.js, TypeScript, Large Language Models (LLMs), AI Agent Frameworks
- **GitHub Repository**: [https://github.com/khansaheem786/AgentGuard_AI](https://github.com/khansaheem786/AgentGuard_AI)

---

## 💼 Experience & Virtual Job Simulations

### Software Engineering Internships
- **Full Stack Web Developer Intern** — *CodeSoft*
  - Engineered responsive, database-driven web applications using modern JavaScript frameworks and RESTful APIs.
  - Implemented component-driven UI architectures and streamlined state management workflows.
- **Web Development Intern** — *CodeAlpha*
  - Developed full-stack web features, optimized frontend performance, and designed mobile-responsive interfaces.
  - Collaborated on version control workflows and backend API integrations.

### Industry Virtual Job Simulations
- **Technology Job Simulation** — *Deloitte Australia (via Forage)*
  - Completed technical simulation modules covering cybersecurity assessment, business continuity, and system architecture.
- **Software Engineering Job Simulation** — *Commonwealth Bank (via Forage)*
  - Completed software engineering simulation focusing on cryptography, microservice resilience, and software security fundamentals.

> *Note: Virtual job simulations reflect self-paced experiential work designed by industry partners on the Forage platform and are distinct from formal employment.*

---

## 🎓 Education

| Institution | Degree / Certificate | Stream / Board | Performance |
| :--- | :--- | :--- | :--- |
| **Anjuman-I-Islam's Kalsekar Technical Campus (AIKTC)** | Bachelor of Engineering (Computer Engineering) | Mumbai University (2023 – 2027) | **CGPA: 6.39 / 10** |
| **Ramniranjan Jhunjhunwala College of Commerce, Arts & Science** | Higher Secondary Certificate (HSC) | Science Stream (Maharashtra State Board) | **60.00%** |
| **Karthika High School & Junior College** | Secondary School Certificate (SSC) | Maharashtra State Board | **81.60%** |

---

## 🛠️ Technical Stack & Tools

```
Frontend:          Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion, Lucide
Backend & API:     Next.js Server Actions & Route Handlers, REST Architecture, Node.js
Database:          MongoDB Atlas, Mongoose / MongoDB Native Driver
Email & Alerts:    Nodemailer (SMTP over TLS), Custom HTML Email Templates
AI & ML:           Python, PyTorch, YOLO, OpenCV, FastAPI, LLM Prompt Engineering, RAG
DevOps & Tooling:  Git, GitHub, Turbopack, ESLint, Postman, Vercel
```

---

## 📬 Full-Stack Contact Architecture

The portfolio includes an automated, production-ready contact system:
1. **Client Layer (`components/Contact.tsx`)**: Reactive form with client-side regex validation, live loading spinner, error banners, and success feedback.
2. **API Endpoint (`app/api/contact/route.ts`)**:
   - Parses, sanitizes, and validates user inputs (`name`, `email`, `subject`, `message`).
   - Stores the validated message into MongoDB collection `contact_messages` using a cached `MongoClient`.
   - Dispatches a formatted HTML notification email via `nodemailer` directly to `ksaheem7055@gmail.com`.
   - Sets the sender's email in the `Reply-To` header, enabling one-click responses.
3. **Graceful Fallbacks**: If environment credentials (`MONGODB_URI` or `SMTP_PASS`) are omitted during local preview, the API safely records submissions with graceful fallbacks without crashing.

---

## 📂 Project Structure

```
My_Portfolio/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts          # REST endpoint for contact form (POST)
│   ├── layout.tsx                # Fonts, SEO metadata, ThemeProvider wrapper
│   ├── page.tsx                  # One-page portfolio layout assembly
│   └── globals.css               # Classic theme tokens, font utilities, styles
├── components/
│   ├── Navbar.tsx                # Sticky header with numbered navigation and theme toggle
│   ├── Hero.tsx                  # Monospace candidate manifest, bio, and CTAs
│   ├── About.tsx                 # Profile portrait, technical focus, and engineering pillars
│   ├── Skills.tsx                # Categorized skill badges
│   ├── Projects.tsx              # SafeServe & AgentGuard AI showcase
│   ├── Experience.tsx            # Software engineering internships
│   ├── JobSimulations.tsx        # Deloitte & CommBank simulations
│   ├── Certifications.tsx        # Categorized industry credentials
│   ├── Education.tsx             # BE Degree, HSC (Science), and SSC cards
│   ├── ResumeSection.tsx         # Downloadable resume CTA section
│   ├── Contact.tsx               # Full-stack contact form
│   ├── Footer.tsx                # Colophon, dynamic year, and profile links
│   ├── Icons.tsx                 # Custom SVG icons for GitHub and LinkedIn
│   ├── ThemeProvider.tsx         # Dark / Light theme context provider
│   └── ThemeToggle.tsx           # Accessible switch for theme selection
├── lib/
│   ├── data.ts                   # Centralized data definitions for skills & experiences
│   ├── mailer.ts                 # Nodemailer configuration and email templates
│   └── mongodb.ts                # Cached MongoDB connection client
├── models/
│   └── ContactMessage.ts         # TypeScript interface and schema for contact messages
├── public/
│   ├── images/                   # Optimized assets (khan-saheem.jpg, safeserve.jpg, agentguard.jpg)
│   └── resume/                   # Khan-Saheem-Resume.pdf
├── docs/
│   └── DATABASE_AND_EMAIL_SETUP.md # Detailed MongoDB Atlas and Gmail setup guide
├── .env.example                  # Environment variable reference
├── package.json                  # Dependencies & scripts
└── tsconfig.json                 # TypeScript compiler configuration
```

---

## ⚡ Getting Started Locally

### 1. Prerequisites
- **Node.js**: v18.17.0+ or v20+ (tested on Node v20/v22)
- **npm** or **pnpm** / **yarn**

### 2. Clone the Repository
```bash
git clone https://github.com/khansaheem786/my-portfolio.git
cd my-portfolio
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Setup Environment Variables
Create a local `.env.local` file from the provided `.env.example`:
```bash
cp .env.example .env.local
```

Populate the required credentials:
```env
# MongoDB Connection String (MongoDB Atlas or Local)
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.example.mongodb.net/portfolio?retryWrites=true&w=majority

# Nodemailer / Gmail SMTP Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=ksaheem7055@gmail.com
SMTP_PASS=your_16_character_app_password
CONTACT_RECEIVER_EMAIL=ksaheem7055@gmail.com
```

*(See [docs/DATABASE_AND_EMAIL_SETUP.md](docs/DATABASE_AND_EMAIL_SETUP.md) for step-by-step instructions on generating a free MongoDB Atlas cluster and a Gmail App Password).*

### 5. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6. Production Build
```bash
npm run build
npm start
```

---

## 👤 About the Author

**KHAN SAHEEM**  
*Full-Stack Web Developer & AI/ML Enthusiast*  
Mumbai, Maharashtra, India  

- **Live Portfolio**: [https://my-portfolio-mbnt.vercel.app/](https://my-portfolio-mbnt.vercel.app/)
- **Email**: [ksaheem7055@gmail.com](mailto:ksaheem7055@gmail.com)
- **LinkedIn**: [linkedin.com/in/khan-saheem-50535a28b/](https://www.linkedin.com/in/khan-saheem-50535a28b/)
- **GitHub**: [github.com/khansaheem786](https://github.com/khansaheem786)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
