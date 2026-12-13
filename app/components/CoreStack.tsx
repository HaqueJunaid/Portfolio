"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ArrowUpRight, CloudCog, LayoutGrid, ServerCog } from "lucide-react";
import { motion } from "motion/react";
import TechLogo from "./TechLogo";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, amount: 0.15 } as const;

type StackTabId = "devops" | "backend" | "frontend";

interface SkillItem {
  name: string;
  experience: string;
  focus: string;
  code: string;
}

interface StackCategory {
  id: StackTabId;
  label: string;
  description: string;
  workflow: string;
  accentDot: string;
  accentBadge: string;
  hoverShadow: string;
  gridColsClass: string;
  icon: "devops" | "backend" | "frontend";
  skills: SkillItem[];
}

const STACK_CATEGORIES: StackCategory[] = [
  {
    id: "devops",
    label: "DevOps & Cloud",
    description:
      "Deploying automated CI/CD pipelines, containerized architectures, and scaling multi-region cloud infrastructure.",
    workflow: "Provision with IaC -> Containerize -> Zero-Downtime Rollout",
    accentDot: "bg-amber-400 border-amber-800",
    accentBadge: "bg-amber-200/80 border-amber-300/80 text-amber-950",
    hoverShadow: "hover:shadow-[3px_3px_0_#ea580c]",
    gridColsClass: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5",
    icon: "devops",
    skills: [
      { name: "Linux", experience: "3 yrs exp", focus: "OS & Shell", code: "LNX" },
      { name: "Docker", experience: "2 yrs exp", focus: "Containers", code: "DCK" },
      { name: "Kubernetes", experience: "2 yrs exp", focus: "Orchestration", code: "K8S" },
      { name: "AWS", experience: "2 yrs exp", focus: "Cloud Infra", code: "AWS" },
      { name: "Google Cloud", experience: "2 yrs exp", focus: "Cloud Platform", code: "GCP" },
      { name: "Terraform", experience: "2 yrs exp", focus: "Infra as Code", code: "TFR" },
      { name: "Ansible", experience: "3 yrs exp", focus: "Config Mgmt", code: "ANS" },
      { name: "Jenkins", experience: "2 yrs exp", focus: "CI Automation", code: "JNK" },
      { name: "GitLab CI", experience: "2 yrs exp", focus: "Pipelines", code: "GLB" },
      { name: "Git & GitHub", experience: "3 yrs exp", focus: "SCM & Actions", code: "GIT" },
    ],
  },
  {
    id: "backend",
    label: "Backend & APIs",
    description:
      "Designing resilient APIs, low-latency microservices, and reliable data layers built for scale.",
    workflow: "Schema Design -> Typed Services -> Telemetry & Caching",
    accentDot: "bg-sky-500 border-sky-800",
    accentBadge: "bg-sky-200/80 border-sky-300/80 text-sky-950",
    hoverShadow: "hover:shadow-[3px_3px_0_#0284c7]",
    gridColsClass: "grid-cols-2 sm:grid-cols-4",
    icon: "backend",
    skills: [
      { name: "Node.js", experience: "4 yrs exp", focus: "Runtime", code: "NOD" },
      { name: "TypeScript", experience: "3 yrs exp", focus: "Type Safety", code: "TSX" },
      { name: "Express.js", experience: "3 yrs exp", focus: "REST APIs", code: "EXP" },
      { name: "Go", experience: "2 yrs exp", focus: "Microservices", code: "GOL" },
      { name: "PostgreSQL", experience: "3 yrs exp", focus: "Relational DB", code: "SQL" },
      { name: "MongoDB", experience: "3 yrs exp", focus: "Document DB", code: "MDB" },
      { name: "Redis", experience: "2 yrs exp", focus: "Caching & Queues", code: "RDS" },
      { name: "Nginx", experience: "3 yrs exp", focus: "Reverse Proxy", code: "NGX" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend & UX",
    description:
      "Crafting fast, accessible interfaces and component systems with tactile motion and clean ergonomics.",
    workflow: "Design Tokens -> Accessible UI -> Edge Optimization",
    accentDot: "bg-emerald-500 border-emerald-800",
    accentBadge: "bg-emerald-200/80 border-emerald-300/80 text-emerald-950",
    hoverShadow: "hover:shadow-[3px_3px_0_#059669]",
    gridColsClass: "grid-cols-2 sm:grid-cols-4",
    icon: "frontend",
    skills: [
      { name: "React.js", experience: "4 yrs exp", focus: "UI Library", code: "RCT" },
      { name: "Next.js", experience: "3 yrs exp", focus: "App Router & SSR", code: "NXT" },
      { name: "Tailwind CSS", experience: "3 yrs exp", focus: "Design Systems", code: "TW4" },
      { name: "JavaScript", experience: "4 yrs exp", focus: "ESNext / DOM", code: "JS" },
      { name: "HTML5 & CSS3", experience: "4 yrs exp", focus: "Semantics & Grid", code: "WEB" },
      { name: "Motion & SVG", experience: "2 yrs exp", focus: "Micro-Motion", code: "SVG" },
      { name: "Figma", experience: "2 yrs exp", focus: "UI Prototyping", code: "FIG" },
      { name: "Accessibility", experience: "3 yrs exp", focus: "WCAG & ARIA", code: "A11Y" },
    ],
  },
];

function CategoryIcon({ icon }: { icon: StackCategory["icon"] }) {
  if (icon === "devops") {
    return <CloudCog className="size-3.5 shrink-0" aria-hidden="true" />;
  }
  if (icon === "backend") {
    return <ServerCog className="size-3.5 shrink-0" aria-hidden="true" />;
  }
  return <LayoutGrid className="size-3.5 shrink-0" aria-hidden="true" />;
}

interface PillGeometry {
  left: number;
  top: number;
  width: number;
  height: number;
  ready: boolean;
  animate: boolean;
}

export default function CoreStack() {
  const [activeTab, setActiveTab] = useState<StackTabId>("devops");
  const tabListRef = useRef<HTMLDivElement | null>(null);
  const tabButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const hasMeasuredRef = useRef(false);

  const [pill, setPill] = useState<PillGeometry>({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    ready: false,
    animate: false,
  });

  const activeIndex = STACK_CATEGORIES.findIndex((cat) => cat.id === activeTab);
  const activeCategory = STACK_CATEGORIES[activeIndex] ?? STACK_CATEGORIES[0];

  const updatePill = useCallback(
    (animate: boolean) => {
      const btn = tabButtonRefs.current[activeIndex];
      if (!btn) return;

      setPill({
        left: btn.offsetLeft,
        top: btn.offsetTop,
        width: btn.offsetWidth,
        height: btn.offsetHeight,
        ready: true,
        animate,
      });
    },
    [activeIndex]
  );

  useLayoutEffect(() => {
    const shouldAnimate = hasMeasuredRef.current;
    updatePill(shouldAnimate);
    hasMeasuredRef.current = true;
  }, [updatePill]);

  useEffect(() => {
    const listEl = tabListRef.current;
    if (!listEl) return;

    const handleResize = () => updatePill(false);
    const observer = new ResizeObserver(handleResize);
    observer.observe(listEl);

    document.fonts?.ready.then(() => updatePill(false));

    return () => observer.disconnect();
  }, [updatePill]);

  return (
    <section
      id="stack"
      aria-labelledby="core-stack-heading"
      className="w-full px-3 sm:px-4 py-12 sm:py-18 lg:py-22 scroll-mt-24"
    >
      <div className="w-[94%] sm:w-[90%] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.5, ease: EASE }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8"
        >
          <div className="flex flex-col items-start">
            <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-stone-500">
              TECHNICAL TOOLKIT
            </span>

            <div className="relative mt-2">
              <h2
                id="core-stack-heading"
                className="font-head text-4xl sm:text-5xl md:text-[3.25rem] leading-none tracking-[0.02em] uppercase text-primary"
              >
                CORE STACK
              </h2>
              <svg
                viewBox="0 0 220 12"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="w-full h-2.5 mt-1 text-[#ea580c]"
              >
                <motion.path
                  d="M 2 7 Q 100 2 216 7"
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
              tools of the trade
            </span>
            <span className="font-mono text-[11px] sm:text-xs tracking-[0.14em] uppercase text-stone-500">
              {String(activeCategory.skills.length).padStart(2, "0")} TOOLS IN{" "}
              {activeCategory.label}
            </span>
          </div>
        </motion.div>

        {/* Interactive Tab Switcher with Sliding Yellow Pill */}
        <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-between gap-4">
          <div
            ref={tabListRef}
            role="tablist"
            aria-label="Technical skill categories"
            className="relative flex w-full sm:w-auto overflow-x-auto items-center gap-1 p-1.5 rounded-lg bg-[#f4f2ed] border border-[#dcd8d3]"
          >
            {pill.ready && (
              <span
                aria-hidden="true"
                style={{
                  transform: `translate3d(${pill.left}px, ${pill.top}px, 0)`,
                  width: `${pill.width}px`,
                  height: `${pill.height}px`,
                }}
                className={`absolute top-0 left-0 rounded-md bg-yellow-300 border border-amber-400/70 pointer-events-none ${pill.animate
                    ? "transition-[transform,width,height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                    : ""
                  }`}
              />
            )}

            {STACK_CATEGORIES.map((category, index) => {
              const isSelected = category.id === activeTab;
              return (
                <button
                  key={category.id}
                  ref={(el) => {
                    tabButtonRefs.current[index] = el;
                  }}
                  role="tab"
                  type="button"
                  id={`stack-tab-${category.id}`}
                  aria-selected={isSelected}
                  aria-controls={`stack-panel-${category.id}`}
                  onClick={(e) => {
                    setActiveTab(category.id);
                    e.currentTarget.scrollIntoView({
                      behavior: "smooth",
                      inline: "center",
                      block: "nearest",
                    });
                  }}
                  className={`relative z-10 shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-md font-sans text-xs sm:text-sm font-medium cursor-pointer transition-colors duration-200 ${isSelected
                      ? `${!pill.ready ? "bg-yellow-300 " : ""}text-stone-950`
                      : "text-stone-600 hover:text-stone-950"
                    }`}
                >
                  <CategoryIcon icon={category.icon} />
                  <span>{category.label}</span>
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.5 rounded ${isSelected
                        ? "bg-stone-950/10 text-stone-900"
                        : "bg-stone-200/70 text-stone-500"
                      }`}
                  >
                    {String(category.skills.length).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>

          <span className="hidden lg:inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] uppercase text-stone-500">
            <span
              className={`size-2 rounded-full border ${activeCategory.accentDot}`}
              aria-hidden="true"
            />
            <span>ACTIVE TAB: {activeCategory.label}</span>
          </span>
        </div>

        {/* Active Tab Panel Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
          role="tabpanel"
          id={`stack-panel-${activeCategory.id}`}
          aria-labelledby={`stack-tab-${activeCategory.id}`}
          className="mt-5 sm:mt-6 bg-white border border-[#dcd8d3] rounded-2xl p-4 sm:p-8 lg:p-10 shadow-[0_3px_0_rgba(24,24,27,0.04)]"
        >
          {/* Card Top Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#efede9]">
            <p className="font-sans text-[13px] sm:text-base leading-[1.75] sm:leading-relaxed text-stone-600 sm:text-stone-700 max-w-2xl">
              {activeCategory.description}
            </p>

            <div className="flex items-center gap-2 self-start lg:self-center shrink-0">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md border font-mono text-[9px] sm:text-[10px] tracking-[0.12em] uppercase ${activeCategory.accentBadge}`}
              >
                <span
                  className={`size-1.5 rounded-full border ${activeCategory.accentDot}`}
                  aria-hidden="true"
                />
                {activeCategory.label}
              </span>
            </div>
          </div>

          {/* Skills Grid */}
          <div
            key={activeCategory.id}
            className={`mt-5 sm:mt-7 grid ${activeCategory.gridColsClass} gap-2.5 sm:gap-4`}
          >
            {activeCategory.skills.map((skill, idx) => (
              <motion.div
                key={skill.name}
                title={skill.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, delay: idx * 0.03, ease: EASE }}
                className={`group min-w-0 overflow-hidden rounded-xl border border-[#e2dfd9] bg-[#faf9f6] p-3.5 sm:p-5 flex flex-col items-center justify-center text-center sm:items-stretch sm:justify-between sm:text-left min-h-[96px] sm:min-h-[118px] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:border-primary ${activeCategory.hoverShadow}`}
              >
                <div className="flex items-center justify-center sm:justify-between gap-2 min-w-0">
                  <span className="shrink-0 size-10 sm:size-9 rounded-lg bg-white border border-[#e0dddc] flex items-center justify-center group-hover:border-stone-400 transition-colors">
                    <TechLogo name={skill.name} className="size-6 sm:size-5" />
                  </span>
                  <span className="hidden sm:block min-w-0 truncate text-right font-mono text-[10px] tracking-wide text-stone-400 uppercase">
                    {skill.focus}
                  </span>
                </div>

                <div className="mt-2.5 sm:mt-4 min-w-0">
                  <h3 className="sr-only sm:not-sr-only font-sans text-[17px] font-semibold text-primary leading-snug">
                    {skill.name}
                  </h3>
                  <p className="sm:mt-1 font-mono text-[11px] sm:text-xs text-stone-500">
                    {skill.experience}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom Workflow Footer */}
          <div className="mt-7 pt-5 border-t border-[#efede9] flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.1em] uppercase text-stone-500">
              WORKFLOW: {activeCategory.workflow}
            </span>
            <a
              href="#work"
              className="group inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] tracking-[0.12em] uppercase text-stone-700 hover:text-primary transition-colors"
            >
              <span>See projects using this stack</span>
              <ArrowUpRight
                className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
