import { useEffect, useRef } from "react";
import { PORTFOLIO_ASSETS } from "../data/portfolioData";

interface AnimatedGalaxyBgProps {
  warpActive?: boolean;
}

interface FlyingStar {
  x: number;
  y: number;
  z: number;
  pz: number;
  size: number;
  color: string;
  twinklePhase: number;
  twinkleSpeed: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  life: number;
  maxLife: number;
  color: string;
}

const STAR_COLORS = [
  "255,255,255",
  "196,181,253",
  "125,211,252",
  "240,171,252",
  "165,243,252",
];

export default function AnimatedGalaxyBg({ warpActive = false }: AnimatedGalaxyBgProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const warpRef = useRef(warpActive);

  useEffect(() => {
    warpRef.current = warpActive;
  }, [warpActive]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let rafId = 0;
    let last = performance.now();
    let warpFactor = 1;

    const stars: FlyingStar[] = [];
    const meteors: ShootingStar[] = [];
    const STAR_COUNT = 120;

    const resetStar = (s: FlyingStar, randomZ = false) => {
      s.x = (Math.random() - 0.5) * width * 1.8;
      s.y = (Math.random() - 0.5) * height * 1.8;
      s.z = randomZ ? Math.random() * width + 1 : width;
      s.pz = s.z;
      s.size = 0.75 + Math.random() * 1.5;
      s.color = STAR_COLORS[(Math.random() * STAR_COLORS.length) | 0];
      s.twinklePhase = Math.random() * Math.PI * 2;
      s.twinkleSpeed = 0.0018 + Math.random() * 0.0025;
    };

    const init = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      // Use 1x pixel ratio on full-screen starfield for buttery-smooth 60fps performance
      canvas.width = width;
      canvas.height = height;

      if (stars.length === 0) {
        for (let i = 0; i < STAR_COUNT; i++) {
          const s: FlyingStar = {
            x: 0,
            y: 0,
            z: 1,
            pz: 1,
            size: 1,
            color: STAR_COLORS[0],
            twinklePhase: 0,
            twinkleSpeed: 0.002,
          };
          resetStar(s, true);
          stars.push(s);
        }
      }
    };

    const spawnMeteor = () => {
      if (meteors.length >= 2) return;
      const fromTop = Math.random() < 0.65;
      const x = fromTop ? Math.random() * width * 0.85 : -40;
      const y = fromTop ? -30 : Math.random() * height * 0.45;
      const speed = 7 + Math.random() * 5;
      const angle = (22 + Math.random() * 20) * (Math.PI / 180);
      meteors.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        len: 65 + Math.random() * 55,
        life: 0,
        maxLife: 520 + Math.random() * 320,
        color: Math.random() < 0.5 ? "125,211,252" : "240,171,252",
      });
    };

    const renderFrame = (now: number) => {
      const dt = Math.min(48, now - last);
      last = now;

      const targetWarp = warpRef.current ? 18 : 1;
      warpFactor += (targetWarp - warpFactor) * Math.min(1, dt * 0.007);

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.48;
      const baseSpeed = calm ? 0 : (dt / 16) * 2.0 * warpFactor;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.pz = s.z;
        s.z -= baseSpeed;

        if (s.z <= 1) {
          resetStar(s, false);
          continue;
        }

        const sx = (s.x / s.z) * width * 0.55 + cx;
        const sy = (s.y / s.z) * height * 0.55 + cy;
        const px = (s.x / s.pz) * width * 0.55 + cx;
        const py = (s.y / s.pz) * height * 0.55 + cy;

        if (sx < -40 || sx > width + 40 || sy < -40 || sy > height + 40) {
          resetStar(s, false);
          continue;
        }

        const depth = Math.max(0.12, 1 - s.z / width);
        const twinkle = calm
          ? 0.85
          : 0.6 + 0.4 * Math.sin(now * s.twinkleSpeed + s.twinklePhase);
        const alpha = Math.min(1, depth * 1.15 * twinkle);
        const radius = Math.max(0.55, s.size * depth * 1.35);

        ctx.strokeStyle = `rgba(${s.color},${warpFactor > 1.8 ? Math.min(1, alpha * 0.95) : alpha * 0.35})`;
        ctx.lineWidth = warpFactor > 1.8 ? Math.max(1, radius * 1.1) : Math.max(0.6, radius * 0.7);
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.stroke();

        if (warpFactor <= 1.8) {
          ctx.fillStyle = `rgba(${s.color},${alpha})`;
          ctx.beginPath();
          ctx.arc(sx, sy, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!calm && !warpRef.current && Math.random() < 0.007) {
        spawnMeteor();
      }

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.life += dt;
        if (m.life >= m.maxLife) {
          meteors.splice(i, 1);
          continue;
        }
        const step = dt / 16;
        m.x += m.vx * step;
        m.y += m.vy * step;
        const progress = m.life / m.maxLife;
        const alpha = progress < 0.2 ? progress / 0.2 : 1 - (progress - 0.2) / 0.8;
        const norm = Math.hypot(m.vx, m.vy) || 1;
        const tx = m.x - (m.vx / norm) * m.len;
        const ty = m.y - (m.vy / norm) * m.len;

        ctx.strokeStyle = `rgba(${m.color},${alpha * 0.85})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(m.x, m.y);
        ctx.stroke();
      }

      if (!calm || warpRef.current) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    init();
    if (calm && !warpRef.current) {
      renderFrame(performance.now());
    } else {
      rafId = window.requestAnimationFrame(renderFrame);
    }

    window.addEventListener("resize", init);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", init);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-[#040615]">
      <img
        src={PORTFOLIO_ASSETS.galaxyBg}
        alt="Không gian dải ngân hà"
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover opacity-38"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#05081a]/75 via-[#090d28]/78 to-[#040613]/92" />
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 w-full h-full" />
    </div>
  );
}
