import * as THREE from "three";

/**
 * WebGL cannot read the CSS tokens, so the scene's palette lives here.
 * It mirrors the blue / violet / cyan accents in src/styles.css.
 */
export const palette = {
  deepNavy: "#070b1f",
  navy: "#101a4a",
  blue: "#2f55d4",
  violet: "#7c5cf0",
  cyan: "#4fd8f5",
  starWhite: "#eef3ff",
  keyLight: "#d6e4ff",
  moon: "#9fb4e8",
} as const;

/** Small seeded generator so the universe looks the same on every visit. */
export function seededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Banded gas-giant surface, drawn once on a canvas. Seamless left to right. */
export function createPlanetTexture(size: number): THREE.CanvasTexture {
  const width = size;
  const height = size / 2;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  const random = seededRandom(4401);

  if (ctx) {
    const base = ctx.createLinearGradient(0, 0, 0, height);
    base.addColorStop(0, "#0c1440");
    base.addColorStop(0.3, "#1a2c86");
    base.addColorStop(0.5, "#2a3fae");
    base.addColorStop(0.72, "#3a2a94");
    base.addColorStop(1, "#120c3a");
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, width, height);

    const bandColors = ["#0a1038", "#3f6df0", "#7c5cf0", "#4fd8f5", "#16226e", "#a48bff"];
    const steps = 96;
    for (let band = 0; band < 46; band += 1) {
      const y = random() * height;
      const thickness = 2 + random() * height * 0.05;
      const waves = 1 + Math.floor(random() * 5);
      const amplitude = 1 + random() * height * 0.018;
      const phase = random() * Math.PI * 2;
      const color = bandColors[Math.floor(random() * bandColors.length)] ?? palette.blue;
      const wave = (x: number) =>
        Math.sin((x / width) * Math.PI * 2 * waves + phase) * amplitude;

      ctx.globalAlpha = 0.08 + random() * 0.2;
      ctx.fillStyle = color;
      ctx.beginPath();
      for (let i = 0; i <= steps; i += 1) {
        const x = (i / steps) * width;
        if (i === 0) ctx.moveTo(x, y + wave(x));
        else ctx.lineTo(x, y + wave(x));
      }
      for (let i = steps; i >= 0; i -= 1) {
        const x = (i / steps) * width;
        ctx.lineTo(x, y + thickness + wave(x) * 0.6);
      }
      ctx.closePath();
      ctx.fill();
    }

    // A few soft storms, kept away from the seam.
    for (let storm = 0; storm < 7; storm += 1) {
      const x = width * (0.1 + random() * 0.8);
      const y = height * (0.22 + random() * 0.56);
      const radius = height * (0.025 + random() * 0.05);
      const glow = ctx.createRadialGradient(x, y, 0, x, y, radius);
      glow.addColorStop(0, storm % 2 === 0 ? palette.cyan : "#b9a6ff");
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.globalAlpha = 0.28;
      ctx.fillStyle = glow;
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(2.4, 1);
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.restore();
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.anisotropy = 4;
  return texture;
}

/** Soft round dot used for every star and dust particle. */
export function createGlowSprite(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const glow = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    glow.addColorStop(0, "rgba(255, 255, 255, 1)");
    glow.addColorStop(0.25, "rgba(255, 255, 255, 0.7)");
    glow.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
