"use client";

import { motion } from "framer-motion";
import { Award, Check } from "lucide-react";
import { CERTIFICATIONS } from "@/lib/data";

export function Certifications() {
  const categories = [
    "Software Development",
    "AI & Data Analytics",
    "Professional Development",
  ] as const;

  return (
    <section id="certifications" className="py-20 border-b border-neutral-200 dark:border-[#21262d] bg-neutral-50/50 dark:bg-[#0b0e13]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14">
          <div className="flex items-center gap-2 font-mono text-xs text-amber-700 dark:text-amber-500 font-semibold uppercase tracking-widest mb-2">
            <span>[ 06 // CERTIFICATIONS ]</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif text-neutral-900 dark:text-neutral-100 font-normal">
            Accredited Courses &amp; Credentials
          </h2>
          <p className="mt-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 font-sans max-w-3xl">
            Verified completions across software engineering, data science, and leadership development programs.
          </p>
        </div>

        {/* Categorized Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category, catIdx) => {
            const items = CERTIFICATIONS.filter((c) => c.category === category);
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: catIdx * 0.06 }}
                className="classic-card p-6 rounded-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 pb-3 mb-4 border-b border-neutral-200 dark:border-[#262c36]">
                    <div className="w-6 h-6 rounded border border-neutral-200 dark:border-[#30363d] bg-neutral-100/70 dark:bg-[#12161f] text-neutral-800 dark:text-neutral-200 flex items-center justify-center">
                      <Award className="w-3.5 h-3.5 text-amber-600 dark:text-amber-500" />
                    </div>
                    <h3 className="font-serif text-base font-semibold text-neutral-900 dark:text-neutral-100">
                      {category}
                    </h3>
                  </div>

                  <ul className="space-y-3">
                    {items.map((cert) => (
                      <li
                        key={cert.id}
                        className="p-3 rounded border border-neutral-200 dark:border-[#262c36] bg-white dark:bg-[#12161f]"
                      >
                        <div className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                          <div>
                            <h4 className="text-xs sm:text-sm font-sans font-medium text-neutral-900 dark:text-neutral-100">
                              {cert.name}
                            </h4>
                            <p className="font-mono text-[11px] text-amber-700 dark:text-amber-500 mt-0.5">
                              Issuer: {cert.issuer}
                            </p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
