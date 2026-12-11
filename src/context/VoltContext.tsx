"use client";

import React, { createContext, useContext, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { FlavourId } from "@/data/voltData";

export interface CanPose {
  x: number;
  y: number;
  z: number;
  rx: number;
  ry: number;
  rz: number;
  scale: number;
  camZ: number;
  supportSpread: number;
  ctaGlow: number;
}

export const DEFAULT_CAN_POSE: CanPose = {
  x: 0,
  y: -0.06,
  z: 0.1,
  rx: 0.08,
  ry: -0.22,
  rz: -0.1,
  scale: 0.98,
  camZ: 5.55,
  supportSpread: 0,
  ctaGlow: 0,
};

interface VoltContextValue {
  activeFlavour: FlavourId;
  setActiveFlavour: (id: FlavourId) => void;
  isBackFlipped: boolean;
  setIsBackFlipped: React.Dispatch<React.SetStateAction<boolean>>;
  isLoaded: boolean;
  setIsLoaded: (loaded: boolean) => void;
  isContactOpen: boolean;
  setIsContactOpen: (open: boolean) => void;
  webglSupported: boolean;
  prefersReducedMotion: boolean;
  poseTargetRef: React.MutableRefObject<CanPose>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}

const VoltContext = createContext<VoltContextValue | null>(null);

function detectWebGL(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function VoltProvider({ children }: { children: React.ReactNode }) {
  const [activeFlavour, setActiveFlavour] = useState<FlavourId>("original");
  const [isBackFlipped, setIsBackFlipped] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [webglSupported] = useState(() => detectWebGL());
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  const poseTargetRef = useRef<CanPose>({ ...DEFAULT_CAN_POSE });
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <VoltContext.Provider
      value={{
        activeFlavour,
        setActiveFlavour,
        isBackFlipped,
        setIsBackFlipped,
        isLoaded,
        setIsLoaded,
        isContactOpen,
        setIsContactOpen,
        webglSupported,
        prefersReducedMotion,
        poseTargetRef,
        mouseRef,
      }}
    >
      {children}
    </VoltContext.Provider>
  );
}

export function useVolt() {
  const ctx = useContext(VoltContext);
  if (!ctx) {
    throw new Error("useVolt must be used inside VoltProvider");
  }
  return ctx;
}
