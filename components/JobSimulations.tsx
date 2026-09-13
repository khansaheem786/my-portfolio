"use client";

import { motion } from "framer-motion";
import { Building2, Check, AlertCircle } from "lucide-react";
import { JOB_SIMULATIONS } from "@/lib/data";

export function JobSimulations() {
  return (
    <section id="job-simulations" className="py-20 border-b border-neutral-200 dark:border-[#21262d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14">
          <div className="flex items-center gap-2 font-mono text-xs text-amber-700 dark:text-amber-500 font-semibold uppercase tracking-widest mb-2">
            <span>[ 05 // JOB SIMULATIONS ]</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif text-neutral-900 dark:text-neutral-100 font-normal">
            Virtual Experience Programs
          </h2>
          <p className="mt-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 font-sans max-w-3xl">
            Practical simulation programs solving real-world challenges designed by industry organizations.
          </p>

          {/* Explicit Classic Disclaimer */}
          <div className="mt-4 p-3 rounded border border-neutral-300 dark:border-[#30363d] bg-neutral-100/60 dark:bg-[#161b22] text-xs font-mono text-neutral-600 dark:text-neutral-400 max-w-2xl flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-500 flex-shrink-0 mt-0.5" />
            <span>
              <strong>Notice:</strong> These are virtual job simulation programs completed via Forage to analyze enterprise workflows, not actual employment or corporate contracts.
            </span>
          </div>
        </div>

        {/* Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl">
          {JOB_SIMULATIONS.map((sim, idx) => (
            <motion.div
              key={sim.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="classic-card p-6 sm:p-8 rounded-md flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 pb-3 mb-4 border-b border-neutral-200 dark:border-[#262c36]">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded border border-neutral-200 dark:border-[#30363d] bg-neutral-100/70 dark:bg-[#12161f] text-neutral-800 dark:text-neutral-200 flex items-center justify-center">
                      <Building2 className="w-4 h-4 text-amber-600 dark:text-amber-500" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg sm:text-xl font-semibold text-neutral-900 dark:text-neutral-50">
                        {sim.company}
                      </h3>
                      <p className="font-mono text-xs text-amber-700 dark:text-amber-500">
                        {sim.program}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded border border-neutral-300 dark:border-[#30363d] text-neutral-500 dark:text-neutral-400 uppercase">
                    Simulation
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed font-sans mb-6">
                  {sim.description}
                </p>

                {/* Core Competencies */}
                <div className="space-y-2 mb-4">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 block">
                    Competencies:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {sim.competencies.map((comp, cIdx) => (
                      <div key={cIdx} className="flex items-center gap-1.5 text-xs text-neutral-600 dark:text-neutral-400 font-sans">
                        <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                        <span>{comp}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-200 dark:border-[#262c36] font-mono text-[11px] text-neutral-500 dark:text-neutral-400 flex items-center justify-between">
                <span>Platform: {sim.platform}</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold uppercase">Status: Completed</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
