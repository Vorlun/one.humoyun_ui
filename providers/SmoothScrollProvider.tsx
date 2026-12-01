"use client";

import React, { useEffect, createContext, useContext } from "react";
import Lenis from "lenis";

const SmoothScrollContext = createContext<(() => Lenis | null)>(() => null);

export const useSmoothScroll = () => {
  const getLenis = useContext(SmoothScrollContext);
  return getLenis();
};

export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = React.useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });

    lenisRef.current = lenis;

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const getLenis = React.useCallback(() => lenisRef.current, []);

  return (
    <SmoothScrollContext.Provider value={getLenis}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
