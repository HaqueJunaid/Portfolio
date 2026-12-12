export type PreviewVariant =
  | "wresumes"
  | "nooter"
  | "cloud"
  | "pipeline"
  | "metrics";

export interface ProjectItem {
  id: string;
  tabLabel: string;
  tabOffsetClass: string;
  isFlushLeft?: boolean;
  category: string;
  archiveCategory: string;
  title: string;
  description: string;
  archiveDescription: string;
  tags: string[];
  ctaLabel: string;
  archiveCtaLabel: string;
  href: string;
  preview: PreviewVariant;
  cardClass: string;
  tabFillBgClass: string;
  tabBorderBgClass: string;
  tabTextClass: string;
  categoryClass: string;
  titleClass: string;
  descClass: string;
  tagClass: string;
  ctaClass: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "01",
    tabLabel: "+ PROJECT 01",
    tabOffsetClass: "left-0",
    isFlushLeft: true,
    category: "AI · FULL-STACK",
    archiveCategory: "AI · FULL-STACK",
    title: "WResumes",
    description:
      "AI-powered resume analyzer and portfolio optimization platform with automated scoring and actionable feedback.",
    archiveDescription:
      "AI-powered resume analyzer and portfolio optimization platform delivering structured ATS scoring and targeted rewrite suggestions.",
    tags: ["Next.js", "Tailwind CSS", "OpenAI API", "DevOps"],
    ctaLabel: "VIEW PROJECT",
    archiveCtaLabel: "LIVE DEMO",
    href: "/work",
    preview: "wresumes",
    cardClass: "bg-[#bce3fa] border-[#9bcde9]",
    tabFillBgClass: "bg-[#bce3fa]",
    tabBorderBgClass: "bg-[#9bcde9]",
    tabTextClass: "text-sky-950",
    categoryClass: "text-sky-950/75",
    titleClass: "text-stone-950",
    descClass: "text-stone-800",
    tagClass: "bg-white/90 border-[#9bcde9] text-stone-800",
    ctaClass: "text-stone-950 border-stone-950/40 hover:border-stone-950",
  },
  {
    id: "02",
    tabLabel: "+ PROJECT 02",
    tabOffsetClass: "left-[16%] sm:left-[20%]",
    category: "PRODUCT · MERN",
    archiveCategory: "PRODUCT · MERN",
    title: "Nooter",
    description:
      "Advanced notes application with clean markdown styling, instant search, and distraction-free keyboard workflows.",
    archiveDescription:
      "Advanced notes application with clean markdown styling, instant full-text search, and keyboard-first organization.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB"],
    ctaLabel: "VIEW PROJECT",
    archiveCtaLabel: "LIVE DEMO",
    href: "/work",
    preview: "nooter",
    cardClass: "bg-[#16181d] border-[#2c303a]",
    tabFillBgClass: "bg-[#16181d]",
    tabBorderBgClass: "bg-[#2c303a]",
    tabTextClass: "text-stone-200",
    categoryClass: "text-amber-300/90",
    titleClass: "text-[#faf9f6]",
    descClass: "text-stone-300",
    tagClass: "bg-[#232730] border-[#353a47] text-stone-200",
    ctaClass: "text-amber-300 border-amber-300/45 hover:border-amber-300",
  },
  {
    id: "03",
    tabLabel: "+ PROJECT 03",
    tabOffsetClass: "left-[32%] sm:left-[38%]",
    category: "DEVOPS · INFRASTRUCTURE",
    archiveCategory: "DEVOPS · CLOUD",
    title: "Cloud Sandbox",
    description:
      "Automated AWS multi-region infrastructure deployment template with zero-downtime provisioning and containerized environments.",
    archiveDescription:
      "Automated AWS multi-region infrastructure deployment template with zero-downtime provisioning and containerized environments.",
    tags: ["Terraform", "Docker", "GitHub Actions", "AWS"],
    ctaLabel: "VIEW ARCHITECTURE",
    archiveCtaLabel: "ARCHITECTURE",
    href: "/work",
    preview: "cloud",
    cardClass: "bg-[#fde047] border-[#e5c428]",
    tabFillBgClass: "bg-[#fde047]",
    tabBorderBgClass: "bg-[#e5c428]",
    tabTextClass: "text-stone-950",
    categoryClass: "text-stone-900/75",
    titleClass: "text-stone-950",
    descClass: "text-stone-800",
    tagClass: "bg-white/90 border-[#e5c428] text-stone-900",
    ctaClass: "text-stone-950 border-stone-950/40 hover:border-stone-950",
  },
  {
    id: "04",
    tabLabel: "+ PROJECT 04",
    tabOffsetClass: "left-[10%] sm:left-[14%]",
    category: "ORCHESTRATION · AUTOMATION",
    archiveCategory: "ORCHESTRATION · CI/CD",
    title: "CI/CD Pipeline Harness",
    description:
      "Self-healing enterprise orchestration deployment pipeline built for automated rollbacks, canary releases, and cluster observability.",
    archiveDescription:
      "Self-healing enterprise orchestration deployment pipeline built for automated rollbacks, canary releases, and cluster observability.",
    tags: ["Jenkins", "Ansible", "Kubernetes", "GitLab CI"],
    ctaLabel: "VIEW PIPELINE",
    archiveCtaLabel: "WALKTHROUGH",
    href: "/work",
    preview: "pipeline",
    cardClass: "bg-white border-[#dcd8d3]",
    tabFillBgClass: "bg-white",
    tabBorderBgClass: "bg-[#dcd8d3]",
    tabTextClass: "text-stone-700",
    categoryClass: "text-stone-500",
    titleClass: "text-stone-950",
    descClass: "text-stone-600",
    tagClass: "bg-[#f5f3ef] border-[#e0dddc] text-stone-700",
    ctaClass: "text-stone-950 border-stone-950/35 hover:border-stone-950",
  },
  {
    id: "05",
    tabLabel: "+ PROJECT 05",
    tabOffsetClass: "left-[24%] sm:left-[28%]",
    category: "OBSERVABILITY · TELEMETRY",
    archiveCategory: "OBSERVABILITY · TELEMETRY",
    title: "Metrics Collector",
    description:
      "Distributed microservices monitoring dashboard prototype with low-latency telemetry streaming and automated alerting thresholds.",
    archiveDescription:
      "Distributed microservices monitoring dashboard prototype with low-latency telemetry streaming and automated alerting thresholds.",
    tags: ["Go", "gRPC", "Prometheus", "Docker"],
    ctaLabel: "VIEW TELEMETRY",
    archiveCtaLabel: "TELEMETRY",
    href: "/work",
    preview: "metrics",
    cardClass: "bg-[#bdf4cd] border-[#8cdba3]",
    tabFillBgClass: "bg-[#bdf4cd]",
    tabBorderBgClass: "bg-[#8cdba3]",
    tabTextClass: "text-emerald-950",
    categoryClass: "text-emerald-950/75",
    titleClass: "text-stone-950",
    descClass: "text-stone-800",
    tagClass: "bg-white/90 border-[#8cdba3] text-stone-800",
    ctaClass: "text-stone-950 border-stone-950/40 hover:border-stone-950",
  },
];

