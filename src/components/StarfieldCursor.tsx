import { useEffect, useRef } from "react";

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  max: number;
  r: number;
  c: string;
  star: boolean;
}

interface ClickStar {
  x: number;
  y: number;
  age: number;
  max: number;
}

const COLORS = [
  "255,255,255",
  "196,181,253",
  "125,211,252",
  "240,171,252",
  "165,180,252",
];

export default function StarfieldCursor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shipRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const shipEl = shipRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let width = 0;
    let height = 0;
    let running = false;
    let rafId = 0;
    let lastTime = 0;
    let lastX: number | null = null;
    let lastY: number | null = null;
    let shipVisible = false;

    const dust: DustParticle[] = [];
    const stars: ClickStar[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    const rnd = (a: number, b: number) => a + Math.random() * (b - a);

    const drawStar4 = (x: number, y: number, outer: number, inner: number, rot: number) => {
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4 + rot;
        const dist = i % 2 ? inner : outer;
        ctx.lineTo(x + Math.cos(ang) * dist, y + Math.sin(ang) * dist);
      }
      ctx.closePath();
    };

    const addDust = (
      x: number,
      y: number,
      opts: Partial<Pick<DustParticle, "vx" | "vy" | "max" | "r" | "c">> = {}
    ) => {
      if (dust.length > 42) dust.shift();
      dust.push({
        x: x + rnd(-3, 3),
        y: y + rnd(-3, 3),
        vx: opts.vx ?? rnd(-0.3, 0.3),
        vy: opts.vy ?? rnd(0.05, 0.4),
        age: 0,
        max: opts.max ?? rnd(450, 820),
        r: opts.r ?? rnd(0.8, 1.9),
        c: opts.c ?? COLORS[(Math.random() * COLORS.length) | 0],
        star: Math.random() < 0.22,
      });
    };

    const loop = (now: number) => {
      const dt = Math.min(40, now - lastTime);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";

      for (let i = dust.length - 1; i >= 0; i--) {
        const p = dust[i];
        p.age += dt;
        if (p.age > p.max) {
          dust.splice(i, 1);
          continue;
        }
        const k = p.age / p.max;
        const alpha = Math.max(0, (1 - k) * 0.75);
        p.x += (p.vx * dt) / 16;
        p.y += (p.vy * dt) / 16;
        p.vx *= 0.99;

        ctx.fillStyle = `rgba(${p.c},${alpha})`;
        if (p.star) {
          drawStar4(p.x, p.y, p.r * 2.2 * (1 - k * 0.4), p.r * 0.55, 0);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * (1 - k * 0.5), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (let i = stars.length - 1; i >= 0; i--) {
        const s = stars[i];
        s.age += dt;
        if (s.age > s.max) {
          stars.splice(i, 1);
          continue;
        }
        const k = s.age / s.max;
        const pop = Math.min(1, s.age / 180);
        const scale =
          (1 + 0.35 * (1 - pop)) *
          (k > 0.6 ? 1 - (k - 0.6) / 0.4 : 1);

        ctx.fillStyle = `rgba(125,211,252,${0.32 * pop})`;
        drawStar4(s.x, s.y, 20 * scale, 4.5 * scale, s.age / 900);
        ctx.fill();

        ctx.fillStyle = `rgba(224,242,254,${0.88 * pop})`;
        drawStar4(s.x, s.y, 11 * scale, 2.5 * scale, Math.PI / 4 - s.age / 700);
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";

      if (dust.length > 0 || stars.length > 0) {
        rafId = window.requestAnimationFrame(loop);
      } else {
        running = false;
        ctx.clearRect(0, 0, width, height);
      }
    };

    const kick = () => {
      if (calm) return;
      if (!running) {
        running = true;
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;

      if (finePointer && shipEl) {
        if (!shipVisible) {
          shipVisible = true;
          document.body.classList.add("ship-cursor-enabled");
          shipEl.style.opacity = "1";
        }
        const target = e.target as HTMLElement | null;
        const interactive = Boolean(
          target?.closest('a, button, [role="button"], [role="tab"], input, select, label')
        );
        const scale = interactive ? 1.14 : 1;
        shipEl.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) scale(${scale})`;
      }

      if (calm) return;

      const dist =
        lastX === null || lastY === null
          ? 0
          : Math.hypot(e.clientX - lastX, e.clientY - lastY);
      lastX = e.clientX;
      lastY = e.clientY;
      if (dist > 4) {
        addDust(lastX + 12, lastY + 14);
        kick();
      }
    };

    const onPointerLeave = () => {
      if (shipEl) {
        shipVisible = false;
        shipEl.style.opacity = "0";
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (calm) return;
      stars.push({ x: e.clientX, y: e.clientY, age: 0, max: 950 });
      for (let i = 0; i < 6; i++) {
        const ang = rnd(0, Math.PI * 2);
        const vel = rnd(0.4, 1.3);
        addDust(e.clientX, e.clientY, {
          vx: Math.cos(ang) * vel,
          vy: Math.sin(ang) * vel,
          c: "125,211,252",
          r: rnd(1, 2),
          max: rnd(400, 720),
        });
      }
      kick();
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    return () => {
      document.body.classList.remove("ship-cursor-enabled");
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 w-screen h-screen pointer-events-none z-50"
      />
      {/* Triangular Spaceship Pointer Cursor (clean bright hull without dark center triangle) */}
      <div
        ref={shipRef}
        aria-hidden="true"
        style={{ opacity: 0, transform: "translate3d(-100px, -100px, 0)" }}
        className="hidden md:block fixed top-0 left-0 pointer-events-none z-[9999] transition-opacity duration-150 will-change-transform"
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ filter: "drop-shadow(0 0 6px rgba(125,211,252,0.75))" }}
        >
          <defs>
            <linearGradient id="shipHullMain" x1="2" y1="2" x2="26" y2="26" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="45%" stopColor="#bae6fd" />
              <stop offset="100%" stopColor="#818cf8" />
            </linearGradient>
            <linearGradient id="shipWingShade" x1="2" y1="2" x2="18" y2="24" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7dd3fc" />
              <stop offset="100%" stopColor="#c084fc" />
            </linearGradient>
            <linearGradient id="shipCore" x1="7" y1="7" x2="16" y2="16" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>
          {/* Plasma Thruster Exhaust */}
          <path d="M17.5 19.5L25 27L19.5 17.5L17.5 19.5Z" fill="#f472b6" opacity="0.85" />
          <path d="M16.5 18.5L22 24L18.5 16.5L16.5 18.5Z" fill="#67e8f9" opacity="0.95" />
          {/* Delta Starfighter Hull */}
          <path
            d="M2 2L26 12.5L17.2 17.2L12.5 26L2 2Z"
            fill="url(#shipHullMain)"
            stroke="#f0f9ff"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          {/* Left Wing Facet */}
          <path d="M2 2L17.2 17.2L12.5 26L2 2Z" fill="url(#shipWingShade)" fillOpacity="0.45" />
          {/* Luminous Cyan Core Ridge (no dark triangle) */}
          <path d="M5.5 5.5L17.2 17.2" stroke="url(#shipCore)" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      </div>
    </>
  );
}
