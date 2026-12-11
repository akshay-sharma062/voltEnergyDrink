"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, Zap } from "lucide-react";
import { FLAVOURS, FLAVOUR_LIST } from "@/data/voltData";
import { useVolt } from "@/context/VoltContext";
import { VoltCanIcon } from "@/components/ui/VoltCanIcon";

export function FlavourSection() {
  const { activeFlavour, setActiveFlavour } = useVolt();
  const flavour = FLAVOURS[activeFlavour];

  return (
    <section
      id="flavours"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#080A0B] py-16 sm:py-32"
    >
      {/* Flavour-specific atmospheric backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-all duration-700"
        style={{
          background: `radial-gradient(circle at 24% 45%, ${flavour.accentHex}2A 0%, ${flavour.secondaryHex}10 38%, #080A0B 72%)`,
        }}
      />

      <div
        id="flavours-selector"
        className="relative z-30 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-5 sm:gap-12 sm:px-10 md:grid-cols-12"
      >
        {/* Left Spacer for 3D Can (Top stage on mobile, left column on desktop) */}
        <div className="h-52 w-full md:col-span-6 md:h-auto" />

        {/* Right Interactive Flavour Selector & Details */}
        <div className="flex flex-col gap-8 md:col-span-6">
          <div className="flex items-center gap-3">
            <span
              className="h-[2px] w-10 transition-colors duration-500"
              style={{ backgroundColor: flavour.accentHex }}
            />
            <span className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-[#F3F2ED]/70">
              02 // FLAVOUR COLLECTION
            </span>
          </div>

          {/* 4-Flavour Interactive Tabs */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {FLAVOUR_LIST.map((item) => {
              const active = item.id === activeFlavour;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveFlavour(item.id)}
                  className={`group relative flex cursor-pointer flex-col items-start gap-2 rounded-2xl border p-4 text-left transition-all duration-300 ${
                    active
                      ? "bg-white/[0.08]"
                      : "border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.05]"
                  }`}
                  style={{
                    borderColor: active ? item.accentHex : undefined,
                    boxShadow: active ? `0 0 24px ${item.accentHex}28` : undefined,
                  }}
                >
                  <div className="flex w-full items-center justify-between">
                    <VoltCanIcon flavour={item} size={22} active={active} />
                    {active && <Zap className="h-3.5 w-3.5" style={{ color: item.accentHex }} />}
                  </div>
                  <span className="font-display text-sm font-black uppercase tracking-tight text-[#F3F2ED]">
                    {item.shortName}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-white/50">
                    {item.flavour}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Animated Flavour Info Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={flavour.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="rounded-3xl border border-white/10 bg-[#121619]/80 p-5 backdrop-blur-xl sm:p-9"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <span
                  className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-[#080A0B]"
                  style={{ backgroundColor: flavour.accentHex }}
                >
                  <Sparkles className="h-3 w-3" />
                  {flavour.colourName}
                </span>
                <span className="font-mono text-xs uppercase tracking-widest text-white/45">
                  {flavour.flavour}
                </span>
              </div>

              <h2 className="mb-3 font-display text-3xl font-black uppercase leading-none tracking-tighter text-[#F3F2ED] sm:text-5xl">
                {flavour.name}
              </h2>

              <p
                className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.22em]"
                style={{ color: flavour.accentHex }}
              >
                {flavour.tagline}
              </p>

              <p className="mb-6 text-base leading-relaxed text-[#F3F2ED]/75">
                {flavour.description}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-white/40">
                    VISUAL ATMOSPHERE
                  </span>
                  <span className="text-sm font-semibold text-[#F3F2ED]/90">
                    {flavour.atmosphere}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {flavour.ingredientsList.slice(0, 3).map((ing) => (
                    <span
                      key={ing}
                      className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white/75"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Horizontal Scrolling Flavour Strip */}
      <div id="flavours-strip" className="relative z-30 mt-14 px-5 sm:mt-20 sm:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">
              STUDIO LINEUP // CLICK TO SWITCH 3D CAN
            </span>
          </div>

          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 scrollbar-none sm:gap-5">
            {FLAVOUR_LIST.map((item) => {
              const selected = item.id === activeFlavour;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveFlavour(item.id)}
                  className={`group relative h-64 w-[78vw] max-w-[300px] shrink-0 snap-start cursor-pointer overflow-hidden rounded-2xl border text-left transition-all duration-500 sm:w-80 sm:max-w-none ${
                    selected ? "scale-[1.01]" : "border-white/10 opacity-80 hover:opacity-100"
                  }`}
                  style={{
                    borderColor: selected ? item.accentHex : undefined,
                    boxShadow: selected ? `0 0 28px ${item.accentHex}30` : undefined,
                  }}
                >
                  <img
                    src={item.studioImage}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080A0B] via-[#080A0B]/30 to-transparent" />
                  <div className="absolute right-4 top-4 flex items-center gap-2 rounded-full border border-white/15 bg-black/60 px-2.5 py-1 backdrop-blur-md">
                    <VoltCanIcon flavour={item} size={13} active={selected} />
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-white/85">
                      {selected ? "ACTIVE 3D" : "SWITCH"}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <span
                      className="font-mono text-[10px] font-bold uppercase tracking-widest"
                      style={{ color: item.accentHex }}
                    >
                      {item.flavour}
                    </span>
                    <p className="font-display text-xl font-black uppercase text-[#F3F2ED]">
                      {item.name}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

