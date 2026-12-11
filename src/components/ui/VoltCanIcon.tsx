"use client";

import React from "react";
import { FlavourVariant } from "@/data/voltData";

interface VoltCanIconProps {
  flavour: FlavourVariant;
  size?: number;
  active?: boolean;
}

export function VoltCanIcon({
  flavour,
  size = 28,
  active = false,
}: VoltCanIconProps) {
  const isSilver = Boolean(flavour.isMetallicBase);
  const bodyTop = isSilver ? "#E2E8F0" : flavour.canSurfaceHex;
  const bodyBottom = isSilver ? "#94A3B8" : flavour.canBaseHex;

  return (
    <svg
      width={size}
      height={size * 1.45}
      viewBox="0 0 32 46"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0 transition-transform duration-300"
      style={{
        filter: active ? `drop-shadow(0 0 8px ${flavour.accentHex}99)` : "none",
      }}
    >
      {/* Top Rim & Pull Tab */}
      <rect x="8" y="2" width="16" height="2.2" rx="1.1" fill="#CBD5E1" />
      <path
        d="M8.5 4.2L6.5 8H25.5L23.5 4.2H8.5Z"
        fill="#94A3B8"
      />

      {/* Main Can Body */}
      <rect
        x="6.5"
        y="8"
        width="19"
        height="32"
        rx="2"
        fill={`url(#can-grad-${flavour.id})`}
        stroke={active ? flavour.accentHex : "rgba(255,255,255,0.22)"}
        strokeWidth={active ? "1.3" : "0.8"}
      />

      {/* Top & Bottom Accent Bands */}
      <rect x="6.5" y="9.2" width="19" height="2" fill={flavour.accentHex} />
      <rect x="6.5" y="36.8" width="19" height="2" fill={flavour.accentHex} />

      {/* Specular Metallic Highlight */}
      <rect
        x="8.5"
        y="8.5"
        width="2.2"
        height="31"
        rx="1"
        fill="rgba(255,255,255,0.18)"
      />

      {/* Center Lightning Bolt Emblem */}
      <path
        d="M17.2 15.5L12.8 24H15.8L14.5 31.5L19.5 22.5H16.4L17.2 15.5Z"
        fill={flavour.accentHex}
      />

      {/* Bottom Chime */}
      <path
        d="M7.5 40L9.2 43.2H22.8L24.5 40H7.5Z"
        fill="#64748B"
      />

      <defs>
        <linearGradient
          id={`can-grad-${flavour.id}`}
          x1="6.5"
          y1="8"
          x2="25.5"
          y2="40"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor={bodyTop} />
          <stop offset="1" stopColor={bodyBottom} />
        </linearGradient>
      </defs>
    </svg>
  );
}

