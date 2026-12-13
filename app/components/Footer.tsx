"use client";

import { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { motion } from "motion/react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, amount: 0.2 } as const;

const EMAIL = "junaidcodes404@gmail.com";

const QUICK_LINKS = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#stack" },
  { label: "FAQs", href: "#faqs" },
];

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="w-full pt-6 sm:pt-10 scroll-mt-24">
      {/* Main CTA Card */}
      <div className="w-full px-3 sm:px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.55, ease: EASE }}
          className="w-[94%] sm:w-[90%] mx-auto bg-white border border-[#dcd8d3] rounded-2xl px-5 sm:px-10 py-9 sm:py-14 shadow-[0_3px_0_rgba(24,24,27,0.04)] relative overflow-hidden"
        >
          {/* Subtle Top Notebook Chrome */}
          <div className="flex items-center justify-between pb-5 sm:pb-6 mb-6 sm:mb-8 border-b border-[#efede9]">
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-stone-400">
              CONTACT.MD
            </span>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="size-2 rounded-full border border-emerald-700 bg-emerald-200" />
              <span className="size-2 rounded-full border border-amber-700 bg-amber-200" />
              <span className="size-2 rounded-full border border-rose-700 bg-rose-200" />
            </div>
          </div>

          {/* Centered CTA Content */}
          <div className="relative flex flex-col items-center text-center max-w-2xl mx-auto py-2">
            {/* Live Availability Badge */}
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-emerald-200/85 border border-emerald-300/80 text-emerald-950 font-mono text-[11px] tracking-[0.12em] uppercase">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-600 opacity-60" />
                <span className="relative inline-flex rounded-full size-2 bg-emerald-700" />
              </span>
              1 SPOT NEXT MONTH
            </span>

            {/* Heading + Hand-Drawn Pen Underline + Margin Note */}
            <div className="relative mt-6 inline-block">
              <div className="hidden md:flex items-center gap-1.5 absolute right-full mr-8 top-2 text-stone-600 select-none">
                <span className="font-hand text-xl -rotate-6 whitespace-nowrap">
                  drop a line!
                </span>
                <svg
                  viewBox="0 0 32 18"
                  aria-hidden="true"
                  className="w-7 h-4 mt-1 text-stone-500"
                >
                  <path
                    d="M 2 9 Q 15 3 27 11"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 22 6 L 28 11 L 21 14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <h2 className="font-head text-5xl sm:text-6xl md:text-[4.25rem] leading-none tracking-[0.02em] uppercase text-primary">
                LET&apos;S TALK
              </h2>

              <svg
                viewBox="0 0 240 14"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="w-full h-3 mt-1.5 text-[#ea580c]"
              >
                <motion.path
                  d="M 4 8 Q 120 2 236 8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={VIEWPORT}
                  transition={{ duration: 0.65, delay: 0.15, ease: EASE }}
                />
              </svg>
            </div>

            <p className="mt-5 font-sans text-[13px] sm:text-lg leading-[1.75] sm:leading-relaxed text-stone-600 max-w-lg">
              Enough talk&mdash;let&apos;s build something resilient and memorable
              together.
            </p>

            {/* Primary Email + Copy + Social Links */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${EMAIL}`}
                className="group inline-flex items-center gap-3 bg-primary text-surface px-5 py-3 rounded-[3px] border border-primary font-mono text-xs sm:text-sm tracking-wide transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#ea580c]"
              >
                <span className="size-6 rounded-[2px] bg-[#2563eb] text-white flex items-center justify-center shrink-0">
                  <Mail className="size-3.5" aria-hidden="true" />
                </span>
                <span>{EMAIL}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-2 bg-[#faf9f6] text-stone-700 px-4 py-3 rounded-[3px] border border-[#d6d3ce] font-mono text-xs sm:text-sm transition-all duration-200 cursor-pointer hover:-translate-y-0.5 hover:bg-white hover:border-primary hover:text-primary hover:shadow-[3px_3px_0_#18181b]"
              >
                {copied ? (
                  <>
                    <Check className="size-3.5 text-emerald-700" aria-hidden="true" />
                    <span className="text-emerald-800">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>

              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 bg-white text-primary px-5 py-3 rounded-[3px] border border-[#d6d3ce] font-mono text-xs sm:text-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:shadow-[3px_3px_0_#18181b]"
              >
                <span>GitHub</span>
                <ArrowUpRight
                  className="size-3.5 text-stone-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                  aria-hidden="true"
                />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 bg-white text-primary px-5 py-3 rounded-[3px] border border-[#d6d3ce] font-mono text-xs sm:text-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:shadow-[3px_3px_0_#18181b]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight
                  className="size-3.5 text-stone-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Rule Strip Matching Navbar */}
      <div className="mt-10 sm:mt-14 w-full px-3 sm:px-4 py-4 sm:py-5 bg-surface border-t-2 border-[#e0dddc]">
        <div className="w-[94%] sm:w-[90%] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 font-mono text-[10px] sm:text-xs tracking-[0.1em] uppercase text-stone-500">
            <span
              className="inline-block size-2 rounded-full bg-stone-900 shrink-0"
              aria-hidden="true"
            />
            <span>&copy; 2026 JUNAID HAQUE. ALL RIGHTS RESERVED.</span>
          </div>

          <nav aria-label="Footer" className="hidden md:flex items-center gap-5">
            {QUICK_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-[11px] tracking-[0.12em] uppercase text-stone-500 hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={handleBackToTop}
            className="group inline-flex items-center gap-2 font-mono text-[10px] sm:text-xs tracking-[0.12em] uppercase text-stone-600 hover:text-primary transition-colors cursor-pointer"
          >
            <span>BACK TO TOP</span>
            <ArrowUp
              className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
