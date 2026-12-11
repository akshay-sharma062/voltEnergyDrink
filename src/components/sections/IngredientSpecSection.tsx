"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RotateCw, Citrus, Snowflake, Sparkles, Droplets, AlertTriangle, Edit3 } from "lucide-react";
import { FLAVOURS, FlavourId, FlavourSpec } from "@/data/voltData";
import { useVolt } from "@/context/VoltContext";
import { MagneticButton } from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const ORBITING_INGREDIENTS = [
  { label: "CITRUS", desc: "Zesty electric lime essence", icon: Citrus, pos: "lg:top-16 lg:left-8" },
  { label: "BERRIES", desc: "Chilled blue raspberry notes", icon: Sparkles, pos: "lg:top-24 lg:right-8" },
  { label: "ORANGE", desc: "Sun-charged tropical citrus", icon: Citrus, pos: "lg:top-1/2 lg:left-4 lg:-translate-y-1/2" },
  { label: "CRUSHED ICE", desc: "Sub-zero frost chill", icon: Snowflake, pos: "lg:top-1/2 lg:right-4 lg:-translate-y-1/2" },
  { label: "CARBONATION", desc: "Micro-effervescent bubbles", icon: Sparkles, pos: "lg:bottom-20 lg:left-12" },
  { label: "LIQUID SPLASH", desc: "High-velocity clarity", icon: Droplets, pos: "lg:bottom-20 lg:right-12" },
];

export function IngredientSpecSection() {
  const { activeFlavour, isBackFlipped, setIsBackFlipped, prefersReducedMotion } = useVolt();
  const flavour = FLAVOURS[activeFlavour];
  const sectionRef = useRef<HTMLElement>(null);

  const [customSpecs, setCustomSpecs] = useState<Partial<Record<FlavourId, FlavourSpec>>>({});
  const [isEditing, setIsEditing] = useState(false);

  const specs = customSpecs[activeFlavour] ?? flavour.defaultSpecs;

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".orbit-card",
        { scale: 0.85, opacity: 0, y: 24 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handleSpecChange = (key: keyof FlavourSpec, value: string) => {
    setCustomSpecs((prev) => ({
      ...prev,
      [activeFlavour]: {
        ...(prev[activeFlavour] ?? flavour.defaultSpecs),
        [key]: value,
      },
    }));
  };

  return (
    <section
      id="ingredients"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#121619] py-16 sm:py-32"
    >
      {/* Center Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-all duration-700"
        style={{
          background: `radial-gradient(circle at 50% 35%, ${flavour.accentHex}22 0%, #080A0B 68%)`,
        }}
      />

      <div className="relative z-30 mx-auto max-w-7xl px-5 sm:px-10">
        {/* Header */}
        <div className="mb-12 flex flex-col items-center text-center">
          <span
            className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.28em]"
            style={{ color: flavour.accentHex }}
          >
            03 // INGREDIENTS &amp; ARCHITECTURE
          </span>
          <h2 className="font-display text-4xl font-black uppercase leading-[0.94] tracking-tighter text-[#F3F2ED] sm:text-6xl">
            INSIDE THE <span style={{ color: flavour.accentHex }}>CELL.</span>
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#F3F2ED]/70 sm:text-base">
            Illustrative ingredient notes orbit the centered 3D can while the back label rotates into view.
          </p>
        </div>

        {/* Orbiting Ingredients Stage around Centered 3D Can */}
        <div
          id="ingredients-orbit"
          className="relative mx-auto mb-16 flex min-h-[420px] max-w-6xl flex-col justify-between gap-4 sm:mb-24 lg:block lg:h-[580px]"
        >
          <div className="h-52 w-full lg:hidden" />
          <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:contents">
            {ORBITING_INGREDIENTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className={`orbit-card flex flex-col gap-2 rounded-2xl border border-white/10 bg-[#080A0B]/80 p-3 backdrop-blur-xl sm:flex-row sm:items-start sm:gap-3.5 sm:p-4 lg:absolute lg:w-60 ${item.pos}`}
                >
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                    style={{ backgroundColor: `${flavour.accentHex}18`, color: flavour.accentHex }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-black uppercase tracking-wide text-[#F3F2ED]">
                      {item.label}
                    </h3>
                    <p className="text-xs text-white/60">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Center Flip Interaction Button */}
          <div className="mt-6 flex justify-center lg:absolute lg:bottom-0 lg:left-1/2 lg:mt-0 lg:-translate-x-1/2">
            <MagneticButton
              variant="primary"
              accentHex={flavour.accentHex}
              onClick={() => setIsBackFlipped((prev) => !prev)}
            >
              <RotateCw className={`h-4 w-4 transition-transform duration-500 ${isBackFlipped ? "rotate-180" : ""}`} />
              {isBackFlipped ? "ROTATE TO FRONT LABEL" : "FLIP CAN TO BACK LABEL"}
            </MagneticButton>
          </div>
        </div>

        {/* Product Specification Panel (Right-aligned on desktop so 3D Can sits cleanly on left) */}
        <div className="h-44 w-full sm:h-52 lg:hidden" />
        <div
          id="ingredients-specs"
          className="ml-auto w-full rounded-3xl border border-white/15 bg-[#080A0B]/85 p-5 backdrop-blur-2xl sm:p-10 lg:w-[58%]"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-400" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-amber-300">
                  UNVERIFIED SAMPLE PLACEHOLDER DATA
                </span>
              </div>
              <h3 className="mt-1 font-display text-xl font-black uppercase tracking-tight text-[#F3F2ED] sm:text-2xl">
                PRODUCT SPECIFICATION // {flavour.name}
              </h3>
            </div>

            <button
              onClick={() => setIsEditing((e) => !e)}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 font-mono text-xs uppercase tracking-widest text-[#F3F2ED] transition-colors hover:border-white/50"
            >
              <Edit3 className="h-3.5 w-3.5" style={{ color: flavour.accentHex }} />
              {isEditing ? "DONE EDITING" : "EDIT PLACEHOLDERS"}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {(
              [
                ["volume", "Product Volume"],
                ["flavour", "Flavour Profile"],
                ["caffeine", "Caffeine Content (Placeholder)"],
                ["nutrition", "Nutrition Info (Unverified Sample)"],
                ["ingredients", "Ingredients (Placeholder)"],
                ["packaging", "Packaging Details"],
              ] as [keyof FlavourSpec, string][]
            ).map(([key, label]) => (
              <div
                key={key}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
              >
                <label className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-white/45">
                  {label}
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={specs[key]}
                    onChange={(e) => handleSpecChange(key, e.target.value)}
                    className="w-full rounded-lg border border-white/20 bg-black/50 px-3 py-2 text-sm text-[#F3F2ED] outline-none focus:border-[#B5FF32]"
                  />
                ) : (
                  <p className="text-sm font-medium leading-relaxed text-[#F3F2ED]/90">
                    {specs[key]}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

