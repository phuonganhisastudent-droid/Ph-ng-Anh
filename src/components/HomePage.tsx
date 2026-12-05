import { ArrowRight, Sparkles } from "lucide-react";
import { PORTFOLIO_ASSETS } from "../data/portfolioData";

interface HomePageProps {
  onNavigate: (page: "projects" | "summary") => void;
}

const INTRO_CARDS = [
  {
    num: "01",
    title: "Đôi nét về “Phương Anh”",
    body: "Mình là một người khá trầm lặng và điềm tĩnh, nhưng mình tin rằng bên trong ấy là một tâm hồn phong phú. Bên cạnh niềm đam mê dành cho ngôn ngữ và giáo dục, mình đặc biệt yêu thích thiên văn học, luôn hiếu kỳ về vũ trụ và những vì sao. Đó cũng chính là nguồn cảm hứng để mình thiết kế Portfolio này.",
    badgeClass: "bg-violet-500/20 border border-violet-400/30 text-violet-200",
  },
  {
    num: "02",
    title: "Mục tiêu & định hướng",
    body: "Ở bậc đại học, mình đặt mục tiêu xây dựng nền tảng sư phạm vững chắc song hành với năng lực số và tư duy nghiên cứu. Xa hơn, mình hướng tới trở thành một nhà giáo thực thụ, có thể tận dụng nhiều nguồn lực, bao gồm các công cụ AI, để tạo nên những giờ học thú vị và truyền cảm hứng học tập cho học sinh.",
    badgeClass: "bg-indigo-500/20 border border-indigo-400/30 text-indigo-200",
  },
  {
    num: "03",
    title: "Giới thiệu về Portfolio",
    body: "Đây là không gian lưu trữ và trình bày có hệ thống toàn bộ 6 bài thực hành, thể hiện rõ quá trình học tập, nghiên cứu của mình trong thời gian thực hiện học phần Nhập môn Công nghệ số & Ứng dụng Trí tuệ nhân tạo. Sản phẩm có sự hỗ trợ của các công cụ AI tạo sinh trong nhiều khía cạnh như: nội dung, hình ảnh, thiết kế,...",
    badgeClass: "bg-fuchsia-500/20 border border-fuchsia-400/30 text-fuchsia-200",
  },
];

const STUDENT_INFO = [
  { label: "Họ và tên", value: "Bùi Phương Anh" },
  { label: "Mã sinh viên", value: "26040002" },
  { label: "Lớp / Khóa", value: "QH2026.E1" },
];

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <section className="fade-in space-y-8 sm:space-y-10">
      <div className="glass-card rounded-3xl p-5 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="block">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-violet-200 text-xs font-medium">
                <Sparkles className="w-3.5 h-3.5 text-violet-300" aria-hidden="true" />
                <span>Trang 1 · Khám phá Tinh Hà</span>
              </span>
            </div>

            <h1 className="font-display text-2xl sm:text-4xl leading-[1.18] grad-title">
              Khám phá quỹ đạo học tập &amp; hành trình số
            </h1>

            <p className="text-slate-300 text-[13.5px] sm:text-[14.5px] leading-relaxed">
              Xin chào, mình là Phương Anh, sinh viên ngành Sư phạm Tiếng Anh, Trường Đại học
              Ngoại ngữ - ĐHQGHN (ULIS). Welcome to “Cosmoslio” - một vũ trụ số giả tưởng được tạo
              ra để lưu trữ những dự án của mình trong quá trình học tập bộ môn Nhập môn Công nghệ
              số &amp; Ứng dụng Trí tuệ nhân tạo, lớp VNU1001 QHF 5.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
              {STUDENT_INFO.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl bg-white/[0.04] border border-white/10 p-3"
                >
                  <div className="text-[11px] uppercase tracking-wider text-slate-400">
                    {item.label}
                  </div>
                  <div className="text-[13px] font-semibold text-violet-200 mt-0.5 tabular-nums">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate("projects")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-[13px] bg-gradient-to-r from-violet-500 to-indigo-600 hover:from-violet-400 hover:to-indigo-500 text-white shadow-lg shadow-indigo-600/30 transition hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
              >
                <span>Khám phá Thái Dương hệ</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate("summary")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-[13px] bg-white/10 hover:bg-white/15 border border-white/15 text-slate-100 transition cursor-pointer whitespace-nowrap"
              >
                Đến Trạm không gian
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-indigo-400/25 shadow-2xl aspect-video bg-slate-900">
              <img
                src={PORTFOLIO_ASSETS.hero}
                alt="Boarding pass to Cosmoslio — Phương Anh"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {INTRO_CARDS.map((card) => (
          <article key={card.num} className="glass-card rounded-2xl p-5 sm:p-6 space-y-2.5">
            <div
              className={`w-9 h-9 rounded-xl ${card.badgeClass} flex items-center justify-center text-xs font-bold tabular-nums`}
            >
              {card.num}
            </div>
            <h2 className="font-display text-lg sm:text-xl text-white">{card.title}</h2>
            <p className="text-[13px] sm:text-[13.5px] text-slate-300 leading-relaxed">
              {card.body}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
