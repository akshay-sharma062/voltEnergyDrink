"use client";

import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { FLAVOURS, FlavourId } from "@/data/voltData";
import { getCanTextures } from "./canTextureGenerator";

interface VoltCanMeshProps {
  flavourId: FlavourId;
  showDroplets?: boolean;
  scale?: number;
}

// Shared procedural geometries created once per module for optimal performance
let sharedGeometries: {
  shoulderAndRim: THREE.LatheGeometry;
  bottomChime: THREE.LatheGeometry;
  labelCylinder: THREE.CylinderGeometry;
  pullTab: THREE.ExtrudeGeometry;
  droplet: THREE.SphereGeometry;
} | null = null;

function getSharedGeometries() {
  if (sharedGeometries) return sharedGeometries;

  // Top shoulder, rolled double-seam rim, and recessed lid
  const topPoints: THREE.Vector2[] = [
    new THREE.Vector2(0.68, 1.02),
    new THREE.Vector2(0.675, 1.08),
    new THREE.Vector2(0.65, 1.15),
    new THREE.Vector2(0.605, 1.24),
    new THREE.Vector2(0.585, 1.29),
    new THREE.Vector2(0.595, 1.325),
    new THREE.Vector2(0.582, 1.352),
    new THREE.Vector2(0.562, 1.348),
    new THREE.Vector2(0.552, 1.305),
    new THREE.Vector2(0.49, 1.292),
    new THREE.Vector2(0.18, 1.292),
    new THREE.Vector2(0.0, 1.295),
  ];
  const shoulderAndRim = new THREE.LatheGeometry(topPoints, 64);
  shoulderAndRim.computeVertexNormals();

  // Bottom chime and recessed concave base
  const bottomPoints: THREE.Vector2[] = [
    new THREE.Vector2(0.0, -1.30),
    new THREE.Vector2(0.28, -1.31),
    new THREE.Vector2(0.49, -1.375),
    new THREE.Vector2(0.545, -1.39),
    new THREE.Vector2(0.565, -1.37),
    new THREE.Vector2(0.625, -1.29),
    new THREE.Vector2(0.668, -1.21),
    new THREE.Vector2(0.68, -1.16),
  ];
  const bottomChime = new THREE.LatheGeometry(bottomPoints, 64);
  bottomChime.computeVertexNormals();

  // Straight cylindrical label sleeve
  const labelCylinder = new THREE.CylinderGeometry(0.681, 0.681, 2.18, 64, 1, true);

  // Pull tab shape with finger hole
  const tabShape = new THREE.Shape();
  const w = 0.11;
  const l = 0.22;
  tabShape.moveTo(-w, -l * 0.45);
  tabShape.quadraticCurveTo(-w, -l, 0, -l);
  tabShape.quadraticCurveTo(w, -l, w, -l * 0.45);
  tabShape.lineTo(w * 0.85, l * 0.65);
  tabShape.quadraticCurveTo(w * 0.85, l, 0, l);
  tabShape.quadraticCurveTo(-w * 0.85, l, -w * 0.85, l * 0.65);
  tabShape.closePath();

  const fingerHole = new THREE.Path();
  fingerHole.absarc(0, 0.09, 0.055, 0, Math.PI * 2, true);
  tabShape.holes.push(fingerHole);

  const pullTab = new THREE.ExtrudeGeometry(tabShape, {
    depth: 0.014,
    bevelEnabled: true,
    bevelThickness: 0.005,
    bevelSize: 0.005,
    bevelSegments: 2,
    curveSegments: 20,
  });
  pullTab.rotateX(-Math.PI / 2);

  const droplet = new THREE.SphereGeometry(0.015, 8, 8);

  sharedGeometries = {
    shoulderAndRim,
    bottomChime,
    labelCylinder,
    pullTab,
    droplet,
  };
  return sharedGeometries;
}

