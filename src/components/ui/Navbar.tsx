"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Zap } from "lucide-react";
import { FLAVOURS, FLAVOUR_LIST } from "@/data/voltData";
import { useVolt } from "@/context/VoltContext";
import { VoltCanIcon } from "@/components/ui/VoltCanIcon";

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "Our Story", href: "#story" },
  { label: "Flavours", href: "#flavours" },
  { label: "Experience", href: "#ingredients" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const { activeFlavour, setActiveFlavour, setIsContactOpen } = useVolt();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  const accent = FLAVOURS[activeFlavour].accentHex;

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(scrollTop > 40);
      setProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (href === "#contact") {
      setIsContactOpen(true);
      return;
    }
    const target = document.querySelector(href);
    target?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-white/10 bg-[#080A0B]/70 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        {/* Scroll progress bar */}
        <div className="absolute left-0 top-0 h-[2px] w-full bg-white/5">
          <div
            className="h-full transition-colors duration-500"
            style={{ width: `${progress}%`, backgroundColor: accent }}
          />
        </div>

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10">
          {/* Brand Logo */}
          <button
            onClick={() => handleNavClick("#hero")}
            className="group flex items-center gap-2 text-left"
          >
            <Zap
              className="h-6 w-6 transition-transform duration-300 group-hover:rotate-12"
              style={{ color: accent, fill: accent }}
            />
            <span className="font-display text-2xl font-black tracking-tighter text-[#F3F2ED]">
              VOLT
            </span>
          </button>

          {/* Desktop Links */}
          <nav className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.href)}
                className="group relative text-xs font-bold uppercase tracking-[0.2em] text-[#F3F2ED]/80 transition-colors hover:text-[#F3F2ED]"
              >
                {item.label}
                <span
                  className="absolute -bottom-1.5 left-0 h-[2px] w-0 transition-all duration-300 group-hover:w-full"
                  style={{ backgroundColor: accent }}
                />
              </button>
            ))}
          </nav>

          {/* Active Flavour Quick Switcher + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 backdrop-blur-md sm:flex">
              <span className="mr-1 font-mono text-[10px] font-bold uppercase tracking-widest text-white/75">
                {FLAVOURS[activeFlavour].shortName}
              </span>
              {FLAVOUR_LIST.map((item) => {
                const selected = item.id === activeFlavour;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveFlavour(item.id)}
                    title={`Switch to ${item.name}`}
                    aria-label={`Switch to ${item.name}`}
                    className={`flex items-center justify-center rounded-md p-0.5 transition-all duration-300 ${
                      selected ? "scale-115 bg-white/10" : "opacity-55 hover:opacity-100"
                    }`}
                  >
                    <VoltCanIcon flavour={item} size={13} active={selected} />
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F3F2ED] md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Animated Mobile Navigation Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at 92% 6%)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 92% 6%)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[80] flex flex-col justify-between overflow-y-auto bg-[#080A0B] px-6 py-8 text-[#F3F2ED] sm:px-8 sm:py-10"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Zap className="h-6 w-6" style={{ color: accent, fill: accent }} />
                <span className="font-display text-2xl font-black tracking-tighter">VOLT</span>
              </div>
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="my-6 flex flex-col gap-4 sm:gap-5">
              {NAV_LINKS.map((item, idx) => (
                <motion.button
                  key={item.label}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 + idx * 0.06 }}
                  onClick={() => handleNavClick(item.href)}
                  className="text-left font-display text-3xl font-black uppercase tracking-tight transition-colors hover:text-[#B5FF32] sm:text-4xl"
                >
                  <span className="mr-3 font-mono text-xs text-white/40 sm:mr-4 sm:text-sm">0{idx + 1}</span>
                  {item.label}
                </motion.button>
              ))}
            </nav>

            <div className="flex flex-col gap-4 border-t border-white/10 pt-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-white/50">
                  SELECT FLAVOUR
                </span>
                <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5">
                  {FLAVOUR_LIST.map((item) => {
                    const selected = item.id === activeFlavour;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setActiveFlavour(item.id)}
                        aria-label={`Switch to ${item.name}`}
                        className={`flex items-center justify-center rounded-md p-0.5 transition-all ${
                          selected ? "scale-115 bg-white/15" : "opacity-55 hover:opacity-100"
                        }`}
                      >
                        <VoltCanIcon flavour={item} size={14} active={selected} />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] uppercase tracking-widest text-white/50">
                <span>UNLEASH YOUR ENERGY</span>
                <span style={{ color: accent }}>{FLAVOURS[activeFlavour].name}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

