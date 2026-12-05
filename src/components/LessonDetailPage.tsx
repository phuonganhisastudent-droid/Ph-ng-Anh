import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
} from "lucide-react";
import { LESSONS } from "../data/portfolioData";
import { getPlanetTexture } from "../utils/planetTextures";
import WebReportViewer from "./WebReportViewer";

interface LessonDetailPageProps {
  lessonId: number;
  onBackToSolar: () => void;
  onOpenLesson: (id: number) => void;
  onGoSummary: () => void;
}

export default function LessonDetailPage({
  lessonId,
  onBackToSolar,
  onOpenLesson,
  onGoSummary,
}: LessonDetailPageProps) {
  const [showOutline, setShowOutline] = useState(false);

  const lesson = LESSONS.find((l) => l.id === lessonId) || LESSONS[0];
  const index = lesson.id - 1;
  const planetColor = lesson.planetConfig.c;
  const textureUrl = getPlanetTexture(index);

  const prev = lesson.id > 1 ? LESSONS[index - 1] : null;
  const next = lesson.id < LESSONS.length ? LESSONS[index + 1] : null;

  return (
    <section className="fade-in space-y-6">
      {/* Top Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToSolar}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-[13px] font-medium bg-white/10 hover:bg-white/15 border border-white/15 text-slate-200 transition cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Quay lại Thái Dương hệ</span>
        </button>

        <span className="text-xs text-slate-400">
          Thái Dương hệ / {lesson.code}. {lesson.planet}
        </span>
      </div>

      {/* Planet Banner */}
      <div className="glass-card rounded-3xl p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center gap-5">
        <div
          className="w-20 h-20 rounded-full shrink-0 relative overflow-hidden"
          style={{
            background: `url('${textureUrl}') center/200% 100%`,
            boxShadow: `0 0 32px 6px ${planetColor}`,
          }}
        >
          <div className="pl-shade" />
        </div>

        <div className="space-y-1.5 flex-1 min-w-0">
          <div className="block">
            <span
              className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-gradient-to-r ${lesson.accent} text-slate-950`}
            >
              {lesson.code}. {lesson.planet}
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl text-white leading-tight">
            {lesson.title}
          </h1>
          <p className="text-xs sm:text-[13px] text-slate-300">{lesson.tagline}</p>
        </div>

        <div className="flex flex-wrap sm:flex-col gap-2 shrink-0">
          <a
            href={lesson.report.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-fuchsia-500 to-indigo-600 hover:from-fuchsia-400 hover:to-indigo-500 text-white shadow-lg shadow-indigo-600/30 transition whitespace-nowrap"
          >
            <span>Mở PDF</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a
            href={lesson.report.pdfUrl}
            download={lesson.report.downloadName}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium bg-white/10 hover:bg-white/15 border border-white/15 text-slate-100 transition whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Tải PDF</span>
          </a>
        </div>
      </div>

      {/* Collapsible Structured Lesson Outline */}
      <div className="glass-card rounded-3xl overflow-hidden">
        <button
          type="button"
          onClick={() => setShowOutline((v) => !v)}
          className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-3 text-left hover:bg-white/[0.03] transition cursor-pointer"
        >
          <div className="min-w-0">
            <h2 className="font-display text-lg sm:text-xl text-white">
              Tóm tắt mục tiêu &amp; quy trình thực hành
            </h2>
            <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">{lesson.objective}</p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/10 text-slate-200 shrink-0 whitespace-nowrap">
            <span>{showOutline ? "Thu gọn" : "Xem chi tiết"}</span>
            {showOutline ? (
              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </span>
        </button>

        {showOutline && (
          <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-white/10 space-y-4">
            <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-1.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                Mục tiêu bài học
              </div>
              <p className="text-[13px] sm:text-[13.5px] text-slate-200 leading-relaxed">
                {lesson.objective}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {lesson.steps.map((step) => (
                <div
                  key={step.code}
                  className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-2"
                >
                  <div className="text-xs font-bold text-violet-300 tabular-nums">
                    Mục {step.code}
                  </div>
                  <h3 className="text-[13.5px] font-semibold text-white">{step.heading}</h3>
                  <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
                    {step.summary}
                  </p>
                  <ul className="space-y-1 pt-1">
                    {step.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="text-xs text-slate-300 flex gap-2">
                        <span className="text-cyan-400 shrink-0">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-indigo-500/10 border border-indigo-400/25 p-4 space-y-1.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-fuchsia-300">
                Tổng kết
              </div>
              <p className="text-[13px] sm:text-[13.5px] text-slate-200 leading-relaxed">
                {lesson.summary}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Web-Native Report Presentation */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-xl sm:text-2xl text-white">
            Nội dung báo cáo thực hành
          </h2>
          <span className="text-xs text-slate-400">
            Trình bày trực quan đầy đủ nội dung &amp; hình ảnh minh chứng
          </span>
        </div>
        <WebReportViewer lesson={lesson} />
      </div>

      {/* Prev / Next Navigation */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
        {prev ? (
          <button
            type="button"
            onClick={() => onOpenLesson(prev.id)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-[13px] font-medium bg-white/10 hover:bg-white/15 border border-white/15 text-slate-200 transition text-left cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {prev.code}. {prev.planet}
            </span>
          </button>
        ) : (
          <div />
        )}

        {next ? (
          <button
            type="button"
            onClick={() => onOpenLesson(next.id)}
            className="inline-flex items-center justify-end gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-[13px] font-medium bg-white/10 hover:bg-white/15 border border-white/15 text-slate-200 transition text-right cursor-pointer"
          >
            <span>
              {next.code}. {next.planet}
            </span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onGoSummary}
            className="inline-flex items-center justify-end gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-[13px] font-semibold bg-gradient-to-r from-fuchsia-500 to-indigo-600 hover:from-fuchsia-400 hover:to-indigo-500 text-white transition text-right cursor-pointer"
          >
            <span>Đến Trạm không gian</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        )}
      </div>
    </section>
  );
}
