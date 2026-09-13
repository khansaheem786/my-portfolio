"use client";

import { motion } from "framer-motion";
import {
  Layout,
  Server,
  Database,
  BrainCircuit,
  Wrench,
} from "lucide-react";
import { SKILL_CATEGORIES } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  Layout,
  Server,
  Database,
  BrainCircuit,
  Wrench,
};

export function Skills() {
  return (
    <section id="skills" className="py-20 border-b border-neutral-200 dark:border-[#21262d] bg-neutral-50/50 dark:bg-[#0b0e13]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14">
          <div className="flex items-center gap-2 font-mono text-xs text-amber-700 dark:text-amber-500 font-semibold uppercase tracking-widest mb-2">
            <span>[ 02 // TECHNICAL SKILLS ]</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif text-neutral-900 dark:text-neutral-100 font-normal">
            Toolchains &amp; Disciplines
          </h2>
          <p className="mt-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 font-sans max-w-3xl">
            Practical development tools, frameworks, database systems, and machine learning libraries applied across engineering projects.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = iconMap[category.iconName] || Layout;
            const isWide = idx === 3; // AI/ML category has more skills
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`classic-card p-6 rounded-md flex flex-col justify-between ${
                  isWide ? "md:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-neutral-200 dark:border-[#262c36]">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded border border-neutral-200 dark:border-[#30363d] bg-neutral-100/70 dark:bg-[#12161f] text-neutral-800 dark:text-neutral-200 flex items-center justify-center">
                        <Icon className="w-3.5 h-3.5 text-amber-600 dark:text-amber-500" />
                      </div>
                      <h3 className="font-serif text-base font-semibold text-neutral-900 dark:text-neutral-100">
                        {category.title}
                      </h3>
                    </div>
                    <span className="font-mono text-[10px] text-neutral-400 dark:text-neutral-500 uppercase">
                      CAT 0{idx + 1}
                    </span>
                  </div>

                  <p className="text-xs text-neutral-600 dark:text-neutral-400 mb-4 font-sans">
                    {category.description}
                  </p>

                  {/* Skills Badges */}
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className="inline-flex items-center px-2.5 py-1 rounded text-xs font-mono border border-neutral-300 dark:border-[#262c36] bg-white dark:bg-[#12161f] text-neutral-800 dark:text-neutral-200 hover:border-amber-600 dark:hover:border-amber-500 transition-colors"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
