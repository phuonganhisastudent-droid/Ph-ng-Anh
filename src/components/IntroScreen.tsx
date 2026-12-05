import { useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { PORTFOLIO_ASSETS } from "../data/portfolioData";

interface IntroScreenProps {
  onWarpStart: () => void;
  onComplete: () => void;
}

const SPARKLE_POSITIONS = [
  { top: "-10%", left: "4%", delay: "0s", size: 14 },
  { top: "12%", right: "-5%", delay: "0.6s", size: 17 },
  { bottom: "4%", left: "16%", delay: "1.1s", size: 11 },
  { top: "-6%", right: "22%", delay: "1.5s", size: 12 },
  { bottom: "-8%", right: "10%", delay: "0.35s", size: 15 },
];

const STUDENT_DETAILS = [
  { label: "Sinh viên", value: "Bùi Phương Anh", spanFull: false },
  { label: "Mã sinh viên", value: "26040002", spanFull: false },
  { label: "Chuyên ngành", value: "Sư phạm Tiếng Anh", spanFull: false },
  { label: "Lớp", value: "VNU1001 QHF 5", spanFull: false },
  {
    label: "Đơn vị",
    value: "Trường Đại học Ngoại ngữ, Đại học Quốc gia Hà Nội",
    spanFull: true,
  },
];

export default function IntroScreen({ onWarpStart, onComplete }: IntroScreenProps) {
  const [launching, setLaunching] = useState(false);

  const handleStart = () => {
    if (launching) return;
    setLaunching(true);
    onWarpStart();

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(
      () => {
        onComplete();
      },
      calm ? 160 : 1150
    );
  };

  return (
    <div className="relative min-h-[100dvh] flex items-center justify-center px-4 py-4 overflow-hidden">
      {/* Warp Flyby Spaceship Overlay when launching */}
      {launching && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-50 pointer-events-none flex items-center"
        >
          <div className="animate-ship-flyby relative flex items-center">
            <div className="w-52 sm:w-72 h-2.5 -mr-6 rounded-full bg-gradient-to-r from-transparent via-cyan-400/75 to-white blur-[2px]" />
            <svg
              width="88"
              height="58"
              viewBox="0 0 96 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ filter: "drop-shadow(0 0 18px rgba(103,232,249,0.9))" }}
            >
              <defs>
                <linearGradient id="flybyBody" x1="10" y1="32" x2="92" y2="32" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#818cf8" />
                  <stop offset="55%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#f8fafc" />
                </linearGradient>
              </defs>
              <path
                d="M92 32L14 6L30 32L14 58L92 32Z"
                fill="url(#flybyBody)"
                stroke="#e0f2fe"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path d="M72 32L40 23L46 32L40 41L72 32Z" fill="#e0f2fe" fillOpacity="0.8" />
              <circle cx="22" cy="32" r="4.5" fill="#f0abfc" />
            </svg>
          </div>
        </div>
      )}

      {/* Compact Single-Screen Intro Card */}
      <div
        className={`relative z-10 max-w-xl w-full glass-card rounded-3xl p-5 sm:p-7 text-center space-y-4 transition-all duration-500 ${
          launching ? "opacity-0 scale-105" : "opacity-100 scale-100 fade-in"
        }`}
      >
        {/* VNU Emblem without white box: crisp luminous edge on dark cosmos */}
        <div className="flex flex-col items-center gap-2">
          <img
            src={PORTFOLIO_ASSETS.vnuLogo}
            alt="Logo Đại học Quốc gia Hà Nội"
            referrerPolicy="no-referrer"
            style={{
              filter:
                "brightness(1.45) saturate(1.15) drop-shadow(0 0 8px rgba(167, 243, 208, 0.45)) drop-shadow(0 0 2px rgba(255, 255, 255, 0.5))",
            }}
            className="h-9 sm:h-11 w-auto object-contain"
          />
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] text-cyan-200/95">
            ĐẠI HỌC QUỐC GIA HÀ NỘI
          </p>
        </div>

        {/* Sparkling COSMOSLIO Wordmark */}
        <div className="relative py-1">
          <div className="relative inline-block">
            {SPARKLE_POSITIONS.map((sp, idx) => (
              <svg
                key={idx}
                aria-hidden="true"
                width={sp.size}
                height={sp.size}
                viewBox="0 0 24 24"
                fill="none"
                style={{
                  top: sp.top,
                  left: sp.left,
                  right: sp.right,
                  bottom: sp.bottom,
                  animationDelay: sp.delay,
                }}
                className="absolute sparkle-star text-cyan-200 pointer-events-none"
              >
                <path
                  d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z"
                  fill="currentColor"
                />
              </svg>
            ))}

            <h1 className="font-display text-3xl sm:text-5xl tracking-[0.08em] cosmos-sparkle-text select-none leading-none">
              COSMOSLIO
            </h1>
          </div>

          <p className="mt-1 text-xs sm:text-sm font-medium tracking-[0.22em] text-violet-200/90">
            The portfolio
          </p>
        </div>

        {/* Course Subtitle */}
        <p className="text-[13px] sm:text-sm font-semibold text-white">
          Nhập môn Công nghệ số &amp; Ứng dụng Trí tuệ nhân tạo
        </p>

        {/* Balanced 5-item Student Information Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-left">
          {STUDENT_DETAILS.map((item) => (
            <div
              key={item.label}
              className={`rounded-xl bg-white/[0.045] border border-white/10 px-3.5 py-2 ${
                item.spanFull ? "sm:col-span-2" : ""
              }`}
            >
              <div className="text-[10.5px] text-slate-400 font-medium">{item.label}</div>
              <div className="text-[12.5px] sm:text-[13px] font-semibold text-slate-100 mt-0.5 tabular-nums">
                {item.value}
              </div>
            </div>
          ))}
        </div>

        {/* Launch Button */}
        <div className="pt-1 flex justify-center">
          <button
            type="button"
            onClick={handleStart}
            disabled={launching}
            className="group relative inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-[13px] font-semibold bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-500 hover:from-cyan-400 hover:via-indigo-400 hover:to-fuchsia-400 text-white shadow-[0_0_24px_rgba(99,102,241,0.45)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="w-4 h-4 text-cyan-100" aria-hidden="true" />
            <span>Bắt đầu hành trình</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </div>
  );
}
