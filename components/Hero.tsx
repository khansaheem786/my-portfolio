"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, Terminal, Sparkles, ExternalLink } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { PERSONAL_INFO } from "@/lib/data";

export function Hero() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const topOffset = 80;
      const elementPosition = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - topOffset,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 border-b border-neutral-200 dark:border-[#21262d]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Top Metadata Line */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 dark:border-[#262c36] pb-3 mb-10 text-[11px] font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>Available for Opportunities</span>
          </div>
          <div>Location: Mumbai, Maharashtra, India</div>
          <div className="hidden sm:block">Specialization: Full Stack &amp; AI/ML Systems</div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Text and CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            {/* Title / Intro */}
            <span className="font-mono text-xs uppercase tracking-widest text-amber-700 dark:text-amber-500 font-semibold mb-2">
              Portfolio of
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif tracking-tight text-neutral-900 dark:text-neutral-50 mb-3 font-normal">
              {PERSONAL_INFO.name}
            </h1>

            <h2 className="text-lg sm:text-xl font-mono text-neutral-600 dark:text-neutral-400 mb-6 font-medium">
              {PERSONAL_INFO.role}
            </h2>

            {/* Concise professional intro */}
            <p className="text-base text-neutral-700 dark:text-neutral-300 max-w-2xl mb-8 leading-relaxed font-sans">
              Passionate about engineering reliable full-stack web applications, scalable backend architectures, and practical AI/ML systems. Focused on software engineering fundamentals, type safety, asynchronous microservices, and building practical real-world applications with modern development toolchains.
            </p>

            {/* Classic CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8 w-full sm:w-auto">
              <button
                id="hero-view-projects-btn"
                onClick={() => scrollToSection("projects")}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3 rounded border border-neutral-900 dark:border-neutral-100 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 font-mono text-xs uppercase tracking-wider font-semibold hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-all cursor-pointer"
              >
                <span>View Projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                id="hero-contact-btn"
                onClick={() => scrollToSection("contact")}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3 rounded border border-neutral-300 dark:border-[#30363d] bg-transparent hover:bg-neutral-100 dark:hover:bg-[#161b22] text-neutral-900 dark:text-neutral-100 font-mono text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5 text-amber-600 dark:text-amber-500" />
                <span>Contact Me</span>
              </button>

              <a
                id="hero-download-resume-btn"
                href={PERSONAL_INFO.resumePath}
                download="Khan-Saheem-Resume.pdf"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded border border-neutral-300 dark:border-[#30363d] bg-neutral-100/70 dark:bg-[#161b22] text-neutral-800 dark:text-neutral-200 hover:border-amber-600 dark:hover:border-amber-500 font-mono text-xs uppercase tracking-wider font-medium transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 text-neutral-600 dark:text-neutral-400 font-mono text-xs">
              <span className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-500">
                Network:
              </span>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Khan Saheem's GitHub Profile"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-neutral-200 dark:border-[#262c36] hover:border-neutral-900 dark:hover:border-neutral-100 text-neutral-700 dark:text-neutral-300 transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Khan Saheem's LinkedIn Profile"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-neutral-200 dark:border-[#262c36] hover:border-neutral-900 dark:hover:border-neutral-100 text-neutral-700 dark:text-neutral-300 transition-colors"
                title="LinkedIn Profile"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Classic Engineering Spec Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="lg:col-span-5 w-full"
          >
            <div className="classic-card rounded-md overflow-hidden font-mono text-xs shadow-sm">
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-neutral-100 dark:bg-[#12161f] border-b border-neutral-200 dark:border-[#262c36]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-neutral-400 dark:bg-neutral-600 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-neutral-400 dark:bg-neutral-600 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-neutral-400 dark:bg-neutral-600 inline-block" />
                </div>
                <div className="text-[11px] text-neutral-500 dark:text-neutral-400 font-mono tracking-wider">
                  SPEC: PROFILE_MANIFEST.JSON
                </div>
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold uppercase">
                  VERIFIED
                </span>
              </div>

              {/* Body */}
              <div className="p-5 space-y-3.5 text-neutral-700 dark:text-neutral-300 bg-white dark:bg-[#161b22] leading-relaxed">
                <div>
                  <span className="text-neutral-400 dark:text-neutral-500">// Candidate Dossier</span>
                  <div className="text-amber-700 dark:text-amber-400 font-semibold mt-0.5">
                    &quot;engineer&quot;: &quot;Khan Saheem&quot;
                  </div>
                </div>

                <div className="space-y-1 pl-2 border-l border-neutral-200 dark:border-[#262c36]">
                  <div>
                    <span className="text-neutral-500">&quot;degree&quot;:</span> &quot;BE Computer Engineering (AIKTC, MU)&quot;
                  </div>
                  <div>
                    <span className="text-neutral-500">&quot;primary_project&quot;:</span> &quot;SafeServe (Food Safety CV)&quot;
                  </div>
                  <div>
                    <span className="text-neutral-500">&quot;security_project&quot;:</span> &quot;AgentGuard AI (Guardrails)&quot;
                  </div>
                  <div>
                    <span className="text-neutral-500">&quot;core_stack&quot;:</span> [&quot;Next.js&quot;, &quot;FastAPI&quot;, &quot;Python&quot;, &quot;MongoDB&quot;]
                  </div>
                </div>

                <div className="pt-3 border-t border-neutral-200 dark:border-[#262c36] flex items-center justify-between text-[11px] text-neutral-500 dark:text-neutral-400 font-mono">
                  <span>Architecture: Full-Stack / ML</span>
                  <span className="text-neutral-600 dark:text-neutral-300">Terminal: zsh 5.9</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
