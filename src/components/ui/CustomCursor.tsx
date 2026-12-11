"use client";

import React, { useEffect, useRef, useState } from "react";
import { FLAVOURS } from "@/data/voltData";
import { useVolt } from "@/context/VoltContext";

export function CustomCursor() {
  const { activeFlavour, prefersReducedMotion } = useVolt();
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const accent = FLAVOURS[activeFlavour].accentHex;

  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const pos = { x: -100, y: -100 };
    const target = { x: -100, y: -100 };
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      setIsVisible(true);

      const el = e.target as HTMLElement | null;
      const interactive = el?.closest("a, button, input, textarea, [data-cursor]");
      setIsPointer(Boolean(interactive));
    };

    const onLeave = () => setIsVisible(false);

    const loop = () => {
      pos.x += (target.x - pos.x) * 0.22;
      pos.y += (target.y - pos.y) * 0.22;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] hidden -translate-x-1/2 -translate-y-1/2 md:block"
      style={{ opacity: isVisible ? 1 : 0, transition: "opacity 0.2s ease" }}
    >
      <div
        className="flex items-center justify-center rounded-full border transition-all duration-200"
        style={{
          width: isPointer ? 48 : 22,
          height: isPointer ? 48 : 22,
          borderColor: accent,
          backgroundColor: isPointer ? `${accent}22` : "transparent",
          boxShadow: isPointer ? `0 0 24px ${accent}55` : "none",
        }}
      >
        <div
          className="h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: accent }}
        />
      </div>
    </div>
  );
}

