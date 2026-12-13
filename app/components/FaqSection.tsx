"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Quote,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, amount: 0.18 } as const;

interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  initials: string;
  badgeColor: string;
}

interface FaqItem {
  id: string;
  number: string;
  question: string;
  answer: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "Started my day with coffee and ended it with a Lambo. Guess caffeine does lead to speed.",
    author: "Mr Boots",
    role: "Private Cats Co.",
    initials: "MB",
    badgeColor: "bg-rose-200/85 border-rose-300/80 text-rose-950",
  },
  {
    quote:
      "Junaid rebuilt our deployment pipeline and cut release times from forty minutes to under four—with zero failed rollbacks since.",
    author: "Sarah Chen",
    role: "VP Engineering, Cloudline",
    initials: "SC",
    badgeColor: "bg-amber-200/85 border-amber-300/80 text-amber-950",
  },
  {
    quote:
      "Rare mix of product taste and infrastructure depth. Our Next.js platform feels instant and the Terraform setup just works.",
    author: "David Miller",
    role: "Founder, MetricFlow",
    initials: "DM",
    badgeColor: "bg-emerald-200/85 border-emerald-300/80 text-emerald-950",
  },
];

const FAQS: FaqItem[] = [
  {
    id: "timeline",
    number: "01",
    question: "How long does it take to build a website or platform?",
    answer:
      "Marketing sites and portfolios typically ship in 1–2 weeks; full-stack web apps with custom CI/CD pipelines take 3–6 weeks depending on scope.",
  },
  {
    id: "process",
    number: "02",
    question: "What is your development process like?",
    answer:
      "We start with architecture, scope, and technical milestones, then ship in tight weekly iterations with live preview environments, automated tests, and clean documentation.",
  },
  {
    id: "international",
    number: "03",
    question: "Do you work with international clients?",
    answer:
      "Yes—I work remotely with teams worldwide, combining async updates, clear pull requests, and overlapping sync windows across time zones.",
  },
  {
    id: "industries",
    number: "04",
    question: "What industries do you specialize in?",
    answer:
      "I partner primarily with SaaS startups, developer tools, AI products, and cloud-native teams needing reliable full-stack delivery and DevOps automation.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [noteIndex, setNoteIndex] = useState(0);

  const activeNote = TESTIMONIALS[noteIndex];

  const handlePrevNote = () => {
    setNoteIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNextNote = () => {
    setNoteIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="faqs"
      aria-labelledby="faqs-heading"
      className="w-full px-3 sm:px-4 py-12 sm:py-18 lg:py-22 scroll-mt-24"
    >
      <div className="w-[94%] sm:w-[90%] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Client Note / Testimonial Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.5, ease: EASE }}
              className="bg-white border border-[#dcd8d3] rounded-2xl p-5 sm:p-8 shadow-[0_3px_0_rgba(24,24,27,0.04)]"
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`inline-flex items-center px-3 py-1 rounded-md border font-mono text-[10px] sm:text-[11px] tracking-[0.12em] uppercase ${activeNote.badgeColor}`}
                >
                  CLIENT NOTE
                </span>

                <div className="flex items-center gap-2 text-stone-400">
                  <span className="font-mono text-[11px] tracking-wider">
                    {String(noteIndex + 1).padStart(2, "0")} /{" "}
                    {String(TESTIMONIALS.length).padStart(2, "0")}
                  </span>
                  <Quote className="size-4 text-stone-300" aria-hidden="true" />
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeNote.author}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: EASE }}
                >
                  <blockquote className="mt-6 font-sans text-base sm:text-[1.2rem] font-medium leading-[1.6] text-primary">
                    &ldquo;{activeNote.quote}&rdquo;
                  </blockquote>

                  <div className="mt-6 pt-5 border-t border-[#efede9] flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="size-10 rounded-full bg-primary text-surface flex items-center justify-center font-mono text-xs font-medium shrink-0">
                        {activeNote.initials}
                      </div>
                      <div>
                        <p className="font-sans text-[13px] sm:text-[15px] font-semibold text-primary leading-tight">
                          {activeNote.author}
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] sm:text-xs text-stone-500">
                          {activeNote.role}
                        </p>
                      </div>
                    </div>

                    {/* Note Switcher Controls */}
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={handlePrevNote}
                        aria-label="Previous client note"
                        className="size-8 rounded-md border border-[#e0dddc] bg-[#faf9f6] text-stone-700 flex items-center justify-center cursor-pointer transition-colors hover:border-primary hover:bg-white hover:text-primary"
                      >
                        <ArrowLeft className="size-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNextNote}
                        aria-label="Next client note"
                        className="size-8 rounded-md border border-[#e0dddc] bg-[#faf9f6] text-stone-700 flex items-center justify-center cursor-pointer transition-colors hover:border-primary hover:bg-white hover:text-primary"
                      >
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Subtle Direct Question Prompt */}
            <div className="px-2 flex items-center justify-between gap-3">
              <span className="font-hand text-lg sm:text-xl text-stone-600 -rotate-3">
                still curious?
              </span>
              <a
                href="mailto:junaidcodes404@gmail.com"
                className="group inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.12em] uppercase text-stone-600 hover:text-primary transition-colors"
              >
                <span>Ask a question</span>
                <ArrowUpRight
                  className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right: FAQs Header + Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
            className="lg:col-span-7"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
              <div className="flex flex-col items-start">
                <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-stone-500">
                  COMMON QUESTIONS
                </span>

                <div className="relative mt-2">
                  <h2
                    id="faqs-heading"
                    className="font-head text-4xl sm:text-5xl leading-none tracking-[0.02em] text-primary"
                  >
                    FAQs
                  </h2>
                  <svg
                    viewBox="0 0 110 12"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="w-full h-2.5 mt-1 text-[#ea580c]"
                  >
                    <motion.path
                      d="M 2 7 Q 55 2 108 7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={VIEWPORT}
                      transition={{ duration: 0.65, delay: 0.15, ease: EASE }}
                    />
                  </svg>
                </div>
              </div>

              <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-stone-500">
                {String(FAQS.length).padStart(2, "0")} ANSWERS
              </span>
            </div>

            <div className="bg-white border border-[#dcd8d3] rounded-2xl overflow-hidden divide-y divide-[#ece9e4] shadow-[0_3px_0_rgba(24,24,27,0.04)]">
              {FAQS.map((item, index) => {
                const isOpen = openIndex === index;
                const panelId = `faq-panel-${item.id}`;
                const buttonId = `faq-button-${item.id}`;

                return (
                  <div
                    key={item.id}
                    className={`transition-colors duration-200 ${
                      isOpen ? "bg-[#faf9f6]/65" : "hover:bg-[#faf9f6]/50"
                    }`}
                  >
                    <h3>
                      <button
                        type="button"
                        id={buttonId}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenIndex(isOpen ? null : index)}
                        className="w-full px-5 sm:px-7 py-4 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer"
                      >
                        <div className="flex items-baseline gap-3 sm:gap-3.5">
                          <span className="font-mono text-[10px] sm:text-xs text-stone-400 shrink-0">
                            {item.number}
                          </span>
                          <span className="font-sans text-sm sm:text-lg font-semibold text-primary leading-snug">
                            {item.question}
                          </span>
                        </div>

                        <ChevronDown
                          className={`size-4 text-stone-500 shrink-0 transition-transform duration-300 ease-out ${
                            isOpen ? "rotate-180 text-primary" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 sm:px-7 pl-11 sm:pl-14 pb-5 sm:pb-6 font-sans text-[13px] sm:text-[15px] leading-[1.75] text-stone-600">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
