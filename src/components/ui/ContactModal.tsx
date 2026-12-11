"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Send, X } from "lucide-react";
import { FLAVOURS } from "@/data/voltData";
import { useVolt } from "@/context/VoltContext";
import { MagneticButton } from "./MagneticButton";

export function ContactModal() {
  const { isContactOpen, setIsContactOpen, activeFlavour } = useVolt();
  const [submitted, setSubmitted] = useState(false);
  const flavour = FLAVOURS[activeFlavour];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setIsContactOpen(false);
    }, 1800);
  };

  return (
    <AnimatePresence>
      {isContactOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsContactOpen(false)}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/85 p-4 backdrop-blur-xl"
        >
          <motion.div
            initial={{ scale: 0.94, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.94, y: 20, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-3xl border border-white/15 bg-[#121619] p-6 text-[#F3F2ED] sm:p-9"
          >
            <button
              onClick={() => setIsContactOpen(false)}
              aria-label="Close contact modal"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div className="flex flex-col items-center gap-4 py-10 text-center">
                <CheckCircle2 className="h-12 w-12" style={{ color: flavour.accentHex }} />
                <h3 className="font-display text-2xl font-black uppercase">
                  SIGNAL RECEIVED
                </h3>
                <p className="text-sm text-white/65">
                  Thank you for connecting with VOLT Beverage Labs.
                </p>
              </div>
            ) : (
              <>
                <span
                  className="font-mono text-[11px] font-bold uppercase tracking-[0.25em]"
                  style={{ color: flavour.accentHex }}
                >
                  DIRECT DISPATCH
                </span>
                <h3 className="mt-1 font-display text-3xl font-black uppercase tracking-tight">
                  GET IN TOUCH
                </h3>
                <p className="mt-2 text-sm text-white/60">
                  Press inquiries, stockist requests, or campaign collaborations.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
                  <input
                    required
                    type="text"
                    placeholder="Your Name"
                    className="rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-[#F3F2ED] outline-none focus:border-white/50"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email Address"
                    className="rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-[#F3F2ED] outline-none focus:border-white/50"
                  />
                  <textarea
                    required
                    rows={3}
                    placeholder="Tell us about your inquiry..."
                    className="rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-[#F3F2ED] outline-none focus:border-white/50"
                  />

                  <div className="mt-2 flex justify-end">
                    <MagneticButton type="submit" variant="primary" accentHex={flavour.accentHex}>
                      SEND MESSAGE
                      <Send className="h-3.5 w-3.5" />
                    </MagneticButton>
                  </div>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

