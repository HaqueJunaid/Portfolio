import type { ReactNode } from "react";

export type EaseCurve = [number, number, number, number];

export interface ViewportConfig {
  readonly once: boolean;
  readonly amount: number;
}

export interface PreloaderContextValue {
  isReady: boolean;
  markReady: () => void;
}

export interface DraggableItemProps {
  children: ReactNode;
  className?: string;
  label: string;
}

export interface NavLinkItem {
  label: string;
  link: string;
  sectionId: string | null;
}

export interface PillStyle {
  left: number;
  top: number;
  width: number;
  height: number;
  ready: boolean;
  animate: boolean;
}

export type PillGeometry = PillStyle;

export interface StackChipItem {
  label: string;
  className: string;
  delay: number;
}

export interface AboutMetricItem {
  value: string;
  label: string;
  dot: string;
}

export interface FocusTagItem {
  label: string;
  className: string;
}

export interface PhotoPlaceholderProps {
  icon: ReactNode;
  slotLabel: string;
  aspectClass?: string;
}

export type StackTabId = "devops" | "backend" | "frontend";

export interface SkillItem {
  name: string;
  experience: string;
  focus: string;
  code: string;
}

export interface StackCategory {
  id: StackTabId;
  label: string;
  description: string;
  workflow: string;
  accentDot: string;
  accentBadge: string;
  hoverShadow: string;
  gridColsClass: string;
  icon: StackTabId;
  skills: SkillItem[];
}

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

export interface FolderTabProps {
  label: string;
  borderBgClass: string;
  fillBgClass: string;
  textClass: string;
  positionClass?: string;
  flushLeft?: boolean;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  initials: string;
  badgeColor: string;
}

export interface FaqItem {
  id: string;
  number: string;
  question: string;
  answer: string;
}

export interface QuickLinkItem {
  label: string;
  href: string;
}

export interface Point {
  x: number;
  y: number;
}

export interface TrailPoint extends Point {
  t: number;
}

export interface Stroke {
  id: number;
  color: string;
  width: number;
  points: Point[];
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
}

export interface InkColorOption {
  label: string;
  value: string;
}

export interface TechLogoProps {
  name: string;
  className?: string;
}

export interface BageInterface {
  label: string | number | null;
  type: "green" | "blue" | "yellow" | "numeric" | null;
  circle: boolean | null | undefined;
}

export interface DotColors {
  color:
    | "green"
    | "blue"
    | "yellow"
    | "red"
    | "orange"
    | "purple"
    | "pink"
    | "gray"
    | "black"
    | "white";
}
