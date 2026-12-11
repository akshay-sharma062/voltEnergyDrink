"use client";

import * as THREE from "three";
import { FlavourVariant } from "@/data/voltData";

export interface CanTextures {
  map: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

const textureCache = new Map<string, CanTextures>();

function drawLightningBolt(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.beginPath();
  ctx.moveTo(18, -110);
  ctx.lineTo(-42, 8);
  ctx.lineTo(4, 8);
  ctx.lineTo(-22, 110);
  ctx.lineTo(48, -14);
  ctx.lineTo(2, -14);
  ctx.closePath();
  ctx.restore();
}

export function getCanTextures(flavour: FlavourVariant): CanTextures {
  const cached = textureCache.get(flavour.id);
  if (cached) return cached;

  const width = 2048;
  const height = 1024;

  // 1. Color / Albedo Canvas
  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = width;
  colorCanvas.height = height;
  const ctx = colorCanvas.getContext("2d")!;

  // 2. Roughness Canvas (darker = shinier/more metallic, lighter = more matte)
  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = width;
  roughCanvas.height = height;
  const rctx = roughCanvas.getContext("2d")!;

  const isSilver = Boolean(flavour.isMetallicBase);

  // Base background
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  if (isSilver) {
    bgGrad.addColorStop(0, "#D4DAE0");
    bgGrad.addColorStop(0.5, "#EEF2F6");
    bgGrad.addColorStop(1, "#B8C0C8");
  } else {
    bgGrad.addColorStop(0, flavour.canBaseHex);
    bgGrad.addColorStop(0.5, flavour.canSurfaceHex);
    bgGrad.addColorStop(1, flavour.canBaseHex);
  }
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Base roughness: matte for dark cans, brushed metallic for silver
  rctx.fillStyle = isSilver ? "#4a4a4a" : "#b8b8b8";
  rctx.fillRect(0, 0, width, height);

  // Subtle vertical brushed aluminium micro-lines
  for (let i = 0; i < 650; i++) {
    const x = (i * 3.17) % width;
    ctx.fillStyle = isSilver ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.025)";
    ctx.fillRect(x, 0, 1.2, height);
    rctx.fillStyle = isSilver ? "#383838" : "#9c9c9c";
    rctx.fillRect(x, 0, 1, height);
  }

  // Top and bottom accent bands
  ctx.fillStyle = flavour.accentHex;
  ctx.fillRect(0, 0, width, 24);
  ctx.fillRect(0, height - 24, width, 24);

  rctx.fillStyle = "#1f1f1f";
  rctx.fillRect(0, 0, width, 24);
  rctx.fillRect(0, height - 24, width, 24);

  // === FRONT LABEL (centered around x = 512) ===
  const frontCx = 512;

  // Dynamic diagonal energy shards
  ctx.save();
  const shardGrad = ctx.createLinearGradient(120, 120, 900, 900);
  shardGrad.addColorStop(0, flavour.accentHex);
  shardGrad.addColorStop(1, flavour.secondaryHex);
  ctx.fillStyle = shardGrad;
  ctx.globalAlpha = isSilver ? 0.28 : 0.18;

  ctx.beginPath();
  ctx.moveTo(140, 960);
  ctx.lineTo(440, 60);
  ctx.lineTo(540, 60);
  ctx.lineTo(240, 960);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(640, 960);
  ctx.lineTo(860, 260);
  ctx.lineTo(920, 260);
  ctx.lineTo(700, 960);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Sharp metallic bolt behind title
  ctx.save();
  ctx.fillStyle = flavour.accentHex;
  ctx.shadowColor = flavour.accentHex;
  ctx.shadowBlur = 45;
  drawLightningBolt(ctx, frontCx, 370, 2.35);
  ctx.fill();
  ctx.restore();

  // Make lightning bolt glossy/foil on roughness map
  rctx.save();
  rctx.fillStyle = "#1c1c1c";
  drawLightningBolt(rctx, frontCx, 370, 2.35);
  rctx.fill();
  rctx.restore();

  // Inner dark/contrast cut on bolt for depth
  ctx.save();
  ctx.fillStyle = isSilver ? "#0D1114" : "#080A0B";
  drawLightningBolt(ctx, frontCx, 370, 1.55);
  ctx.fill();
  ctx.restore();

  // Micro header
  ctx.fillStyle = isSilver ? "#121619" : "#F3F2ED";
  ctx.font = "700 26px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("HIGH-PERFORMANCE CARBONATED BEVERAGE", frontCx, 108);

  // Oversized VOLT Wordmark
  ctx.save();
  ctx.fillStyle = isSilver ? "#080A0B" : "#F3F2ED";
  ctx.font = "900 198px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("VOLT", frontCx, 625);
  ctx.restore();

  // Glossy wordmark on roughness map
  rctx.save();
  rctx.fillStyle = "#222222";
  rctx.font = "900 198px sans-serif";
  rctx.textAlign = "center";
  rctx.textBaseline = "middle";
  rctx.fillText("VOLT", frontCx, 625);
  rctx.restore();

  // Flavour pill bar
  ctx.fillStyle = flavour.accentHex;
  ctx.fillRect(frontCx - 250, 725, 500, 62);
  rctx.fillStyle = "#262626";
  rctx.fillRect(frontCx - 250, 725, 500, 62);

  ctx.fillStyle = "#080A0B";
  ctx.font = "900 34px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(`${flavour.shortName} // ${flavour.flavour.toUpperCase()}`, frontCx, 757);

