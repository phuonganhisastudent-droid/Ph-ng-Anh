import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ExternalLink, FileText, Globe, RotateCcw } from "lucide-react";
import { LESSONS } from "../data/portfolioData";
import { getPlanetTexture } from "../utils/planetTextures";
import WebReportViewer from "./WebReportViewer";

interface SolarSystemPageProps {
  selectedPlanetIdx: number | null;
  onSelectPlanet: (idx: number | null) => void;
  onOpenLesson: (lessonId: number) => void;
  onBackHome: () => void;
}

const TAU = Math.PI * 2;
const MAX_ORBIT_RADIUS = LESSONS[LESSONS.length - 1].planetConfig.r;

export default function SolarSystemPage({
  selectedPlanetIdx,
  onSelectPlanet,
  onOpenLesson,
  onBackHome,
}: SolarSystemPageProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const sysRef = useRef<HTMLDivElement | null>(null);
  const planetBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const shadeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const labelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const ringRefs = useRef<(HTMLDivElement[] | null)[]>([]);

  const focusRef = useRef<number | null>(selectedPlanetIdx);
  const zoomTargetRef = useRef<boolean>(false);

  const [isLanding, setIsLanding] = useState(false);

  // Sync ref whenever selectedPlanetIdx changes
  useEffect(() => {
    focusRef.current = selectedPlanetIdx;
  }, [selectedPlanetIdx]);

  // Report attached directly on Page 2 follows clicked planet (defaults to Bài 1 when in overview)
  const activeReportIndex = selectedPlanetIdx !== null ? selectedPlanetIdx : 0;
  const activeLesson = LESSONS[activeReportIndex];

  // Smooth 60fps Solar System orbital + camera pan/zoom loop
  useEffect(() => {
    const stage = stageRef.current;
    const sys = sysRef.current;
    if (!stage || !sys) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let last = performance.now();
    let cam: { x: number; y: number; rot: number; s: number } | null = null;
    const startTime = last;

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      const W = stage.clientWidth;
      const H = stage.clientHeight;
      if (W > 0 && H > 0) {
        const mob = W < 520;
        const t = calm ? 0 : (now - startTime) / 1000;
        const ov = Math.min(W, H) / 2 / (MAX_ORBIT_RADIUS + 90);

        if (!cam) {
          cam = { x: W / 2, y: H / 2, rot: 0.9, s: ov * 0.68 };
        }

        const pos = LESSONS.map((l) => {
          const p = l.planetConfig;
          const a = ((p.a + p.w * t) * Math.PI) / 180;
          return {
            a,
            x: p.r * Math.cos(a),
            y: p.r * Math.sin(a),
          };
        });

        const focus = focusRef.current;
        const zoom = zoomTargetRef.current;

        let target: { x: number; y: number; rot: number; s: number };
        if (focus === null) {
          target = { x: W / 2, y: H / 2, rot: cam.rot, s: ov };
        } else {
          const f = pos[focus];
          const s = zoom ? 6 : mob ? 0.8 : 1;
          let rot = -f.a;
          rot += TAU * Math.round((cam.rot - rot) / TAU);
          const fx = W * (mob ? 0.5 : 0.55);
          const fy = H * (mob ? 0.45 : 0.5);
          target = {
            rot,
            s,
            x: fx - s * (Math.cos(rot) * f.x - Math.sin(rot) * f.y),
            y: fy - s * (Math.sin(rot) * f.x + Math.cos(rot) * f.y),
          };
        }

        const k = calm ? 1 : 1 - Math.exp(-dt * (zoom ? 4 : 3));
        cam.x += (target.x - cam.x) * k;
        cam.y += (target.y - cam.y) * k;
        cam.rot += (target.rot - cam.rot) * k;
        cam.s += (target.s - cam.s) * k;

        sys.style.transform = `translate(${cam.x}px,${cam.y}px) rotate(${cam.rot}rad) scale(${cam.s})`;

        LESSONS.forEach((l, i) => {
          const o = pos[i];
          const size = l.planetConfig.size;
          const btn = planetBtnRefs.current[i];
          const shade = shadeRefs.current[i];
          const lab = labelRefs.current[i];
          const rings = ringRefs.current[i];

          if (btn) btn.style.transform = `translate(${o.x}px,${o.y}px)`;
          if (shade) shade.style.transform = `rotate(${o.a}rad)`;
          if (lab) {
            lab.style.transform = `rotate(${-cam!.rot}rad) translate(0,${size / 2 + 8 / cam!.s}px) scale(${1 / cam!.s})`;
            lab.style.opacity = focus === null || focus === i ? "1" : "0.55";
          }
          if (rings) {
            rings.forEach((r) => {
              if (r) r.style.transform = `rotate(${-cam!.rot - 0.3}rad)`;
            });
          }
        });
      }

      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handleLandOnPlanet = (lessonId: number) => {
    if (isLanding) return;
    setIsLanding(true);
    zoomTargetRef.current = true;
    window.setTimeout(() => {
      onOpenLesson(lessonId);
    }, 520);
  };

  const scrollToAttachedReport = () => {
    const el = document.getElementById("page2-attached-report");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="fade-in space-y-7">
      {/* Page Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <div className="block">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-fuchsia-500/15 border border-fuchsia-400/30 text-fuchsia-200 text-xs font-medium">
              <Globe className="w-3.5 h-3.5 text-fuchsia-300" aria-hidden="true" />
              <span>Trang 2 · Thái Dương hệ</span>
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-4xl text-white">Thái Dương hệ</h1>
          <p className="text-[13.5px] text-slate-300">
            Hãy chọn hành tinh bạn muốn khám phá để xem thông tin hoặc đọc ngay báo cáo thực hành
            được trình bày trực tiếp bên dưới.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onSelectPlanet(null)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-[13px] font-medium bg-white/10 hover:bg-white/15 border border-white/15 text-slate-200 transition cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Toàn cảnh hệ</span>
          </button>
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-[13px] font-medium bg-white/10 hover:bg-white/15 border border-white/15 text-slate-200 transition cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Giới thiệu</span>
          </button>
        </div>
      </div>

      {/* Solar System Stage + Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div
          ref={stageRef}
          onClick={() => onSelectPlanet(null)}
          className={`solar-stage lg:col-span-8 relative rounded-3xl overflow-hidden glass-card h-[400px] sm:h-[510px] select-none transition-opacity duration-500 ${
            isLanding ? "opacity-0" : "opacity-100"
          }`}
        >
          <div ref={sysRef} className="solar-sys">
            <div className="sun" />
            {LESSONS.map((l) => {
              const p = l.planetConfig;
              return (
                <div
                  key={`orbit-${l.id}`}
                  className="orbit"
                  style={{
                    width: `${p.r * 2}px`,
                    height: `${p.r * 2}px`,
                    margin: `${-p.r}px 0 0 ${-p.r}px`,
                  }}
                />
              );
            })}

            {LESSONS.map((l, idx) => {
              const p = l.planetConfig;
              const size = p.size;
              const isSelected = selectedPlanetIdx === idx;
              const texUrl = getPlanetTexture(idx);

              return (
                <button
                  key={l.id}
                  type="button"
                  ref={(el) => {
                    planetBtnRefs.current[idx] = el;
                  }}
                  aria-label={`${l.code}. ${l.planet}: ${l.title}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectPlanet(idx);
                  }}
                  style={{ "--c": p.c } as React.CSSProperties}
                  className={`pl ${isSelected ? "sel" : ""}`}
                >
                  {p.ring && (
                    <div
                      ref={(el) => {
                        if (!ringRefs.current[idx]) ringRefs.current[idx] = [];
                        if (el) ringRefs.current[idx]![0] = el;
                      }}
                      className="pl-ring"
                      style={{ zIndex: 0 }}
                    >
                      <i
                        style={{
                          width: `${size * 1.95}px`,
                          height: `${size * 0.5}px`,
                          margin: `${-size * 0.25}px 0 0 ${-size * 0.975}px`,
                        }}
                      />
                    </div>
                  )}

                  <div
                    className="pl-s"
                    style={
                      {
                        width: `${size}px`,
                        height: `${size}px`,
                        margin: `${-size / 2}px 0 0 ${-size / 2}px`,
                        "--S": `${size}px`,
                        backgroundImage: `url('${texUrl}')`,
                        backgroundSize: "200% 100%",
                        animationDuration: `${p.sp}s`,
                      } as React.CSSProperties
                    }
                  >
                    <div
                      ref={(el) => {
                        shadeRefs.current[idx] = el;
                      }}
                      className="pl-shade"
                    />
                  </div>

                  {p.ring && (
                    <div
                      ref={(el) => {
                        if (!ringRefs.current[idx]) ringRefs.current[idx] = [];
                        if (el) ringRefs.current[idx]![1] = el;
                      }}
                      className="pl-ring"
                      style={{ zIndex: 2 }}
                    >
                      <i
                        style={{
                          width: `${size * 1.95}px`,
                          height: `${size * 0.5}px`,
                          margin: `${-size * 0.25}px 0 0 ${-size * 0.975}px`,
                          clipPath: "inset(50% 0 0 0)",
                        }}
                      />
                    </div>
                  )}

                  <div
                    ref={(el) => {
                      labelRefs.current[idx] = el;
                    }}
                    className="pl-lab"
                  >
                    {l.code}. {l.planet}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Inspector Card */}
        <aside className="lg:col-span-4 glass-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4">
          {selectedPlanetIdx === null ? (
            <div className="space-y-4 my-auto">
              <div className="text-xs uppercase tracking-widest text-cyan-300 font-semibold">
                Toàn cảnh hệ
              </div>
              <h2 className="font-display text-xl sm:text-2xl text-white">
                6 hành tinh, 6 nhiệm vụ
              </h2>
              <p className="text-[13px] text-slate-300 leading-relaxed">
                Nhấp trực tiếp vào bất kỳ hành tinh nào trên quỹ đạo hoặc thanh chọn bên dưới để
                khám phá nội dung chi tiết và đọc báo cáo thực hành tương ứng.
              </p>
              <button
                type="button"
                onClick={scrollToAttachedReport}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-[13px] bg-white/10 hover:bg-white/15 border border-white/15 text-slate-100 transition cursor-pointer"
              >
                <FileText className="w-4 h-4 text-cyan-300" aria-hidden="true" />
                <span>Xem báo cáo đính kèm bên dưới</span>
              </button>
            </div>
          ) : (
            (() => {
              const l = LESSONS[selectedPlanetIdx];
              return (
                <div className="fade-in space-y-3.5 my-auto">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold bg-gradient-to-r ${l.accent} text-slate-950`}
                    >
                      {l.code}. {l.planet}
                    </span>
                    <span className="text-xs text-fuchsia-300 font-medium tabular-nums">
                      {l.report.pageCount} trang PDF
                    </span>
                  </div>

                  <h2 className="font-display text-xl text-white leading-snug">{l.title}</h2>
                  <p className="text-[13px] text-slate-300 leading-relaxed line-clamp-4">
                    {l.objective}
                  </p>

                  <div className="space-y-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleLandOnPlanet(l.id)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-[13px] bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white shadow-lg shadow-indigo-600/25 transition cursor-pointer"
                    >
                      <span>Đáp xuống hành tinh</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={scrollToAttachedReport}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl font-medium text-xs bg-white/10 hover:bg-white/15 border border-white/15 text-slate-100 transition cursor-pointer"
                      >
                        <FileText className="w-3.5 h-3.5 text-cyan-300" aria-hidden="true" />
                        <span>Đọc tại đây</span>
                      </button>
                      <a
                        href={l.report.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl font-medium text-xs bg-white/10 hover:bg-white/15 border border-white/15 text-slate-100 transition"
                      >
                        <span>Mở PDF</span>
                        <ExternalLink className="w-3.5 h-3.5 text-fuchsia-300" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })()
          )}
        </aside>
      </div>

      {/* Quick Planet Selector Chips */}
      <div className="flex flex-wrap gap-2" aria-label="Chọn nhanh hành tinh">
        {LESSONS.map((l, idx) => {
          const active = selectedPlanetIdx === idx;
          return (
            <button
              key={l.id}
              type="button"
              onClick={() => onSelectPlanet(idx)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer whitespace-nowrap ${
                active
                  ? "bg-indigo-500/45 border-indigo-300/60 text-white shadow-sm shadow-indigo-500/30"
                  : "bg-white/5 border-white/15 text-slate-200 hover:bg-white/15"
              }`}
            >
              {l.code}. {l.planet}
            </button>
          );
        })}
      </div>

      {/* Attached Reports Section on Page 2 (Web-Native Presentation) */}
      <div id="page2-attached-report" className="pt-2 space-y-5 scroll-mt-20">
        <div className="glass-card rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <h2 className="font-display text-xl sm:text-2xl text-white">
                Báo cáo thực hành đính kèm
              </h2>
              <p className="text-xs sm:text-[13px] text-slate-300">
                Chọn nhiệm vụ tương ứng để đọc toàn văn báo cáo được trình bày trực quan ngay trên
                trang, hoặc mở/tải tệp PDF gốc.
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleLandOnPlanet(activeLesson.id)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/15 border border-white/15 text-cyan-200 transition cursor-pointer whitespace-nowrap"
            >
              <span>Xem trang chi tiết {activeLesson.code}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* 6 Report Selector Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {LESSONS.map((l, idx) => {
              const isSelected = activeReportIndex === idx;
              return (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => onSelectPlanet(idx)}
                  className={`text-left rounded-2xl p-3 border transition cursor-pointer ${
                    isSelected
                      ? "bg-indigo-500/25 border-indigo-400/60 ring-1 ring-indigo-300/30"
                      : "bg-white/[0.03] border-white/10 hover:bg-white/[0.08]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 text-[11px] font-semibold">
                    <span className={isSelected ? "text-cyan-300" : "text-slate-400"}>
                      BC {l.code} · {l.planet}
                    </span>
                    <span className="text-slate-400 tabular-nums">{l.report.pageCount}tr</span>
                  </div>
                  <div className="text-xs font-medium text-white mt-1 line-clamp-2 leading-snug">
                    {l.title}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <WebReportViewer lesson={activeLesson} />
      </div>
    </section>
  );
}
