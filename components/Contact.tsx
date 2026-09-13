"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, Check, AlertCircle, Loader2, MapPin, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import confetti from "canvas-confetti";
import { PERSONAL_INFO } from "@/lib/data";

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const validateForm = (): boolean => {
    const errs: FormErrors = {};

    if (!formData.name.trim()) {
      errs.name = "Please enter your name.";
    } else if (formData.name.trim().length < 2) {
      errs.name = "Name must be at least 2 characters.";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      errs.email = "Please enter your email address.";
    } else if (!emailPattern.test(formData.email.trim())) {
      errs.email = "Please enter a valid email address.";
    }

    if (!formData.message.trim()) {
      errs.message = "Please enter a message.";
    } else if (formData.message.trim().length < 10) {
      errs.message = "Message must be at least 10 characters.";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatusMessage({
          type: "success",
          text: data.message || "Thank you! Your message has been received.",
        });

        try {
          confetti({
            particleCount: 70,
            spread: 60,
            origin: { y: 0.7 },
          });
        } catch {
          // ignore
        }

        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatusMessage({
          type: "error",
          text:
            data.error ||
            "Unable to submit message right now. Please reach out directly via email.",
        });
      }
    } catch {
      setStatusMessage({
        type: "error",
        text: "A network error occurred. Please try again or reach out via email directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 border-b border-neutral-200 dark:border-[#21262d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14">
          <div className="flex items-center gap-2 font-mono text-xs text-amber-700 dark:text-amber-500 font-semibold uppercase tracking-widest mb-2">
            <span>[ 09 // CONTACT INQUIRY ]</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif text-neutral-900 dark:text-neutral-100 font-normal">
            Get In Touch
          </h2>
          <p className="mt-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 font-sans max-w-3xl">
            Have an engineering role, collaboration opportunity, or question? Send a message directly or connect across professional platforms.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl">
          {/* Contact Details Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 classic-card p-6 sm:p-8 rounded-md"
          >
            <h3 className="font-serif text-xl font-semibold text-neutral-900 dark:text-neutral-50 mb-2">
              Direct Channels
            </h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 font-sans leading-relaxed mb-6">
              Available for full-stack engineering roles, software development opportunities, and applied AI projects.
            </p>

            <div className="space-y-4">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-start gap-3 p-3 rounded border border-neutral-200 dark:border-[#262c36] hover:bg-neutral-50 dark:hover:bg-[#12161f] transition-colors"
              >
                <div className="w-8 h-8 rounded border border-neutral-200 dark:border-[#30363d] bg-neutral-100/70 dark:bg-[#12161f] text-neutral-800 dark:text-neutral-200 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 text-amber-600 dark:text-amber-500" />
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 block">
                    Email Address
                  </span>
                  <span className="text-xs sm:text-sm font-mono text-neutral-900 dark:text-neutral-100">
                    {PERSONAL_INFO.email}
                  </span>
                </div>
              </a>

              <div className="flex items-start gap-3 p-3 rounded border border-neutral-200 dark:border-[#262c36]">
                <div className="w-8 h-8 rounded border border-neutral-200 dark:border-[#30363d] bg-neutral-100/70 dark:bg-[#12161f] text-neutral-800 dark:text-neutral-200 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-amber-600 dark:text-amber-500" />
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 block">
                    Location
                  </span>
                  <span className="text-xs sm:text-sm font-mono text-neutral-900 dark:text-neutral-100">
                    {PERSONAL_INFO.location}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded border border-neutral-200 dark:border-[#262c36]">
                <div className="w-8 h-8 rounded border border-neutral-200 dark:border-[#30363d] bg-neutral-100/70 dark:bg-[#12161f] text-neutral-800 dark:text-neutral-200 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-amber-600 dark:text-amber-500" />
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 block">
                    Telephone
                  </span>
                  <span className="text-xs sm:text-sm font-mono text-neutral-900 dark:text-neutral-100">
                    {PERSONAL_INFO.phone}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-neutral-200 dark:border-[#262c36]">
              <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 block mb-2">
                External Profiles:
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-2 rounded border border-neutral-200 dark:border-[#262c36] hover:border-neutral-900 dark:hover:border-neutral-100 text-neutral-700 dark:text-neutral-300 transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-2 rounded border border-neutral-200 dark:border-[#262c36] hover:border-neutral-900 dark:hover:border-neutral-100 text-neutral-700 dark:text-neutral-300 transition-colors"
                  title="LinkedIn Profile"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="lg:col-span-7 classic-card p-6 sm:p-8 rounded-md"
          >
            <h3 className="font-serif text-xl font-semibold text-neutral-900 dark:text-neutral-50 mb-2">
              Send a Transmission
            </h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 font-sans leading-relaxed mb-6">
              Messages submitted here are processed by the full-stack REST API endpoint with MongoDB persistence.
            </p>

            {statusMessage && (
              <div
                className={`p-3.5 rounded mb-6 flex items-start gap-2.5 font-mono text-xs ${
                  statusMessage.type === "success"
                    ? "border border-emerald-600/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300"
                    : "border border-rose-600/40 bg-rose-500/10 text-rose-800 dark:text-rose-300"
                }`}
                role="alert"
              >
                {statusMessage.type === "success" ? (
                  <Check className="w-4 h-4 flex-shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-600 dark:text-rose-400 mt-0.5" />
                )}
                <span>{statusMessage.text}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[11px] uppercase tracking-wider text-neutral-700 dark:text-neutral-300 mb-1.5"
                >
                  Full Name <span className="text-amber-600">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Alex Johnson"
                  disabled={isSubmitting}
                  className={`w-full px-3.5 py-2.5 rounded border bg-white dark:bg-[#12161f] text-neutral-900 dark:text-neutral-100 text-xs font-mono focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors ${
                    errors.name
                      ? "border-rose-500"
                      : "border-neutral-300 dark:border-[#262c36]"
                  }`}
                />
                {errors.name && (
                  <p className="mt-1 text-[11px] font-mono text-rose-600 dark:text-rose-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[11px] uppercase tracking-wider text-neutral-700 dark:text-neutral-300 mb-1.5"
                >
                  Email Address <span className="text-amber-600">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. alex@example.com"
                  disabled={isSubmitting}
                  className={`w-full px-3.5 py-2.5 rounded border bg-white dark:bg-[#12161f] text-neutral-900 dark:text-neutral-100 text-xs font-mono focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors ${
                    errors.email
                      ? "border-rose-500"
                      : "border-neutral-300 dark:border-[#262c36]"
                  }`}
                />
                {errors.email && (
                  <p className="mt-1 text-[11px] font-mono text-rose-600 dark:text-rose-400">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-wider text-neutral-700 dark:text-neutral-300 mb-1.5"
                >
                  Message <span className="text-amber-600">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message, project idea, or opportunity inquiry..."
                  disabled={isSubmitting}
                  className={`w-full px-3.5 py-2.5 rounded border bg-white dark:bg-[#12161f] text-neutral-900 dark:text-neutral-100 text-xs font-mono focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors resize-y ${
                    errors.message
                      ? "border-rose-500"
                      : "border-neutral-300 dark:border-[#262c36]"
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-[11px] font-mono text-rose-600 dark:text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                id="contact-submit-btn"
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded border border-neutral-900 dark:border-neutral-100 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 font-mono text-xs uppercase tracking-wider font-semibold hover:bg-neutral-800 dark:hover:bg-neutral-200 disabled:opacity-50 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