export const VoltCanMesh: React.FC<VoltCanMeshProps> = ({
  flavourId,
  showDroplets = true,
  scale = 1,
}) => {
  const flavour = FLAVOURS[flavourId];
  const geometries = useMemo(() => getSharedGeometries(), []);
  const textures = useMemo(() => getCanTextures(flavour), [flavour]);
  const dropletsRef = useRef<THREE.InstancedMesh>(null);

  const dropletCount = 140;

  // Deterministic pseudo-random condensation droplets on the cylinder body
  useEffect(() => {
    const mesh = dropletsRef.current;
    if (!mesh || !showDroplets) return;

    const dummy = new THREE.Object3D();
    for (let i = 0; i < dropletCount; i++) {
      // Deterministic golden-angle distribution
      const angle = i * 2.39996323;
      const y = -1.04 + ((i * 73) % 100) * 0.0205;
      const radius = 0.682;
      const x = Math.sin(angle) * radius;
      const z = Math.cos(angle) * radius;

      const s = 0.55 + ((i * 19) % 10) * 0.11;
      dummy.position.set(x, y, z);
      dummy.lookAt(x * 2, y, z * 2);
      dummy.scale.set(s, s * 1.35, s * 0.45);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [showDroplets]);

  return (
    <group scale={scale}>
      {/* Brushed Aluminium Top Shoulder & Rolled Rim */}
      <mesh geometry={geometries.shoulderAndRim} castShadow receiveShadow>
        <meshStandardMaterial
          color="#dde2e7"
          metalness={0.94}
          roughness={0.18}
          envMapIntensity={1.6}
        />
      </mesh>

      {/* Brushed Aluminium Bottom Chime & Concave Base */}
      <mesh geometry={geometries.bottomChime} castShadow receiveShadow>
        <meshStandardMaterial
          color="#cfd5dc"
          metalness={0.94}
          roughness={0.22}
          envMapIntensity={1.4}
        />
      </mesh>

      {/* Main Printed Can Label Sleeve (u=0.25 rotated to face +Z) */}
      <mesh
        geometry={geometries.labelCylinder}
        position={[0, -0.07, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          map={textures.map}
          roughnessMap={textures.roughnessMap}
          metalness={flavour.isMetallicBase ? 0.85 : 0.42}
          roughness={flavour.isMetallicBase ? 0.35 : 0.65}
          envMapIntensity={1.35}
        />
      </mesh>

      {/* Top Lid Pull Tab Assembly */}
      <group position={[0, 1.3, 0.05]}>
        <mesh geometry={geometries.pullTab} position={[0, 0.008, 0.04]} castShadow>
          <meshStandardMaterial
            color="#e6ebf0"
            metalness={0.96}
            roughness={0.16}
            envMapIntensity={1.8}
          />
        </mesh>
        {/* Central Rivet */}
        <mesh position={[0, 0.012, -0.04]}>
          <cylinderGeometry args={[0.036, 0.042, 0.025, 20]} />
          <meshStandardMaterial color="#cfd6dd" metalness={0.95} roughness={0.2} />
        </mesh>
        {/* Scored Opening Outline */}
        <mesh position={[0, -0.003, -0.19]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.13, 0.142, 24]} />
          <meshStandardMaterial color="#9aa3ad" metalness={0.9} roughness={0.3} />
        </mesh>
      </group>

      {/* Ice-Cold Condensation Droplets */}
      {showDroplets && (
        <instancedMesh
          ref={dropletsRef}
          args={[geometries.droplet, undefined, dropletCount]}
        >
          <meshPhysicalMaterial
            color="#ffffff"
            transmission={0.85}
            opacity={0.78}
            transparent
            roughness={0.05}
            metalness={0.05}
            ior={1.33}
            reflectivity={0.9}
            clearcoat={1}
            clearcoatRoughness={0.05}
          />
        </instancedMesh>
      )}
    </group>
  );
};

