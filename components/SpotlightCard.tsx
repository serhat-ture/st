"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  variants?: Variants;
}

/**
 * Bento card wrapper with zero-rerender CSS-variable cursor spotlight.
 * Automatically disabled on touch pointers and when reduced motion is preferred.
 */
export function SpotlightCard({
  children,
  className,
  variants,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || event.pointerType !== "mouse" || !cardRef.current) {
      return;
    }
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty(
      "--spot-x",
      `${event.clientX - rect.left}px`
    );
    cardRef.current.style.setProperty(
      "--spot-y",
      `${event.clientY - rect.top}px`
    );
  };

  return (
    <motion.article
      ref={cardRef}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
      onPointerMove={handlePointerMove}
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-slate-50/90 p-8 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.9)] transition-colors duration-300 hover:border-slate-300 md:p-10",
        className
      )}
    >
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(460px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(30, 58, 138, 0.075), transparent 62%)",
          }}
        />
      )}
      {children}
    </motion.article>
  );
}

