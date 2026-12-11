"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Maximize2, X, ChevronLeft, ChevronRight } from "lucide-react";
import { FLAVOURS, FLAVOUR_LIST, GALLERY_ITEMS, GalleryItem } from "@/data/voltData";
import { useVolt } from "@/context/VoltContext";
import { VoltCanIcon } from "@/components/ui/VoltCanIcon";

export function ShowcaseGallerySection() {
  const { activeFlavour, setActiveFlavour } = useVolt();
  const flavour = FLAVOURS[activeFlavour];
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const selectedItem: GalleryItem | null =
    selectedIdx !== null ? GALLERY_ITEMS[selectedIdx] : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (selectedIdx === null) return;
      if (e.key === "Escape") setSelectedIdx(null);
      if (e.key === "ArrowRight")
        setSelectedIdx((i) => (i !== null ? (i + 1) % GALLERY_ITEMS.length : null));
      if (e.key === "ArrowLeft")
        setSelectedIdx((i) =>
          i !== null ? (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length : null
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIdx]);

  return (
    <section
      id="showcase"
      className="relative w-full overflow-hidden bg-[#080A0B] py-16 sm:py-32"
    >
      {/* Top 3D Multi-Can Formation Stage */}
      <div
        id="showcase-stage"
        className="relative z-30 mx-auto mb-14 flex min-h-[70dvh] max-w-7xl flex-col justify-between px-5 sm:mb-20 sm:min-h-[75vh] sm:px-10"
      >
        <div className="max-w-xl">
          <div className="mb-3 flex items-center gap-3">
            <span
              className="h-[2px] w-10"
              style={{ backgroundColor: flavour.accentHex }}
            />
            <span className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-[#F3F2ED]/70">
              04 // FULL LINEUP SHOWCASE
            </span>
          </div>
          <h2 className="font-display text-4xl font-black uppercase leading-[0.94] tracking-tighter text-[#F3F2ED] sm:text-6xl">
            FOUR FLAVOURS.{" "}
            <span style={{ color: flavour.accentHex }}>ONE VOLTAGE.</span>
          </h2>
        </div>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-6 pt-64 sm:pt-56 md:pt-48">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/50">
              SELECT PRIMARY 3D VESSEL
            </span>
            <div className="flex flex-wrap gap-2">
              {FLAVOUR_LIST.map((item) => {
                const active = item.id === activeFlavour;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveFlavour(item.id)}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-widest backdrop-blur-md transition-all ${
                      active
                        ? "bg-white/15 text-white"
                        : "border-white/15 bg-black/40 text-white/60 hover:border-white/35 hover:text-white"
                    }`}
                    style={{ borderColor: active ? item.accentHex : undefined }}
                  >
                    <VoltCanIcon flavour={item} size={13} active={active} />
                    {item.shortName}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-white/65 sm:text-base">
            As the primary {flavour.name} vessel commands the foreground, the entire VOLT collection locks into studio formation behind it.
          </p>
        </div>
      </div>

      {/* Dark Studio Photography Gallery Grid */}
      <div id="showcase-gallery" className="relative z-30 mx-auto max-w-7xl px-5 sm:px-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-t border-white/10 pt-12">
          <div>
            <span
              className="font-mono text-xs font-bold uppercase tracking-[0.25em]"
              style={{ color: flavour.accentHex }}
            >
              DARK STUDIO ARCHIVE
            </span>
            <h3 className="mt-2 font-display text-3xl font-black uppercase tracking-tight text-[#F3F2ED] sm:text-4xl">
              PRODUCT GALLERY
            </h3>
          </div>
          <span className="font-mono text-xs uppercase tracking-widest text-white/45">
            CLICK ANY FRAME TO INSPECT
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                if (item.flavourId) {
                  setActiveFlavour(item.flavourId);
                }
                setSelectedIdx(idx);
              }}
              className="group relative aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-[#121619] text-left transition-all duration-500 hover:-translate-y-1.5 hover:border-white/30"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080A0B] via-[#080A0B]/20 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95" />

              {/* Angle Tag */}
              <div className="absolute left-5 top-5 rounded-full border border-white/15 bg-black/50 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-white/80 backdrop-blur-md">
                {item.angle}
              </div>

              {/* Expand Icon */}
              <div className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white opacity-85 backdrop-blur-md transition-all duration-300 sm:opacity-0 sm:group-hover:opacity-100">
                <Maximize2 className="h-4 w-4" />
              </div>

              {/* Caption */}
              <div className="absolute bottom-6 left-6 right-6">
                <span
                  className="font-mono text-[10px] font-bold uppercase tracking-[0.22em]"
                  style={{ color: item.accent }}
                >
                  {item.subtitle}
                </span>
                <p className="mt-1 font-display text-xl font-black uppercase tracking-tight text-[#F3F2ED]">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Product Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIdx(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/90 p-4 backdrop-blur-xl sm:p-10"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#121619]"
            >
              <button
                onClick={() => setSelectedIdx(null)}
                aria-label="Close lightbox"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white hover:bg-white hover:text-black"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative flex-1 overflow-hidden bg-[#080A0B]">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="max-h-[72vh] w-full object-contain"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-6 py-5">
                <div>
                  <span
                    className="font-mono text-[11px] font-bold uppercase tracking-widest"
                    style={{ color: selectedItem.accent }}
                  >
                    {selectedItem.angle} {"//"} {selectedItem.subtitle}
                  </span>
                  <h4 className="font-display text-2xl font-black uppercase text-[#F3F2ED]">
                    {selectedItem.title}
                  </h4>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      setSelectedIdx((i) =>
                        i !== null ? (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length : 0
                      )
                    }
                    aria-label="Previous image"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:border-white"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() =>
                      setSelectedIdx((i) =>
                        i !== null ? (i + 1) % GALLERY_ITEMS.length : 0
                      )
                    }
                    aria-label="Next image"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:border-white"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

