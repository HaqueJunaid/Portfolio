"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import { MotionConfig, useReducedMotion } from "motion/react";
import { ReactLenis, useLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import type { PreloaderContextValue } from "@/app/types";

const PreloaderContext = createContext<PreloaderContextValue>({
  isReady: false,
  markReady: () => {},
});

export function usePreloaderReady() {
  return useContext(PreloaderContext).isReady;
}

export function usePreloaderControls() {
  return useContext(PreloaderContext);
}

function LenisController({ isReady }: { isReady: boolean }) {
  const lenis = useLenis();
  const pathname = usePathname();

  // Pause Lenis while preloader locks the page; resume once ready (unless another overlay locked body)
  useEffect(() => {
    if (!lenis) return;

    if (!isReady) {
      lenis.stop();
    } else if (document.body.style.overflow !== "hidden") {
      lenis.start();
    }
  }, [lenis, isReady]);

  // Recalculate document bounds on route change and sync any target hash smoothly
  useEffect(() => {
    if (!lenis) return;

    const rafId = requestAnimationFrame(() => {
      lenis.resize();

      if (window.location.hash) {
        const target = document.getElementById(window.location.hash.slice(1));
        if (target) {
          lenis.scrollTo(target, { offset: -96, force: true });
        }
      }
    });

    return () => cancelAnimationFrame(rafId);
  }, [lenis, pathname]);

  return null;
}

export default function MotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isReady, setIsReady] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const markReady = useCallback(() => {
    setIsReady(true);
  }, []);

  const lenisOptions = useMemo(
    () => ({
      autoRaf: true,
      lerp: prefersReducedMotion ? 1 : 0.1,
      smoothWheel: !prefersReducedMotion,
      wheelMultiplier: 1,
      anchors: prefersReducedMotion ? false : { offset: -96 },
    }),
    [prefersReducedMotion]
  );

  return (
    <PreloaderContext.Provider value={{ isReady, markReady }}>
      <ReactLenis root options={lenisOptions}>
        <LenisController isReady={isReady} />
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </ReactLenis>
    </PreloaderContext.Provider>
  );
}
