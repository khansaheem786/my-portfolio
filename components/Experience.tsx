"use client";

import { motion } from "framer-motion";
import { Check, Calendar } from "lucide-react";
import { EXPERIENCES } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="py-20 border-b border-neutral-200 dark:border-[#21262d] bg-neutral-50/50 dark:bg-[#0b0e13]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14">
          <div className="flex items-center gap-2 font-mono text-xs text-amber-700 dark:text-amber-500 font-semibold uppercase tracking-widest mb-2">
            <span>[ 04 // EXPERIENCE &amp; INTERNSHIPS ]</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif text-neutral-900 dark:text-neutral-100 font-normal">
            Software Development Internships
          </h2>
          <p className="mt-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 font-sans max-w-3xl">
            Hands-on internships focusing on full-stack web applications, database integration, and backend development.
          </p>
        </div>

        {/* Experience Ledger */}
        <div className="max-w-4xl space-y-6">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="classic-card p-6 sm:p-8 rounded-md"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 mb-4 border-b border-neutral-200 dark:border-[#262c36]">
                <div>
                  <div className="flex items-center gap-2.5">
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-neutral-900 dark:text-neutral-50">
                      {exp.company}
                    </h3>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded border border-neutral-300 dark:border-[#30363d] text-neutral-600 dark:text-neutral-400 uppercase">
                      {exp.type}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-amber-700 dark:text-amber-500 font-medium mt-1">
                    {exp.role}
                  </p>
                </div>

                {exp.period && (
                  <div className="inline-flex items-center gap-1.5 font-mono text-xs text-neutral-500 dark:text-neutral-400">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{exp.period}</span>
                  </div>
                )}
              </div>

              {/* Responsibilities */}
              <div className="space-y-2 mb-6">
                {exp.highlights.map((point, pIdx) => (
                  <div key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 font-sans">
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              {/* Technologies */}
              {exp.technologies && exp.technologies.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 pt-4 border-t border-neutral-200 dark:border-[#262c36]">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 mr-2">
                    Technologies:
                  </span>
                  {exp.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded text-[11px] font-mono border border-neutral-200 dark:border-[#262c36] bg-neutral-100/50 dark:bg-[#12161f] text-neutral-800 dark:text-neutral-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
