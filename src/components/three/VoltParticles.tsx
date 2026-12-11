"use client";

import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { FLAVOURS, FlavourId } from "@/data/voltData";

interface VoltParticlesProps {
  flavourId: FlavourId;
  count: number;
  reducedMotion: boolean;
}

export const VoltParticles: React.FC<VoltParticlesProps> = ({
  flavourId,
  count,
  reducedMotion,
}) => {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.PointsMaterial>(null);

  const targetColor = useMemo(
    () => new THREE.Color(FLAVOURS[flavourId].accentHex),
    [flavourId]
  );

  const { positions, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      // Deterministic spread in a wide studio volume
      const angle = i * 2.399963;
      const radius = 1.6 + ((i * 37) % 100) * 0.055;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = (((i * 53) % 100) / 100 - 0.5) * 9.5;
      pos[i * 3 + 2] = Math.sin(angle) * radius * 0.65 - 1.2;
      spd[i] = 0.25 + ((i * 17) % 10) * 0.06;
    }
    return { positions: pos, speeds: spd };
  }, [count]);

  useFrame((state, delta) => {
    if (materialRef.current) {
      materialRef.current.color.lerp(targetColor, Math.min(1, delta * 4));
    }
    if (!pointsRef.current || reducedMotion) return;

    const attr = pointsRef.current.geometry.attributes
      .position as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += delta * speeds[i] * 0.65;
      if (arr[i * 3 + 1] > 4.75) {
        arr[i * 3 + 1] = -4.75;
      }
    }
    attr.needsUpdate = true;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.03;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        ref={materialRef}
        size={0.045}
        color={FLAVOURS[flavourId].accentHex}
        transparent
        opacity={0.72}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
};

