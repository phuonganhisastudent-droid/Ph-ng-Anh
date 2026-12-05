import { useState } from "react";
import { ArrowLeft, Compass } from "lucide-react";

interface SummaryPageProps {
  onBackToSolar: () => void;
}

const EFFORT_SPLIT = [
  {
    label: "Bản thân",
    percent: 78,
    barClass: "from-cyan-400 to-indigo-500",
    dotClass: "bg-cyan-400",
    desc: "Định hướng nội dung, kiểm chứng nguồn gốc, biên tập văn phong & hoàn thiện sản phẩm",
  },
  {
    label: "AI",
    percent: 22,
    barClass: "from-fuchsia-400 to-violet-500",
    dotClass: "bg-fuchsia-400",
    desc: "Gợi ý cấu trúc ban đầu, rút gọn bản nháp, hỗ trợ trực quan hóa & phản biện kỹ thuật",
  },
];

const AI_PARTNERS = [
  {
    name: "Claude",
    percent: 34,
    color: "#38bdf8",
    badgeClass: "bg-sky-400",
    role: "Phân tích lập luận, tổng hợp văn bản quy phạm & hỗ trợ mã nguồn giao diện",
  },
  {
    name: "Gemini, NotebookLM, Google AI Studio",
    percent: 30,
    color: "#a78bfa",
    badgeClass: "bg-violet-400",
    role: "Hệ thống hóa tài liệu, chắt lọc nguồn học liệu & triển khai tương tác web",
  },
  {
    name: "ChatGPT",
    percent: 26,
    color: "#f472b6",
    badgeClass: "bg-pink-400",
    role: "Thực nghiệm thiết kế prompt 3 cấp độ & gợi ý câu hỏi ôn tập",
  },
  {
    name: "Các công cụ khác",
    percent: 10,
    color: "#34d399",
    badgeClass: "bg-emerald-400",
    role: "Canva AI, DALL·E, PowerRename & các công cụ xử lý trực quan bổ trợ",
  },
];

// Ordered exactly as requested for the legend list
const AI_PARTNERS_DISPLAY = [
  AI_PARTNERS[2], // ChatGPT: 26%
  AI_PARTNERS[0], // Claude: 34%
  AI_PARTNERS[1], // Gemini, NotebookLM, Google AI Studio: 30%
  AI_PARTNERS[3], // Các công cụ khác: 10%
];

