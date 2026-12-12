"use client";

import { Camera, Laptop, Monitor, UserRound } from "lucide-react";
import { motion } from "motion/react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, amount: 0.18 } as const;

const METRICS = [
  {
    value: "4+ Yrs",
    label: "Experience",
    dot: "bg-emerald-500 border-emerald-800",
  },
  {
    value: "5+",
    label: "Live Systems",
    dot: "bg-sky-500 border-sky-800",
  },
  {
    value: "99.9%",
    label: "CI Reliability",
    dot: "bg-amber-400 border-amber-800",
  },
];

const FOCUS_TAGS = [
  {
    label: "Cloud & CI/CD",
    className: "bg-amber-200/85 border-amber-300/80 text-amber-950",
  },
  {
    label: "Full-Stack Systems",
    className: "bg-emerald-200/85 border-emerald-300/80 text-emerald-950",
  },
  {
    label: "API Architecture",
    className: "bg-sky-200/85 border-sky-300/80 text-sky-950",
  },
  {
    label: "UI Craft & Motion",
    className: "bg-rose-200/85 border-rose-300/80 text-rose-950",
  },
];

interface PhotoPlaceholderProps {
  icon: React.ReactNode;
  slotLabel: string;
  aspectClass?: string;
}

function PhotoPlaceholder({
  icon,
  slotLabel,
  aspectClass = "aspect-[4/3]",
}: PhotoPlaceholderProps) {
  return (
    <div
      className={`relative ${aspectClass} w-full rounded-lg border border-dashed border-[#cfcac3] bg-[#f7f5f0] flex flex-col items-center justify-center gap-2 overflow-hidden`}
      style={{
        backgroundImage:
          "radial-gradient(#d8d3cc 1px, transparent 1px)",
        backgroundSize: "16px 16px",
      }}
    >
      {/* Subtle corner crop marks */}
      <span className="absolute top-2.5 left-2.5 size-2.5 border-t border-l border-stone-400/70" />
      <span className="absolute top-2.5 right-2.5 size-2.5 border-t border-r border-stone-400/70" />
      <span className="absolute bottom-2.5 left-2.5 size-2.5 border-b border-l border-stone-400/70" />
      <span className="absolute bottom-2.5 right-2.5 size-2.5 border-b border-r border-stone-400/70" />

      <div className="size-10 rounded-full bg-white/90 border border-[#dcd8d3] flex items-center justify-center text-stone-500 shadow-xs">
        {icon}
      </div>
      <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-stone-500 bg-surface/85 px-2 py-0.5 rounded-sm">
        {slotLabel}
      </span>
    </div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="w-full px-4 py-20 sm:py-28 scroll-mt-24"
    >
      <div className="w-[90%] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.5, ease: EASE }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 sm:mb-14"
        >
          <div className="flex flex-col items-start">
            <span className="inline-flex items-center px-3 py-1 rounded-md bg-amber-200/90 border border-amber-300/80 text-amber-950 font-mono text-[11px] tracking-[0.12em] uppercase">
              MAIN BIO
            </span>

            <div className="relative mt-3">
              <h2
                id="about-heading"
                className="font-head text-4xl sm:text-5xl md:text-[3.25rem] leading-none tracking-[0.02em] uppercase text-primary"
              >
                ABOUT ME
              </h2>
              {/* Subtle hand-drawn orange pen underline */}
              <svg
                viewBox="0 0 220 12"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="w-full h-2.5 mt-1 text-[#ea580c]"
              >
                <motion.path
                  d="M 2 7 Q 90 2 216 7"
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

          <div className="flex items-center gap-3 self-start sm:self-end">
            <span className="font-hand text-xl text-stone-600 -translate-x-10 -translate-y-8 -rotate-3 hidden md:inline">
              the story so far
            </span>
            <span className="font-mono text-[11px] sm:text-xs tracking-[0.14em] uppercase text-stone-500">
              FULL-STACK &middot; DEVOPS &middot; CLOUD
            </span>
          </div>
        </motion.div>

        {/* Two-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">
          {/* Left: Bio Paper Card */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
            className="lg:col-span-7 bg-white border border-[#dcd8d3] rounded-xl p-7 sm:p-9 shadow-[0_3px_0_rgba(24,24,27,0.04)] flex flex-col justify-between"
          >
            <div>
              {/* Subtle notebook header bar */}
              <div className="flex items-center justify-between pb-5 mb-6 border-b border-[#efede9]">
                <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-stone-400">
                  README.MD &mdash; JUNAID HAQUE
                </span>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="size-2.5 rounded-full border border-emerald-700 bg-emerald-200" />
                  <span className="size-2.5 rounded-full border border-amber-700 bg-amber-200" />
                  <span className="size-2.5 rounded-full border border-rose-700 bg-rose-200" />
                </div>
              </div>

              <div className="space-y-5 font-sans">
                <p className="text-lg sm:text-[1.2rem] font-medium leading-[1.6] text-primary">
                  I&apos;m Junaid Haque, a Full-Stack &amp; DevOps Engineer who gets
                  excited about making complex systems feel effortless&mdash;from{" "}
                  <span className="underline decoration-amber-400/80 decoration-2 underline-offset-4">
                    crisp, responsive interfaces
                  </span>{" "}
                  to{" "}
                  <span className="underline decoration-emerald-400/80 decoration-2 underline-offset-4">
                    zero-downtime cloud infrastructure
                  </span>
                  .
                </p>

                <p className="text-[15px] sm:text-base leading-[1.75] text-stone-600">
                  Over the past 4+ years, I&apos;ve built production web platforms in
                  React, Next.js, and Node.js while automating the infrastructure
                  underneath them with Terraform, Docker, Kubernetes, and AWS. I
                  care deeply about the details most teams skip&mdash;latency
                  budgets, self-healing rollbacks, and clean developer ergonomics.
                </p>

                <p className="text-[15px] sm:text-base leading-[1.75] text-stone-600">
                  Whether I&apos;m architecting a multi-region CI/CD pipeline or
                  fine-tuning micro-interactions in the browser, the goal stays the
                  same: ship resilient software that feels fast, intentional, and
                  built to scale.
                </p>
              </div>
            </div>

            {/* Metrics & Focus Tags */}
            <div className="mt-8 pt-7 border-t border-[#ece9e4]">
              <div className="grid grid-cols-3 gap-4 sm:gap-6">
                {METRICS.map((metric) => (
                  <div key={metric.label}>
                    <div className="flex items-center gap-2">
                      <span
                        className={`hidden sm:inline-block size-2 rounded-full border ${metric.dot}`}
                        aria-hidden="true"
                      />
                      <span className="font-head text-2xl sm:text-[1.85rem] leading-none text-primary">
                        {metric.value}
                      </span>
                    </div>
                    <p className="mt-1.5 font-sans text-xs sm:text-sm text-stone-500">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {FOCUS_TAGS.map((tag) => (
                  <span
                    key={tag.label}
                    className={`inline-flex items-center px-3 py-1.5 rounded-md border font-sans text-xs sm:text-[13px] font-medium ${tag.className}`}
                  >
                    {tag.label}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Polaroid Placeholder Frames */}
          <div className="lg:col-span-5 flex flex-col gap-5 relative">
            {/* Handwritten margin note for placeholders */}
            <div className="hidden xl:flex items-center gap-1.5 absolute -top-7 right-2 text-stone-600 select-none">
              <span className="font-hand text-lg rotate-2">
                photos dropping soon!
              </span>
              <Camera className="size-3.5 text-stone-500" aria-hidden="true" />
            </div>

            {/* Primary Portrait Placeholder Frame */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
              className="bg-white border border-[#dcd8d3] rounded-xl p-3.5 shadow-[0_3px_0_rgba(24,24,27,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#ea580c]"
            >
              <PhotoPlaceholder
                icon={<UserRound className="size-5" aria-hidden="true" />}
                slotLabel="Portrait Placeholder"
                aspectClass="aspect-[4/3]"
              />
              <div className="mt-3 px-1 flex items-center justify-between font-mono text-[11px] tracking-[0.12em] uppercase text-stone-500">
                <span>JUNAID HAQUE</span>
                <span>ENG / DEVOPS</span>
              </div>
            </motion.div>

            {/* Secondary Duo Placeholder Frames */}
            <div className="grid grid-cols-2 gap-4 flex-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.45, delay: 0.22, ease: EASE }}
                className="bg-white border border-[#dcd8d3] rounded-xl p-3 shadow-[0_3px_0_rgba(24,24,27,0.04)] flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#18181b]"
              >
                <PhotoPlaceholder
                  icon={<Laptop className="size-4" aria-hidden="true" />}
                  slotLabel="Photo Slot 02"
                  aspectClass="aspect-[4/3]"
                />
                <p className="mt-2.5 px-0.5 font-mono text-[10px] sm:text-[11px] tracking-[0.12em] uppercase text-stone-500">
                  IN THE FLOW
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.45, delay: 0.28, ease: EASE }}
                className="bg-white border border-[#dcd8d3] rounded-xl p-3 shadow-[0_3px_0_rgba(24,24,27,0.04)] flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#18181b]"
              >
                <PhotoPlaceholder
                  icon={<Monitor className="size-4" aria-hidden="true" />}
                  slotLabel="Photo Slot 03"
                  aspectClass="aspect-[4/3]"
                />
                <p className="mt-2.5 px-0.5 font-mono text-[10px] sm:text-[11px] tracking-[0.12em] uppercase text-stone-500">
                  DESK SETUP
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
