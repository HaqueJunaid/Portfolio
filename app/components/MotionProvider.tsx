"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { MotionConfig } from "motion/react";

interface PreloaderContextValue {
  isReady: boolean;
  markReady: () => void;
}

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

export default function MotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isReady, setIsReady] = useState(false);

  const markReady = useCallback(() => {
    setIsReady(true);
  }, []);

  return (
    <PreloaderContext.Provider value={{ isReady, markReady }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </PreloaderContext.Provider>
  );
}