const SUMMARY_SECTIONS = [
  {
    num: "01",
    title: "Những dấu ấn",
    borderClass: "border-violet-400/25",
    paragraphs: [
      "Nếu phải chọn một từ để miêu tả quá trình thực hiện Portfolio, mình sẽ chọn khám phá. Có những lúc mình thực sự hào hứng khi tìm được một ý tưởng hay, thử nghiệm một công cụ mới hoặc nhìn thấy những phần nội dung rời rạc dần kết nối thành một sản phẩm hoàn chỉnh. Nhưng cũng có những thời điểm mình phải chậm lại, chỉnh sửa từng chi tiết, kiểm tra lại thông tin và thậm chí bắt đầu lại một phần vì nhận ra cách làm ban đầu chưa thực sự hợp lý.",
      "Mình vốn yêu thích những thứ có tính thẩm mỹ và sự chỉn chu, vì vậy ý tưởng biến Portfolio thành một chuyến du hành qua các hành tinh trong vũ trụ là điều khiến mình đặc biệt thích thú. Tuy nhiên, thử thách không chỉ nằm ở việc làm cho sản phẩm đẹp mắt, mà còn là làm sao để vẻ ngoài ấy không lấn át giá trị nội dung. Mỗi trang cần có một màu sắc riêng nhưng vẫn phải nằm trong một tổng thể thống nhất, giống như những hành tinh mang đặc điểm khác nhau nhưng cùng tồn tại trong một hệ mặt trời.",
      "Qua đó, mình học được rằng sáng tạo không chỉ là tạo ra những điều mới mẻ, mà còn là biết cách tổ chức chúng một cách có chủ đích.",
    ],
  },
  {
    num: "02",
    title: "Những thử thách",
    borderClass: "border-indigo-400/25",
    paragraphs: [
      "Thử thách lớn nhất đối với mình là tìm được sự cân bằng giữa nội dung và hình thức. Sáu báo cáo thực hành chứa đựng khá nhiều thông tin, kiến thức và dẫn chứng. Việc chuyển hóa chúng thành một Portfolio có dung lượng vừa phải, dễ theo dõi trên cả máy tính lẫn điện thoại mà không làm mất đi những nội dung quan trọng thực sự không đơn giản.",
      "Mình cũng gặp không ít khó khăn trong việc duy trì sự thống nhất giữa các trang: từ cách sử dụng thuật ngữ, số liệu, giọng văn cho đến màu sắc, bố cục và hệ thống hình ảnh. Có những chi tiết rất nhỏ nhưng khi đặt cạnh nhau lại ảnh hưởng đáng kể đến trải nghiệm tổng thể. Điều đó buộc mình phải đọc lại, đối chiếu và chỉnh sửa nhiều lần thay vì chỉ dừng lại ở việc hoàn thành từng phần riêng biệt.",
      "Một điều nữa mình nhận ra là đôi khi mình dành quá nhiều thời gian để trau chuốt hình thức. Đây cũng là lời nhắc nhở rằng sự chỉn chu cần đi cùng khả năng ưu tiên: không phải chi tiết nào cũng cần hoàn hảo như nhau, và không phải cứ thêm nhiều hiệu ứng hay yếu tố trang trí thì sản phẩm sẽ tốt hơn.",
    ],
  },
  {
    num: "03",
    title: "Lời nhắn gửi",
    borderClass: "border-fuchsia-400/25",
    paragraphs: [
      "Mình bắt đầu hành trình này với mong muốn hoàn thành một Portfolio chỉn chu, nhưng kết thúc nó với nhiều hơn thế: một hệ thống làm việc khoa học hơn, khả năng khai thác công nghệ có chọn lọc hơn và ý thức rõ ràng hơn về trách nhiệm của bản thân trong môi trường số.",
      "Là một sinh viên Sư phạm Tiếng Anh, mình tin rằng những năng lực này sẽ còn đồng hành với mình rất lâu sau khi môn học kết thúc. Bởi trong một thế giới mà tri thức liên tục được mở rộng và công nghệ không ngừng thay đổi, người học không chỉ cần biết cách tiếp nhận thông tin, mà còn phải biết đặt câu hỏi, đánh giá và tạo ra giá trị từ những gì mình tiếp nhận.",
      "Vũ trụ ngoài kia vẫn còn vô vàn điều chưa được khám phá. Và mình cũng vậy.",
      "Chuyến du hành tại “Cosmoslio” có thể khép lại tại đây, nhưng hành trình học hỏi của mình thì chưa bao giờ dừng lại.",
    ],
  },
];

