"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Download, FolderGit2 } from "lucide-react";
import { motion } from "motion/react";
import { usePreloaderReady } from "./MotionProvider";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface DraggableItemProps {
  children: React.ReactNode;
  className?: string;
  label: string;
}

function DraggableItem({ children, className = "", label }: DraggableItemProps) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragOriginRef = useRef<{ x: number; y: number } | null>(null);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragOriginRef.current = {
      x: e.clientX - offset.x,
      y: e.clientY - offset.y,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragOriginRef.current) return;
    setOffset({
      x: e.clientX - dragOriginRef.current.x,
      y: e.clientY - dragOriginRef.current.y,
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragOriginRef.current) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragOriginRef.current = null;
    setIsDragging(false);
  };

  const handleDoubleClick = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div
      data-no-draw="true"
      data-draggable="true"
      aria-label={`${label} (drag to move, double-click to reset)`}
      title="Drag to move (double-click to reset)"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onDoubleClick={handleDoubleClick}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      }}
      className={`select-none touch-none ${
        isDragging
          ? "relative z-30 scale-105 cursor-grabbing"
          : "relative z-20 cursor-grab transition-transform duration-200 ease-out"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function TargetDoodle() {
  return (
    <svg
      viewBox="0 0 36 36"
      aria-hidden="true"
      className="size-6 sm:size-7 shrink-0"
    >
      <circle cx="18" cy="18" r="15" fill="#059669" stroke="#064e3b" strokeWidth="2" />
      <circle cx="18" cy="18" r="9" fill="#faf9f6" />
      <circle cx="18" cy="18" r="4.2" fill="#059669" />
    </svg>
  );
}

function FlowerDoodle() {
  return (
    <svg
      viewBox="0 0 36 36"
      aria-hidden="true"
      className="size-6 sm:size-7 shrink-0"
    >
      <g transform="translate(18 18)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <ellipse
            key={angle}
            cx="0"
            cy="-9.5"
            rx="3.6"
            ry="6.6"
            fill="#f43f8e"
            transform={`rotate(${angle})`}
          />
        ))}
        <circle cx="0" cy="0" r="2.8" fill="#18181b" />
      </g>
    </svg>
  );
}

export default function Hero() {
  const isReady = usePreloaderReady();

  return (
    <section
      aria-label="Hero"
      className="relative w-full min-h-[calc(100svh-64px)] flex flex-col justify-between overflow-x-clip px-3 sm:px-4 pt-4 sm:pt-8 pb-6"
    >
      {/* Left Edge: Right Half of Cheeky Tongue-Out Sketch Looking Right */}
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none select-none absolute left-0 top-1/2 -translate-y-1/2 h-[116%] aspect-[3/8] max-w-[30vw] overflow-hidden"
      >
        <motion.div
          initial={{ opacity: 0, x: -36 }}
          animate={isReady ? { opacity: 1, x: 0 } : { opacity: 0, x: -36 }}
          transition={{ duration: 0.75, delay: 0.14, ease: EASE }}
          className="h-full w-full"
        >
          <div className="relative h-full w-[200%] -translate-x-1/2 scale-[1.08] origin-center">
            <Image
              src="/junaid-left-sketch.png"
              alt=""
              fill
              sizes="50vw"
              preload
              className="object-contain object-center opacity-85"
            />
          </div>
        </motion.div>
      </div>

      {/* Right Edge: Left Half of Laughing Sketch Looking Left */}
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none select-none absolute right-0 top-1/2 -translate-y-1/2 h-[116%] aspect-[3/8] max-w-[30vw] overflow-hidden"
      >
        <motion.div
          initial={{ opacity: 0, x: 36 }}
          animate={isReady ? { opacity: 1, x: 0 } : { opacity: 0, x: 36 }}
          transition={{ duration: 0.75, delay: 0.14, ease: EASE }}
          className="h-full w-full"
        >
          <div className="relative h-full w-[200%] translate-x-0 scale-[1.08] origin-center">
            <Image
              src="/junaid-right-sketch.png"
              alt=""
              fill
              sizes="50vw"
              preload
              className="object-contain object-center opacity-85"
            />
          </div>
        </motion.div>
      </div>

      <div className="relative z-10 w-[94%] sm:w-[90%] mx-auto flex-1 mt-10 sm:mt-0 flex flex-col items-center justify-center">
        {/* Top Pastel Role & Status Badges */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-4 w-full sm:max-w-none">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.45, delay: 0.04, ease: EASE }}
            className="inline-flex items-center px-2.5 py-1 sm:px-4 sm:py-1.5 rounded-md bg-sky-200/85 border border-sky-300/80 text-sky-950 font-mono text-[8px] sm:text-xs tracking-[0.04em] sm:tracking-[0.1em] uppercase whitespace-nowrap"
          >
            FULL-STACK &amp; DEVOPS
          </motion.span>

          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.45, delay: 0.1, ease: EASE }}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1 sm:px-4 sm:py-1.5 rounded-md bg-emerald-200/85 border border-emerald-300/80 text-emerald-950 font-mono text-[8px] sm:text-xs tracking-[0.04em] sm:tracking-[0.1em] uppercase whitespace-nowrap"
          >
            <span className="relative flex size-1.5 sm:size-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-600 opacity-60" />
              <span className="relative inline-flex rounded-full size-1.5 sm:size-2 bg-emerald-700" />
            </span>
            AVAILABLE FOR HIRE
          </motion.span>

          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.45, delay: 0.16, ease: EASE }}
            className="inline-flex items-center px-2.5 py-1 sm:px-4 sm:py-1.5 rounded-md bg-amber-200/90 border border-amber-300/80 text-amber-950 font-mono text-[8px] sm:text-xs tracking-[0.04em] sm:tracking-[0.1em] uppercase whitespace-nowrap"
          >
            INFRA &middot; CI/CD &middot; CLOUD
          </motion.span>
        </div>

        {/* Name Display + Well-Spaced Hand-Drawn Annotations */}
        <div className="relative mt-5 sm:mt-7 flex flex-col items-center w-full max-w-4xl">
          {/* Handwritten "hi, i'm" margin note */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.45, delay: 0.14, ease: EASE }}
            className="flex items-center gap-1.5 self-start ml-2 sm:ml-0 md:-ml-4 mb-0.5 sm:mb-1 text-stone-700 select-none"
          >
            <span className="font-hand text-xl sm:text-[1.7rem] -rotate-6">
              hi, i&apos;m
            </span>
            <svg
              viewBox="0 0 36 22"
              aria-hidden="true"
              className="w-6 h-4 sm:w-8 sm:h-5 mt-1.5 sm:mt-2 text-stone-700"
            >
              <path
                d="M 2 5 Q 18 4 28 17"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <path
                d="M 21 16 L 29 18 L 29 10"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>

          {/* Main Name Heading with Relative Side Notes Guaranteed Not to Overlap */}
          <div className="relative inline-block">
            {/* Left Sticky Note + Doodle (Draggable) */}
            <div className="hidden xl:flex flex-col items-end gap-3 absolute right-full mr-6 top-2">
              <motion.div
                initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
                animate={
                  isReady
                    ? { opacity: 1, scale: 1, rotate: 0 }
                    : { opacity: 0, scale: 0.7, rotate: -8 }
                }
                transition={{
                  type: "spring",
                  stiffness: 340,
                  damping: 20,
                  delay: 0.36,
                }}
              >
                <DraggableItem label="Code + Cloud note">
                  <div className="bg-[#f4c94e] px-3.5 py-1.5 shadow-[2px_2px_0_rgba(24,24,27,0.08)] -rotate-3 hover:rotate-0 transition-transform duration-200">
                    <span className="font-hand text-xl text-stone-900 whitespace-nowrap">
                      Code + Cloud
                    </span>
                  </div>
                </DraggableItem>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={
                  isReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }
                }
                transition={{
                  type: "spring",
                  stiffness: 340,
                  damping: 20,
                  delay: 0.44,
                }}
                className="mr-4"
              >
                <DraggableItem label="Flower doodle">
                  <div className="-rotate-6 hover:rotate-6 transition-transform duration-200">
                    <FlowerDoodle />
                  </div>
                </DraggableItem>
              </motion.div>
            </div>

            {/* Right Sticky Note + Doodle (Draggable) */}
            <div className="hidden xl:flex flex-col items-start gap-3 absolute left-full ml-6 top-1">
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={
                  isReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }
                }
                transition={{
                  type: "spring",
                  stiffness: 340,
                  damping: 20,
                  delay: 0.4,
                }}
                className="ml-3"
              >
                <DraggableItem label="Target doodle">
                  <div className="hover:scale-110 transition-transform duration-200">
                    <TargetDoodle />
                  </div>
                </DraggableItem>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.7, rotate: 8 }}
                animate={
                  isReady
                    ? { opacity: 1, scale: 1, rotate: 0 }
                    : { opacity: 0, scale: 0.7, rotate: 8 }
                }
                transition={{
                  type: "spring",
                  stiffness: 340,
                  damping: 20,
                  delay: 0.48,
                }}
              >
                <DraggableItem label="Ship. Automate. Scale. note">
                  <div className="bg-[#a8dfc1] px-3.5 py-1.5 shadow-[2px_2px_0_rgba(24,24,27,0.08)] rotate-2 hover:rotate-0 transition-transform duration-200">
                    <span className="font-hand text-xl text-stone-900 whitespace-nowrap">
                      Ship. Automate. Scale.
                    </span>
                  </div>
                </DraggableItem>
              </motion.div>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.55, delay: 0.18, ease: EASE }}
              className="font-head text-[4.5rem] sm:text-7xl md:text-[6.25rem] lg:text-[7.5rem] xl:text-[8.5rem] leading-[0.94] tracking-[0.02em] uppercase text-primary text-center select-none text-wrap sm:text-nowrap"
            >
              JUNAID HAQUE
            </motion.h1>

            {/* Hand-drawn orange pen underline */}
            <svg
              viewBox="0 0 420 18"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="w-full h-3 sm:h-4 mt-1.5 sm:mt-2 text-[#ea580c]"
            >
              <motion.path
                d="M 8 9 Q 140 2 280 9 T 412 7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0 }}
                animate={isReady ? { pathLength: 1 } : { pathLength: 0 }}
                transition={{ duration: 0.75, delay: 0.3, ease: EASE }}
              />
              <motion.path
                d="M 80 14 Q 210 10 350 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeOpacity="0.6"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0 }}
                animate={isReady ? { pathLength: 1 } : { pathLength: 0 }}
                transition={{ duration: 0.6, delay: 0.42, ease: EASE }}
              />
            </svg>
          </div>

          {/* Mobile & Tablet Sticky Notes Row */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.45, delay: 0.34, ease: EASE }}
            className="flex xl:hidden flex-wrap items-center justify-center gap-3 mt-4"
          >
            <div className="bg-[#f4c94e] px-3 py-1 shadow-[2px_2px_0_rgba(24,24,27,0.08)] -rotate-2">
              <span className="font-hand text-sm sm:text-lg text-stone-900 whitespace-nowrap">
                Code + Cloud
              </span>
            </div>
            <div className="bg-[#a8dfc1] px-3 py-1 shadow-[2px_2px_0_rgba(24,24,27,0.08)] rotate-2">
              <span className="font-hand text-sm sm:text-lg text-stone-900 whitespace-nowrap">
                Ship. Automate. Scale.
              </span>
            </div>
          </motion.div>
        </div>

        {/* Value Proposition Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.55, delay: 0.34, ease: EASE }}
          className="mt-5 sm:mt-9 font-sans text-[13px] sm:text-xl leading-[1.7] text-stone-700 text-center max-w-2xl"
        >
          Building{" "}
          <span className="text-primary font-medium underline decoration-amber-400/80 decoration-2 underline-offset-4">
            resilient, scalable web platforms
          </span>{" "}
          and{" "}
          <span className="text-primary font-medium underline decoration-emerald-400/80 decoration-2 underline-offset-4">
            automated cloud infrastructure
          </span>
          &mdash;crafting seamless user experiences backed by rock-solid DevOps.
        </motion.p>

        {/* Primary & Secondary Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.5, delay: 0.44, ease: EASE }}
          className="mt-7 sm:mt-12 w-full sm:w-auto max-w-xs sm:max-w-none flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4"
        >
          <Link
            href="/work"
            className="group inline-flex items-center justify-center gap-3 bg-primary text-surface px-5 sm:px-6 py-3 rounded-[3px] border border-primary font-mono text-xs sm:text-sm tracking-wide transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#ea580c]"
          >
            <span className="size-6 rounded-[2px] bg-[#2563eb] text-white flex items-center justify-center shrink-0">
              <FolderGit2 className="size-3.5" aria-hidden="true" />
            </span>
            <span>View Projects</span>
            <ArrowUpRight
              className="size-4 text-stone-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
              aria-hidden="true"
            />
          </Link>

          <a
            href="/cv.pdf"
            download="Junaid-Haque-CV.pdf"
            className="inline-flex items-center justify-center gap-2.5 bg-white text-primary px-5 sm:px-6 py-3 rounded-[3px] border border-[#d6d3ce] font-mono text-xs sm:text-sm tracking-wide transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:shadow-[4px_4px_0_#18181b]"
          >
            <Download className="size-4 text-stone-700" aria-hidden="true" />
            <span>Download CV</span>
          </a>
        </motion.div>

        {/* Mobile / tablet centered full laughing sketch */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.65, delay: 0.5, ease: EASE }}
          aria-hidden="true"
          className="lg:hidden mt-7 w-full flex items-center justify-center pointer-events-none select-none"
        >
          <div className="relative w-full max-w-[310px] sm:max-w-[360px] aspect-[3/4]">
            <Image
              src="/junaid-right-sketch.png"
              alt=""
              fill
              sizes="(max-width: 640px) 310px, 360px"
              preload
              className="object-contain object-center opacity-90"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
