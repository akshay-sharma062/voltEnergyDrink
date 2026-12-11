"use client";

import React, { useEffect, useRef, useState } from "react";
import { Play, Pause, Droplets } from "lucide-react";
import { FLAVOURS } from "@/data/voltData";
import { useVolt } from "@/context/VoltContext";

interface Bubble {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  alpha: number;
}

export function CinematicVideoSection() {
  const { activeFlavour, prefersReducedMotion } = useVolt();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeReel, setActiveReel] = useState<"splash" | "droplets">("splash");
  const flavour = FLAVOURS[activeFlavour];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    const bubbles: Bubble[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 65; i++) {
      bubbles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: 1.5 + Math.random() * 5,
        vy: 0.35 + Math.random() * 1.1,
        vx: (Math.random() - 0.5) * 0.35,
        alpha: 0.15 + Math.random() * 0.55,
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (isPlaying) {
        for (const b of bubbles) {
          b.y -= b.vy;
          b.x += b.vx + Math.sin(b.y * 0.015) * 0.25;
          if (b.y < -12) {
            b.y = canvas.height + 12;
            b.x = Math.random() * canvas.width;
          }

          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
          ctx.fillStyle = `${flavour.accentHex}`;
          ctx.globalAlpha = b.alpha * 0.45;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(b.x - b.r * 0.28, b.y - b.r * 0.28, b.r * 0.3, 0, Math.PI * 2);
          ctx.fillStyle = "#ffffff";
          ctx.globalAlpha = b.alpha * 0.8;
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafId);
    };
  }, [flavour.accentHex, isPlaying, prefersReducedMotion]);

  return (
    <section
      id="cinematic-video"
      className="relative h-[76dvh] min-h-[520px] w-full overflow-hidden bg-[#080A0B] sm:h-[78vh] sm:min-h-[540px]"
    >
      {/* Slow-motion Studio Liquid & Droplets Composition */}
      <div className="absolute inset-0 z-0">
        <img
          src={
            activeReel === "splash"
              ? "/images/volt-pour-splash.jpg"
              : "/images/volt-macro-droplets.jpg"
          }
          alt="Slow motion liquid splash and ice-cold aluminium condensation"
          className={`h-full w-full object-cover transition-all duration-[4000ms] ease-out ${
            isPlaying && !prefersReducedMotion ? "scale-110" : "scale-100"
          }`}
          loading="lazy"
        />
        <div
          className="absolute inset-0 transition-colors duration-700"
          style={{
            background: `linear-gradient(180deg, #080A0B 0%, ${flavour.accentHex}14 50%, #080A0B 100%)`,
          }}
        />
        <div className="absolute inset-0 bg-black/45" />
      </div>

      {/* Real-Time Carbonation & Liquid Particle Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
      />

      {/* Cinematic Overlay UI */}
      <div className="relative z-30 mx-auto flex h-full max-w-7xl flex-col justify-between px-5 py-8 sm:px-10 sm:py-12">
        <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-3.5 py-1.5 backdrop-blur-md sm:px-4">
            <Droplets className="h-3.5 w-3.5" style={{ color: flavour.accentHex }} />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F3F2ED] sm:text-[11px] sm:tracking-[0.22em]">
              1000 FPS LIQUID &amp; ICE DYNAMICS
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setActiveReel("splash")}
              className={`rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest transition-all sm:px-4 sm:text-[11px] ${
                activeReel === "splash"
                  ? "border-white bg-white text-[#080A0B]"
                  : "border-white/20 bg-black/40 text-white/75 hover:border-white/50"
              }`}
            >
              LIQUID POUR
            </button>
            <button
              onClick={() => setActiveReel("droplets")}
              className={`rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest transition-all sm:px-4 sm:text-[11px] ${
                activeReel === "droplets"
                  ? "border-white bg-white text-[#080A0B]"
                  : "border-white/20 bg-black/40 text-white/75 hover:border-white/50"
              }`}
            >
              FROST DROPLETS
            </button>
            <button
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? "Pause motion" : "Play motion"}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-md transition-colors hover:border-white"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>

        <div className="max-w-3xl">
          <p
            className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.28em]"
            style={{ color: flavour.accentHex }}
          >
            COLD-PRESSED CARBONATION
          </p>
          <h3 className="font-display text-3xl font-black uppercase leading-[0.94] tracking-tighter text-[#F3F2ED] sm:text-6xl">
            ICE COLLIDES WITH ELECTRICITY.
          </h3>
        </div>
      </div>
    </section>
  );
}

