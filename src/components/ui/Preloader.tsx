"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap } from "lucide-react";
import { useVolt } from "@/context/VoltContext";

export function Preloader() {
  const { isLoaded, setIsLoaded, prefersReducedMotion } = useVolt();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      const t = setTimeout(() => {
        setProgress(100);
        setIsLoaded(true);
      }, 0);
      return () => clearTimeout(t);
    }

    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 14) + 9;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => setIsLoaded(true), 260);
      } else {
        setProgress(current);
      }
    }, 55);

    return () => clearInterval(interval);
  }, [prefersReducedMotion, setIsLoaded]);

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ y: "-100%", transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#080A0B] text-[#F3F2ED]"
        >
          <div className="relative flex flex-col items-center gap-6">
            <motion.div
              animate={{ scale: [0.95, 1.06, 0.98, 1] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
              className="flex items-center gap-3"
            >
              <Zap className="h-10 w-10 fill-[#B5FF32] text-[#B5FF32]" />
              <span className="font-display text-5xl font-black tracking-tighter sm:text-6xl">
                VOLT
              </span>
            </motion.div>

            <div className="h-[2px] w-56 overflow-hidden bg-white/10">
              <div
                className="h-full bg-[#B5FF32] transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex w-56 items-center justify-between font-mono text-xs tracking-widest text-white/60">
              <span>CHARGING CELL</span>
              <span className="text-[#B5FF32]">{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