  // Tagline & Volume
  ctx.fillStyle = isSilver ? "#1E252B" : "rgba(243,242,237,0.8)";
  ctx.font = "700 24px sans-serif";
  ctx.fillText("UNLEASH YOUR ENERGY", frontCx, 855);

  ctx.fillStyle = flavour.accentHex;
  ctx.font = "800 28px monospace";
  ctx.fillText("355 ML  •  12 FL OZ  •  SERVE ICE COLD", frontCx, 922);

  // === SIDE ACCENT DIVIDERS (x = 1024 and x = 0/2048) ===
  ctx.strokeStyle = flavour.accentHex;
  ctx.lineWidth = 4;
  ctx.globalAlpha = 0.45;
  ctx.beginPath();
  ctx.moveTo(1024, 60);
  ctx.lineTo(1024, height - 60);
  ctx.stroke();
  ctx.globalAlpha = 1;

  // === BACK LABEL (centered around x = 1536) ===
  const backCx = 1536;
  const textPrimary = isSilver ? "#080A0B" : "#F3F2ED";
  const textMuted = isSilver ? "#2C353D" : "rgba(243,242,237,0.72)";

  // Back Header
  ctx.fillStyle = flavour.accentHex;
  ctx.font = "900 48px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("VOLT BEVERAGE LABS", backCx, 118);

  ctx.fillStyle = textMuted;
  ctx.font = "600 22px monospace";
  ctx.fillText("BACK LABEL // SAMPLE SPECIFICATION (UNVERIFIED)", backCx, 160);

  // Sample Nutrition Box
  const boxX = backCx - 330;
  const boxY = 205;
  const boxW = 660;
  const boxH = 320;

  ctx.strokeStyle = flavour.accentHex;
  ctx.lineWidth = 3;
  ctx.strokeRect(boxX, boxY, boxW, boxH);

  ctx.fillStyle = isSilver ? "rgba(8,10,11,0.06)" : "rgba(255,255,255,0.04)";
  ctx.fillRect(boxX, boxY, boxW, boxH);

  ctx.textAlign = "left";
  ctx.fillStyle = textPrimary;
  ctx.font = "900 30px sans-serif";
  ctx.fillText("NUTRITION INFORMATION (SAMPLE)", boxX + 26, boxY + 46);

  const rows = [
    ["SERVING SIZE", "1 CAN (355 ML)"],
    ["ENERGY (UNVERIFIED)", flavour.id === "zero" ? "0 KCAL" : "45 KCAL"],
    ["SUGARS (SAMPLE)", flavour.id === "zero" ? "0 G" : "9 G"],
    ["CAFFEINE (PLACEHOLDER)", "140 MG"],
    ["CARBONATION", "HIGH-PRESSURE SPARKLING"],
  ];

  ctx.font = "600 22px monospace";
  rows.forEach(([label, val], idx) => {
    const ry = boxY + 95 + idx * 44;
    ctx.strokeStyle = isSilver ? "rgba(8,10,11,0.18)" : "rgba(243,242,237,0.16)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(boxX + 24, ry - 26);
    ctx.lineTo(boxX + boxW - 24, ry - 26);
    ctx.stroke();

    ctx.fillStyle = textMuted;
    ctx.textAlign = "left";
    ctx.fillText(label, boxX + 26, ry);

    ctx.fillStyle = flavour.accentHex;
    ctx.textAlign = "right";
    ctx.fillText(val, boxX + boxW - 26, ry);
  });

  // Ingredients Block
  ctx.textAlign = "left";
  ctx.fillStyle = textPrimary;
  ctx.font = "800 24px sans-serif";
  ctx.fillText("INGREDIENTS (ILLUSTRATIVE PLACEHOLDER):", boxX, 580);

  ctx.fillStyle = textMuted;
  ctx.font = "500 21px sans-serif";
  const words = flavour.defaultSpecs.ingredients.split(" ");
  let line = "";
  let lineY = 618;
  for (const w of words) {
    const test = line + w + " ";
    if (ctx.measureText(test).width > 660) {
      ctx.fillText(line.trim(), boxX, lineY);
      line = w + " ";
      lineY += 32;
    } else {
      line = test;
    }
  }
  if (line.trim()) ctx.fillText(line.trim(), boxX, lineY);

  // Barcode at bottom of back label
  const bcX = backCx - 170;
  const bcY = 760;
  ctx.fillStyle = "#F3F2ED";
  ctx.fillRect(bcX - 18, bcY - 14, 376, 130);

  ctx.fillStyle = "#080A0B";
  let cursor = bcX;
  const pattern = [4, 2, 6, 2, 2, 5, 3, 2, 4, 6, 2, 2, 3, 5, 2, 4, 2, 6, 3, 2, 5, 2, 4, 2, 3, 6, 2, 4, 2, 5];
  pattern.forEach((w, idx) => {
    if (idx % 2 === 0) {
      ctx.fillRect(cursor, bcY, w * 2.2, 84);
    }
    cursor += w * 2.2 + 2.5;
  });
  ctx.font = "700 18px monospace";
  ctx.textAlign = "center";
  ctx.fillText("0 84920 35501 9  //  VOLT LABS", backCx, bcY + 106);

  // Build Three.js textures
  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 16;
  map.needsUpdate = true;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.anisotropy = 8;
  roughnessMap.needsUpdate = true;

  const result = { map, roughnessMap };
  textureCache.set(flavour.id, result);
  return result;
}

