import { useEffect, useState } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  FolderTree,
  Terminal,
  X,
  ZoomIn,
} from "lucide-react";
import type { LessonData } from "../data/portfolioData";
import { STRUCTURED_REPORTS, type ReportBlock } from "../data/reportContent";

interface WebReportViewerProps {
  lesson: LessonData;
  sectionId?: string;
}

interface LightboxState {
  src: string;
  alt: string;
  caption?: string;
}

const FIGURE_HEIGHT_CLASS = {
  sm: "max-h-[190px]",
  md: "max-h-[250px]",
  lg: "max-h-[300px]",
  tall: "max-h-[420px]",
};

const CALLOUT_TONE = {
  cyan: "bg-cyan-500/[0.08] border-cyan-400/25 text-cyan-200",
  violet: "bg-violet-500/[0.09] border-violet-400/25 text-violet-200",
  emerald: "bg-emerald-500/[0.08] border-emerald-400/25 text-emerald-200",
  amber: "bg-amber-500/[0.08] border-amber-400/25 text-amber-200",
};

function PromptCard({
  label,
  badge,
  text,
}: {
  label: string;
  badge?: string;
  text: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-2xl border border-indigo-400/25 bg-[#0c1026]/90 overflow-hidden">
      <div className="px-4 py-2 bg-white/[0.04] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <Terminal className="w-3.5 h-3.5 text-cyan-300 shrink-0" aria-hidden="true" />
          <span className="font-semibold text-white">{label}</span>
          {badge && (
            <span className="text-slate-400">
              <span aria-hidden="true">· </span>
              {badge}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium bg-white/10 hover:bg-white/15 text-slate-200 transition cursor-pointer whitespace-nowrap"
        >
          {copied ? (
            <Check className="w-3 h-3 text-emerald-400" aria-hidden="true" />
          ) : (
            <Copy className="w-3 h-3" aria-hidden="true" />
          )}
          <span>{copied ? "Đã chép" : "Sao chép"}</span>
        </button>
      </div>
      <div className="p-3.5 text-[12.5px] sm:text-[13px] text-slate-200 leading-relaxed whitespace-pre-wrap break-words">
        {text}
      </div>
    </div>
  );
}

function renderWithUrls(text: string) {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const parts = text.split(urlRegex);
  return parts.map((part, idx) => {
    if (part.match(/^https?:\/\//)) {
      return (
        <a
          key={idx}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-300 hover:text-cyan-200 underline underline-offset-2 break-all"
        >
          {part}
        </a>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export default function WebReportViewer({ lesson, sectionId }: WebReportViewerProps) {
  const structured = STRUCTURED_REPORTS[lesson.id];
  const [activeSec, setActiveSec] = useState<string>("all");
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  useEffect(() => {
    setActiveSec("all");
    setLightbox(null);
  }, [lesson.id]);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox]);

  const { report } = lesson;
  const visibleSections =
    activeSec === "all"
      ? structured.sections
      : structured.sections.filter((s) => s.id === activeSec);

  const renderBlock = (block: ReportBlock, idx: number) => {
    switch (block.type) {
      case "heading":
        if (block.level === 2) {
          return (
            <h3
              key={idx}
              className="font-display text-lg sm:text-xl text-white pt-2 pb-1 border-b border-white/10"
            >
              {block.text}
            </h3>
          );
        }
        return (
          <h4 key={idx} className="text-[14px] sm:text-[15px] font-semibold text-cyan-200 pt-1">
            {block.text}
          </h4>
        );

      case "paragraph":
        return (
          <p
            key={idx}
            className="text-[13px] sm:text-[13.5px] text-slate-200 leading-relaxed break-words"
          >
            {block.lead && <strong className="text-white font-semibold mr-1.5">{block.lead}</strong>}
            {block.text}
          </p>
        );

      case "list": {
        const ListTag = block.ordered ? "ol" : "ul";
        return (
          <ListTag key={idx} className="space-y-1.5 text-[13px] sm:text-[13.5px] text-slate-200">
            {block.items.map((item, i) => (
              <li key={i} className="flex gap-2.5 leading-relaxed">
                <span className="text-cyan-400 font-semibold shrink-0 tabular-nums select-none">
                  {block.ordered ? `${i + 1}.` : "•"}
                </span>
                <span className="min-w-0 break-words">
                  {item.lead && (
                    <strong className="text-white font-semibold">{item.lead}: </strong>
                  )}
                  {item.text}
                </span>
              </li>
            ))}
          </ListTag>
        );
      }

      case "stepRow":
        return (
          <div
            key={idx}
            className="rounded-2xl border border-white/12 bg-white/[0.025] p-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center"
          >
            <div className="lg:col-span-5 space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-indigo-500/25 border border-indigo-400/35 text-xs font-bold text-cyan-200 flex items-center justify-center shrink-0 tabular-nums">
                  {block.stepNum}
                </span>
                <h4 className="text-[13.5px] sm:text-sm font-semibold text-white">
                  {block.title}
                </h4>
              </div>
              <ul className="space-y-1 text-[12.5px] text-slate-300 leading-relaxed pl-1">
                {block.bullets.map((b, bIdx) => (
                  <li key={bIdx} className="flex gap-2">
                    <span className="text-cyan-400 shrink-0">•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 flex flex-wrap items-center justify-start lg:justify-end gap-2.5">
              {block.images.map((img, iIdx) => (
                <button
                  key={iIdx}
                  type="button"
                  onClick={() =>
                    setLightbox({
                      src: img.src,
                      alt: img.alt,
                      caption: `${block.stepNum}. ${block.title}${img.label ? ` — ${img.label}` : ""}`,
                    })
                  }
                  className="group relative inline-flex flex-col items-start rounded-xl overflow-hidden border border-white/15 hover:border-cyan-400/60 transition cursor-pointer shadow-md"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="max-h-[125px] w-auto max-w-[240px] sm:max-w-[270px] object-contain block"
                  />
                  {img.label && (
                    <span className="w-full px-2.5 py-1 text-[10.5px] font-medium text-slate-200 bg-[#0d1229] border-t border-white/10 truncate">
                      {img.label}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        );

      case "table":
        return (
          <div key={idx} className="space-y-1.5">
            {block.caption && (
              <div className="text-xs font-semibold text-violet-200">{block.caption}</div>
            )}
            <div className="rounded-2xl border border-white/15 bg-[#0a0e22]/85 overflow-x-auto">
              <table className="w-full min-w-[540px] border-collapse text-left text-[12px] sm:text-[12.5px]">
                <thead>
                  <tr className="bg-indigo-500/15 border-b border-white/15">
                    {block.headers.map((h, hIdx) => (
                      <th
                        key={hIdx}
                        scope="col"
                        className="px-3.5 py-2.5 font-semibold text-cyan-200 whitespace-nowrap"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {block.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-white/[0.03] transition-colors align-top">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-3.5 py-2.5 text-slate-200 leading-relaxed tabular-nums ${
                            cIdx === 0 ? "font-medium text-white" : ""
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case "tree":
        return (
          <div
            key={idx}
            className="rounded-2xl border border-indigo-400/25 bg-[#090d20] overflow-hidden"
          >
            <div className="px-4 py-2 bg-white/[0.04] border-b border-white/10 flex items-center gap-2 text-xs font-semibold text-cyan-200">
              <FolderTree className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{block.title}</span>
            </div>
            <div className="p-3.5 overflow-x-auto">
              <pre className="text-[11.5px] sm:text-[12px] leading-relaxed font-mono text-slate-200 whitespace-pre">
                {block.lines.join("\n")}
              </pre>
            </div>
          </div>
        );

      case "flow":
        return (
          <div
            key={idx}
            className="rounded-2xl border border-white/15 bg-white/[0.03] p-4 space-y-2.5"
          >
            <div className="text-xs font-semibold text-violet-200">{block.title}</div>
            <div className="flex flex-wrap items-center gap-2">
              {block.steps.map((step, sIdx) => (
                <div key={sIdx} className="flex items-center gap-2">
                  <span className="px-3 py-1.5 rounded-xl bg-indigo-500/20 border border-indigo-400/30 text-xs font-medium text-slate-100">
                    {step}
                  </span>
                  {sIdx < block.steps.length - 1 && (
                    <ArrowRight
                      className="w-3.5 h-3.5 text-cyan-400 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case "prompt":
        return (
          <PromptCard key={idx} label={block.label} badge={block.badge} text={block.text} />
        );

      case "callout": {
        const toneClass = CALLOUT_TONE[block.tone ?? "cyan"];
        return (
          <div key={idx} className={`rounded-2xl border p-4 space-y-1.5 ${toneClass}`}>
            <div className="text-[13px] font-semibold text-white">{block.title}</div>
            {block.paragraphs.map((p, pIdx) => (
              <p key={pIdx} className="text-[12.5px] sm:text-[13px] text-slate-200 leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        );
      }

      case "figure": {
        const maxH = FIGURE_HEIGHT_CLASS[block.size ?? "md"];
        return (
          <figure key={idx} className="flex flex-col items-center space-y-2 py-1">
            <button
              type="button"
              onClick={() =>
                setLightbox({ src: block.src, alt: block.alt, caption: block.caption })
              }
              className="group relative inline-block w-fit max-w-full rounded-xl overflow-hidden border border-white/20 hover:border-cyan-400/60 shadow-lg cursor-pointer transition"
            >
              <img
                src={block.src}
                alt={block.alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className={`${maxH} w-auto max-w-full block transition duration-200 group-hover:scale-[1.01]`}
              />
              <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-black/75 text-[10.5px] font-medium text-white opacity-0 group-hover:opacity-100 transition">
                <ZoomIn className="w-3 h-3" aria-hidden="true" />
                <span>Phóng to</span>
              </span>
            </button>
            {block.caption && (
              <figcaption className="text-center text-xs text-slate-400 italic">
                {block.caption}
              </figcaption>
            )}
          </figure>
        );
      }

      case "figureGroup":
        return (
          <figure key={idx} className="space-y-2 py-1">
            <div className="flex flex-wrap items-start justify-center gap-3">
              {block.items.map((item, iIdx) => (
                <button
                  key={iIdx}
                  type="button"
                  onClick={() =>
                    setLightbox({
                      src: item.src,
                      alt: item.alt,
                      caption: item.label || block.caption,
                    })
                  }
                  className="group relative inline-flex flex-col items-stretch w-fit max-w-full rounded-xl overflow-hidden border border-white/20 hover:border-cyan-400/60 transition cursor-pointer text-left shadow-md"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="max-h-[185px] w-auto max-w-[290px] sm:max-w-[320px] block transition duration-200 group-hover:scale-[1.02]"
                    />
                    <span className="absolute bottom-1.5 right-1.5 p-1 rounded-md bg-black/75 text-white opacity-0 group-hover:opacity-100 transition">
                      <ZoomIn className="w-3 h-3" aria-hidden="true" />
                    </span>
                  </div>
                  {item.label && (
                    <div className="px-2.5 py-1.5 text-[11px] font-medium text-slate-200 border-t border-white/10 bg-[#0d1229]">
                      {item.label}
                    </div>
                  )}
                </button>
              ))}
            </div>
            {block.caption && (
              <figcaption className="text-center text-xs text-slate-400 italic">
                {block.caption}
              </figcaption>
            )}
          </figure>
        );

      case "principles":
        return (
          <div key={idx} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {block.items.map((item) => (
              <div
                key={item.num}
                className={`rounded-2xl border border-white/15 bg-white/[0.035] p-3.5 space-y-1 ${
                  item.num === 7 ? "sm:col-span-2" : ""
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-indigo-500/30 border border-indigo-400/40 text-xs font-bold text-cyan-200 flex items-center justify-center shrink-0 tabular-nums">
                    {item.num}
                  </span>
                  <h4 className="text-[13px] font-semibold text-white">{item.title}</h4>
                </div>
                <p className="text-[12px] sm:text-[12.5px] text-slate-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        );

      case "references":
        return (
          <div
            key={idx}
            className="rounded-2xl border border-white/15 bg-[#0b0f23]/90 p-4 space-y-2"
          >
            <h4 className="text-[13.5px] font-semibold text-white">{block.title}</h4>
            <ol className="space-y-1.5 text-[12px] text-slate-300 leading-relaxed">
              {block.items.map((ref, rIdx) => (
                <li key={rIdx} className="flex gap-2">
                  <span className="text-slate-400 tabular-nums shrink-0">{rIdx + 1}.</span>
                  <span className="min-w-0 break-words">{renderWithUrls(ref)}</span>
                </li>
              ))}
            </ol>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div
      id={sectionId}
      className="rounded-3xl overflow-hidden border border-indigo-400/25 bg-[#0d1126]/92 shadow-2xl"
    >
      {/* Top Document Bar with ONLY Mở PDF & Tải PDF */}
      <div className="px-4 sm:px-6 py-3.5 bg-[#141936] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-indigo-500/20 border border-indigo-400/30 text-cyan-300 flex items-center justify-center shrink-0">
            <FileText className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="text-[13px] sm:text-sm font-semibold text-white truncate">
              Báo cáo {lesson.code}: {lesson.title}
            </div>
            <div className="text-[11.5px] text-slate-400 truncate tabular-nums">
              Bùi Phương Anh · 26040002 · {report.pageCount} trang
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <a
            href={report.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-fuchsia-500 to-indigo-600 hover:from-fuchsia-400 hover:to-indigo-500 text-white shadow-md shadow-indigo-600/25 transition whitespace-nowrap"
          >
            <span>Mở PDF</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a
            href={report.pdfUrl}
            download={report.downloadName}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/15 border border-white/15 text-slate-100 transition whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Tải PDF</span>
          </a>
        </div>
      </div>

      {/* Section Filter / Quick Jump Tabs */}
      <div className="px-4 sm:px-6 py-2 bg-[#10142c] border-b border-white/10 flex items-center gap-1.5 overflow-x-auto">
        <button
          type="button"
          onClick={() => setActiveSec("all")}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap shrink-0 ${
            activeSec === "all"
              ? "bg-indigo-500/40 text-white border border-indigo-400/50"
              : "text-slate-300 hover:text-white hover:bg-white/5 border border-transparent"
          }`}
        >
          Toàn bộ báo cáo
        </button>
        {structured.sections.map((sec) => (
          <button
            key={sec.id}
            type="button"
            onClick={() => setActiveSec(sec.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer whitespace-nowrap shrink-0 ${
              activeSec === sec.id
                ? "bg-indigo-500/40 text-white border border-indigo-400/50"
                : "text-slate-300 hover:text-white hover:bg-white/5 border border-transparent"
            }`}
          >
            {sec.navLabel}
          </button>
        ))}
      </div>

      {/* Web-Native Structured Report Content */}
      <div className="p-4 sm:p-6 space-y-5">
        {structured.subtitle && (
          <div className="pb-2.5 border-b border-white/10">
            <p className="text-xs text-cyan-200/90 italic">{structured.subtitle}</p>
          </div>
        )}

        <div className="space-y-6">
          {visibleSections.map((section) => (
            <section key={section.id} id={section.id} className="space-y-3.5">
              {section.blocks.map((block, bIdx) => renderBlock(block, bIdx))}
            </section>
          ))}
        </div>
      </div>

      {/* Lightbox Modal for Images */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[100] bg-black/85 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center gap-3"
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Đóng ảnh phóng to"
              className="self-end p-2 rounded-full bg-white/15 hover:bg-white/25 text-white transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightbox.src}
              alt={lightbox.alt}
              referrerPolicy="no-referrer"
              className="max-h-[78vh] w-auto max-w-full rounded-xl border border-white/20 shadow-2xl object-contain"
            />
            {lightbox.caption && (
              <p className="text-xs sm:text-sm text-slate-200 text-center">{lightbox.caption}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