interface FolderTabProps {
  label: string;
  borderBgClass: string;
  fillBgClass: string;
  textClass: string;
  positionClass?: string;
  flushLeft?: boolean;
}

export function FolderTab({
  label,
  borderBgClass,
  fillBgClass,
  textClass,
  positionClass = "left-0",
  flushLeft = false,
}: FolderTabProps) {
  return (
    <div className={`absolute top-0 z-10 h-[34px] ${positionClass}`}>
      <div className="relative h-full px-7 sm:px-9 flex items-center">
        <div
          aria-hidden="true"
          className={`absolute inset-0 ${borderBgClass} ${
            flushLeft ? "rounded-tl-2xl" : ""
          }`}
          style={{
            clipPath: flushLeft
              ? "polygon(0 0, calc(100% - 16px) 0, 100% 100%, 0 100%)"
              : "polygon(14px 0, calc(100% - 14px) 0, 100% 100%, 0 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className={`absolute top-[1px] right-[1px] bottom-0 left-[1px] ${fillBgClass} ${
            flushLeft ? "rounded-tl-[15px]" : ""
          }`}
          style={{
            clipPath: flushLeft
              ? "polygon(0 0, calc(100% - 15.5px) 0, 100% 100%, 0 100%)"
              : "polygon(13.5px 0, calc(100% - 13.5px) 0, 100% 100%, 0 100%)",
          }}
        />
        <span
          className={`relative z-10 font-mono text-[10px] sm:text-[11px] tracking-[0.14em] uppercase ${textClass}`}
        >
          {label}
        </span>
      </div>
    </div>
  );
}

export function ProjectPreview({ variant }: { variant: PreviewVariant }) {
  if (variant === "wresumes") {
    return (
      <div className="h-full w-full bg-[#16191f] text-stone-100 p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-rose-400" />
            <span className="size-2 rounded-full bg-amber-300" />
            <span className="size-2 rounded-full bg-emerald-400" />
          </div>
          <span className="font-mono text-[10px] text-stone-400">
            wresumes.app/analyze
          </span>
        </div>
        <div className="grid grid-cols-12 gap-3 my-auto py-3 items-center">
          <div className="col-span-5 rounded-lg bg-white/5 border border-white/10 p-3 flex flex-col items-center justify-center">
            <div className="size-16 rounded-full border-4 border-sky-400 flex items-center justify-center font-head text-xl text-white">
              92%
            </div>
            <span className="mt-2 font-mono text-[9px] tracking-wider uppercase text-sky-300">
              ATS SCORE
            </span>
          </div>
          <div className="col-span-7 space-y-2.5">
            {["Impact Metrics", "Keyword Fit", "Clarity & Layout"].map(
              (item, idx) => (
                <div key={item} className="space-y-1">
                  <div className="flex justify-between font-mono text-[9px] text-stone-300">
                    <span>{item}</span>
                    <span>{94 - idx * 4}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-sky-400"
                      style={{ width: `${94 - idx * 4}%` }}
                    />
                  </div>
                </div>
              )
            )}
          </div>
        </div>
        <div className="flex items-center justify-between font-mono text-[9px] text-emerald-300">
          <span>+ 6 ACTIONABLE SUGGESTIONS</span>
          <span>READY</span>
        </div>
      </div>
    );
  }

  if (variant === "nooter") {
    return (
      <div className="h-full w-full bg-[#faf9f6] text-stone-900 p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-stone-200 pb-2.5">
          <span className="font-mono text-[10px] text-stone-500">
            notes / architecture.md
          </span>
          <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-stone-900 text-white">
            CMD + K
          </span>
        </div>
        <div className="grid grid-cols-12 gap-3 my-auto py-2 h-full">
          <div className="col-span-4 border-r border-stone-200 pr-2 space-y-2 pt-1">
            {["System Design", "Sprint Notes", "CLI Cheatsheet", "API Keys"].map(
              (note, idx) => (
                <div
                  key={note}
                  className={`px-2 py-1 rounded text-[10px] font-mono truncate ${
                    idx === 0
                      ? "bg-amber-200 text-stone-950 font-medium"
                      : "text-stone-500"
                  }`}
                >
                  {note}
                </div>
              )
            )}
          </div>
          <div className="col-span-8 pt-1 space-y-2">
            <p className="font-head text-sm text-stone-900"># Event Queue</p>
            <div className="h-2 w-11/12 rounded bg-stone-200" />
            <div className="h-2 w-4/5 rounded bg-stone-200" />
            <div className="mt-2 rounded bg-stone-900 text-emerald-300 font-mono text-[9px] p-2">
              npm run sync --instant
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "cloud") {
    return (
      <div
        className="h-full w-full bg-[#f5f4ef] text-stone-900 p-4 flex flex-col justify-between"
        style={{
          backgroundImage: "radial-gradient(#d6d3cb 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-wider text-stone-600 bg-white px-2 py-0.5 rounded border border-stone-300">
            AWS MULTI-REGION VPC
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[9px] text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
            <span className="size-1.5 rounded-full bg-emerald-600" />
            HEALTHY
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2.5 my-auto py-3">
          {[
            { name: "ALB EDGE", sub: "us-east / eu-west" },
            { name: "ECS CLUSTER", sub: "6 containers" },
            { name: "TERRAFORM", sub: "0 drift" },
          ].map((node) => (
            <div
              key={node.name}
              className="rounded-lg bg-white border border-stone-300 p-2.5 shadow-xs flex flex-col justify-between"
            >
              <span className="size-2 rounded-full bg-amber-400 border border-amber-700" />
              <div className="mt-3">
                <p className="font-mono text-[10px] font-medium text-stone-900">
                  {node.name}
                </p>
                <p className="font-sans text-[10px] text-stone-500 mt-0.5">
                  {node.sub}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between font-mono text-[9px] text-stone-600">
          <span>BLUE / GREEN DEPLOY</span>
          <span>99.99% UPTIME</span>
        </div>
      </div>
    );
  }

  if (variant === "pipeline") {
    return (
      <div className="h-full w-full bg-[#18181b] text-stone-100 p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <span className="font-mono text-[10px] text-stone-300">
            PRODUCTION PIPELINE #482
          </span>
          <span className="font-mono text-[9px] text-emerald-400">
            CANARY PASSED
          </span>
        </div>
        <div className="flex items-center justify-between gap-2 my-auto py-4">
          {["BUILD", "TEST", "CANARY", "DEPLOY"].map((stage, idx) => (
            <div key={stage} className="flex items-center gap-2 flex-1">
              <div className="w-full rounded-md bg-white/5 border border-emerald-500/40 px-2 py-2.5 text-center">
                <span className="inline-block size-2 rounded-full bg-emerald-400 mb-1" />
                <p className="font-mono text-[9px] tracking-wider text-stone-200">
                  {stage}
                </p>
              </div>
              {idx < 3 && (
                <span className="font-mono text-xs text-stone-500">&rarr;</span>
              )}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between font-mono text-[9px] text-stone-400">
          <span>AUTO-ROLLBACK: ARMED</span>
          <span>DURATION: 1m 42s</span>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full bg-[#11161b] text-stone-100 p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <span className="font-mono text-[10px] text-emerald-300">
          TELEMETRY STREAM · gRPC
        </span>
        <span className="font-mono text-[9px] text-stone-400">LIVE</span>
      </div>
      <div className="my-auto py-2 space-y-3">
        <svg viewBox="0 0 260 64" aria-hidden="true" className="w-full h-14">
          <path
            d="M 4 50 L 32 42 L 58 46 L 86 24 L 114 34 L 144 18 L 172 28 L 200 12 L 228 22 L 256 14"
            fill="none"
            stroke="#34d399"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 4 56 L 36 52 L 72 54 L 108 44 L 144 48 L 180 38 L 216 42 L 256 36"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity="0.8"
          />
        </svg>
        <div className="grid grid-cols-3 gap-2">
          {[
            { k: "P99 LATENCY", v: "14ms" },
            { k: "THROUGHPUT", v: "12.4k/s" },
            { k: "ERROR RATE", v: "0.01%" },
          ].map((stat) => (
            <div
              key={stat.k}
              className="rounded bg-white/5 border border-white/10 px-2 py-1.5"
            >
              <p className="font-mono text-[8px] text-stone-400">{stat.k}</p>
              <p className="font-head text-sm text-white mt-0.5">{stat.v}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
