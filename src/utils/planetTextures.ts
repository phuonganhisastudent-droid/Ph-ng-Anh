const textureCache: string[] = [];

export function getPlanetTexture(planetIndex: number): string {
  if (textureCache[planetIndex]) {
    return textureCache[planetIndex];
  }
  if (typeof document === "undefined") {
    return "";
  }

  const width = 512;
  const height = 256;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  const img = ctx.createImageData(width, height);
  const data = img.data;

  const hash = (i: number, j: number) => {
    const s = Math.sin(i * 127.1 + j * 311.7 + planetIndex * 57.3) * 43758.5453;
    return s - Math.floor(s);
  };

  const valueNoise = (u: number, v: number, p: number) => {
    const i = Math.floor(u);
    const j = Math.floor(v);
    const a = u - i;
    const b = v - j;
    const s = a * a * (3 - 2 * a);
    const t = b * b * (3 - 2 * b);
    const r0 = hash(((i % p) + p) % p, j);
    const r1 = hash((((i + 1) % p) + p) % p, j);
    const r2 = hash(((i % p) + p) % p, j + 1);
    const r3 = hash((((i + 1) % p) + p) % p, j + 1);
    return r0 + (r1 - r0) * s + (r2 - r0) * t + (r0 - r1 - r2 + r3) * s * t;
  };

  const fbm = (u: number, v: number, freq: number, octaves: number) => {
    let sum = 0;
    let amp = 0.5;
    let norm = 0;
    let f = freq;
    for (let q = 0; q < octaves; q++) {
      sum += amp * valueNoise(u * f, v * f * 0.5, f);
      norm += amp;
      amp /= 2;
      f *= 2;
    }
    return sum / norm;
  };

  const mix = (a: number[], b: number[], t: number) => {
    const clamped = Math.max(0, Math.min(1, t));
    return a.map((val, idx) => val + (b[idx] - val) * clamped);
  };

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const u = x / width;
      const v = y / height;
      let col: number[];

      if (planetIndex === 0) {
        const n = fbm(u, v, 6, 5);
        const m = fbm(u + 0.3, v, 16, 3);
        col = mix([95, 92, 90], [190, 184, 176], n * 1.2).map((q) =>
          q * (m > 0.62 ? 0.7 : 1)
        );
      } else if (planetIndex === 1) {
        const w = fbm(u, v, 3, 3) * 2;
        const n = fbm(u + w * 0.1, v + w * 0.05, 4, 4);
        col = mix([235, 205, 140], [196, 138, 70], n * 1.4 - 0.2);
      } else if (planetIndex === 2) {
        const n = fbm(u, v, 4, 5);
        col =
          n > 0.5
            ? mix([60, 135, 70], [160, 130, 80], (fbm(u, v, 9, 3) - 0.3) * 2)
            : mix([18, 55, 140], [40, 110, 200], n * 2);
        if (Math.abs(v - 0.5) > 0.44) col = [240, 246, 255];
        col = mix(col, [255, 255, 255], (fbm(u + 0.5, v, 5, 5) - 0.52) * 5);
      } else if (planetIndex === 3) {
        col = mix([196, 98, 56], [120, 56, 40], (fbm(u, v, 5, 5) - 0.45) * 4);
        if (Math.abs(v - 0.5) > 0.46) col = [240, 230, 225];
      } else if (planetIndex === 4) {
        const b = Math.sin(v * Math.PI * 13 + fbm(u, v, 4, 3) * 5) * 0.5 + 0.5;
        col = mix([225, 198, 160], [165, 100, 70], b);
        const dx = (u - 0.3) * 3.2;
        const dy = (v - 0.64) * 7;
        const q = dx * dx + dy * dy;
        if (q < 1) col = mix(col, [190, 70, 50], 1.2 - q);
      } else {
        const b = Math.sin(v * Math.PI * 9 + fbm(u, v, 3, 3) * 2) * 0.5 + 0.5;
        col = mix([238, 220, 175], [205, 176, 125], b * 0.9);
      }

      const offset = (y * width + x) * 4;
      data[offset] = col[0];
      data[offset + 1] = col[1];
      data[offset + 2] = col[2];
      data[offset + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  const url = canvas.toDataURL("image/jpeg", 0.85);
  textureCache[planetIndex] = url;
  return url;
}
