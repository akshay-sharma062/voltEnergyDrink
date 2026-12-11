"use client";

import React, { useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { FLAVOURS, FLAVOUR_LIST, FlavourId } from "@/data/voltData";
import { useVolt } from "@/context/VoltContext";
import { VoltCanMesh } from "./VoltCanMesh";
import { VoltParticles } from "./VoltParticles";

function CanStage() {
  const {
    activeFlavour,
    isBackFlipped,
    poseTargetRef,
    mouseRef,
    prefersReducedMotion,
  } = useVolt();

  const { size } = useThree();
  const isMobile = size.width < 768;
  const isTablet = size.width >= 768 && size.width < 1024;

  const primaryGroupRef = useRef<THREE.Group>(null);
  const supportGroupRef = useRef<THREE.Group>(null);
  const rimLightRef = useRef<THREE.PointLight>(null);
  const backBurstRef = useRef<THREE.PointLight>(null);

  const currentFlipOffset = useRef(0);
  const switchSpinOffset = useRef(0);
  const prevFlavourRef = useRef(activeFlavour);

  useEffect(() => {
    if (prevFlavourRef.current !== activeFlavour) {
      prevFlavourRef.current = activeFlavour;
      switchSpinOffset.current += Math.PI * 2;
    }
  }, [activeFlavour]);
  const targetAccent = useMemo(
    () => new THREE.Color(FLAVOURS[activeFlavour].accentHex),
    [activeFlavour]
  );

  const supportingFlavours = useMemo<FlavourId[]>(() => {
    return FLAVOUR_LIST.filter((f) => f.id !== activeFlavour).map((f) => f.id);
  }, [activeFlavour]);

  const particleCount = prefersReducedMotion ? 24 : isMobile ? 60 : isTablet ? 120 : 200;

  useFrame((state, delta) => {
    const pose = poseTargetRef.current;
    const t = state.clock.elapsedTime;
    const xFactor = isMobile ? 0 : isTablet ? 0.72 : 1;
    const scaleFactor = isMobile ? 0.56 : isTablet ? 0.85 : 1;

    // On mobile single-column layouts, dock the can into each section's dedicated stage space
    let mobileY = pose.y;
    if (isMobile) {
      if (pose.y > 2.0) {
        // Gallery retract
        mobileY = pose.y;
      } else if (pose.supportSpread > 0.2) {
        // Showcase 4-can formation centered between heading and pills
        mobileY = 0.08;
      } else if (pose.ctaGlow > 0.2) {
        // Final CTA centered between heading and buttons
        mobileY = -0.02;
      } else if (pose.z < -0.3 && pose.scale < 0.75) {
        // Cinematic video section: center between top controls and bottom headline
        mobileY = 0.02;
      } else if (pose.y > 0.4) {
        // Flavour strip: tuck above the horizontal cards
        mobileY = 0.72;
      } else if (Math.abs(pose.x) > 0.5 || pose.camZ < 5.3) {
        // Stacked sections (Story, Flavour selector, Ingredients): dock in top spacer
        mobileY = 0.56;
      } else {
        // Hero: centered in middle spacer
        mobileY = 0.04;
      }
    }

    // Smoothly interpolate manual back-label flip toggle
    const targetFlip = isBackFlipped ? Math.PI : 0;
    currentFlipOffset.current = THREE.MathUtils.lerp(
      currentFlipOffset.current,
      targetFlip,
      Math.min(1, delta * 6)
    );

    if (primaryGroupRef.current) {
      const floatY = prefersReducedMotion ? 0 : Math.sin(t * 1.45) * 0.045;
      const mouseX = prefersReducedMotion || isMobile ? 0 : mouseRef.current.x * 0.14;
      const mouseY = prefersReducedMotion || isMobile ? 0 : mouseRef.current.y * 0.07;

      const targetX = pose.x * xFactor;
      const targetY = mobileY + floatY;
      const targetScale = Math.max(0.001, pose.scale * scaleFactor);

      primaryGroupRef.current.position.x = THREE.MathUtils.damp(
        primaryGroupRef.current.position.x,
        targetX,
        6.5,
        delta
      );
      primaryGroupRef.current.position.y = THREE.MathUtils.damp(
        primaryGroupRef.current.position.y,
        targetY,
        6.5,
        delta
      );
      primaryGroupRef.current.position.z = THREE.MathUtils.damp(
        primaryGroupRef.current.position.z,
        pose.z,
        6.5,
        delta
      );

      primaryGroupRef.current.rotation.x = THREE.MathUtils.damp(
        primaryGroupRef.current.rotation.x,
        pose.rx - mouseY,
        5.8,
        delta
      );
      primaryGroupRef.current.rotation.y = THREE.MathUtils.damp(
        primaryGroupRef.current.rotation.y,
        pose.ry + mouseX + currentFlipOffset.current + switchSpinOffset.current,
        5.8,
        delta
      );
      primaryGroupRef.current.rotation.z = THREE.MathUtils.damp(
        primaryGroupRef.current.rotation.z,
        pose.rz,
        5.8,
        delta
      );

      const s = THREE.MathUtils.damp(
        primaryGroupRef.current.scale.x,
        targetScale,
        6.5,
        delta
      );
      primaryGroupRef.current.scale.setScalar(s);
    }

    // Camera subtle push-in/out
    const targetCamZ = pose.camZ + (isMobile ? 0.72 : 0);
    state.camera.position.z = THREE.MathUtils.damp(
      state.camera.position.z,
      targetCamZ,
      5.0,
      delta
    );

    // Supporting cans in Scene 5
    if (supportGroupRef.current) {
      const spread = pose.supportSpread;
      supportGroupRef.current.visible = spread > 0.03;
      const children = supportGroupRef.current.children;
      const offsets = isMobile
        ? [
            [-0.78, -0.18, -1.1],
            [0.78, -0.2, -1.2],
            [-0.58, 0.42, -1.4],
          ]
        : [
            [-1.85, -0.15, -1.1],
            [-0.95, 0.38, -1.65],
            [1.95, -0.22, -1.25],
          ];

      children.forEach((child, idx) => {
        const [ox, oy, oz] = offsets[idx] ?? [0, 0, -2];
        child.position.set(ox * spread, oy + Math.sin(t * 1.2 + idx) * 0.04, oz);
        child.rotation.y = Math.sin(t * 0.5 + idx) * 0.25 + (idx - 1) * 0.28;
        child.rotation.z = (idx - 1) * -0.1;
        const targetScale = spread * (isMobile ? 0.42 : 0.76);
        child.scale.setScalar(
          THREE.MathUtils.lerp(child.scale.x, targetScale, Math.min(1, delta * 8))
        );
      });
    }

    // Dynamic accent rim light & Scene 6 back burst
    if (rimLightRef.current) {
      rimLightRef.current.color.lerp(targetAccent, Math.min(1, delta * 5));
    }
    if (backBurstRef.current) {
      backBurstRef.current.color.lerp(targetAccent, Math.min(1, delta * 5));
      backBurstRef.current.intensity = THREE.MathUtils.lerp(
        backBurstRef.current.intensity,
        5 + pose.ctaGlow * 26,
        Math.min(1, delta * 6)
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.38} />
      <directionalLight position={[4, 6, 5]} intensity={1.8} color="#ffffff" />
      <directionalLight position={[-5, 3, -3]} intensity={1.2} color="#b8d4ff" />

      {/* Flavour-reactive Rim Light */}
      <pointLight
        ref={rimLightRef}
        position={[-2.8, 1.4, 1.6]}
        intensity={18}
        distance={10}
        color={FLAVOURS[activeFlavour].accentHex}
      />

      {/* Strong Backlight Burst for Hero & Final CTA */}
      <pointLight
        ref={backBurstRef}
        position={[0, 0.2, -1.8]}
        intensity={6}
        distance={12}
        color={FLAVOURS[activeFlavour].accentHex}
      />

      {/* Procedural Studio HDRI Environment */}
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 4, -0.3, 0]}>
          <Lightformer
            form="rect"
            intensity={3.5}
            position={[0, 5, -2]}
            scale={[10, 4, 1]}
            color="#ffffff"
          />
          <Lightformer
            form="rect"
            intensity={2.4}
            position={[-6, 1, 2]}
            scale={[4, 8, 1]}
            rotation={[0, Math.PI / 2, 0]}
            color={FLAVOURS[activeFlavour].accentHex}
          />
          <Lightformer
            form="rect"
            intensity={2.2}
            position={[6, 1, 2]}
            scale={[4, 8, 1]}
            rotation={[0, -Math.PI / 2, 0]}
            color="#e2e8f0"
          />
          <Lightformer
            form="ring"
            intensity={1.5}
            position={[0, -4, 0]}
            scale={[8, 8, 1]}
            rotation={[Math.PI / 2, 0, 0]}
            color="#38bdf8"
          />
        </group>
      </Environment>

      {/* Primary Continuous 3D Aluminium Can */}
      <group ref={primaryGroupRef}>
        <VoltCanMesh flavourId={activeFlavour} showDroplets={!isMobile} />
      </group>

      {/* Supporting Cans (Scene 5 Showcase) */}
      <group ref={supportGroupRef} visible={false}>
        {supportingFlavours.map((fid) => (
          <group key={fid} scale={0}>
            <VoltCanMesh flavourId={fid} showDroplets={false} />
          </group>
        ))}
      </group>

      {/* Flavour-reactive Atmospheric Particles */}
      <VoltParticles
        flavourId={activeFlavour}
        count={particleCount}
        reducedMotion={prefersReducedMotion}
      />

      <ContactShadows
        position={[0, -1.85, 0]}
        opacity={0.42}
        scale={10}
        blur={2.5}
        far={4}
        color={FLAVOURS[activeFlavour].accentHex}
      />
    </>
  );
}

const emptySubscribe = () => () => {};

export default function PersistentCanScene() {
  const { webglSupported, activeFlavour } = useVolt();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted) return null;

  if (!webglSupported) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center opacity-40"
      >
        <img
          src={FLAVOURS[activeFlavour].studioImage}
          alt={FLAVOURS[activeFlavour].name}
          className="h-[65vh] w-auto object-contain drop-shadow-2xl transition-all duration-700"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 md:z-20"
    >
      <Canvas
        dpr={[1, 2]}
        style={{ pointerEvents: "none" }}
        camera={{ position: [0, 0, 5.3], fov: 38 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.12,
        }}
      >
        <CanStage />
      </Canvas>
    </div>
  );
}
