"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin, Calendar, Award, Check, School, BookOpen } from "lucide-react";
import { EDUCATION, EDUCATION_LIST } from "@/lib/data";

export function Education() {
  const degree = EDUCATION_LIST.find((e) => e.level === "Undergraduate") || {
    qualification: EDUCATION.degree,
    institution: EDUCATION.institution,
    board: EDUCATION.university,
    duration: EDUCATION.duration,
    status: EDUCATION.status,
    scoreLabel: "CGPA",
    scoreValue: EDUCATION.cgpa,
  };

  const secondaryEducation = EDUCATION_LIST.filter(
    (e) => e.level === "HSC" || e.level === "SSC"
  );

  return (
    <section id="education" className="py-20 border-b border-neutral-200 dark:border-[#21262d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14">
          <div className="flex items-center gap-2 font-mono text-xs text-amber-700 dark:text-amber-500 font-semibold uppercase tracking-widest mb-2">
            <span>[ 07 // ACADEMIC RECORD ]</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif text-neutral-900 dark:text-neutral-100 font-normal">
            Formal Education &amp; Qualifications
          </h2>
          <p className="mt-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 font-sans max-w-3xl">
            Educational background spanning computer engineering degree coursework, higher secondary science education, and secondary schooling.
          </p>
        </div>

        <div className="space-y-6 max-w-5xl">
          {/* Primary: Undergraduate Degree Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4 }}
            className="classic-card p-6 sm:p-8 rounded-md"
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 mb-6 border-b border-neutral-200 dark:border-[#262c36]">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-amber-700 dark:text-amber-500 mb-1 font-semibold uppercase tracking-wider">
                  <GraduationCap className="w-4 h-4" />
                  <span>Undergraduate Degree</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-neutral-900 dark:text-neutral-50">
                  {degree.qualification}
                </h3>
                <p className="font-sans text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                  {degree.institution}
                </p>
              </div>

              {degree.status && (
                <span className="font-mono text-xs px-2.5 py-1 rounded border border-neutral-300 dark:border-[#30363d] text-amber-700 dark:text-amber-400 self-start sm:self-auto">
                  {degree.status}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded border border-neutral-200 dark:border-[#262c36] bg-neutral-100/50 dark:bg-[#12161f] mb-6 font-mono text-xs">
              {degree.duration && (
                <div className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
                  <Calendar className="w-3.5 h-3.5 text-neutral-500" />
                  <span>{degree.duration}</span>
                </div>
              )}

              <div className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
                <Award className="w-3.5 h-3.5 text-amber-600 dark:text-amber-500" />
                <span>{degree.scoreLabel}: <strong>{degree.scoreValue}</strong></span>
              </div>

              <div className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
                <MapPin className="w-3.5 h-3.5 text-neutral-500" />
                <span>{degree.board}</span>
              </div>
            </div>

            <div className="space-y-2 text-xs text-neutral-700 dark:text-neutral-300 font-sans">
              <div className="flex items-start gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>Core coursework: Data Structures, Algorithms, Operating Systems, Database Management Systems, Computer Networks, and Machine Learning.</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>Focus on applied computer vision, modern web engineering frameworks, and backend architectural design.</span>
              </div>
            </div>
          </motion.div>

          {/* Secondary & Higher Secondary Cards (HSC & SSC) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {secondaryEducation.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="classic-card p-6 sm:p-7 rounded-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 pb-3 mb-4 border-b border-neutral-200 dark:border-[#262c36]">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded border border-neutral-200 dark:border-[#30363d] bg-neutral-100/70 dark:bg-[#12161f] text-neutral-800 dark:text-neutral-200 flex items-center justify-center flex-shrink-0">
                        {item.level === "HSC" ? (
                          <BookOpen className="w-4 h-4 text-amber-600 dark:text-amber-500" />
                        ) : (
                          <School className="w-4 h-4 text-amber-600 dark:text-amber-500" />
                        )}
                      </div>
                      <div>
                        <span className="font-mono text-[10px] text-amber-700 dark:text-amber-400 font-semibold uppercase tracking-wider block">
                          {item.level}
                        </span>
                        <h4 className="font-serif text-lg font-semibold text-neutral-900 dark:text-neutral-50 leading-snug">
                          {item.qualification}
                        </h4>
                        {item.stream && (
                          <div className="mt-1">
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] px-2 py-0.5 rounded border border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-400 font-medium">
                              Stream: {item.stream}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    <span className="font-mono text-[10px] px-2 py-0.5 rounded border border-neutral-300 dark:border-[#30363d] text-neutral-600 dark:text-neutral-400 uppercase">
                      Board
                    </span>
                  </div>

                  {/* Institution Name */}
                  <div className="mb-5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 block mb-1">
                      Institution:
                    </span>
                    <p className="font-sans text-xs sm:text-sm font-medium text-neutral-800 dark:text-neutral-200 leading-relaxed">
                      {item.institution}
                    </p>
                  </div>
                </div>

                {/* Score & Board Meta */}
                <div className="pt-4 border-t border-neutral-200 dark:border-[#262c36] flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <div className="text-neutral-600 dark:text-neutral-400">
                    <span className="text-neutral-500 text-[11px]">Board:</span>{" "}
                    <span className="font-medium text-neutral-800 dark:text-neutral-200">{item.board}</span>
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-500/10 dark:bg-amber-500/15 border border-amber-500/25 text-amber-800 dark:text-amber-400 font-semibold">
                    <Award className="w-3.5 h-3.5" />
                    <span>{item.scoreLabel}: {item.scoreValue}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
