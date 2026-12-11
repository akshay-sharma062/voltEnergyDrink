"use client";

import React, { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CanPose, DEFAULT_CAN_POSE, VoltProvider, useVolt } from "@/context/VoltContext";
import { DynamicCanCanvas } from "@/components/three/DynamicCanCanvas";
import { Preloader } from "@/components/ui/Preloader";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Navbar } from "@/components/ui/Navbar";
import { ContactModal } from "@/components/ui/ContactModal";
import { HeroSection } from "@/components/sections/HeroSection";
import { BrandStorySection } from "@/components/sections/BrandStorySection";
import { CinematicVideoSection } from "@/components/sections/CinematicVideoSection";
import { FlavourSection } from "@/components/sections/FlavourSection";
import { IngredientSpecSection } from "@/components/sections/IngredientSpecSection";
import { ShowcaseGallerySection } from "@/components/sections/ShowcaseGallerySection";
import { FinalCtaFooter } from "@/components/sections/FinalCtaFooter";

gsap.registerPlugin(ScrollTrigger);

interface StageConfig {
  selector: string;
  start?: string;
  end?: string;
  pose: CanPose;
}

const STAGES: StageConfig[] = [
  {
    // Stage 0: Hero (Center, large, slight tilt)
    selector: "#hero",
    pose: { ...DEFAULT_CAN_POSE },
  },
  {
    // Stage 1: Brand Story (Right half, ~90 deg side profile)
    selector: "#story",
    start: "top 85%",
    end: "top 25%",
    pose: {
      x: 1.65,
      y: -0.08,
      z: -0.1,
      rx: 0.04,
      ry: Math.PI * 0.48,
      rz: 0.08,
      scale: 0.88,
      camZ: 5.6,
      supportSpread: 0,
      ctaGlow: 0,
    },
  },
  {
    // Stage 2: Cinematic Liquid Video (Tucked subtly to far right)
    selector: "#cinematic-video",
    start: "top 85%",
    end: "top 30%",
    pose: {
      x: 1.9,
      y: -0.04,
      z: -0.5,
      rx: 0.1,
      ry: Math.PI * 1.18,
      rz: 0.12,
      scale: 0.68,
      camZ: 5.7,
      supportSpread: 0,
      ctaGlow: 0,
    },
  },
  {
    // Stage 3: Flavour Selector (Locked cleanly on LEFT, Front Label facing camera, zero clipping)
    selector: "#flavours-selector",
    start: "top 85%",
    end: "top 25%",
    pose: {
      x: -1.65,
      y: -0.1,
      z: 0.1,
      rx: 0.06,
      ry: Math.PI * 2.0,
      rz: 0.08,
      scale: 0.88,
      camZ: 5.6,
      supportSpread: 0,
      ctaGlow: 0,
    },
  },
  {
    // Stage 4: Horizontal Flavour Strip (Can floats in upper-left so all 4 cards remain clickable & visible)
    selector: "#flavours-strip",
    start: "top 85%",
    end: "top 40%",
    pose: {
      x: -1.55,
      y: 0.55,
      z: 0.1,
      rx: 0.06,
      ry: Math.PI * 2.0,
      rz: 0.08,
      scale: 0.7,
      camZ: 5.5,
      supportSpread: 0,
      ctaGlow: 0,
    },
  },
  {
    // Stage 5: Ingredients Orbit (Centered inside orbiting ring, Back Label revealed)
    selector: "#ingredients-orbit",
    start: "top 85%",
    end: "top 25%",
    pose: {
      x: 0.0,
      y: -0.06,
      z: 0.25,
      rx: 0.02,
      ry: Math.PI * 3.0,
      rz: 0.0,
      scale: 0.9,
      camZ: 5.2,
      supportSpread: 0,
      ctaGlow: 0,
    },
  },
  {
    // Stage 6: Product Specifications (Left side alongside right-aligned spec card)
    selector: "#ingredients-specs",
    start: "top 85%",
    end: "top 25%",
    pose: {
      x: -1.65,
      y: -0.08,
      z: 0.1,
      rx: 0.04,
      ry: Math.PI * 3.0,
      rz: 0.0,
      scale: 0.86,
      camZ: 5.55,
      supportSpread: 0,
      ctaGlow: 0,
    },
  },
  {
    // Stage 7: Product Showcase 3D Formation (Diagonal + 3 supporting flavour cans)
    selector: "#showcase-stage",
    start: "top 85%",
    end: "top 25%",
    pose: {
      x: 0.65,
      y: -0.04,
      z: 0.2,
      rx: 0.1,
      ry: Math.PI * 4.18,
      rz: -0.12,
      scale: 0.9,
      camZ: 5.75,
      supportSpread: 1,
      ctaGlow: 0,
    },
  },
  {
    // Stage 8: Dark Studio Gallery Grid (Cans retract cleanly so grid is unobstructed)
    selector: "#showcase-gallery",
    start: "top 88%",
    end: "top 40%",
    pose: {
      x: 0.0,
      y: 3.1,
      z: -1.0,
      rx: 0.0,
      ry: Math.PI * 4.0,
      rz: 0.0,
      scale: 0.04,
      camZ: 5.5,
      supportSpread: 0,
      ctaGlow: 0,
    },
  },
  {
    // Stage 9: Final CTA (Centered, front-facing, strong light burst)
    selector: "#final-cta",
    start: "top 85%",
    end: "top 20%",
    pose: {
      x: 0.0,
      y: -0.08,
      z: 0.3,
      rx: 0.0,
      ry: Math.PI * 4.0,
      rz: 0.0,
      scale: 0.98,
      camZ: 5.35,
      supportSpread: 0,
      ctaGlow: 1,
    },
  },
];

