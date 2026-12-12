"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, animate, motion, useReducedMotion } from "motion/react";
import { usePreloaderControls } from "./MotionProvider";
import Dot from "./ui/Dot";

const STACK_CHIPS = [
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

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [percent, setPercent] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const { markReady } = usePreloaderControls();

  // Lock scroll only while preloader is visible; always clear on exit/unmount
  useEffect(() => {
    if (!visible) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [visible]);

  useEffect(() => {
    if (prefersReducedMotion) {
      const doneTimer = setTimeout(() => {
        setPercent(100);
        setVisible(false);
        markReady();
      }, 280);

      return () => {
        clearTimeout(doneTimer);
      };
    }

    let exitTimer: ReturnType<typeof setTimeout> | null = null;
    let readyTimer: ReturnType<typeof setTimeout> | null = null;

    const controls = animate(0, 100, {
      duration: 1.35,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setPercent(Math.round(latest));
      },
      onComplete: () => {
        exitTimer = setTimeout(() => {
          setVisible(false);
          // Trigger Hero entrance just as the notebook curtain lifts
          readyTimer = setTimeout(() => {
            markReady();
          }, 180);
        }, 220);
      },
    });

    return () => {
      controls.stop();
      if (exitTimer) clearTimeout(exitTimer);
      if (readyTimer) clearTimeout(readyTimer);
    };
  }, [markReady, prefersReducedMotion]);

  const statusText =
    percent < 40
      ? "BOOTING WORKSPACE..."
      : percent < 85
        ? "MOUNTING STACK & CONTAINERS..."
        : "READY TO SHIP ✓";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="portfolio-preloader"
          role="status"
          aria-live="polite"
          aria-label="Loading Junaid Haque portfolio"
          initial={{ y: 0, opacity: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0, pointerEvents: "none", transition: { duration: 0.25 } }
              : {
                  y: "-100%",
                  pointerEvents: "none",
                  transition: { duration: 0.62, ease: [0.22, 1, 0.36, 1] },
                }
          }
          style={{
            zIndex: 10000,
            backgroundColor: "#faf9f6",
            backgroundImage:
              "repeating-linear-gradient(to bottom, transparent 0px, transparent 30px, #e0dddc 31px, transparent 32px)",
          }}
          className="fixed inset-0 flex flex-col justify-between border-b-2 border-[#e0dddc] shadow-[0_12px_40px_rgba(24,24,27,0.08)]"
        >
          {/* Top Notebook Chrome */}
          <div className="w-full px-4 py-4 border-b-2 border-[#e0dddc] bg-[#faf9f6]/90">
            <div className="w-[90%] mx-auto flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="inline-block bg-stone-900 size-2.5 rounded-full" />
                <span className="text-stone-900 font-mono text-sm tracking-wide">
                  JUNAID.DEV
                </span>
              </div>

              <div className="flex gap-1.5" aria-hidden="true">
                <Dot color="green" />
                <Dot color="yellow" />
                <Dot color="red" />
              </div>
            </div>
          </div>

          {/* Centered Animated Sketch & Progress Block */}
          <div className="w-[90%] max-w-xl mx-auto flex flex-col items-center text-center px-2">
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="font-hand text-2xl sm:text-[1.7rem] text-stone-600 -rotate-2 mb-1 select-none"
            >
              opening notebook...
            </motion.span>

            {/* Name + Self-Drawing Orange Pen Underline */}
            <div className="relative inline-block">
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="font-head text-5xl sm:text-7xl md:text-[4.75rem] leading-[0.95] tracking-[0.02em] uppercase text-primary select-none"
              >
                JUNAID HAQUE
              </motion.h1>

              <div className="relative w-full mt-2">
                <svg
                  viewBox="0 0 360 18"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="w-full h-3.5 sm:h-4 text-[#ea580c] overflow-visible"
                >
                  <motion.path
                    d="M 4 9 Q 120 2 240 9 T 356 7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: prefersReducedMotion ? 0.1 : 0.9,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                </svg>

                {/* Tiny Pencil Nib Gliding Across the Underline */}
                {!prefersReducedMotion && (
                  <motion.div
                    aria-hidden="true"
                    initial={{ left: "0%", opacity: 0 }}
                    animate={{ left: "96%", opacity: [0, 1, 1, 0] }}
                    transition={{
                      duration: 0.95,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute -top-4 pointer-events-none"
                  >
                    <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
                      <polygon points="1,1 8,4 4,8" fill="#18181b" />
                      <polygon
                        points="4,8 8,4 11,7 7,11"
                        fill="#f5d0a9"
                        stroke="#18181b"
                        strokeWidth="1.2"
                      />
                      <polygon
                        points="7,11 11,7 26,22 22,26"
                        fill="#facc15"
                        stroke="#18181b"
                        strokeWidth="1.4"
                      />
                      <path
                        d="M24 28 L28 24 L30 26 C31 27 31 29 29.5 30.5 C28 31.5 26 31 25 30 Z"
                        fill="#fb7185"
                        stroke="#18181b"
                        strokeWidth="1.2"
                      />
                    </svg>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Pastel Domain Chips Popping In */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              {STACK_CHIPS.map((chip) => (
                <motion.span
                  key={chip.label}
                  initial={{ opacity: 0, scale: 0.85, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 360,
                    damping: 22,
                    delay: prefersReducedMotion ? 0 : chip.delay,
                  }}
                  className={`inline-flex items-center px-3 py-1 rounded-md border font-mono text-[10px] sm:text-[11px] tracking-[0.12em] uppercase ${chip.className}`}
                >
                  {chip.label}
                </motion.span>
              ))}
            </div>

            {/* Highlighter Progress Bar */}
            <div className="mt-9 w-full max-w-sm">
              <div className="w-full bg-white border border-[#dcd8d3] rounded-[4px] p-1.5 shadow-[0_2px_0_rgba(24,24,27,0.04)]">
                <div
                  style={{ width: `${percent}%` }}
                  className="h-2.5 rounded-[2px] bg-yellow-300 border border-amber-400/70 transition-[width] duration-75 ease-out"
                />
              </div>

              <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] sm:text-[11px] tracking-[0.12em] uppercase text-stone-500">
                <span>{statusText}</span>
                <span className="text-primary font-medium tabular-nums">
                  {String(percent).padStart(3, "0")}%
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Strip */}
          <div className="w-full px-4 py-5 border-t border-[#e5e2dc] bg-[#faf9f6]/90">
            <div className="w-[90%] mx-auto flex items-center justify-between gap-4 font-mono text-[10px] sm:text-[11px] tracking-[0.12em] uppercase text-stone-400">
              <span>PORTFOLIO // FULL-STACK &amp; DEVOPS</span>
              <span className="font-hand text-lg normal-case tracking-normal text-stone-600">
                almost ready!
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
