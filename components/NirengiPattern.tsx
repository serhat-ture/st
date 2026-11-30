import React from "react";
import { cn } from "@/lib/utils";

interface NirengiPatternProps {
  variant?: "light" | "dark";
  className?: string;
}

/**
 * Signature NormTürk geodetic triangulation ("nirengi") backdrop motif.
 * Purely decorative hairline geometry with Ankara's subtle coordinate marker.
 */
export function NirengiPattern({
  variant = "light",
  className,
}: NirengiPatternProps) {
  const strokeColor =
    variant === "dark" ? "rgba(148, 163, 184, 0.16)" : "rgba(30, 58, 138, 0.08)";
  const accentColor =
    variant === "dark" ? "rgba(96, 165, 250, 0.45)" : "rgba(30, 58, 138, 0.28)";
  const textColor =
    variant === "dark" ? "rgba(148, 163, 184, 0.35)" : "rgba(100, 116, 139, 0.38)";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 520"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      className={cn("pointer-events-none select-none", className)}
    >
      {/* Primary triangulation lines */}
      <g stroke={strokeColor} strokeWidth="1">
        <line x1="90" y1="110" x2="410" y2="68" />
        <line x1="410" y1="68" x2="760" y2="148" />
        <line x1="760" y1="148" x2="1080" y2="90" />
        <line x1="90" y1="110" x2="290" y2="335" />
        <line x1="410" y1="68" x2="290" y2="335" />
        <line x1="410" y1="68" x2="620" y2="390" />
        <line x1="760" y1="148" x2="620" y2="390" />
        <line x1="760" y1="148" x2="965" y2="365" />
        <line x1="1080" y1="90" x2="965" y2="365" />
        <line x1="290" y1="335" x2="620" y2="390" />
        <line x1="620" y1="390" x2="965" y2="365" />
      </g>

      {/* Geodetic benchmark ("nirengi") triangle nodes */}
      {[
        { x: 410, y: 68 },
        { x: 760, y: 148 },
        { x: 290, y: 335 },
        { x: 620, y: 390 },
        { x: 965, y: 365 },
      ].map((pt) => (
        <g key={`${pt.x}-${pt.y}`} transform={`translate(${pt.x}, ${pt.y})`}>
          <circle r="11" stroke={strokeColor} strokeWidth="1" />
          <polygon
            points="0,-5 4.5,3.5 -4.5,3.5"
            stroke={accentColor}
            strokeWidth="1.2"
            fill="none"
          />
          <circle r="1.6" fill={accentColor} />
        </g>
      ))}

      {/* Subtle crosshair ticks */}
      {[
        { x: 90, y: 110 },
        { x: 1080, y: 90 },
      ].map((pt) => (
        <g
          key={`cross-${pt.x}`}
          stroke={accentColor}
          strokeWidth="1"
          transform={`translate(${pt.x}, ${pt.y})`}
        >
          <line x1="-6" y1="0" x2="6" y2="0" />
          <line x1="0" y1="-6" x2="0" y2="6" />
        </g>
      ))}

      {/* Ankara reference coordinate notation */}
      <text
        x="965"
        y="394"
        fill={textColor}
        fontSize="10"
        fontFamily="ui-monospace, SFMono-Regular, monospace"
        letterSpacing="1.6"
      >
        39°55&apos;N · 32°51&apos;E
      </text>
    </svg>
  );
}

