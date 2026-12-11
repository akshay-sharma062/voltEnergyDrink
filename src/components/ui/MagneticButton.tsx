"use client";

import React, { useRef, useState } from "react";
import { useVolt } from "@/context/VoltContext";

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "outline";
  accentHex?: string;
}

export function MagneticButton({
  children,
  variant = "primary",
  accentHex = "#B5FF32",
  className = "",
  onClick,
  ...props
}: MagneticButtonProps) {
  const { prefersReducedMotion } = useVolt();
  const btnRef = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion || !btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.26;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.26;
    setOffset({ x, y });
  };

  const handleLeave = () => setOffset({ x: 0, y: 0 });

  const isPrimary = variant === "primary";

  return (
    <button
      ref={btnRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        backgroundColor: isPrimary ? accentHex : "transparent",
        borderColor: isPrimary ? accentHex : "rgba(243,242,237,0.35)",
        color: isPrimary ? "#080A0B" : "#F3F2ED",
        boxShadow: isPrimary ? `0 0 28px ${accentHex}44` : "none",
      }}
      className={`group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full border px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.2em] transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] ${className}`}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  );
}

