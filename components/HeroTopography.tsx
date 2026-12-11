"use client";

import React, { useEffect, useState } from "react";
import { NirengiPattern } from "@/components/NirengiPattern";
import Topography from "@/components/react-bits/Topography";

/**
 * Light-mode geodetic contour background for the Hero section.
 * Falls back to the static NirengiPattern SVG on mobile (<768px) and under prefers-reduced-motion.
 */
export function HeroTopography() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopViewport = window.matchMedia("(min-width: 768px)");

    const update = () => {
      setEnabled(!reducedMotion.matches && desktopViewport.matches);
    };

    update();
    reducedMotion.addEventListener("change", update);
    desktopViewport.addEventListener("change", update);

    return () => {
      reducedMotion.removeEventListener("change", update);
      desktopViewport.removeEventListener("change", update);
    };
  }, []);

  if (!enabled) {
    return (
      <NirengiPattern
        variant="light"
        className="absolute inset-0 h-full w-full opacity-60"
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-40"
    >
      <Topography
        lightMode={true}
        color="#1E3A8A"
        lineCount={16}
        lineWidth={1.0}
        majorLines={true}
        elevation={0.65}
        speed={0.12}
        glow={0.05}
        fog={0.8}
        opacity={0.7}
        mouseInteraction={true}
        hoverEffect="lift"
        mouseStrength={0.4}
        clickEffect="none"
        markers="plus"
        intro={false}
        dpr={1.5}
        className="h-full w-full"
      />
    </div>
  );
}