export default function SummaryPage({ onBackToSolar }: SummaryPageProps) {
  const [hoveredPartner, setHoveredPartner] = useState<string | null>(null);

  // Donut chart geometry (r=54 => circumference ~ 339.292)
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  let cumulativePercent = 0;

  const activePartner =
    AI_PARTNERS_DISPLAY.find((p) => p.name === hoveredPartner) ?? null;

  return (
    <section className="fade-in space-y-6">
      {/* Page 3 Header */}
      <div className="space-y-2">
        <div className="block">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/15 border border-violet-400/30 text-violet-200 text-xs font-medium">
            <Compass className="w-3.5 h-3.5 text-violet-300" aria-hidden="true" />
            <span>Trang 3 · Trạm không gian</span>
          </span>
        </div>
        <h1 className="font-display text-2xl sm:text-4xl grad-title leading-tight">
          Trạm không gian
        </h1>
      </div>

      {/* Data Visualizations directly below Trang 3 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* 1. Tổng kết hành trình: Horizontal % Bar */}
        <div className="lg:col-span-5 glass-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div className="space-y-1.5">
            <h2 className="font-display text-xl text-white">Tổng kết hành trình</h2>
            <p className="text-xs text-slate-300">
              Tỷ lệ đóng góp tổng thể giữa nỗ lực tự thân và sự hỗ trợ của công cụ AI trong toàn bộ
              quá trình xây dựng Portfolio.
            </p>
          </div>

          {/* Combined Stacked Horizontal Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold tabular-nums">
              <span className="text-cyan-300">Bản thân · 78%</span>
              <span className="text-fuchsia-300">AI · 22%</span>
            </div>
            <div
              className="w-full h-5 rounded-full overflow-hidden bg-white/10 flex p-0.5 border border-white/10"
              role="img"
              aria-label="Biểu đồ thanh ngang tỷ lệ đóng góp: Bản thân 78%, AI 22%"
            >
              <div
                style={{ width: "78%" }}
                className="h-full rounded-l-full bg-gradient-to-r from-cyan-400 to-indigo-500 transition-all duration-500"
              />
              <div
                style={{ width: "22%" }}
                className="h-full rounded-r-full bg-gradient-to-r from-fuchsia-400 to-violet-500 transition-all duration-500"
              />
            </div>
          </div>

          {/* Individual Horizontal % Bars */}
          <div className="space-y-3.5">
            {EFFORT_SPLIT.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl bg-white/[0.035] border border-white/10 p-3.5 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${item.dotClass}`} />
                    <span className="text-[13px] font-semibold text-white">{item.label}</span>
                  </div>
                  <span className="text-sm font-bold text-white tabular-nums">{item.percent}%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
                  <div
                    style={{ width: `${item.percent}%` }}
                    className={`h-full rounded-full bg-gradient-to-r ${item.barClass}`}
                  />
                </div>
                <p className="text-[11.5px] text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Các “cộng sự” đắc lực: Donut Chart Visualization */}
        <div className="lg:col-span-7 glass-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div className="space-y-1.5">
            <h2 className="font-display text-xl text-white">Các “cộng sự” đắc lực</h2>
            <p className="text-xs text-slate-300">
              Phân bổ tỷ trọng sử dụng các công cụ AI đồng hành xuyên suốt 6 nhiệm vụ thực hành và
              quá trình thiết kế Portfolio.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center my-auto">
            {/* SVG Donut Chart */}
            <div className="sm:col-span-5 flex flex-col items-center justify-center">
              <div className="relative w-44 h-44 flex items-center justify-center">
                <svg
                  viewBox="0 0 140 140"
                  className="w-full h-full -rotate-90"
                  role="img"
                  aria-label="Biểu đồ tròn các công cụ AI hỗ trợ: ChatGPT 26%, Claude 34%, Gemini NotebookLM Google AI Studio 30%, Công cụ khác 10%"
                >
                  <circle
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="none"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="18"
                  />
                  {AI_PARTNERS_DISPLAY.map((partner) => {
                    const segLength = (partner.percent / 100) * circumference;
                    const offset = (cumulativePercent / 100) * circumference;
                    cumulativePercent += partner.percent;
                    const isHovered = hoveredPartner === partner.name;
                    const isDimmed = hoveredPartner !== null && !isHovered;

                    return (
                      <circle
                        key={partner.name}
                        cx="70"
                        cy="70"
                        r={radius}
                        fill="none"
                        stroke={partner.color}
                        strokeWidth={isHovered ? 21 : 18}
                        strokeDasharray={`${Math.max(0, segLength - 2.5)} ${circumference}`}
                        strokeDashoffset={-offset}
                        strokeLinecap="butt"
                        onMouseEnter={() => setHoveredPartner(partner.name)}
                        onMouseLeave={() => setHoveredPartner(null)}
                        className="transition-all duration-200 cursor-pointer"
                        style={{ opacity: isDimmed ? 0.35 : 1 }}
                      />
                    );
                  })}
                </svg>

                {/* Center Label */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 pointer-events-none">
                  <span className="text-xl font-bold text-white tabular-nums">
                    {activePartner ? `${activePartner.percent}%` : "100%"}
                  </span>
                  <span className="text-[10.5px] text-slate-300 leading-tight line-clamp-2">
                    {activePartner ? activePartner.name : "Hệ sinh thái AI"}
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Breakdown Legend */}
            <div className="sm:col-span-7 space-y-2.5">
              {AI_PARTNERS_DISPLAY.map((partner) => {
                const isHovered = hoveredPartner === partner.name;
                return (
                  <div
                    key={partner.name}
                    onMouseEnter={() => setHoveredPartner(partner.name)}
                    onMouseLeave={() => setHoveredPartner(null)}
                    className={`rounded-xl border p-3 transition cursor-default ${
                      isHovered
                        ? "bg-white/[0.08] border-white/25"
                        : "bg-white/[0.03] border-white/10"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: partner.color }}
                        />
                        <span className="text-[12.5px] font-semibold text-white truncate">
                          {partner.name}
                        </span>
                      </div>
                      <span className="text-[13px] font-bold text-cyan-200 tabular-nums shrink-0">
                        {partner.percent}%
                      </span>
                    </div>
                    <div className="mt-1.5 w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        style={{
                          width: `${partner.percent}%`,
                          backgroundColor: partner.color,
                        }}
                        className="h-full rounded-full"
                      />
                    </div>
                    <p className="text-[11px] text-slate-300 mt-1.5 leading-snug">
                      {partner.role}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Chiêm nghiệm Section (comes AFTER the charts) */}
      <div className="glass-card rounded-3xl p-5 sm:p-8 space-y-4">
        <div className="text-xs uppercase tracking-widest text-violet-300 font-semibold">
          Chiêm nghiệm
        </div>
        <h2 className="font-display text-2xl sm:text-3xl grad-title leading-tight">
          Sau hành trình, điều gì còn lại?
        </h2>

        <p className="text-[13.5px] sm:text-[14px] text-slate-200 leading-relaxed">
          Có lẽ, giá trị lớn nhất của một hành trình không nằm ở số lượng điểm đến mà ta đã đi qua,
          mà ở những điều ta mang theo sau mỗi lần khám phá.
        </p>

        <p className="text-[13.5px] sm:text-[14px] text-slate-200 leading-relaxed">
          Nhìn lại chặng đường xây dựng Portfolio, từ việc sắp xếp những thư mục tưởng chừng rất đỗi
          quen thuộc đến tìm hiểu cách khai thác thông tin, cộng tác trên môi trường số, sáng tạo
          nội dung và nghiên cứu vấn đề liêm chính học thuật, mình nhận ra rằng năng lực số không đơn
          thuần là khả năng sử dụng thành thạo một vài công cụ. Đó còn là cách mình tư duy, lựa
          chọn, đánh giá và chịu trách nhiệm với những gì tạo ra.
        </p>

        <p className="text-[13.5px] sm:text-[14px] text-slate-200 leading-relaxed">
          Sáu báo cáo thực hành giống như sáu điểm dừng trên một chuyến du hành. Mỗi điểm đến mở ra
          một góc nhìn mới, nhưng cũng đồng thời kết nối với những điều mình đã học trước đó. Và khi
          nhìn lại toàn bộ bức tranh, mình nhận ra bản thân đã đi xa hơn những gì ban đầu mình hình
          dung.
        </p>
      </div>

      {SUMMARY_SECTIONS.map((sec) => (
        <article
          key={sec.num}
          className={`glass-card rounded-3xl p-5 sm:p-7 space-y-3 border ${sec.borderClass}`}
        >
          <h3 className="font-display text-xl sm:text-2xl text-white">
            <span className="text-violet-300 tabular-nums">{sec.num}.</span> {sec.title}
          </h3>
          {sec.paragraphs.map((text, idx) => (
            <p key={idx} className="text-[13.5px] sm:text-[14px] text-slate-200 leading-relaxed">
              {text}
            </p>
          ))}
        </article>
      ))}

      <div className="text-center pt-1">
        <button
          type="button"
          onClick={onBackToSolar}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-[13px] bg-gradient-to-r from-violet-500 to-indigo-600 hover:from-violet-400 hover:to-indigo-500 text-white shadow-lg shadow-indigo-600/30 transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Quay lại Thái Dương hệ</span>
        </button>
      </div>
    </section>
  );
}
