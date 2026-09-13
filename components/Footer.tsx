"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { PERSONAL_INFO } from "@/lib/data";

export function Footer() {
  const [currentYear, setCurrentYear] = useState<number>(new Date().getFullYear());

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="border-t border-neutral-200 dark:border-[#21262d] bg-white dark:bg-[#0e1116] py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 font-mono text-xs">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-bold text-neutral-900 dark:text-neutral-50 tracking-wider">
                {PERSONAL_INFO.name}
              </span>
              <span className="text-neutral-400 dark:text-neutral-600">//</span>
              <span className="text-amber-700 dark:text-amber-500">
                PORTFOLIO
              </span>
            </div>
            <p className="text-[11px] text-neutral-500 dark:text-neutral-400 font-sans">
              {PERSONAL_INFO.role}
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3 text-neutral-600 dark:text-neutral-400">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2 rounded border border-neutral-200 dark:border-[#262c36] hover:border-neutral-900 dark:hover:border-neutral-100 text-neutral-700 dark:text-neutral-300 transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
            </a>

            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2 rounded border border-neutral-200 dark:border-[#262c36] hover:border-neutral-900 dark:hover:border-neutral-100 text-neutral-700 dark:text-neutral-300 transition-colors"
              title="LinkedIn Profile"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
            </a>

            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="px-3 py-1.5 rounded border border-neutral-200 dark:border-[#262c36] hover:border-neutral-900 dark:hover:border-neutral-100 text-neutral-700 dark:text-neutral-300 transition-colors text-[11px]"
            >
              <span>{PERSONAL_INFO.email}</span>
            </a>
          </div>

          {/* Copyright & Scroll To Top */}
          <div className="flex items-center gap-4 text-neutral-500 dark:text-neutral-400 text-[11px]">
            <span>
              &copy; {currentYear} {PERSONAL_INFO.name}. All rights reserved.
            </span>

            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="p-1.5 rounded border border-neutral-200 dark:border-[#262c36] hover:bg-neutral-100 dark:hover:bg-[#161b22] text-neutral-600 dark:text-neutral-300 transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
