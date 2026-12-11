"use client";

import React from "react";
import { ArrowUpRight, Mail, Zap } from "lucide-react";
import { FLAVOURS } from "@/data/voltData";
import { useVolt } from "@/context/VoltContext";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function FinalCtaFooter() {
  const { activeFlavour, setIsContactOpen } = useVolt();
  const flavour = FLAVOURS[activeFlavour];

  const scrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative w-full overflow-hidden bg-[#080A0B] pt-16 sm:pt-24">
      {/* Dramatic Light Burst Behind Centered 3D Can */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[38%] z-0 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-[140px] transition-colors duration-700"
        style={{ backgroundColor: flavour.accentHex }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-all duration-700"
        style={{
          background: `radial-gradient(circle at 50% 42%, ${flavour.accentHex}33 0%, #080A0B 62%)`,
        }}
      />

      {/* Scene 6: Final CTA Stage */}
      <div
        id="final-cta"
        className="relative z-30 mx-auto flex min-h-[80dvh] max-w-7xl flex-col items-center justify-between px-5 pb-14 pt-8 text-center sm:min-h-[88vh] sm:px-10 sm:pb-20 sm:pt-10"
      >
        <div>
          <span
            className="mb-3 inline-block font-mono text-xs font-bold uppercase tracking-[0.28em] sm:mb-4 sm:tracking-[0.3em]"
            style={{ color: flavour.accentHex }}
          >
            UNLEASH YOUR ENERGY
          </span>
          <h2 className="font-display text-4xl font-black uppercase leading-[0.9] tracking-tighter text-[#F3F2ED] sm:text-7xl lg:text-8xl">
            FIND YOUR <span style={{ color: flavour.accentHex }}>VOLT.</span>
          </h2>
        </div>

        {/* Center space reserved for the enlarged front-facing 3D Can */}
        <div className="h-52 sm:h-72" />

        <div className="flex flex-col items-center gap-7">
          <p className="max-w-md text-base font-medium text-[#F3F2ED]/80 sm:text-lg">
            Your next favourite flavour is waiting.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <MagneticButton
              variant="primary"
              accentHex={flavour.accentHex}
              onClick={() => scrollTo("#flavours")}
            >
              EXPLORE THE COLLECTION
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              variant="outline"
              accentHex={flavour.accentHex}
              onClick={() => setIsContactOpen(true)}
            >
              <Mail className="h-4 w-4" />
              GET IN TOUCH
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Bottom Footer Bar */}
      <div className="relative z-30 border-t border-white/10 bg-[#080A0B]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-8 sm:flex-row sm:px-10">
          <div className="flex flex-wrap items-center justify-center gap-2.5 text-center">
            <Zap className="h-5 w-5" style={{ color: flavour.accentHex, fill: flavour.accentHex }} />
            <span className="font-display text-xl font-black tracking-tighter text-[#F3F2ED]">
              VOLT
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-white/40 sm:ml-2 sm:text-[11px]">
              {"// FICTIONAL CAMPAIGN EXPERIENCE"}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 font-mono text-xs uppercase tracking-widest text-white/55 sm:gap-6">
            <button onClick={() => scrollTo("#hero")} className="hover:text-white">
              Home
            </button>
            <button onClick={() => scrollTo("#story")} className="hover:text-white">
              Our Story
            </button>
            <button onClick={() => scrollTo("#flavours")} className="hover:text-white">
              Flavours
            </button>
            <button onClick={() => scrollTo("#ingredients")} className="hover:text-white">
              Experience
            </button>
            <button onClick={() => setIsContactOpen(true)} className="hover:text-white">
              Contact
            </button>
          </div>

          <span className="font-mono text-[11px] text-white/40">
            © 2026 VOLT BEVERAGE LABS
          </span>
        </div>
      </div>
    </footer>
  );
}

