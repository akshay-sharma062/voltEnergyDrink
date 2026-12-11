"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FLAVOURS } from "@/data/voltData";
import { useVolt } from "@/context/VoltContext";

gsap.registerPlugin(ScrollTrigger);

export function BrandStorySection() {
  const { activeFlavour, prefersReducedMotion } = useVolt();
  const sectionRef = useRef<HTMLElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const flavour = FLAVOURS[activeFlavour];

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".story-reveal",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );

      gsap.fromTo(
        ".story-clip",
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.15,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".story-clip",
            start: "top 80%",
          },
        }
      );

      if (marqueeRef.current) {
        gsap.to(marqueeRef.current, {
          xPercent: -25,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#121619] py-16 sm:py-32"
    >
      {/* Electric Environment Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-60 transition-all duration-700"
        style={{
          background: `radial-gradient(circle at 78% 50%, ${flavour.accentHex}24 0%, #080A0B 62%)`,
        }}
      />

      {/* Horizontal Scrolling Marquee Text (z-[5], behind 3D can) */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-[5] overflow-hidden border-y border-white/10 py-4 select-none"
      >
        <div
          ref={marqueeRef}
          className="flex whitespace-nowrap font-display text-4xl font-black uppercase tracking-tighter text-white/10 sm:text-6xl"
        >
          <span className="mx-6">UNLEASH YOUR ENERGY</span>
          <span className="mx-6" style={{ color: `${flavour.accentHex}55` }}>
            • HIGH-VOLTAGE CULTURE •
          </span>
          <span className="mx-6">ZERO COMPROMISE</span>
          <span className="mx-6" style={{ color: `${flavour.accentHex}55` }}>
            • SUB-ZERO PRECISION •
          </span>
          <span className="mx-6">UNLEASH YOUR ENERGY</span>
        </div>
      </div>

      {/* Left-Aligned Editorial Story Content (z-30, leaves right half clear for 3D can) */}
      <div className="relative z-30 mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-center gap-6 px-5 py-10 sm:px-10 sm:py-16 md:grid-cols-12 md:gap-12">
        <div className="h-52 w-full md:hidden" />
        <div className="flex flex-col gap-8 md:col-span-6">
          <div className="story-reveal flex items-center gap-3">
            <span
              className="h-[2px] w-10"
              style={{ backgroundColor: flavour.accentHex }}
            />
            <span className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-[#F3F2ED]/70">
              01 // BRAND MANIFESTO
            </span>
          </div>

          <h2 className="story-reveal font-display text-4xl font-black uppercase leading-[0.94] tracking-tighter text-[#F3F2ED] sm:text-6xl lg:text-7xl">
            NOT JUST A DRINK.{" "}
            <span style={{ color: flavour.accentHex }}>
              AN ENTIRE EXPERIENCE.
            </span>
          </h2>

          <p className="story-reveal max-w-xl text-base leading-relaxed text-[#F3F2ED]/75 sm:text-lg">
            Born at the intersection of motorsport telemetry, nocturnal street culture, and precision flavour chemistry. Every 355 ml brushed-aluminium vessel is engineered to deliver crisp, ice-cold momentum from the first pull-tab crack.
          </p>

          {/* Layered Visual Composition with Clip-Path Reveal */}
          <div className="story-reveal grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="story-clip group relative h-52 overflow-hidden rounded-2xl border border-white/10 bg-[#080A0B]">
              <img
                src="/images/volt-macro-droplets.jpg"
                alt="Ice-cold condensation droplets on brushed VOLT aluminium"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080A0B] via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/60">
                  SURFACE FINISH
                </span>
                <p className="font-display text-sm font-bold uppercase text-[#F3F2ED]">
                  SUB-ZERO CONDENSATION
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md">
              <span
                className="font-mono text-xs font-bold uppercase tracking-[0.22em]"
                style={{ color: flavour.accentHex }}
              >
                CAMPAIGN ETHOS
              </span>
              <p className="font-display text-2xl font-black uppercase leading-tight text-[#F3F2ED]">
                DESIGNED TO MOVE AT FULL THROTTLE.
              </p>
              <span className="font-mono text-[11px] uppercase tracking-widest text-white/45">
                BRUSHED ALUMINIUM • 100% RECYCLABLE
              </span>
            </div>
          </div>
        </div>

        {/* Right spacer for 3D Can */}
        <div className="hidden md:col-span-6 md:block" />
      </div>
    </section>
  );
}

