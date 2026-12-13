"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { usePreloaderReady } from "./MotionProvider";
import { FolderTab, PROJECTS, ProjectPreview } from "./ProjectFolderShared";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const TECH_FILTERS = [
  "All",
  "Next.js",
  "React.js",
  "Node.js",
  "OpenAI API",
  "Docker",
  "Terraform",
  "AWS",
  "Kubernetes",
  "Go",
];

export default function WorkShowcase() {
  const [selectedTech, setSelectedTech] = useState("All");
  const isReady = usePreloaderReady();

  const filteredProjects =
    selectedTech === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.tags.includes(selectedTech));

  const toggleFilter = (tech: string) => {
    setSelectedTech((prev) => (prev === tech && tech !== "All" ? "All" : tech));
  };

  return (
    <section
      aria-labelledby="projects-showcase-heading"
      className="w-full px-3 sm:px-4 pt-8 sm:pt-12 pb-14 sm:pb-22"
    >
      <div className="w-[94%] sm:w-[90%] mx-auto">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="pb-9 border-b border-[#e0dddc]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center px-3.5 py-1 rounded-md bg-sky-200/85 border border-sky-300/80 text-sky-950 font-mono text-[11px] tracking-[0.12em] uppercase">
              ENGINEERING ARCHIVE
            </span>

            <div className="flex items-center gap-3">
              <span className="font-hand text-xl text-stone-600 -rotate-2 hidden md:inline">
                built &amp; shipped
              </span>
              <span className="font-mono text-[11px] sm:text-xs tracking-[0.14em] uppercase text-stone-500">
                SHOWING {filteredProjects.length} OF {PROJECTS.length} PROJECTS
              </span>
            </div>
          </div>

          <div className="relative inline-block mt-4">
            <h1
              id="projects-showcase-heading"
              className="font-head text-5xl sm:text-6xl md:text-[4rem] leading-none tracking-[0.02em] uppercase text-primary"
            >
              PROJECTS SHOWCASE
            </h1>
            <svg
              viewBox="0 0 360 14"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="w-full h-3 mt-1.5 text-[#ea580c]"
            >
              <motion.path
                d="M 4 8 Q 180 2 356 8"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0 }}
                animate={isReady ? { pathLength: 1 } : { pathLength: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
              />
            </svg>
          </div>

          <p className="mt-4 font-sans text-[13px] sm:text-lg leading-[1.75] sm:leading-relaxed text-stone-600 max-w-2xl">
            Full-stack web platforms, automated cloud infrastructure templates,
            and distributed observability tools&mdash;filter by technology below.
          </p>
        </motion.div>

        {/* Tech Stack Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.45, delay: 0.14, ease: EASE }}
          className="mt-8 sm:mt-10"
        >
          <div className="flex items-center justify-between gap-3 mb-3.5">
            <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-stone-500">
              FILTER BY TECH STACK
            </span>

            {selectedTech !== "All" && (
              <button
                type="button"
                onClick={() => setSelectedTech("All")}
                className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#ea580c] hover:underline cursor-pointer"
              >
                Reset filter
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Filter projects by technology"
            className="flex flex-wrap items-center gap-2"
          >
            {TECH_FILTERS.map((tech) => {
              const isActive = selectedTech === tech;
              const label =
                tech === "All" ? `All (${PROJECTS.length})` : tech;

              return (
                <button
                  key={tech}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => toggleFilter(tech)}
                  className={`px-3.5 py-1.5 rounded-[3px] border font-mono text-xs transition-all duration-150 cursor-pointer ${
                    isActive
                      ? "bg-primary text-surface border-primary shadow-[2px_2px_0_#ea580c]"
                      : "bg-white text-stone-700 border-[#d6d3ce] hover:border-primary hover:text-primary"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(0.2 + index * 0.08, 0.55),
                  ease: EASE,
                }}
                className="relative pt-8 group transition-transform duration-200 hover:-translate-y-1"
              >
                <FolderTab
                  label={project.tabLabel}
                  borderBgClass={project.tabBorderBgClass}
                  fillBgClass={project.tabFillBgClass}
                  textClass={project.tabTextClass}
                  positionClass="left-0"
                  flushLeft
                />

                {/* Card Body */}
                <div
                  className={`h-full flex flex-col justify-between border rounded-tl-none rounded-tr-2xl rounded-b-2xl ${project.cardClass} p-5 sm:p-8 shadow-[0_4px_0_rgba(24,24,27,0.05)]`}
                >
                  <div>
                    {/* Top Category + Action Link */}
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <span
                        className={`font-mono text-[10px] sm:text-[11px] tracking-[0.14em] uppercase ${project.categoryClass}`}
                      >
                        {project.archiveCategory}
                      </span>

                      <a
                        href="#contact"
                        className={`group/cta inline-flex items-center gap-1.5 pb-0.5 border-b font-mono text-[10px] sm:text-[11px] tracking-[0.12em] uppercase transition-colors ${project.ctaClass}`}
                      >
                        <span>{project.archiveCtaLabel}</span>
                        <ArrowUpRight
                          className="size-3.5 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>

                    {/* Preview Frame */}
                    <div className="h-[220px] sm:h-[260px] w-full rounded-xl overflow-hidden border border-black/10 shadow-sm">
                      <ProjectPreview variant={project.preview} />
                    </div>
                  </div>

                  {/* Bottom Info */}
                  <div className="mt-6">
                    <h2
                      className={`font-sans text-xl sm:text-[1.75rem] font-semibold tracking-tight ${project.titleClass}`}
                    >
                      {project.title}
                    </h2>

                    <p
                      className={`mt-2.5 font-sans text-[13px] sm:text-[15px] leading-[1.75] sm:leading-[1.65] ${project.descClass}`}
                    >
                      {project.archiveDescription}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => {
                        const isFilterable = TECH_FILTERS.includes(tag);
                        return isFilterable ? (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => toggleFilter(tag)}
                            className={`inline-flex items-center px-2.5 py-1 rounded-sm border font-mono text-[9px] sm:text-[11px] cursor-pointer transition-opacity hover:opacity-80 ${project.tagClass}`}
                          >
                            {tag}
                          </button>
                        ) : (
                          <span
                            key={tag}
                            className={`inline-flex items-center px-2.5 py-1 rounded-sm border font-mono text-[9px] sm:text-[11px] ${project.tagClass}`}
                          >
                            {tag}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="mt-12 bg-white border border-[#dcd8d3] rounded-2xl p-10 text-center">
            <p className="font-sans text-base text-stone-600">
              No projects match <span className="font-mono text-primary">{selectedTech}</span>.
            </p>
            <button
              type="button"
              onClick={() => setSelectedTech("All")}
              className="mt-4 inline-flex items-center px-4 py-2 rounded-[3px] bg-primary text-surface font-mono text-xs uppercase cursor-pointer"
            >
              Show all projects
            </button>
          </div>
        )}

        {/* Back to Home Link */}
        <div className="mt-14 pt-8 border-t border-[#e0dddc] flex items-center justify-between gap-4">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 font-mono text-xs tracking-[0.12em] uppercase text-stone-600 hover:text-primary transition-colors"
          >
            <ArrowLeft
              className="size-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span>Back to Home</span>
          </Link>

          <span className="font-hand text-xl text-stone-600">
            more shipping soon!
          </span>
        </div>
      </div>
    </section>
  );
}
