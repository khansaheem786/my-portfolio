"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Layers, Server, Cpu, Compass, Check } from "lucide-react";

export function About() {
  const pillars = [
    {
      icon: Layers,
      title: "Full Stack Development",
      description:
        "Building responsive, accessible web applications and reliable client-server workflows with React, Next.js, and TypeScript.",
    },
    {
      icon: Server,
      title: "Backend Engineering",
      description:
        "Designing clean RESTful architectures, asynchronous microservices with Python and Node.js, and structured relational and document databases.",
    },
    {
      icon: Cpu,
      title: "AI & Machine Learning",
      description:
        "Deploying computer vision models (YOLO), LLM agents, and AI guardrail pipelines into practical production architectures.",
    },
    {
      icon: Compass,
      title: "Practical Problem Solving",
      description:
        "Committed to solid computer science fundamentals, clean code patterns, and iterative learning through hands-on project engineering.",
    },
  ];

  return (
    <section id="about" className="py-20 border-b border-neutral-200 dark:border-[#21262d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14">
          <div className="flex items-center gap-2 font-mono text-xs text-amber-700 dark:text-amber-500 font-semibold uppercase tracking-widest mb-2">
            <span>[ 01 // ABOUT ]</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif text-neutral-900 dark:text-neutral-100 font-normal">
            Engineering Practical Software with Modern Stacks
          </h2>
          <p className="mt-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 font-sans max-w-3xl">
            Software engineering student focused on building robust full-stack architectures and exploring practical artificial intelligence applications.
          </p>
        </div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Narrative Column with Photo */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 classic-card p-6 sm:p-8 rounded-md"
          >
            {/* Profile Photo Header */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 pb-6 mb-6 border-b border-neutral-200 dark:border-[#262c36]">
              <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-md overflow-hidden border-2 border-neutral-300 dark:border-[#30363d] flex-shrink-0 shadow-sm bg-neutral-100 dark:bg-[#12161f]">
                <Image
                  src="/images/khan-saheem.jpg"
                  alt="Khan Saheem - Full Stack Developer & AI/ML Enthusiast"
                  fill
                  sizes="(max-width: 640px) 112px, 128px"
                  className="object-cover object-top"
                  priority
                />
              </div>
              <div className="text-center sm:text-left">
                <span className="font-mono text-[10px] text-amber-700 dark:text-amber-500 uppercase tracking-widest font-semibold block mb-1">
                  Engineer Profile
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-neutral-900 dark:text-neutral-50 font-semibold leading-tight">
                  Khan Saheem
                </h3>
                <p className="font-mono text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                  Full Stack Developer &amp; AI/ML Enthusiast
                </p>
                <div className="inline-flex items-center gap-1.5 mt-2 font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>Mumbai, India</span>
                </div>
              </div>
            </div>

            <h4 className="font-serif text-lg text-neutral-900 dark:text-neutral-100 mb-3 font-semibold">
              Background &amp; Philosophy
            </h4>

            <div className="space-y-4 text-neutral-700 dark:text-neutral-300 text-sm leading-relaxed font-sans">
              <p>
                I am a final-year Computer Engineering student with a focus on <strong className="text-neutral-950 dark:text-white font-medium">Full Stack Development</strong>, <strong className="text-neutral-950 dark:text-white font-medium">Backend Engineering</strong>, and <strong className="text-neutral-950 dark:text-white font-medium">AI/ML</strong>.
              </p>
              <p>
                My approach to software engineering centers on understanding how systems operate end-to-end—from intuitive user interfaces to asynchronous backend endpoints, database schema design, and intelligent machine learning inference pipelines.
              </p>
              <p>
                I prioritize continuous growth through building practical applications, rigorous code testing, and engineering reliable systems like <span className="text-amber-700 dark:text-amber-400 font-medium">SafeServe</span> and <span className="text-amber-700 dark:text-amber-400 font-medium">AgentGuard AI</span>.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-neutral-200 dark:border-[#262c36] space-y-2 font-mono text-xs text-neutral-600 dark:text-neutral-400">
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                <span>Type-safe, modular, and maintainable code</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                <span>Hands-on full-stack web and REST API development</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                <span>Applied computer vision &amp; AI guardrail testing</span>
              </div>
            </div>
          </motion.div>

          {/* Pillars Column */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="classic-card p-6 rounded-md"
                >
                  <div className="w-8 h-8 rounded border border-neutral-200 dark:border-[#30363d] bg-neutral-100/70 dark:bg-[#12161f] text-neutral-800 dark:text-neutral-200 flex items-center justify-center mb-3">
                    <Icon className="w-4 h-4 text-amber-600 dark:text-amber-500" />
                  </div>
                  <h4 className="font-serif text-base font-semibold text-neutral-900 dark:text-neutral-100 mb-1.5">
                    {pillar.title}
                  </h4>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed font-sans">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
