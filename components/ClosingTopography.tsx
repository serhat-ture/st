"use client";

import React, { useEffect, useState } from "react";
import Topography from "@/components/react-bits/Topography";

/**
 * Low-opacity geodetic contour background for the dark closing footer band.
 * Automatically disabled on small viewports (<768px) and under prefers-reduced-motion.
 */
export function ClosingTopography() {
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

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-45"
    >
      <Topography
        color="#3B82F6"
        lineCount={18}
        lineWidth={1.1}
        majorLines={true}
        elevation={0.75}
        speed={0.16}
        glow={0.18}
        fog={0.75}
        opacity={0.75}
        mouseInteraction={true}
        hoverEffect="lift"
        mouseStrength={0.45}
        clickEffect="none"
        markers="plus"
        intro={false}
        dpr={1.5}
        className="h-full w-full"
      />
    </div>
  );
}

