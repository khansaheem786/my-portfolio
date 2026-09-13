"use client";

import { motion } from "framer-motion";
import { FileText, Download, Check } from "lucide-react";
import { PERSONAL_INFO } from "@/lib/data";

export function ResumeSection() {
  return (
    <section id="resume-section" className="py-16 border-b border-neutral-200 dark:border-[#21262d] bg-neutral-50/50 dark:bg-[#0b0e13]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4 }}
          className="classic-card p-6 sm:p-10 rounded-md border-2 border-neutral-300 dark:border-[#30363d]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2 font-mono text-xs text-amber-700 dark:text-amber-500 font-semibold uppercase tracking-widest mb-2">
                <FileText className="w-3.5 h-3.5" />
                <span>[ 08 // CURRICULUM VITAE ]</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-serif text-neutral-900 dark:text-neutral-50 font-semibold mb-2">
                Looking for a Full Stack / AI Engineer?
              </h2>

              <p className="text-neutral-700 dark:text-neutral-300 text-sm font-sans leading-relaxed mb-6">
                Download my verified resume covering software development toolchains, flagship engineering projects, full-stack internships, and academic credentials.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-neutral-600 dark:text-neutral-400">
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                  <span>Verified Education &amp; Internships</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                  <span>SafeServe &amp; AgentGuard AI Highlights</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center lg:items-end justify-center">
              <a
                id="resume-cta-download-btn"
                href={PERSONAL_INFO.resumePath}
                download="Khan-Saheem-Resume.pdf"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded border border-neutral-900 dark:border-neutral-100 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 font-mono text-xs uppercase tracking-wider font-semibold hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors w-full sm:w-auto text-center"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume (PDF)</span>
              </a>
              <span className="text-[11px] font-mono text-neutral-500 mt-2">
                Target: {PERSONAL_INFO.resumePath}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
