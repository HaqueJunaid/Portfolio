import type {
  AboutMetricItem,
  DotColors,
  EaseCurve,
  FaqItem,
  FocusTagItem,
  InkColorOption,
  NavLinkItem,
  ProjectItem,
  QuickLinkItem,
  StackCategory,
  StackChipItem,
  TestimonialItem,
  ViewportConfig,
} from "./types";

export const EASE: EaseCurve = [0.22, 1, 0.36, 1];
export const VIEWPORT: ViewportConfig = { once: true, amount: 0.18 };
export const VIEWPORT_EARLY: ViewportConfig = { once: true, amount: 0.15 };
export const VIEWPORT_FOOTER: ViewportConfig = { once: true, amount: 0.2 };

export const NAV_LINKS: NavLinkItem[] = [
  {
    label: "Home",
    link: "/",
    sectionId: null,
  },
  {
    label: "About",
    link: "/#about",
    sectionId: "about",
  },
  {
    label: "Work",
    link: "/work",
    sectionId: "work",
  },
  {
    label: "Stack",
    link: "/#stack",
    sectionId: "stack",
  },
  {
    label: "FAQS",
    link: "/#faqs",
    sectionId: "faqs",
  },
];

export const STACK_CHIPS: StackChipItem[] = [
  {
    label: "FULL-STACK",
    className: "bg-sky-200/85 border-sky-300/80 text-sky-950 -rotate-2",
    delay: 0.15,
  },
  {
    label: "DEVOPS",
    className: "bg-emerald-200/85 border-emerald-300/80 text-emerald-950 rotate-1",
    delay: 0.26,
  },
  {
    label: "CLOUD",
    className: "bg-amber-200/90 border-amber-300/80 text-amber-950 -rotate-1",
    delay: 0.36,
  },
];

export const METRICS: AboutMetricItem[] = [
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

export const FOCUS_TAGS: FocusTagItem[] = [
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

export const TECH_FILTERS: string[] = [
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

export const STACK_CATEGORIES: StackCategory[] = [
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

export const TESTIMONIALS: TestimonialItem[] = [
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

export const FAQS: FaqItem[] = [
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

export const SITE_NAME = "JUNAID.DEV";
export const SITE_TITLE = "Junaid Haque — Full-Stack & DevOps Engineer";
export const SITE_DESCRIPTION =
  "Building resilient, scalable web platforms and automated cloud infrastructure—crafting seamless user experiences backed by rock-solid DevOps.";
export const WORK_PAGE_TITLE = "Junaid Haque — Projects Showcase";
export const WORK_PAGE_DESCRIPTION =
  "Full-stack web platforms, automated cloud infrastructure templates, and distributed observability tools by Junaid Haque.";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

export const OG_TECH_CHIPS: string[] = [
  "NEXT.JS",
  "REACT",
  "TYPESCRIPT",
  "NODE.JS",
  "GO",
  "POSTGRES",
  "DOCKER",
  "KUBERNETES",
  "AWS",
  "TERRAFORM",
  "ANSIBLE",
  "CI/CD",
];

export const EMAIL = "junaidcodes404@gmail.com";

export const QUICK_LINKS: QuickLinkItem[] = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#stack" },
  { label: "FAQs", href: "#faqs" },
];

export const TRAIL_TTL_MS = 620;
export const MAX_TRAIL_LENGTH_PX = 250;
export const ERASER_RADIUS_PX = 20;
export const EMA_ALPHA = 0.55;
export const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, label, [role="button"], [role="tab"], [data-no-draw]';

export const INK_COLORS: InkColorOption[] = [
  { label: "Graphite", value: "#18181b" },
  { label: "Orange", value: "#ea580c" },
  { label: "Cobalt", value: "#2563eb" },
  { label: "Emerald", value: "#059669" },
];

export const DOT_COLOR_CLASSES: Record<DotColors["color"], string> = {
  green: "border-green-800 bg-green-200",
  blue: "border-blue-800 bg-blue-200",
  yellow: "border-yellow-800 bg-yellow-200",
  red: "border-red-800 bg-red-200",
  orange: "border-orange-800 bg-orange-200",
  purple: "border-purple-800 bg-purple-200",
  pink: "border-pink-800 bg-pink-200",
  gray: "border-gray-800 bg-gray-200",
  black: "border-neutral-800 bg-neutral-200",
  white: "border-neutral-800 bg-white",
};