function smoothstep(t: number) {
  return t * t * (3 - 2 * t);
}

function interpolatePose(a: CanPose, b: CanPose, rawT: number): CanPose {
  const t = smoothstep(Math.max(0, Math.min(1, rawT)));
  const lerp = (v1: number, v2: number) => v1 + (v2 - v1) * t;
  return {
    x: lerp(a.x, b.x),
    y: lerp(a.y, b.y),
    z: lerp(a.z, b.z),
    rx: lerp(a.rx, b.rx),
    ry: lerp(a.ry, b.ry),
    rz: lerp(a.rz, b.rz),
    scale: lerp(a.scale, b.scale),
    camZ: lerp(a.camZ, b.camZ),
    supportSpread: lerp(a.supportSpread, b.supportSpread),
    ctaGlow: lerp(a.ctaGlow, b.ctaGlow),
  };
}

function VoltExperienceInner() {
  const { poseTargetRef, prefersReducedMotion } = useVolt();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    let lenis: Lenis | null = null;
    let rafCallback: ((time: number) => void) | null = null;

    if (!prefersReducedMotion) {
      lenis = new Lenis({
        lerp: 0.068,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.4,
        smoothWheel: true,
      });

      lenis.on("scroll", ScrollTrigger.update);

      rafCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(rafCallback);
      gsap.ticker.lagSmoothing(0);
    }

    const triggers: ScrollTrigger[] = [];

    for (let i = 1; i < STAGES.length; i++) {
      const prev = STAGES[i - 1];
      const curr = STAGES[i];
      const el = document.querySelector(curr.selector);
      if (!el) continue;

      const st = ScrollTrigger.create({
        trigger: el,
        start: curr.start ?? "top 85%",
        end: curr.end ?? "top 25%",
        scrub: true,
        onUpdate: (self) => {
          poseTargetRef.current = interpolatePose(prev.pose, curr.pose, self.progress);
        },
      });
      triggers.push(st);
    }

    ScrollTrigger.refresh();

    return () => {
      triggers.forEach((st) => st.kill());
      if (rafCallback) {
        gsap.ticker.remove(rafCallback);
      }
      lenis?.destroy();
    };
  }, [prefersReducedMotion, poseTargetRef]);

  return (
    <div
      ref={containerRef}
      id="volt-scroll-container"
      className="relative min-h-screen w-full overflow-x-clip bg-[#080A0B] text-[#F3F2ED]"
    >
      <Preloader />
      <CustomCursor />
      <Navbar />

      {/* Single Persistent 3D WebGL Canvas across the entire experience */}
      <DynamicCanCanvas />

      <main className="relative md:z-10">
        <HeroSection />
        <BrandStorySection />
        <CinematicVideoSection />
        <FlavourSection />
        <IngredientSpecSection />
        <ShowcaseGallerySection />
      </main>

      <FinalCtaFooter />
      <ContactModal />
    </div>
  );
}

export function VoltExperience() {
  return (
    <VoltProvider>
      <VoltExperienceInner />
    </VoltProvider>
  );
}
