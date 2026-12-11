"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { FLAVOURS } from "@/data/voltData";
import { useVolt } from "@/context/VoltContext";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function HeroSection() {
  const { activeFlavour, isLoaded, prefersReducedMotion } = useVolt();
  const containerRef = useRef<HTMLElement>(null);
  const flavour = FLAVOURS[activeFlavour];

  useEffect(() => {
    if (!isLoaded || prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-stagger",
        { y: 42, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.1,
          ease: "power3.out",
          delay: 0.15,
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [isLoaded, prefersReducedMotion]);

  const scrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-[#080A0B] px-5 pb-6 pt-22 sm:px-10 sm:pb-10 sm:pt-28 md:pt-32"
    >
      {/* Atmospheric Radial Glow & Subtle Smoke Haze */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-all duration-700"
        style={{
          background: `radial-gradient(circle at 50% 48%, ${flavour.accentHex}26 0%, ${flavour.secondaryHex}10 34%, #080A0B 72%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-[130px] transition-colors duration-700"
        style={{ backgroundColor: flavour.accentHex }}
      />

      {/* Giant Background Typography Behind 3D Can (z-[5]) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] flex items-center justify-center overflow-hidden select-none"
      >
        <span className="font-display text-[28vw] font-black leading-none tracking-tighter text-white/[0.035] md:text-[22vw]">
          VOLT
        </span>
      </div>

      {/* Top Editorial Meta Strip (z-30) */}
      <div className="relative z-30 mx-auto flex w-full max-w-7xl items-center justify-between">
        <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5" style={{ color: flavour.accentHex }} />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F3F2ED]/80">
            NEXT-GEN CARBONATED ENERGY
          </span>
        </div>

        <div className="hero-stagger hidden font-mono text-[11px] uppercase tracking-[0.22em] text-white/50 sm:block">
          UNLEASH YOUR ENERGY // 355 ML
        </div>
      </div>

      {/* Main Split Foreground Content (z-30) */}
      <div className="relative z-30 mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-end gap-4 py-4 sm:gap-8 sm:py-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <p
            className="hero-stagger mb-2 font-mono text-[11px] font-bold uppercase tracking-[0.25em] sm:mb-3 sm:text-xs sm:tracking-[0.28em]"
            style={{ color: flavour.accentHex }}
          >
            {flavour.name} — {flavour.flavour}
          </p>
          <h1 className="hero-stagger font-display text-4xl font-black uppercase leading-[0.92] tracking-tighter text-[#F3F2ED] sm:text-6xl lg:text-7xl">
            ENERGY HAS A NEW FORM.
          </h1>
        </div>

        <div className="h-44 w-full sm:h-56 md:col-span-2 md:h-auto" />

        <div className="flex flex-col items-start gap-5 sm:gap-6 md:col-span-5 md:items-end md:text-right">
          <p className="hero-stagger max-w-sm text-sm font-medium leading-relaxed text-[#F3F2ED]/75 sm:text-lg">
            Meet the next generation of flavour. Engineered for high-contrast velocity and ice-cold precision.
          </p>

          <div className="hero-stagger flex flex-wrap items-center gap-3 sm:gap-4 md:justify-end">
            <MagneticButton
              variant="primary"
              accentHex={flavour.accentHex}
              onClick={() => scrollTo("#flavours")}
            >
              EXPLORE FLAVOURS
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              variant="outline"
              accentHex={flavour.accentHex}
              onClick={() => scrollTo("#story")}
            >
              DISCOVER VOLT
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator (z-30) */}
      <div className="relative z-30 mx-auto flex w-full max-w-7xl items-center justify-between border-t border-white/10 pt-5">
        <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/45">
          SCROLL TO IGNITE 3D EXPERIENCE
        </span>

        <button
          onClick={() => scrollTo("#story")}
          aria-label="Scroll to Brand Story"
          className="group flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#F3F2ED]/75 transition-colors hover:text-[#F3F2ED]"
        >
          <span>SCROLL</span>
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 transition-transform duration-300 group-hover:translate-y-1"
            style={{ borderColor: `${flavour.accentHex}66` }}
          >
            <ArrowDown className="h-3.5 w-3.5" style={{ color: flavour.accentHex }} />
          </span>
        </button>
      </div>
    </section>
  );
}

