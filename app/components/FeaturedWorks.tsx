"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import {
  EASE,
  PROJECTS,
  VIEWPORT_EARLY as VIEWPORT,
} from "@/app/constants";
import { FolderTab, ProjectPreview } from "./ProjectFolderShared";

export default function FeaturedWorks() {
  return (
    <section
      id="work"
      aria-labelledby="featured-works-heading"
      className="w-full px-3 sm:px-4 py-12 sm:py-18 lg:py-22 scroll-mt-24"
    >
      <div className="w-[94%] sm:w-[90%] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.5, ease: EASE }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14"
        >
          <div className="flex flex-col items-start">
            <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-stone-500">
              SELECTED ENGINEERING WORKS
            </span>

            <div className="relative mt-2">
              <h2
                id="featured-works-heading"
                className="font-head text-4xl sm:text-5xl md:text-[3.25rem] leading-none tracking-[0.02em] uppercase text-primary"
              >
                FEATURED WORKS
              </h2>
              <svg
                viewBox="0 0 260 12"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="w-full h-2.5 mt-1 text-[#ea580c]"
              >
                <motion.path
                  d="M 2 7 Q 120 2 256 7"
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
              scroll to stack
            </span>
            <span className="font-mono text-[11px] sm:text-xs tracking-[0.14em] uppercase text-stone-500">
              05 SHIPPED FOLDERS
            </span>
          </div>
        </motion.div>

        {/* Sticky Overlapping Folder Stack */}
        <div className="relative flex flex-col gap-10 sm:gap-16 pb-10 sm:pb-20">
          {PROJECTS.map((project, index) => {
            const isDark = project.id === "02";

            return (
              <article
                key={project.id}
                style={{
                  top: `${88 + index * 28}px`,
                  zIndex: index + 1,
                }}
                className="sticky pt-[35px]"
              >
                {/* Layered Back Folder Sheet Accent (subtle stacked depth) */}
                <div
                  aria-hidden="true"
                  className={`hidden sm:block pointer-events-none absolute top-[28px] right-3 left-3 h-4 rounded-t-2xl border-t border-x ${
                    isDark
                      ? "bg-[#1f232c] border-[#353a47]"
                      : "bg-white/70 border-stone-400/35"
                  }`}
                />

                {/* Protruding Beveled File Folder Tab */}
                <FolderTab
                  label={project.tabLabel}
                  borderBgClass={project.tabBorderBgClass}
                  fillBgClass={project.tabFillBgClass}
                  textClass={project.tabTextClass}
                  positionClass={
                    project.isFlushLeft ? "left-0" : project.tabOffsetClass
                  }
                  flushLeft={project.isFlushLeft}
                />

                {/* Folder Body */}
                <div
                  className={`relative sm:min-h-[80vh] flex flex-col justify-between border overflow-hidden ${
                    project.isFlushLeft
                      ? "rounded-tl-none rounded-tr-2xl rounded-b-2xl"
                      : "rounded-2xl"
                  } ${
                    project.cardClass
                  } p-4 sm:p-8 lg:p-12 shadow-[0_-10px_28px_rgba(24,24,27,0.10),0_6px_0_rgba(24,24,27,0.06)] transition-transform duration-300`}
                >
                  {/* Subtle Tactile Folder Paper Grain / Micro-Dot Pattern */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.18]"
                    style={{
                      backgroundImage: isDark
                        ? "radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)"
                        : "radial-gradient(rgba(24,24,27,0.16) 1px, transparent 1px)",
                      backgroundSize: "18px 18px",
                    }}
                  />

                  {/* Top Dossier Crease Header Strip (Desktop / Tablet only) */}
                  <div
                    className={`relative z-10 hidden sm:flex items-center justify-between gap-4 pb-4 mb-6 border-b border-dashed ${
                      isDark ? "border-white/15" : "border-stone-950/15"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm font-mono text-[10px] tracking-[0.14em] uppercase ${
                          isDark
                            ? "bg-white/10 text-stone-200 border border-white/10"
                            : "bg-white/75 text-stone-900 border border-stone-950/10"
                        }`}
                      >
                        <span className="size-1.5 rounded-full bg-[#ea580c]" />
                        FILE // {project.id}
                      </span>
                      <span
                        className={`font-mono text-[11px] tracking-[0.14em] uppercase ${project.categoryClass}`}
                      >
                        {project.category}
                      </span>
                    </div>

                    <div className="flex items-center gap-4">
                      <span
                        className={`inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] uppercase ${
                          isDark ? "text-emerald-300" : "text-emerald-900"
                        }`}
                      >
                        <span className="size-1.5 rounded-full bg-emerald-500" />
                        SHIPPED
                      </span>
                      <span
                        className={`font-mono text-[10px] tracking-[0.14em] uppercase ${project.categoryClass}`}
                      >
                        0{index + 1} / 0{PROJECTS.length}
                      </span>
                    </div>
                  </div>

                  {/* Main 2-Column Folder Interior */}
                  <div className="relative z-10 my-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 lg:gap-12 items-center">
                    {/* Left: Project Details (Mobile: Name + Link only; sm+: full dossier) */}
                    <motion.div
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={VIEWPORT}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="lg:col-span-6 flex flex-row sm:flex-col items-center sm:items-start justify-between gap-3 sm:gap-0"
                    >
                      <div className="min-w-0">
                        <span
                          className={`hidden sm:inline-block font-mono text-[11px] tracking-[0.14em] uppercase ${project.categoryClass}`}
                        >
                          {project.category}
                        </span>

                        <h3
                          className={`sm:mt-2.5 font-sans text-xl sm:text-4xl lg:text-[3.1rem] leading-[1.1] font-semibold tracking-tight truncate sm:whitespace-normal ${project.titleClass}`}
                        >
                          {project.title}
                        </h3>

                        <p
                          className={`hidden sm:block mt-4 font-sans text-base lg:text-lg leading-[1.7] max-w-xl ${project.descClass}`}
                        >
                          {project.description}
                        </p>

                        <div className="hidden sm:flex mt-6 flex-wrap gap-2">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className={`inline-flex items-center px-3 py-1.5 rounded-sm border font-mono text-[11px] ${project.tagClass}`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <Link
                        href={project.href}
                        className={`group shrink-0 sm:mt-8 inline-flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2.5 rounded-[4px] border font-mono text-[10px] sm:text-xs tracking-[0.1em] uppercase transition-all duration-200 hover:-translate-y-0.5 ${
                          isDark
                            ? "bg-amber-300 text-stone-950 border-amber-200 hover:shadow-[3px_3px_0_#ffffff]"
                            : "bg-stone-950 text-[#faf9f6] border-stone-950 hover:shadow-[3px_3px_0_#ea580c]"
                        }`}
                      >
                        <span>{project.ctaLabel}</span>
                        <ArrowUpRight
                          className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </motion.div>

                    {/* Right: Layered Preview Pocket Frame */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.96 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={VIEWPORT}
                      transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
                      className="lg:col-span-6"
                    >
                      <div
                        className={`rounded-2xl p-1.5 sm:p-2.5 border ${
                          isDark
                            ? "bg-white/[0.05] border-white/10"
                            : "bg-white/55 border-stone-950/10"
                        } shadow-sm`}
                      >
                        <div className="h-[220px] sm:h-[360px] lg:h-[48vh] min-h-[220px] max-h-[500px] w-full rounded-xl overflow-hidden border border-black/10 shadow-md">
                          <ProjectPreview variant={project.preview} />
                        </div>

                        <div
                          className={`hidden sm:flex items-center justify-between px-2 pt-2.5 pb-0.5 font-mono text-[10px] tracking-[0.14em] uppercase ${project.categoryClass}`}
                        >
                          <span>PREVIEW // {project.title}</span>
                          <span>LIVE SNAPSHOT</span>
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Bottom Archival Spec Footer Strip (Desktop / Tablet only) */}
                  <div
                    className={`relative z-10 hidden sm:flex items-end justify-between gap-4 pt-4 mt-6 border-t border-dashed ${
                      isDark ? "border-white/15" : "border-stone-950/15"
                    }`}
                  >
                    <div
                      className={`flex items-center gap-3 font-mono text-[10px] tracking-[0.14em] uppercase ${project.categoryClass}`}
                    >
                      <span>ARCHIVAL FOLDER</span>
                      <span aria-hidden="true">&middot;</span>
                      <span>JUNAID HAQUE</span>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`font-head text-3xl lg:text-4xl leading-none select-none opacity-25 ${project.titleClass}`}
                    >
                      {project.id}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
