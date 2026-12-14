"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { EASE, FOCUS_TAGS, METRICS, VIEWPORT } from "@/app/constants";
import type { SketchFrameProps } from "@/app/types";
import Dot from "./ui/Dot";

function SketchFrame({ src, alt, sizes }: SketchFrameProps) {
  return (
    <div className="relative aspect-[4/3] w-full rounded-lg border border-[#dfd9d0] bg-[#faf9f6] overflow-hidden">
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className="object-cover object-center"
      />
      {/* Subtle corner crop marks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 left-2.5 size-2.5 border-t border-l border-stone-500/45"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 right-2.5 size-2.5 border-t border-r border-stone-500/45"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 left-2.5 size-2.5 border-b border-l border-stone-500/45"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 right-2.5 size-2.5 border-b border-r border-stone-500/45"
      />
    </div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="w-full px-3 sm:px-4 py-12 sm:py-18 lg:py-22 scroll-mt-24"
    >
      <div className="w-[94%] sm:w-[90%] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.5, ease: EASE }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12"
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
            className="lg:col-span-7 bg-white border border-[#dcd8d3] rounded-xl p-5 sm:p-8 lg:p-9 shadow-[0_3px_0_rgba(24,24,27,0.04)] flex flex-col justify-between"
          >
            <div>
              {/* Subtle notebook header bar */}
              <div className="flex items-center justify-between pb-5 mb-6 border-b border-[#efede9]">
                <span className="font-mono text-[10px] sm:text-sm tracking-[0.14em] uppercase text-stone-400">
                  README.MD
                </span>
                <div className="flex items-center gap-1" aria-hidden="true">
                  <Dot color="green" />
                  <Dot color="yellow" />
                  <Dot color="red" />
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

                <p className="text-[13px] sm:text-base leading-[1.75] text-stone-600">
                  Over the past 4+ years, I&apos;ve built production web platforms in
                  React, Next.js, and Node.js while automating the infrastructure
                  underneath them with Terraform, Docker, Kubernetes, and AWS. I
                  care deeply about the details most teams skip&mdash;latency
                  budgets, self-healing rollbacks, and clean developer ergonomics.
                </p>

                <p className="text-[13px] sm:text-base leading-[1.75] text-stone-600">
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

                      <span className="font-head text-md sm:text-[1.85rem] leading-none text-primary">
                        {metric.value}
                      </span>
                    </div>
                    <p className="mt-1.5 font-sans text-[10px] sm:text-sm text-stone-500">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {FOCUS_TAGS.map((tag) => (
                  <span
                    key={tag.label}
                    className={`inline-flex items-center px-3 py-1.5 rounded-md border font-sans text-[9px] sm:text-[13px] font-medium ${tag.className}`}
                  >
                    {tag.label}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Polaroid Sketch Portrait Frames */}
          <div className="lg:col-span-5 flex flex-col gap-5 relative">
            {/* Primary Portrait Frame */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
              className="bg-white border border-[#dcd8d3] rounded-xl p-3.5 shadow-[0_3px_0_rgba(24,24,27,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#ea580c]"
            >
              <SketchFrame
                src="/about-main.jpg"
                alt="Editorial graphite portrait sketch of Junaid Haque"
                sizes="(max-width: 1024px) 92vw, 42vw"
              />
              <div className="mt-3 px-1 flex items-center justify-between font-mono text-[11px] tracking-[0.12em] uppercase text-stone-500">
                <span>JUNAID HAQUE</span>
                <span>ENG / DEVOPS</span>
              </div>
            </motion.div>

            {/* Secondary Duo Frames */}
            <div className="grid grid-cols-2 gap-4 flex-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.45, delay: 0.22, ease: EASE }}
                className="bg-white border border-[#dcd8d3] rounded-xl p-3 shadow-[0_3px_0_rgba(24,24,27,0.04)] flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#18181b]"
              >
                <SketchFrame
                  src="/about-second.jpg"
                  alt="Graphite sketch of Junaid relaxed outdoors"
                  sizes="(max-width: 1024px) 46vw, 20vw"
                />
                <p className="mt-2.5 px-0.5 font-mono text-[10px] sm:text-[11px] tracking-[0.12em] uppercase text-stone-500">
                  OFF THE CLOCK
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.45, delay: 0.28, ease: EASE }}
                className="bg-white border border-[#dcd8d3] rounded-xl p-3 shadow-[0_3px_0_rgba(24,24,27,0.04)] flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#18181b]"
              >
                <SketchFrame
                  src="/about-third.jpg"
                  alt="Graphite sketch of Junaid in a black suit"
                  sizes="(max-width: 1024px) 46vw, 20vw"
                />
                <p className="mt-2.5 px-0.5 font-mono text-[10px] sm:text-[11px] tracking-[0.12em] uppercase text-stone-500">
                  AFTER HOURS
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
