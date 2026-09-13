"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check, Cpu, ShieldCheck } from "lucide-react";
import { GithubIcon } from "./Icons";
import { PROJECTS } from "@/lib/data";

export function Projects() {
  const safeServeProject = PROJECTS.find((p) => p.id === "safeserve")!;
  const agentGuardProject = PROJECTS.find((p) => p.id === "agentguard-ai")!;

  return (
    <section id="projects" className="py-24 border-b border-neutral-200 dark:border-[#21262d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-2 font-mono text-xs text-amber-700 dark:text-amber-500 font-semibold uppercase tracking-widest mb-2">
            <span>[ 03 // FEATURED PROJECTS ]</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif text-neutral-900 dark:text-neutral-100 font-normal">
            Engineered Systems &amp; Software
          </h2>
          <p className="mt-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 font-sans max-w-3xl">
            Selected software engineering and artificial intelligence projects built with full-stack architectures and machine learning systems.
          </p>
        </div>

        {/* Project 1: SafeServe (PRIMARY FEATURED PROJECT - Large Flagship Architectural Card) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-14 classic-card rounded-md overflow-hidden border-2 border-neutral-300 dark:border-[#30363d]"
        >
          {/* Card Top Banner */}
          <div className="px-6 py-2.5 bg-neutral-100 dark:bg-[#12161f] border-b border-neutral-300 dark:border-[#30363d] flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
            <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold uppercase tracking-wider">
              <span>PRJ-01 // PRIMARY FEATURED WORK</span>
            </div>
            <div className="text-neutral-500 dark:text-neutral-400">
              ARCHITECTURE: FULL-STACK / COMPUTER VISION
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            {/* Visual Showcase */}
            <div className="lg:col-span-7 relative min-h-[320px] lg:min-h-[460px] bg-neutral-950 overflow-hidden border-b lg:border-b-0 lg:border-r border-neutral-200 dark:border-[#30363d]">
              <Image
                src={safeServeProject.image}
                alt="SafeServe - AI Food Safety Monitoring System Interface"
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover object-center"
                priority
              />
            </div>

            {/* Details */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-white dark:bg-[#161b22]">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-amber-700 dark:text-amber-500 font-medium mb-1">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>Computer Vision &amp; FastAPI Backend</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl text-neutral-900 dark:text-neutral-50 mb-3 font-semibold">
                  {safeServeProject.title}
                </h3>

                <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed font-sans mb-6">
                  {safeServeProject.description}
                </p>

                {/* Highlights */}
                <div className="space-y-2 mb-6">
                  {safeServeProject.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-neutral-600 dark:text-neutral-400 font-sans">
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack */}
                <div className="mb-6">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 block mb-2">
                    Technologies:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {safeServeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-xs font-mono border border-neutral-200 dark:border-[#262c36] bg-neutral-50 dark:bg-[#12161f] text-neutral-800 dark:text-neutral-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-neutral-200 dark:border-[#262c36]">
                <a
                  href={safeServeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="safeserve-github-link"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded border border-neutral-900 dark:border-neutral-100 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 font-mono text-xs uppercase tracking-wider font-semibold hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors w-full sm:w-auto"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>View Repository</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Project 2: AgentGuard AI (Other Featured Project) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="classic-card rounded-md overflow-hidden"
        >
          {/* Card Top Banner */}
          <div className="px-6 py-2.5 bg-neutral-100 dark:bg-[#12161f] border-b border-neutral-200 dark:border-[#262c36] flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
            <div className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300 font-bold uppercase tracking-wider">
              <span>PRJ-02 // AI EVALUATION &amp; SECURITY</span>
            </div>
            <div className="text-neutral-500 dark:text-neutral-400">
              FOCUS: GUARDRAILS / BEHAVIORAL TESTING
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            {/* Visual */}
            <div className="lg:col-span-6 relative min-h-[300px] lg:min-h-[400px] bg-neutral-950 overflow-hidden border-b lg:border-b-0 lg:border-r border-neutral-200 dark:border-[#262c36]">
              <Image
                src={agentGuardProject.image}
                alt="AgentGuard AI - AI Agent Security Dashboard"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>

            {/* Details */}
            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between bg-white dark:bg-[#161b22]">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-amber-700 dark:text-amber-500 font-medium mb-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>LLM Guardrails &amp; Security Evaluation</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl text-neutral-900 dark:text-neutral-50 mb-3 font-semibold">
                  {agentGuardProject.title}
                </h3>

                <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed font-sans mb-6">
                  {agentGuardProject.description}
                </p>

                {/* Highlights */}
                <div className="space-y-2 mb-6">
                  {agentGuardProject.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-neutral-600 dark:text-neutral-400 font-sans">
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack */}
                <div className="mb-6">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 block mb-2">
                    Technologies:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {agentGuardProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-xs font-mono border border-neutral-200 dark:border-[#262c36] bg-neutral-50 dark:bg-[#12161f] text-neutral-800 dark:text-neutral-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-neutral-200 dark:border-[#262c36]">
                <a
                  href={agentGuardProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="agentguard-github-link"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded border border-neutral-900 dark:border-neutral-100 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 font-mono text-xs uppercase tracking-wider font-semibold hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors w-full sm:w-auto"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>View Repository</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
