export type ReportBlock =
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "paragraph"; text: string; lead?: string }
  | { type: "list"; ordered?: boolean; items: { lead?: string; text: string }[] }
  | { type: "table"; caption?: string; headers: string[]; rows: string[][] }
  | { type: "tree"; title: string; lines: string[] }
  | { type: "flow"; title: string; steps: string[] }
  | { type: "prompt"; label: string; badge?: string; text: string; note?: string }
  | {
      type: "callout";
      title: string;
      tone?: "cyan" | "violet" | "emerald" | "amber";
      paragraphs: string[];
    }
  | {
      type: "stepRow";
      stepNum: string;
      title: string;
      bullets: string[];
      images: { src: string; alt: string; label?: string }[];
    }
  | {
      type: "figure";
      src: string;
      alt: string;
      caption?: string;
      size?: "sm" | "md" | "lg" | "tall";
    }
  | {
      type: "figureGroup";
      caption?: string;
      items: { src: string; alt: string; label?: string }[];
    }
  | {
      type: "principles";
      items: { num: number; title: string; desc: string }[];
    }
  | { type: "references"; title: string; items: string[] };

export interface ReportSection {
  id: string;
  navLabel: string;
  blocks: ReportBlock[];
}

export interface StructuredReport {
  lessonId: number;
  subtitle?: string;
  sections: ReportSection[];
}

export const STRUCTURED_REPORTS: Record<number, StructuredReport> = {
  1: {
    lessonId: 1,
    subtitle: "Quy trình 12 bước thao tác cơ bản với tệp tin và thư mục trên Windows File Explorer",
    sections: [
      {
        id: "bc1-step-1-4",
        navLabel: "1–4. Khởi tạo thư mục",
        blocks: [
          {
            type: "stepRow",
            stepNum: "01",
            title: "Mở File Explorer",
            bullets: [
              "Nhấn tổ hợp phím Windows + E hoặc nhấp vào biểu tượng thư mục màu vàng trên thanh tác vụ.",
            ],
            images: [
              {
                src: "/assets/cosmoslio/figures/bc1/fig-1.jpg",
                alt: "Biểu tượng File Explorer trên thanh tác vụ Windows",
                label: "Thanh tác vụ Windows",
              },
            ],
          },
          {
            type: "stepRow",
            stepNum: "02",
            title: "Truy cập ổ đĩa / thư mục",
            bullets: [
              "Ở cột bên trái, nhấp vào This PC, sau đó nhấp đúp vào một ổ đĩa không phải ổ hệ thống (ví dụ: ổ D: hoặc E:). Nếu chỉ có ổ C:, hãy vào thư mục Documents.",
            ],
            images: [
              {
                src: "/assets/cosmoslio/figures/bc1/fig-2.jpg",
                alt: "Truy cập This PC và chọn ổ đĩa D: trong File Explorer",
                label: "This PC → Ổ đĩa D:",
              },
            ],
          },
          {
            type: "stepRow",
            stepNum: "03",
            title: "Tạo thư mục mới",
            bullets: [
              "Nhấp chuột phải vào một khoảng trống → chọn New → Folder.",
              "Đặt tên thư mục là ThucHanh_hotensinhvien (ví dụ: ThucHanh_BuiPhuongAnh) rồi nhấn Enter.",
            ],
            images: [
              {
                src: "/assets/cosmoslio/figures/bc1/fig-3.jpg",
                alt: "Menu chuột phải New -> Folder",
                label: "New → Folder",
              },
              {
                src: "/assets/cosmoslio/figures/bc1/fig-4.jpg",
                alt: "Đặt tên thư mục ThucHanh_BuiPhuongAnh",
                label: "Đặt tên thư mục",
              },
            ],
          },
          {
            type: "stepRow",
            stepNum: "04",
            title: "Vào thư mục vừa tạo",
            bullets: [
              "Nhấp đúp vào thư mục ThucHanh_BuiPhuongAnh để mở không gian làm việc.",
            ],
            images: [
              {
                src: "/assets/cosmoslio/figures/bc1/fig-5.jpg",
                alt: "Bên trong thư mục ThucHanh_BuiPhuongAnh",
                label: "Mở ThucHanh_BuiPhuongAnh",
              },
            ],
          },
        ],
      },
      {
        id: "bc1-step-5-8",
        navLabel: "5–8. Tạo, đổi tên & sao chép",
        blocks: [
          {
            type: "stepRow",
            stepNum: "05",
            title: "Tạo tệp tin văn bản",
            bullets: [
              "Nhấp chuột phải vào khoảng trống → New → Text Document.",
              "Đặt tên là GhiChu.txt rồi nhấn Enter.",
            ],
            images: [
              {
                src: "/assets/cosmoslio/figures/bc1/fig-6.jpg",
                alt: "Chọn New -> Text Document",
                label: "New → Text Document",
              },
              {
                src: "/assets/cosmoslio/figures/bc1/fig-7.jpg",
                alt: "Đặt tên tệp GhiChu.txt",
                label: "Tệp GhiChu.txt",
              },
            ],
          },
          {
            type: "stepRow",
            stepNum: "06",
            title: "Đổi tên tệp tin",
            bullets: [
              "Nhấp chuột phải vào tệp GhiChu.txt → chọn Rename.",
              "Đổi tên thành GhiChuQuanTrong.txt rồi nhấn Enter.",
            ],
            images: [
              {
                src: "/assets/cosmoslio/figures/bc1/fig-8.jpg",
                alt: "Menu ngữ cảnh Rename",
                label: "Chọn Rename",
              },
              {
                src: "/assets/cosmoslio/figures/bc1/fig-9.jpg",
                alt: "Tệp sau khi đổi tên thành GhiChuQuanTrong.txt",
                label: "GhiChuQuanTrong.txt",
              },
            ],
          },
          {
            type: "stepRow",
            stepNum: "07",
            title: "Tạo thư mục con",
            bullets: [
              "Trong thư mục ThucHanh_BuiPhuongAnh, nhấp chuột phải → New → Folder và đặt tên là TaiLieu.",
            ],
            images: [
              {
                src: "/assets/cosmoslio/figures/bc1/fig-10.jpg",
                alt: "Thư mục con TaiLieu bên trong ThucHanh_BuiPhuongAnh",
                label: "Thư mục TaiLieu",
              },
            ],
          },
          {
            type: "stepRow",
            stepNum: "08",
            title: "Sao chép tệp tin (Copy & Paste)",
            bullets: [
              "Nhấp chuột phải vào tệp GhiChuQuanTrong.txt → chọn Copy (hoặc Ctrl + C).",
              "Mở thư mục TaiLieu, nhấp chuột phải → chọn Paste (hoặc Ctrl + V) để tạo bản sao.",
            ],
            images: [
              {
                src: "/assets/cosmoslio/figures/bc1/fig-11.jpg",
                alt: "Chọn Copy tệp GhiChuQuanTrong.txt",
                label: "Copy",
              },
              {
                src: "/assets/cosmoslio/figures/bc1/fig-12.jpg",
                alt: "Chọn Paste vào thư mục TaiLieu",
                label: "Paste",
              },
              {
                src: "/assets/cosmoslio/figures/bc1/fig-13.jpg",
                alt: "Bản sao đã xuất hiện trong TaiLieu",
                label: "Bản sao trong TaiLieu",
              },
            ],
          },
        ],
      },
      {
        id: "bc1-step-9-12",
        navLabel: "9–12. Di chuyển, xóa & khôi phục",
        blocks: [
          {
            type: "stepRow",
            stepNum: "09",
            title: "Di chuyển tệp tin (Cut & Paste)",
            bullets: [
              "Quay lại ThucHanh_BuiPhuongAnh, tạo tệp mới tên là DiChuyen.txt.",
              "Nhấp chuột phải vào DiChuyen.txt → chọn Cut (hoặc Ctrl + X).",
              "Mở thư mục TaiLieu → chọn Paste (Ctrl + V). Tệp gốc biến mất khỏi vị trí cũ và chỉ còn ở vị trí mới.",
            ],
            images: [
              {
                src: "/assets/cosmoslio/figures/bc1/fig-14.jpg",
                alt: "Tạo tệp DiChuyen.txt",
                label: "Tạo DiChuyen.txt",
              },
              {
                src: "/assets/cosmoslio/figures/bc1/fig-15.jpg",
                alt: "Chọn Cut tệp DiChuyen.txt",
                label: "Chọn Cut",
              },
              {
                src: "/assets/cosmoslio/figures/bc1/fig-16.jpg",
                alt: "Vị trí mới trong TaiLieu",
                label: "Vị trí mới",
              },
              {
                src: "/assets/cosmoslio/figures/bc1/fig-17.jpg",
                alt: "Vị trí cũ không còn tệp DiChuyen.txt",
                label: "Vị trí cũ đã trống",
              },
            ],
          },
          {
            type: "stepRow",
            stepNum: "10",
            title: "Xóa tệp tin vào Thùng rác",
            bullets: [
              "Trong thư mục TaiLieu, nhấp chuột phải vào tệp GhiChuQuanTrong.txt → chọn Delete để chuyển vào Recycle Bin.",
            ],
            images: [
              {
                src: "/assets/cosmoslio/figures/bc1/fig-18.jpg",
                alt: "Chọn Delete để chuyển tệp vào Recycle Bin",
                label: "Chọn Delete",
              },
            ],
          },
          {
            type: "stepRow",
            stepNum: "11",
            title: "Xóa vĩnh viễn (Shift + Delete)",
            bullets: [
              "Chọn tệp DiChuyen.txt, giữ phím Shift và nhấn Delete.",
              "Khi hộp thoại cảnh báo hiện ra, xác nhận để xóa vĩnh viễn mà không qua Thùng rác.",
            ],
            images: [
              {
                src: "/assets/cosmoslio/figures/bc1/fig-19.jpg",
                alt: "Recycle Bin trên hệ thống",
                label: "Recycle Bin",
              },
              {
                src: "/assets/cosmoslio/figures/bc1/fig-20.jpg",
                alt: "Hộp thoại cảnh báo xóa vĩnh viễn Shift + Delete",
                label: "Xác nhận Shift + Delete",
              },
            ],
          },
          {
            type: "stepRow",
            stepNum: "12",
            title: "Khôi phục từ Thùng rác (Restore)",
            bullets: [
              "Mở Recycle Bin trên màn hình nền, tìm tệp GhiChuQuanTrong.txt đã xóa.",
              "Nhấp chuột phải vào tệp và chọn Restore để khôi phục về vị trí ban đầu.",
            ],
            images: [
              {
                src: "/assets/cosmoslio/figures/bc1/fig-21.jpg",
                alt: "Biểu tượng Recycle Bin trên Desktop",
                label: "Biểu tượng Recycle Bin",
              },
              {
                src: "/assets/cosmoslio/figures/bc1/fig-22.jpg",
                alt: "Chọn Restore để khôi phục tệp",
                label: "Chọn Restore",
              },
            ],
          },
        ],
      },
    ],
  },

  2: {
    lessonId: 2,
    subtitle: "Đánh giá thực trạng, thiết kế cây thư mục, quy tắc đặt tên và chiến lược sao lưu 3-2-1",
    sections: [
      {
        id: "bc2-s1",
        navLabel: "1. Thực trạng dữ liệu",
        blocks: [
          { type: "heading", level: 2, text: "1. Đánh giá tình trạng dữ liệu hiện tại" },
          {
            type: "list",
            items: [
              { lead: "Thiết bị", text: "Laptop cá nhân Dell Inspiron 5425." },
              {
                lead: "Phạm vi khảo sát",
                text: "Các thư mục Desktop, Downloads, Documents, Pictures, Videos và các kênh lưu trữ rải rác.",
              },
            ],
          },
          {
            type: "table",
            caption: "Bảng 1. Kết quả thống kê dữ liệu trước khi tổ chức lại",
            headers: ["Nhóm dữ liệu", "Số lượng (ước tính)", "Vị trí lưu hiện tại"],
            rows: [
              [
                "Tài liệu học tập (Word, PDF, PPT, Excel)",
                "~820 file",
                "Desktop, Downloads, Documents, rải rác",
              ],
              [
                "Hình ảnh (ảnh chụp, ảnh màn hình, ảnh tải về)",
                "~380 file",
                "Pictures, Downloads, Desktop, Zalo/Messenger",
              ],
              ["Video", "~55 file", "Videos, Downloads"],
              ["Tổng cộng", "~1.200 file", "Phân tán trên nhiều thư mục hệ thống"],
            ],
          },
          { type: "heading", level: 3, text: "Các vấn đề chính qua khảo sát" },
          {
            type: "list",
            items: [
              {
                lead: "Thư mục Downloads và ổ C quá tải",
                text: "Hàng nghìn file nằm lẫn lộn, không phân loại theo mục đích sử dụng.",
              },
              {
                lead: "Tên file thiếu nhất quán và vô nghĩa",
                text: "Xuất hiện nhiều tên như Document1.docx, IMG_20240312_xxx.jpg, Untitled.pdf, bai tap final (2).docx.",
              },
              {
                lead: "File trùng lặp và nhiều phiên bản",
                text: "Khoảng 12% số file là bản sao, gây lãng phí khoảng 1,5 GB dung lượng.",
              },
              {
                lead: "Cấu trúc thư mục thiếu logic",
                text: "Ảnh và tài liệu học tập nằm lẫn trong cùng một thư mục; có thư mục lồng quá sâu (hơn 6 cấp).",
              },
              {
                lead: "Chưa có cơ chế sao lưu",
                text: "Dữ liệu chỉ tồn tại trên thiết bị, có nguy cơ mất toàn bộ khi hỏng ổ cứng hoặc mất máy.",
              },
            ],
          },
          {
            type: "figure",
            src: "/assets/cosmoslio/figures/bc2/fig-1.jpg",
            alt: "Tình trạng thư mục Downloads trước khi tổ chức lại",
            caption: "Hình 1. Tình trạng dữ liệu trước khi tổ chức lại.",
            size: "md",
          },
        ],
      },
      {
        id: "bc2-s2",
        navLabel: "2. Thiết kế hệ thống",
        blocks: [
          { type: "heading", level: 2, text: "2. Thiết kế hệ thống phân loại và tổ chức dữ liệu" },
          { type: "heading", level: 3, text: "2.1. Nguyên tắc thiết kế" },
          {
            type: "paragraph",
            text: "Hệ thống được xây dựng theo ba nguyên tắc cốt lõi: (1) phân loại theo mục đích sử dụng thay vì theo định dạng file; (2) cấu trúc tối đa 4 cấp để dễ tìm kiếm; (3) đánh số thứ tự thư mục gốc (00–99) để luôn hiển thị theo mức độ ưu tiên và dễ mở rộng.",
          },
          {
            type: "tree",
            title: "Cây thư mục chuẩn (tối đa 4 cấp)",
            lines: [
              "DuLieuCaNhan/",
              "├── 00_Inbox                  (file mới tải về/chụp; dọn sạch mỗi tuần)",
              "├── 01_HocTap",
              "│   └── HK1_2026-2027",
              "│       └── TADD1_HocLieuQuanTrong  (gồm: BaiGiang, BaiTap, TaiLieuThamKhao)",
              "├── 02_GiayToCaNhan",
              "│   ├── ChungChiNgoaiNgu",
              "│   └── CV_XinViec",
              "├── 03_HinhAnh",
              "│   └── 2026",
              "│       └── 20-10_LienHoan",
              "├── 04_Video",
              "├── 05_CongViec_DuAn",
              "└── 99_LuuTru                 (Archive: dữ liệu cũ, ít dùng)",
            ],
          },
          { type: "heading", level: 3, text: "2.2. Quy tắc đặt tên file" },
          {
            type: "paragraph",
            text: "Quy tắc chung: viết tiếng Việt không dấu; không dùng khoảng trắng (dùng dấu gạch dưới “_” để ngăn cách các phần, viết hoa chữ cái đầu mỗi từ); ngày tháng theo định dạng YYYY-MM-DD để tự động sắp xếp theo thời gian; thêm hậu tố thể hiện phiên bản _v01, _v02 cho các file cần biên tập nhiều lần.",
          },
          {
            type: "table",
            caption: "Bảng 2. Quy tắc đặt tên tệp theo từng nhóm nội dung",
            headers: ["Loại file", "Mẫu đặt tên", "Ví dụ chuẩn hóa"],
            rows: [
              ["Tài liệu học tập", "MaMon_LoaiTaiLieu_NoiDung_vXX", "TIN101_BaiTap_Chuong3_v02.docx"],
              ["Hình ảnh, video", "YYYY-MM-DD_Noidung_STT", "2026-10-12_ChuyenDiHaLong_015.jpg"],
              ["Giấy tờ cá nhân", "LoaiGiayTo_HoTen", "Giaykhaisinh_NguyenVanA.pdf"],
              ["Công việc / dự án", "TenDuAn_NoiDung_YYYYMMDD_vXX", "NhomA_BaoCaoTienDo_20261020_v03.pptx"],
            ],
          },
        ],
      },
      {
        id: "bc2-s3",
        navLabel: "3. Thực hiện tổ chức",
        blocks: [
          { type: "heading", level: 2, text: "3. Thực hiện tổ chức lại dữ liệu" },
          {
            type: "list",
            ordered: true,
            items: [
              {
                text: "Sao lưu toàn bộ dữ liệu hiện có sang ổ cứng ngoài trước khi thao tác để tránh làm mất, thất lạc.",
              },
              { text: "Tạo cây thư mục mới theo thiết kế ở mục 2.1." },
              {
                text: "Dọn dẹp: xóa file trùng bằng công cụ Duplicate Cleaner / dupeGuru, xóa file rác, file tạm.",
              },
              {
                text: "Di chuyển file về đúng thư mục, sắp xếp theo loại/ngày, đổi tên hàng loạt bằng PowerRename (PowerToys) / Bulk Rename Utility theo quy tắc ở mục 2.2.",
              },
              {
                text: "Kiểm tra lại, đưa phần chưa phân loại vào 00_Inbox và đặt lịch dọn Inbox mỗi tuần.",
              },
            ],
          },
          {
            type: "figureGroup",
            caption: "Hình 2–4. Trước, sau khi tổ chức cây thư mục và đổi tên file nhất quán.",
            items: [
              {
                src: "/assets/cosmoslio/figures/bc2/fig-2.jpg",
                alt: "Cấu trúc thư mục lộn xộn trước khi tổ chức lại",
                label: "Trước khi tổ chức",
              },
              {
                src: "/assets/cosmoslio/figures/bc2/fig-3.jpg",
                alt: "Cấu trúc thư mục DuLieuCaNhan 00_Inbox đến 06_LuuTru",
                label: "Sau khi tổ chức",
              },
              {
                src: "/assets/cosmoslio/figures/bc2/fig-4.jpg",
                alt: "Tên file nhất quán trong thư mục 01_HocTap sau khi đổi tên hàng loạt",
                label: "Đổi tên hàng loạt",
              },
            ],
          },
        ],
      },
      {
        id: "bc2-s4-5",
        navLabel: "4–5. Sao lưu 3-2-1 & Tổng kết",
        blocks: [
          { type: "heading", level: 2, text: "4. Chiến lược sao lưu dữ liệu (Quy tắc 3-2-1)" },
          {
            type: "paragraph",
            text: "Chiến lược áp dụng quy tắc 3-2-1: 3 bản dữ liệu (1 bản gốc + 2 bản sao), trên 2 loại phương tiện khác nhau, trong đó 1 bản nằm ngoài thiết bị (đám mây).",
          },
          {
            type: "table",
            caption: "Bảng 3. Đối sánh hai phương pháp sao lưu theo quy tắc 3-2-1",
            headers: ["Tiêu chí", "Phương pháp 1: Ổ cứng ngoài", "Phương pháp 2: Lưu trữ đám mây"],
            rows: [
              ["Công cụ", "SSD / HDD 1TB", "Google Drive + OneDrive + My Documents (Zalo)"],
              [
                "Dữ liệu sao lưu",
                "Toàn bộ thư mục DuLieuCaNhan (kể cả ảnh, video dung lượng lớn)",
                "Thư mục 01_HocTap, 02_GiayToCaNhan, 05_CongViec_DuAn (dữ liệu quan trọng, dung lượng nhỏ)",
              ],
              [
                "Tần suất",
                "Tăng dần hằng tuần; sao lưu đầy đủ hằng tháng",
                "Tự động đồng bộ theo thời gian thực / hằng ngày",
              ],
              [
                "Ưu điểm",
                "Tốc độ nhanh, không cần Internet, dung lượng lớn, chi phí một lần",
                "Truy cập mọi nơi, tự động, an toàn khi mất máy hoặc cháy nổ, có lịch sử phiên bản",
              ],
              [
                "Hạn chế",
                "Có thể hỏng/mất, phải kết nối thủ công",
                "Phụ thuộc Internet, dung lượng miễn phí giới hạn (≈ 15 GB), lo ngại bảo mật",
              ],
            ],
          },
          {
            type: "figure",
            src: "/assets/cosmoslio/figures/bc2/fig-5.jpg",
            alt: "Sao lưu thư mục HocTap.zip trên Google Drive",
            caption: "Hình 5. Sao lưu dữ liệu học tập lên Google Drive.",
            size: "md",
          },
          { type: "heading", level: 2, text: "5. Thách thức gặp phải và lợi ích đạt được" },
          { type: "heading", level: 3, text: "Thách thức" },
          {
            type: "list",
            items: [
              {
                text: "Khối lượng file lớn, mất khoảng 3–4 giờ để phân loại; nhiều file không nhớ rõ nguồn gốc nên khó quyết định xóa hay giữ.",
              },
              {
                text: "Đổi tên hàng loạt dễ nhầm lẫn; giải quyết bằng cách xem trước (preview) kết quả và luôn giữ bản sao lưu.",
              },
              {
                text: "Duy trì thói quen: file mới dễ bị lưu bừa trở lại; khắc phục bằng thư mục 00_Inbox và lịch dọn dẹp cố định mỗi tuần.",
              },
            ],
          },
          { type: "heading", level: 3, text: "Lợi ích đạt được" },
          {
            type: "list",
            items: [
              {
                lead: "Tiết kiệm thời gian",
                text: "Tìm file nhanh hơn rõ rệt (từ 2–3 phút xuống dưới 20 giây), giải phóng hơn 1 GB dung lượng.",
              },
              {
                lead: "An toàn dữ liệu",
                text: "Có 2 bản sao ở 2 nơi khác nhau, giảm nguy cơ mất dữ liệu quan trọng như bài tập, giấy tờ.",
              },
              {
                lead: "Tăng tính chuyên nghiệp",
                text: "Dữ liệu được sắp xếp khoa học, dễ chia sẻ và dễ thêm/bớt file khi cần thiết.",
              },
            ],
          },
          {
            type: "callout",
            title: "Kết luận",
            tone: "cyan",
            paragraphs: [
              "Việc tổ chức dữ liệu cá nhân không chỉ là dọn dẹp và sắp xếp các file một lần mà cần được phát triển thành thói quen duy trì lâu dài. Hệ thống thư mục, quy tắc đặt tên và chiến lược sao lưu 3-2-1 đã xây dựng giúp người dùng quản lý dữ liệu hiệu quả và an toàn hơn.",
            ],
          },
        ],
      },
    ],
  },

  3: {
    lessonId: 3,
    subtitle: "Thiết kế prompt 3 cấp độ, thực nghiệm trên 3 tác vụ học thuật và đối chiếu hiệu quả",
    sections: [
      {
        id: "bc3-s1",
        navLabel: "1. Phân tích tác vụ",
        blocks: [
          { type: "heading", level: 2, text: "1. Lựa chọn và phân tích tác vụ học tập" },
          {
            type: "paragraph",
            text: "Báo cáo chọn ba tác vụ gắn với hoạt động học tập thường ngày của sinh viên: đọc hiểu tài liệu học thuật, hiểu khái niệm mới và tự ôn tập kiến thức. Ba tác vụ tương ứng ba kiểu đầu ra khác nhau (văn bản nén, văn bản giải thích, bộ câu hỏi), giúp quan sát rõ tác động của cấu trúc prompt.",
          },
          {
            type: "table",
            caption: "Bảng 1. Phân tích ba tác vụ học tập",
            headers: ["Tác vụ", "Nội dung cụ thể", "Yêu cầu của tác vụ", "Thách thức chính"],
            rows: [
              [
                "1. Tóm tắt bài đọc học thuật",
                "Bài báo AI-driven intrusive surveillance and loss of autonomy at work linked to psychosocial risks for employees (ILO, 2026).",
                "Tóm tắt được các luận điểm chính kèm bằng chứng, trích dẫn số liệu quan trọng, rút ra thông điệp.",
                "Bài tiếng Anh dài, nhiều thuật ngữ; dễ bỏ sót phương pháp hoặc số liệu; mô hình có thể “bịa” số liệu hoặc thêm ý ngoài bài; chủ đề nhạy cảm (quyền riêng tư, quyền người lao động) cần giọng trung lập.",
              ],
              [
                "2. Giải thích khái niệm phức tạp",
                "Polygamy (chế độ đa phu thê).",
                "Giải thích dễ hiểu, phân biệt các dạng (polygyny, polyandry, group marriage), nêu bối cảnh văn hóa – pháp lý, có ví dụ.",
                "Khái niệm đa chiều (pháp luật, tôn giáo, văn hóa, nhân quyền); dễ nhầm với ngoại tình hoặc chung sống như vợ chồng; cần giữ giọng trung lập.",
              ],
              [
                "3. Tạo bộ câu hỏi ôn tập",
                "Bài 1: Nhà nước pháp quyền xã hội chủ nghĩa Việt Nam (môn Nhà nước và Pháp luật đại cương, ĐHQGHN).",
                "Bộ câu hỏi bao phủ đủ nội dung bài, nhiều dạng và nhiều mức độ nhận thức, có đáp án và giải thích.",
                "Phải đúng với giáo trình và Hiến pháp 2013; đáp án chính xác; phương án nhiễu hợp lý; câu hỏi không chỉ dừng ở mức ghi nhớ.",
              ],
            ],
          },
        ],
      },
      {
        id: "bc3-s2",
        navLabel: "2. Prompt 3 phiên bản",
        blocks: [
          { type: "heading", level: 2, text: "2. Xây dựng ba phiên bản prompt cho mỗi tác vụ" },
          {
            type: "paragraph",
            text: "Mỗi tác vụ có ba phiên bản: cơ bản (một yêu cầu ngắn), cải tiến (bổ sung ngữ cảnh, đối tượng, cấu trúc, định dạng đầu ra) và nâng cao (áp dụng role prompting, chain-of-thought, few-shot và ràng buộc chống suy diễn ngoài nguồn).",
          },
          { type: "heading", level: 3, text: "2.1. Tác vụ 1: Tóm tắt bài báo học thuật (ILO, 2026)" },
          {
            type: "prompt",
            label: "Prompt 1A",
            badge: "Cơ bản",
            text: "Tóm tắt bài báo sau: AI-driven intrusive surveillance and loss of autonomy at work linked to psychosocial risks for employees, ILO, 2026.",
          },
          {
            type: "prompt",
            label: "Prompt 1B",
            badge: "Cải tiến",
            text: "Tôi là sinh viên năm nhất cần nắm nhanh nội dung bài báo dưới đây. Hãy tóm tắt bằng tiếng Việt trong khoảng 200–250 từ, theo 5 mục: (1) Vấn đề nghiên cứu, (2) Phương pháp, (3) Kết quả chính, (4) Hạn chế, (5) Ý nghĩa/ứng dụng. Dùng ngôn ngữ dễ hiểu, giữ nguyên các thuật ngữ quan trọng kèm bản gốc tiếng Anh trong ngoặc đơn. AI-driven intrusive surveillance and loss of autonomy at work linked to psychosocial risks for employees, ILO, 2026.",
          },
          {
            type: "figureGroup",
            caption: "Minh chứng thực nghiệm Prompt 1A và Prompt 1B.",
            items: [
              {
                src: "/assets/cosmoslio/figures/bc3/fig-1.jpg",
                alt: "Kết quả thử nghiệm Prompt 1A",
                label: "Prompt 1A — Cơ bản",
              },
              {
                src: "/assets/cosmoslio/figures/bc3/fig-2.jpg",
                alt: "Kết quả thử nghiệm Prompt 1B",
                label: "Prompt 1B — Cải tiến",
              },
            ],
          },
          {
            type: "prompt",
            label: "Prompt 1C",
            badge: "Nâng cao (Role + CoT + Ràng buộc nguồn)",
            text: "Bạn là một trợ lý nghiên cứu có kinh nghiệm đọc và thẩm định bài báo khoa học về công nghệ và quản trị nhân sự. Hãy thực hiện theo các bước sau và hiển thị kết quả của từng bước:\nBước 1 – Trích xuất: liệt kê câu hỏi nghiên cứu, phương pháp và mẫu, các phát hiện chính (kèm số liệu nếu có), hạn chế mà tác giả tự nêu.\nBước 2 – Tổng hợp: viết bản tóm tắt tiếng Việt 200–250 từ dựa trên Bước 1.\nBước 3 – Tự kiểm tra: đối chiếu từng ý trong bản tóm tắt với bài gốc, xóa ý nào không có trong bài. Ràng buộc: chỉ dùng thông tin có trong bài; nếu bài không đề cập mục nào, ghi “Bài báo không đề cập”; không tự thêm số liệu. Kết thúc bằng 3 từ khóa và 1 câu nhận xét về điểm mạnh/điểm yếu của nghiên cứu. AI-driven intrusive surveillance and loss of autonomy at work linked to psychosocial risks for employees, ILO, 2026.",
          },
          {
            type: "figureGroup",
            caption: "Minh chứng chuỗi phản hồi từng bước của Prompt 1C.",
            items: [
              { src: "/assets/cosmoslio/figures/bc3/fig-3.jpg", alt: "Prompt 1C — Phần 1", label: "1C (Bước 1)" },
              { src: "/assets/cosmoslio/figures/bc3/fig-4.jpg", alt: "Prompt 1C — Phần 2", label: "1C (Bước 2)" },
              { src: "/assets/cosmoslio/figures/bc3/fig-5.jpg", alt: "Prompt 1C — Phần 3", label: "1C (Bước 3)" },
              { src: "/assets/cosmoslio/figures/bc3/fig-6.jpg", alt: "Prompt 1C — Phần 4", label: "1C (Từ khóa)" },
            ],
          },
          { type: "heading", level: 3, text: "2.2. Tác vụ 2: Giải thích khái niệm “Polygamy”" },
          {
            type: "prompt",
            label: "Prompt 2A",
            badge: "Cơ bản",
            text: "Polygamy là gì?",
          },
          {
            type: "prompt",
            label: "Prompt 2B",
            badge: "Cải tiến",
            text: "Hãy giải thích khái niệm “polygamy” cho sinh viên năm nhất ngành Luật, chưa có kiến thức nền về nhân học. Trình bày theo cấu trúc: (1) Định nghĩa ngắn gọn, (2) Các dạng chính, (3) Bối cảnh văn hóa – lịch sử, (4) Quy định pháp luật (có nhắc đến Việt Nam), (5) Một ví dụ minh họa. Dài khoảng 300 từ, văn phong rõ ràng, không dùng thuật ngữ khó mà không giải thích.",
          },
          {
            type: "figureGroup",
            caption: "Minh chứng thực nghiệm Prompt 2A và Prompt 2B.",
            items: [
              { src: "/assets/cosmoslio/figures/bc3/fig-7.jpg", alt: "Kết quả thử nghiệm Prompt 2A", label: "Prompt 2A" },
              { src: "/assets/cosmoslio/figures/bc3/fig-8.jpg", alt: "Kết quả thử nghiệm Prompt 2B", label: "Prompt 2B" },
            ],
          },
          {
            type: "prompt",
            label: "Prompt 2C",
            badge: "Nâng cao (Role + CoT + Kiểm chứng trung lập)",
            text: "Bạn là một giảng viên xã hội học và luật so sánh, quen giải thích khái niệm khó cho sinh viên năm nhất. Hãy giải thích “polygamy” theo từng bước suy luận: (1) đặt khái niệm trong nhóm lớn “các hình thức hôn nhân”, (2) định nghĩa và phân biệt polygyny, polyandry, group marriage, (3) giải thích vì sao hình thức này tồn tại ở một số xã hội, (4) nêu các quan điểm ủng hộ và phản đối một cách cân bằng, (5) đối chiếu với nguyên tắc hôn nhân một vợ một chồng trong Luật Hôn nhân và gia đình Việt Nam 2014, (6) đưa một phép so sánh đời thường giúp dễ nhớ, (7) kết thúc bằng 2 câu hỏi tự kiểm tra hiểu bài. Hãy giữ giọng trung lập, không đưa ý kiến cá nhân, và nói rõ phần nào là thông tin chắc chắn, phần nào còn tranh luận.",
          },
          {
            type: "figureGroup",
            caption: "Minh chứng thực nghiệm Prompt 2C.",
            items: [
              { src: "/assets/cosmoslio/figures/bc3/fig-9.jpg", alt: "Prompt 2C phần 1", label: "2C (1)" },
              { src: "/assets/cosmoslio/figures/bc3/fig-10.jpg", alt: "Prompt 2C phần 2", label: "2C (2)" },
              { src: "/assets/cosmoslio/figures/bc3/fig-11.jpg", alt: "Prompt 2C phần 3", label: "2C (3)" },
              { src: "/assets/cosmoslio/figures/bc3/fig-12.jpg", alt: "Prompt 2C phần 4", label: "2C (4)" },
              { src: "/assets/cosmoslio/figures/bc3/fig-13.jpg", alt: "Prompt 2C phần 5", label: "2C (5)" },
            ],
          },
          { type: "heading", level: 3, text: "2.3. Tác vụ 3: Tạo bộ câu hỏi ôn tập Bài 1" },
          {
            type: "prompt",
            label: "Prompt 3A",
            badge: "Cơ bản",
            text: "Tạo 10 câu hỏi ôn tập về Nhà nước pháp quyền xã hội chủ nghĩa Việt Nam.",
          },
          {
            type: "prompt",
            label: "Prompt 3B",
            badge: "Cải tiến",
            text: "Tạo bộ 15 câu hỏi ôn tập Bài 1 “Nhà nước pháp quyền xã hội chủ nghĩa Việt Nam” cho sinh viên năm nhất môn Nhà nước và Pháp luật đại cương. Gồm 8 câu trắc nghiệm 4 lựa chọn, 4 câu đúng/sai kèm giải thích, 3 câu tự luận ngắn. Bao quát: khái niệm, đặc điểm, nguyên tắc tổ chức quyền lực nhà nước, quyền con người và quyền công dân, vai trò lãnh đạo của Đảng. Sắp xếp từ dễ đến khó, có đáp án và giải thích ngắn.",
          },
          {
            type: "figureGroup",
            caption: "Minh chứng thực nghiệm Prompt 3A và Prompt 3B.",
            items: [
              { src: "/assets/cosmoslio/figures/bc3/fig-14.jpg", alt: "Prompt 3A", label: "Prompt 3A" },
              { src: "/assets/cosmoslio/figures/bc3/fig-15.jpg", alt: "Prompt 3B phần 1", label: "Prompt 3B (1)" },
              { src: "/assets/cosmoslio/figures/bc3/fig-16.jpg", alt: "Prompt 3B phần 2", label: "Prompt 3B (2)" },
            ],
          },
          {
            type: "prompt",
            label: "Prompt 3C",
            badge: "Nâng cao (Role + Bloom CoT + Few-shot)",
            text: "Bạn là giảng viên môn Nhà nước và Pháp luật đại cương, có kinh nghiệm ra đề ôn tập theo thang nhận thức Bloom. Hãy làm theo các bước:\nBước 1: liệt kê 6–8 mục tiêu kiến thức cốt lõi của Bài 1 (theo giáo trình và Hiến pháp 2013).\nBước 2: với mỗi mục tiêu, xác định mức nhận thức phù hợp (nhớ, hiểu, vận dụng).\nBước 3: viết 15 câu hỏi (8 trắc nghiệm, 4 đúng/sai, 3 tình huống vận dụng) ánh xạ với các mục tiêu trên; phương án nhiễu phải dựa trên các nhầm lẫn thường gặp, ví dụ nhầm “phân công, phối hợp, kiểm soát” với “tam quyền phân lập tuyệt đối”.\nBước 4: kiểm tra lại đáp án từng câu; nếu không chắc về một nội dung, ghi “cần đối chiếu giáo trình” thay vì đoán. Kết thúc bằng bảng ánh xạ: số câu – mục tiêu – mức nhận thức.\nVí dụ mẫu về chất lượng và định dạng mong muốn:\nCâu 1 (Nhớ). Theo Hiến pháp 2013, quyền lực nhà nước ở Việt Nam là: A. Phân chia tuyệt đối cho ba cơ quan độc lập; B. Thống nhất, có sự phân công, phối hợp, kiểm soát giữa các cơ quan nhà nước trong thực hiện quyền lập pháp, hành pháp, tư pháp; C. Tập trung hoàn toàn vào một cá nhân; D. Phân chia theo vùng lãnh thổ. Đáp án: B. Giải thích: …",
          },
          {
            type: "figureGroup",
            caption: "Minh chứng thực nghiệm Prompt 3C theo thang nhận thức Bloom.",
            items: [
              { src: "/assets/cosmoslio/figures/bc3/fig-17.jpg", alt: "Prompt 3C phần 1", label: "3C (1)" },
              { src: "/assets/cosmoslio/figures/bc3/fig-18.jpg", alt: "Prompt 3C phần 2", label: "3C (2)" },
              { src: "/assets/cosmoslio/figures/bc3/fig-19.jpg", alt: "Prompt 3C phần 3", label: "3C (3)" },
              { src: "/assets/cosmoslio/figures/bc3/fig-20.jpg", alt: "Prompt 3C phần 4", label: "3C (4)" },
            ],
          },
        ],
      },
      {
        id: "bc3-s3-4",
        navLabel: "3–4. So sánh & Phân tích",
        blocks: [
          { type: "heading", level: 2, text: "3. Thử nghiệm và so sánh kết quả" },
          {
            type: "paragraph",
            text: "Cả chín prompt được chạy trên ChatGPT-6 của OpenAI, mỗi prompt trong một cuộc trò chuyện mới. Kết quả được tự chấm theo bốn tiêu chí, mỗi tiêu chí 5 điểm: Độ chính xác/bám nguồn (CX), Cấu trúc (CT), Mức phù hợp với người học (PH), Tính sử dụng ngay (SD).",
          },
          {
            type: "table",
            caption: "Bảng 2. So sánh kết quả của các phiên bản prompt (thang 20 điểm)",
            headers: ["Tác vụ", "Phiên bản", "CX", "CT", "PH", "SD", "Tổng /20", "Nhận xét chính"],
            rows: [
              [
                "1. Tóm tắt",
                "A – Cơ bản",
                "3",
                "2",
                "2",
                "2",
                "9/20",
                "Tóm tắt chung chung, độ dài không kiểm soát, dễ thiếu phương pháp và hạn chế.",
              ],
              [
                "1. Tóm tắt",
                "B – Cải tiến",
                "4",
                "4",
                "4",
                "4",
                "16/20",
                "Đủ 5 mục, đúng độ dài; vẫn có thể diễn giải thêm ý ngoài bài.",
              ],
              [
                "1. Tóm tắt",
                "C – Nâng cao",
                "5",
                "5",
                "4",
                "5",
                "19/20",
                "Có bước trích xuất và tự kiểm tra nên bám nguồn hơn; nêu rõ mục “không đề cập”; có nhận xét phản biện.",
              ],
              [
                "2. Giải thích",
                "A – Cơ bản",
                "4",
                "2",
                "2",
                "2",
                "10/20",
                "Định nghĩa đúng nhưng ngắn, thiếu phân loại và bối cảnh Việt Nam.",
              ],
              [
                "2. Giải thích",
                "B – Cải tiến",
                "4",
                "4",
                "4",
                "4",
                "16/20",
                "Có cấu trúc, phù hợp người mới; ví dụ còn chung chung.",
              ],
              [
                "2. Giải thích",
                "C – Nâng cao",
                "5",
                "5",
                "5",
                "4",
                "19/20",
                "Phân biệt rõ các dạng, có đối chiếu pháp luật, giọng trung lập, có câu hỏi tự kiểm tra.",
              ],
              [
                "3. Câu hỏi",
                "A – Cơ bản",
                "3",
                "2",
                "2",
                "2",
                "9/20",
                "Câu hỏi thiên về ghi nhớ, một dạng, thường không có đáp án.",
              ],
              [
                "3. Câu hỏi",
                "B – Cải tiến",
                "4",
                "4",
                "3",
                "4",
                "15/20",
                "Đa dạng dạng câu, có đáp án; độ khó chưa phân hóa, phương án nhiễu còn yếu.",
              ],
              [
                "3. Câu hỏi",
                "C – Nâng cao",
                "4",
                "5",
                "5",
                "5",
                "19/20",
                "Có bảng ánh xạ mục tiêu – mức độ, phương án nhiễu bám nhầm lẫn thực tế, có câu tình huống.",
              ],
            ],
          },
          {
            type: "paragraph",
            text: "Nhìn chung, chất lượng đầu ra tăng theo từng cấp độ prompt. Bước nhảy lớn nhất thường nằm ở khoảng cách giữa phiên bản cơ bản và cải tiến (nhờ có đối tượng và định dạng), còn phiên bản nâng cao bổ sung chiều sâu và độ tin cậy.",
          },
          { type: "heading", level: 2, text: "4. Phân tích lý do một số prompt hiệu quả hơn" },
          {
            type: "list",
            items: [
              {
                lead: "Ngữ cảnh và đối tượng quyết định mức độ phù hợp",
                text: "Prompt cơ bản không nói người học là ai nên mô hình phải đoán và chọn mức chung chung. Khi nêu “sinh viên năm nhất ngành Luật” (Prompt 2B), mô hình điều chỉnh từ vựng, độ sâu và ví dụ phù hợp hơn.",
              },
              {
                lead: "Định dạng đầu ra giúp giảm sự ngẫu nhiên",
                text: "Quy định số mục, độ dài và thứ tự (Prompt 1B, 3B) biến yêu cầu mơ hồ thành đặc tả kiểm tra được, cho kết quả ổn định giữa các lần chạy.",
              },
              {
                lead: "Chain-of-thought cải thiện tính đầy đủ và chính xác",
                text: "Theo Wei et al. (2022), lập luận theo từng bước cải thiện tác vụ suy luận. Bước trích xuất trước khi tóm tắt (1C) hoặc liệt kê mục tiêu trước khi ra đề (3C) giúp bao phủ nội dung toàn diện.",
              },
              {
                lead: "Few-shot giúp “neo” phong cách và độ khó",
                text: "Brown et al. (2020) cho thấy mô hình học mẫu đầu ra từ ví dụ. Câu mẫu về “quyền lực nhà nước” trong 3C làm rõ độ dài phương án, kiểu giải thích và mức nhiễu mong muốn.",
              },
              {
                lead: "Role prompting định hướng văn phong nhưng không bảo đảm đúng sự thật",
                text: "Vai “giảng viên” hay “trợ lý nghiên cứu” tạo cấu trúc sư phạm tốt hơn, nhưng ràng buộc “chỉ dựa trên bài”, “ghi cần đối chiếu giáo trình” và tự kiểm tra mới là yếu tố tăng độ tin cậy.",
              },
              {
                lead: "Dài hơn không đồng nghĩa với tốt hơn",
                text: "Điều làm 1C vượt 1B là mỗi thành phần trong prompt đều có chức năng rõ ràng; ví dụ mẫu nên ngắn và ghi rõ “chỉ minh họa cấu trúc”.",
              },
            ],
          },
        ],
      },
      {
        id: "bc3-s5",
        navLabel: "5. Nguyên tắc & Tài liệu",
        blocks: [
          { type: "heading", level: 2, text: "5. Tổng hợp nguyên tắc và mẹo viết prompt hiệu quả" },
          {
            type: "table",
            caption: "Bảng 3. Nguyên tắc viết prompt rút ra từ thực nghiệm",
            headers: ["STT", "Nguyên tắc", "Minh họa từ bài thực hành", "Mẹo áp dụng"],
            rows: [
              [
                "1",
                "Nêu rõ mục tiêu và người dùng đầu ra",
                "“Sinh viên năm nhất ngành Luật” (2B)",
                "Luôn trả lời: ai đọc, dùng để làm gì.",
              ],
              [
                "2",
                "Chỉ định cấu trúc và độ dài",
                "5 mục, 200–250 từ (1B)",
                "Đánh số các mục, nêu số từ hoặc số câu cụ thể.",
              ],
              [
                "3",
                "Chia nhiệm vụ lớn thành các bước",
                "Trích xuất → tổng hợp → tự kiểm tra (1C)",
                "Dùng “Bước 1, Bước 2…”, yêu cầu hiển thị từng bước.",
              ],
              [
                "4",
                "Cho ví dụ mẫu ngắn",
                "Câu hỏi mẫu về quyền lực nhà nước (3C)",
                "1–2 ví dụ, ghi rõ chỉ để tham khảo định dạng.",
              ],
              [
                "5",
                "Gán vai phù hợp với nhiệm vụ",
                "Giảng viên, trợ lý nghiên cứu (1C, 2C, 3C)",
                "Chọn vai có chuyên môn liên quan, không thay cho kiểm chứng.",
              ],
              [
                "6",
                "Đặt ràng buộc để hạn chế suy diễn",
                "“Chỉ dùng thông tin có trong bài” (1C)",
                "Cho phép mô hình nói “không đề cập / không chắc”.",
              ],
              [
                "7",
                "Kiểm chứng và lặp lại",
                "Đối chiếu đáp án với giáo trình (3C)",
                "Coi kết quả là bản nháp, sửa prompt rồi chạy lại.",
              ],
            ],
          },
          {
            type: "flow",
            title: "Công thức cấu trúc prompt tái sử dụng",
            steps: [
              "Vai trò",
              "Bối cảnh / Đối tượng",
              "Nhiệm vụ theo bước",
              "Định dạng đầu ra",
              "Ràng buộc",
              "Ví dụ mẫu",
            ],
          },
          {
            type: "references",
            title: "Danh mục tài liệu tham khảo",
            items: [
              "International Labour Organization (2026) AI-driven intrusive surveillance and loss of autonomy at work linked to psychosocial risks for employees.",
              "Brown, T.B. et al. (2020) ‘Language models are few-shot learners’, Advances in Neural Information Processing Systems, 33, pp. 1877–1901.",
              "Quốc hội (2013) Hiến pháp nước Cộng hòa xã hội chủ nghĩa Việt Nam năm 2013. Hà Nội.",
              "Quốc hội (2014) Luật Hôn nhân và gia đình số 52/2014/QH13. Hà Nội.",
              "Đào Trí Úc và Hoàng Thị Kim Quế (đồng chủ biên) (2017) Giáo trình Đại cương về Nhà nước và Pháp luật. Nhà xuất bản Đại học Quốc gia Hà Nội.",
              "Wei, J. et al. (2022) ‘Chain-of-thought prompting elicits reasoning in large language models’, Advances in Neural Information Processing Systems, 35, pp. 24824–24837.",
              "White, J. et al. (2023) ‘A prompt pattern catalog to enhance prompt engineering with ChatGPT’, arXiv preprint, arXiv:2302.11382.",
            ],
          },
        ],
      },
    ],
  },

  4: {
    lessonId: 4,
    subtitle: "Dự án: Video tham dự vòng sơ loại cuộc thi “Tìm kiếm tài năng sư phạm”",
    sections: [
      {
        id: "bc4-s1-2",
        navLabel: "1–2. Tổng quan & Công cụ",
        blocks: [
          { type: "heading", level: 2, text: "1. Tổng quan dự án và vai trò cá nhân" },
          {
            type: "paragraph",
            text: "Trong khuôn khổ cuộc thi “Tìm kiếm tài năng sư phạm”, nhóm chúng tôi thực hiện một video tham dự vòng sơ loại với thời lượng từ 3 đến 6 phút xoay quanh chủ đề “Người giáo viên truyền cảm hứng trong thời đại mới”. Trong 1 tuần cuối thực hiện dự án, nhóm chủ yếu làm việc online và ứng dụng các công cụ hỗ trợ để đảm bảo tiến độ và tối ưu hóa hiệu quả công việc.",
          },
          {
            type: "paragraph",
            text: "Trong dự án, tôi phụ trách chuỗi công việc bao gồm: (1) viết kịch bản trên Google Docs; (2) quay các cảnh được phân công và thu âm lời thoại, lưu trữ toàn bộ trên Google Drive; (3) dựng và hoàn thiện video bằng CapCut.",
          },
          {
            type: "flow",
            title: "Sơ đồ chuỗi công việc cá nhân",
            steps: [
              "Theo dõi tiến độ (Trello)",
              "Viết kịch bản (Google Docs)",
              "Video, thu âm (Google Drive)",
              "Dựng phim (CapCut)",
              "Lưu trữ & nộp bài (Google Drive)",
            ],
          },
          { type: "heading", level: 2, text: "2. Thiết lập và sử dụng công cụ" },
          { type: "heading", level: 3, text: "2.1. Các công cụ được sử dụng" },
          {
            type: "table",
            caption: "Bảng phân định vai trò các nền tảng cộng tác",
            headers: ["Nhóm công cụ", "Công cụ", "Mục đích", "Vai trò của tôi"],
            rows: [
              [
                "Quản lý dự án",
                "Trello",
                "Phân chia công việc, đặt deadlines, theo dõi tiến độ chung",
                "Tạo và quản lý 7 thẻ nhiệm vụ cá nhân (T1–T7), cập nhật tiến độ hằng ngày.",
              ],
              [
                "Soạn thảo cộng tác",
                "Google Docs",
                "Viết kịch bản, cả nhóm cùng xem và góp ý",
                "Người viết chính, tiếp nhận và xử lý bình luận, chốt kịch bản.",
              ],
              [
                "Lưu trữ, chia sẻ tệp",
                "Google Drive",
                "Lưu video thô, âm thanh, project, bản hoàn chỉnh",
                "Thiết kế cây thư mục và quy tắc đặt tên cho phần phụ trách; phân quyền truy cập.",
              ],
              [
                "Giao tiếp nhóm",
                "Zalo",
                "Thảo luận, nhắc deadlines",
                "Báo cáo tiến độ, hỏi đáp, hỗ trợ thành viên khác.",
              ],
              [
                "Công cụ chuyên môn",
                "CapCut",
                "Dựng video",
                "Hỗ trợ ghép cảnh, làm phụ đề, xuất bản hoàn chỉnh rồi upload lên Drive.",
              ],
            ],
          },
          { type: "heading", level: 3, text: "2.2. Thiết lập tài khoản và tối ưu không gian làm việc" },
          {
            type: "list",
            items: [
              {
                lead: "Tài khoản cá nhân đầy đủ thông tin",
                text: "Dùng một tài khoản Google duy nhất để đăng nhập Trello, Google Docs và Google Drive, cập nhật tên thật để thực hiện mọi đóng góp (bình luận, chỉnh sửa, thêm thẻ mới).",
              },
              {
                lead: "Tối ưu bảng Trello",
                text: "Bảng gồm 7 cột, mỗi cột tương ứng với nhiệm vụ trong ngày; mỗi thẻ gắn nhãn màu khác nhau để phân biệt.",
              },
              {
                lead: "Kết nối giữa các công cụ",
                text: "Bật chế độ “Power-Ups” trên Trello, tích hợp tự động với Google Drive; đồng thời các link Trello, Google Docs và Google Drive đều được gửi lên nhóm chat Zalo và ghim lại để cả nhóm truy cập nhanh.",
              },
            ],
          },
          {
            type: "figureGroup",
            caption: "Hình 1–2. Minh chứng tích hợp tự động Trello Power-Ups và ghim liên kết trên Zalo.",
            items: [
              {
                src: "/assets/cosmoslio/figures/bc4/fig-1.jpg",
                alt: "Tích hợp Google Drive Power-Up trên Trello",
                label: "Trello Power-Ups",
              },
              {
                src: "/assets/cosmoslio/figures/bc4/fig-2.jpg",
                alt: "Ghim link và bình chọn lịch quay trên nhóm Zalo",
                label: "Ghim liên kết trên Zalo",
              },
            ],
          },
        ],
      },
      {
        id: "bc4-s3",
        navLabel: "3. Nhật ký & Minh chứng",
        blocks: [
          { type: "heading", level: 2, text: "3. Nhật ký thực hiện nhiệm vụ cá nhân trong 1 tuần" },
          { type: "heading", level: 3, text: "3.1. Tổng quan công việc" },
          {
            type: "table",
            caption: "Bảng 1. Tổng hợp nhiệm vụ cá nhân từ 22/10 đến 28/10",
            headers: ["Ngày", "Nhiệm vụ (thẻ Trello)", "Công cụ", "Kết quả"],
            rows: [
              [
                "22/10",
                "Thảo luận ý tưởng → Dàn ý kịch bản → Thiết lập bảng Trello → Tạo thư mục Drive chung (cả nhóm)",
                "Trello, Docs, Drive, Zalo",
                "Hình thành mối liên hệ giữa các thành viên, thiết lập không gian làm việc chung",
              ],
              ["23/10", "Viết kịch bản chi tiết", "Google Docs", "Hoàn thành kịch bản đề xuất"],
              ["24/10", "Tiếp nhận góp ý, chỉnh sửa kịch bản", "Docs, Trello, Zalo", "Chốt kịch bản"],
              ["25/10", "Quay các cảnh được phân công tại ULIS", "Drive", "Video thô tải lên thư mục “TNSP”"],
              [
                "26/10",
                "Thu âm lời thoại",
                "Drive",
                "File thu âm các phân đoạn tải lên thư mục “01_Lồng tiếng”",
              ],
              ["27/10", "Dựng video trên CapCut", "CapCut, Drive", "Bản demo video lưu tại “02_Video demo”"],
              [
                "28/10",
                "Chỉnh sửa video, thêm phụ đề, xuất và lưu trữ trên Drive, nộp bài",
                "CapCut, Drive",
                "Bản FINAL video lưu tại “03_Final version”",
              ],
            ],
          },
          { type: "heading", level: 3, text: "3.2. Tự quản lý nhiệm vụ trên Trello" },
          {
            type: "paragraph",
            text: "Nhóm trưởng tạo 7 thẻ trên Trello để các thành viên theo dõi tiến độ, đánh dấu khi nhiệm vụ cá nhân hoàn thành. 100% thẻ đều có mô tả, deadline, checklist đầu việc nhỏ và link tệp liên quan đính kèm ngay trong thẻ.",
          },
          {
            type: "figureGroup",
            caption: "Hình 3–4. Minh chứng sử dụng công cụ quản lý nhiệm vụ trên Trello.",
            items: [
              {
                src: "/assets/cosmoslio/figures/bc4/fig-3.jpg",
                alt: "Bảng nhiệm vụ 7 ngày trên Trello",
                label: "Bảng Trello theo ngày",
              },
              {
                src: "/assets/cosmoslio/figures/bc4/fig-4.jpg",
                alt: "Chi tiết thẻ và checklist trên Trello",
                label: "Checklist và tệp đính kèm",
              },
            ],
          },
          { type: "heading", level: 3, text: "3.3. Soạn và chỉnh sửa kịch bản trên Google Docs" },
          {
            type: "paragraph",
            text: "Kịch bản được trình bày dạng văn xuôi, ghi rõ các phân cảnh và hiệu ứng liên quan để việc biên tập, hậu kỳ diễn ra thuận lợi. Mở quyền bình luận để các thành viên vào đề xuất thay đổi cho từng phân đoạn.",
          },
          {
            type: "figure",
            src: "/assets/cosmoslio/figures/bc4/fig-5.jpg",
            alt: "Soạn kịch bản và trao đổi bình luận trên Google Docs",
            caption: "Hình 5. Minh chứng quá trình viết kịch bản và trao đổi trên Google Docs.",
            size: "md",
          },
          { type: "heading", level: 3, text: "3.4. Tổ chức và lưu trữ tệp trên Google Drive" },
          {
            type: "paragraph",
            text: "Cả nhóm thống nhất thiết lập thư mục nhiều cấp, cho phép các thành viên tải tệp lên và quy ước cách đặt tên để các file video, âm thanh không bị lẫn.",
          },
          {
            type: "tree",
            title: "Cây thư mục dự án trên Google Drive",
            lines: [
              "TNSP (viết tắt của “Tài năng sư phạm”)",
              "├── 01_Lồng tiếng",
              "├── 02_Video demo",
              "├── 03_Final",
              "└── Các shoot quay được up trong không gian chung",
            ],
          },
          {
            type: "figure",
            src: "/assets/cosmoslio/figures/bc4/fig-6.jpg",
            alt: "Thư mục lưu trữ tệp và đặt tên trên Google Drive",
            caption: "Hình 6. Lưu trữ tệp và đặt tên tệp trên Google Drive.",
            size: "md",
          },
          { type: "heading", level: 3, text: "3.5. Tương tác, thảo luận trên công cụ giao tiếp" },
          {
            type: "paragraph",
            text: "Trên nhóm chat Zalo, tôi chủ động đăng tin báo tiến độ công việc, gửi link sản phẩm cá nhân để mọi người xem và góp ý. Trong vòng 1 tuần, tôi duy trì tương tác ≥ 10 lượt để báo cáo tiến độ, đồng thời góp ý, nhắc nhở công việc và hỗ trợ biên tập video cùng cả nhóm.",
          },
          {
            type: "figureGroup",
            caption: "Hình 7–8. Minh chứng đóng góp tích cực và trao đổi tiến độ trên Zalo.",
            items: [
              {
                src: "/assets/cosmoslio/figures/bc4/fig-7.jpg",
                alt: "Nhóm chat Zalo team TNSP 8",
                label: "Thảo luận nhóm trên Zalo",
              },
              {
                src: "/assets/cosmoslio/figures/bc4/fig-8.jpg",
                alt: "Gửi link CapCut và góp ý dựng video",
                label: "Chia sẻ bản dựng & góp ý",
              },
            ],
          },
        ],
      },
      {
        id: "bc4-s4-6",
        navLabel: "4–6. Đánh giá & Kết luận",
        blocks: [
          { type: "heading", level: 2, text: "4. Phân tích hiệu quả của công cụ với công việc cá nhân" },
          {
            type: "table",
            caption: "Bảng 2. Đánh giá ưu điểm và hạn chế của từng công cụ",
            headers: ["Công cụ", "Ưu điểm", "Hạn chế"],
            rows: [
              [
                "Trello",
                "Trực quan, nhìn thấy ngay các đầu việc cần làm; nhãn màu và checklist giúp theo dõi tiến độ rõ ràng.",
                "Công cụ không quá phổ biến, bản thân ban đầu chưa quen cách sử dụng.",
              ],
              [
                "Google Docs",
                "Phổ biến, dễ sử dụng, cho phép các thành viên cùng nhận xét và chỉnh sửa online.",
                "Chế độ hiển thị và thao tác trên điện thoại chưa tối ưu, thích hợp dùng trên máy tính.",
              ],
              [
                "Google Drive",
                "Rất thích hợp lưu trữ và chia sẻ vì truy cập mọi thiết bị, xem nội dung không cần tải file nặng.",
                "Dung lượng miễn phí có hạn trong khi video rất nặng, tốc độ tải phụ thuộc mạng; dễ lộn xộn nếu không tuân thủ quy tắc.",
              ],
              [
                "Nhóm chat Zalo",
                "Phổ biến, có tính năng tạo nhắc hẹn, tạo bình chọn rất tiện lợi.",
                "Thông tin trôi nhanh, khó tìm lại; dễ lẫn quyết định quan trọng với trò chuyện thông thường.",
              ],
            ],
          },
          {
            type: "paragraph",
            text: "Nhận xét chung: Việc dùng đồng bộ các công cụ giúp tôi biết rõ phải làm gì và làm đến đâu, giảm thời gian hỏi lại thông tin, đồng thời minh bạch phần đóng góp của từng người. Hiệu quả cao nhất đạt được khi các công cụ có sự kết nối với nhau (thẻ Trello ↔ link Docs/Drive ↔ thông báo trong nhóm chat).",
          },
          { type: "heading", level: 2, text: "5. Thách thức khi làm việc nhóm và cách giải quyết" },
          {
            type: "list",
            items: [
              {
                lead: "Thách thức 1: Khó khăn trong theo dõi thời hạn và nhắc nhở nhiệm vụ",
                text: "Phụ thuộc hoàn toàn vào Trello khiến một số thành viên dễ bỏ lỡ thông báo. Giải pháp: kết hợp Trello với tính năng nhắc hẹn trên Zalo cho các mốc quan trọng và chủ động nhắc trước 24 giờ.",
              },
              {
                lead: "Thách thức 2: Khó khăn trong quản lý dữ liệu đa phương tiện",
                text: "Số lượng tệp quay và thu âm lớn khiến việc tìm kiếm khi hậu kỳ mất thời gian. Giải pháp: cả nhóm cùng rà soát cảnh quay, đánh dấu cảnh đạt và xóa cảnh hỏng để truy xuất nhanh.",
              },
              {
                lead: "Thách thức 3: Giới hạn dung lượng của công cụ lưu trữ",
                text: "Video và âm thanh nặng làm đầy nhanh bộ nhớ Google Drive. Giải pháp: nén tệp phù hợp, loại bỏ bản quay thừa, phân loại ưu tiên và chỉ lưu bản cuối cùng trên thư mục dùng chung kèm sao lưu.",
              },
            ],
          },
          { type: "heading", level: 2, text: "6. Kết luận và bài học kinh nghiệm" },
          {
            type: "callout",
            title: "Ba bài học cốt lõi từ dự án cộng tác trực tuyến",
            tone: "violet",
            paragraphs: [
              "Thứ nhất, cần thiết lập quy tắc và quy trình làm việc thống nhất ngay từ đầu (đặt tên tệp, phân quyền chỉnh sửa, thời hạn phản hồi) để hạn chế sai sót.",
              "Thứ hai, xây dựng hệ thống quản lý thông tin khoa học và phân định rõ chức năng của từng nền tảng: Trello quản lý tiến độ, Google Docs biên tập nội dung, Google Drive lưu trữ dữ liệu và Zalo trao đổi, nhắc nhở.",
              "Thứ ba, tinh thần chủ động và trách nhiệm cá nhân quyết định hiệu quả làm việc nhóm: chủ động cập nhật tiến độ, thông báo kịp thời vướng mắc và sẵn sàng hỗ trợ đồng đội.",
            ],
          },
        ],
      },
    ],
  },

  5: {
    lessonId: 5,
    subtitle: "Dự án: Thiết kế infographic “Tổng quan về English Medium Instruction (EMI)”",
    sections: [
      {
        id: "bc5-s1",
        navLabel: "I. Giới thiệu dự án",
        blocks: [
          { type: "heading", level: 2, text: "I. Giới thiệu dự án" },
          {
            type: "paragraph",
            text: "English Medium Instruction (EMI) là mô hình giảng dạy các môn học (Toán, Khoa học, Vật lý,...) bằng tiếng Anh trong môi trường mà tiếng Anh không phải ngôn ngữ mẹ đẻ. Từ năm 2025, EMI ngày càng nhận được sự quan tâm tại Việt Nam trong bối cảnh Nghị quyết 71-NQ/TW và Quyết định 2371/QĐ-TTg đặt mục tiêu từng bước đưa tiếng Anh trở thành ngôn ngữ thứ hai trong trường học.",
          },
          {
            type: "paragraph",
            text: "Xuất phát từ thực tiễn đó, tôi thực hiện dự án thiết kế infographic “Tổng quan về English Medium Instruction (EMI)”. Sản phẩm hệ thống hóa 5 nội dung cốt lõi theo bố cục tuyến tính từ trên xuống: khái niệm, ứng dụng thực tiễn, ưu điểm, thách thức tại Việt Nam và triển vọng phát triển.",
          },
          {
            type: "figure",
            src: "/assets/cosmoslio/figures/bc5/fig-1.jpg",
            alt: "Infographic Tổng quan về English Medium Instruction (EMI)",
            caption: "Hình 1. Sản phẩm infographic hoàn chỉnh “Tổng quan về English Medium Instruction (EMI)”.",
            size: "tall",
          },
        ],
      },
      {
        id: "bc5-s2",
        navLabel: "II. Chuỗi công cụ AI",
        blocks: [
          { type: "heading", level: 2, text: "II. Các công cụ AI tạo sinh được sử dụng" },
          {
            type: "flow",
            title: "Quy trình phối hợp nối tiếp 3 công cụ AI",
            steps: [
              "Google Gemini (Xây dựng & tinh gọn văn bản)",
              "DALL·E (Tạo hình minh họa ẩn dụ)",
              "Canva AI / Magic Design (Gợi ý bố cục & hoàn thiện)",
            ],
          },
          { type: "heading", level: 3, text: "1. Công cụ AI tạo văn bản: Google Gemini" },
          {
            type: "paragraph",
            text: "Gemini được dùng để xác định nhóm nội dung chính, cô đọng văn bản ngắn gọn phù hợp không gian infographic và đóng vai trò phản biện các điểm dễ thiếu cập nhật.",
          },
          {
            type: "prompt",
            label: "Prompt 1 (Google Gemini)",
            text: "“Hãy gợi ý các nhóm nội dung chính cần có trong một infographic giới thiệu tổng quan về English Medium Instruction (EMI) cho học sinh THPT và sinh viên năm đầu ở Việt Nam, gồm: khái niệm, ứng dụng trong giáo dục, ưu điểm, thách thức trong bối cảnh Việt Nam, triển vọng.”",
          },
          {
            type: "figureGroup",
            caption: "Hình 2–4. Minh chứng Prompt 1 với Google Gemini.",
            items: [
              { src: "/assets/cosmoslio/figures/bc5/fig-2.jpg", alt: "Minh chứng Gemini 1", label: "Hình 2" },
              { src: "/assets/cosmoslio/figures/bc5/fig-3.jpg", alt: "Minh chứng Gemini 2", label: "Hình 3" },
              { src: "/assets/cosmoslio/figures/bc5/fig-4.jpg", alt: "Minh chứng Gemini 3", label: "Hình 4" },
            ],
          },
          {
            type: "prompt",
            label: "Prompt 2 (Google Gemini)",
            text: "“Viết nội dung cho từng nhóm trên, mỗi nhóm tối đa 40 từ, dùng câu ngắn, dễ hiểu. Với thông tin về chính sách hoặc số liệu, ghi rõ nguồn; nếu không chắc chắn hãy đánh dấu ‘cần kiểm chứng’.”",
          },
          {
            type: "figure",
            src: "/assets/cosmoslio/figures/bc5/fig-5.jpg",
            alt: "Minh chứng Prompt 2 với Google Gemini",
            caption: "Hình 5. Minh chứng Prompt 2 với Google Gemini.",
            size: "sm",
          },
          {
            type: "list",
            items: [
              {
                lead: "1. Khái niệm",
                text: "EMI là việc dạy các môn chuyên ngành (Toán, Kinh tế, CNTT...) bằng tiếng Anh tại quốc gia không nói tiếng Anh bản xứ. Tiếng Anh là công cụ tiếp thu kiến thức, khác với tiết học tiếng Anh thông thường.",
              },
              {
                lead: "2. Ứng dụng trong giáo dục",
                text: "Tại Việt Nam, EMI phổ biến ở các chương trình Tiên tiến, Chất lượng cao bậc Đại học và hệ song bằng, tích hợp ở bậc THPT.",
              },
              {
                lead: "3. Ưu điểm",
                text: "Phát triển năng lực kép: vững chuyên môn chuẩn quốc tế và thành thạo tiếng Anh học thuật, mở rộng cơ hội học bổng và việc làm toàn cầu.",
              },
              {
                lead: "4. Thách thức tại Việt Nam",
                text: "“Cú sốc ngôn ngữ” do thiếu từ vựng chuyên ngành, chênh lệch trình độ đầu vào của sinh viên và thiếu giảng viên đạt chuẩn EMI.",
              },
              {
                lead: "5. Triển vọng",
                text: "Xu thế tất yếu theo Đề án Ngoại ngữ Quốc gia (Quyết định 2080/QĐ-TTg) và định hướng đưa tiếng Anh thành ngôn ngữ thứ hai trong trường học (Kết luận 91-KL/TW, 2024).",
              },
            ],
          },
          { type: "heading", level: 3, text: "2. Công cụ AI tạo hình ảnh: DALL·E" },
          {
            type: "paragraph",
            text: "DALL·E tạo hai hình minh họa theo phong cách đồ họa phẳng (flat vector), bảng màu xanh navy – xanh ngọc – cam, không chứa chữ để tránh lỗi văn bản do AI sinh ra.",
          },
          {
            type: "prompt",
            label: "Prompt 1 (Hình chủ đạo)",
            text: "“Create a modern educational illustration of students in Vietnam attending a lesson taught in English: a lecturer, a digital screen with science and math symbols, books, laptops and speech bubbles with abstract symbols. Flat vector style, navy blue, teal and orange palette, no text, no logos.”",
          },
          {
            type: "prompt",
            label: "Prompt 2 (Hình ẩn dụ thách thức)",
            text: "“Create a conceptual flat vector illustration of a stone bridge with missing steps over a river, a student with a backpack on one side and a glowing book and globe on the other, representing the language gap when learning through English. Same palette, no text.”",
          },
          {
            type: "figureGroup",
            caption: "Hình 6–7. Minh chứng Prompt 1 và Prompt 2 với DALL·E.",
            items: [
              { src: "/assets/cosmoslio/figures/bc5/fig-6.jpg", alt: "Minh chứng Prompt 1 với DALL-E", label: "Hình 6 · Lớp học EMI" },
              { src: "/assets/cosmoslio/figures/bc5/fig-7.jpg", alt: "Minh chứng Prompt 2 với DALL-E", label: "Hình 7 · Cây cầu ẩn dụ" },
            ],
          },
          { type: "heading", level: 3, text: "3. Công cụ AI hỗ trợ thiết kế: Canva AI (Magic Design)" },
          {
            type: "prompt",
            label: "Prompt Canva AI",
            text: "“Create a modern vertical infographic about English Medium Instruction (EMI) in education with 5 sections: concept, applications, benefits, challenges in Vietnam, outlook. Navy blue and orange color palette, clean icons, suitable for students.”",
          },
          {
            type: "figure",
            src: "/assets/cosmoslio/figures/bc5/fig-8.jpg",
            alt: "Minh chứng prompt và chỉnh sửa trực tiếp trên Canva AI",
            caption: "Hình 8. Minh chứng prompt và chỉnh sửa trực tiếp với Canva AI.",
            size: "md",
          },
        ],
      },
      {
        id: "bc5-s3-4",
        navLabel: "III–IV. Biên tập & So sánh",
        blocks: [
          { type: "heading", level: 2, text: "III. Quá trình chỉnh sửa và tích hợp đầu ra của AI" },
          {
            type: "list",
            items: [
              {
                lead: "Nội dung",
                text: "Lựa chọn chủ đề, đưa ra định hướng chính và đối chiếu dữ liệu chính sách với nguồn chính thống.",
              },
              {
                lead: "Hình ảnh",
                text: "Yêu cầu bảng màu thống nhất, chọn lọc, cắt ghép và điều chỉnh vị trí/kích thước trên bố cục cuối.",
              },
              {
                lead: "Thiết kế",
                text: "Tinh chỉnh thủ công bố cục, cỡ chữ và khắc phục lỗi chính tả, lệch khung hoặc mờ nét của mẫu gợi ý.",
              },
            ],
          },
          {
            type: "callout",
            title: "Tỷ lệ đóng góp ước tính",
            tone: "emerald",
            paragraphs: [
              "AI – 40%: gợi ý nội dung, rút gọn bản nháp, tạo hình ảnh sơ bộ và đề xuất bố cục.",
              "Bản thân tôi – 60%: chọn lọc, kiểm chứng, biên soạn lại, bổ sung thông tin chính sách, xử lý hình ảnh và trực tiếp hoàn thiện thiết kế (luôn duy trì mức đóng góp cá nhân ≥ 50%).",
            ],
          },
          { type: "heading", level: 2, text: "IV. So sánh kết quả từ các công cụ AI khác nhau" },
          {
            type: "table",
            caption: "Bảng so sánh điểm mạnh và hạn chế của 3 công cụ AI",
            headers: ["Công cụ AI", "Điểm mạnh", "Hạn chế"],
            rows: [
              [
                "Google Gemini",
                "Đề xuất nhanh năm nhóm nội dung; rút gọn thành câu ngắn theo giới hạn từ.",
                "Phần bối cảnh Việt Nam còn chung chung; có thể thiếu hoặc chưa cập nhật văn bản chính sách; cần đối chiếu nguồn.",
              ],
              [
                "DALL·E",
                "Tạo hình minh họa sinh động từ mô tả, thể hiện tốt ý tưởng trừu tượng.",
                "Khó giữ phong cách đồng nhất giữa các hình; chi tiết nhỏ và phức tạp dễ bị lỗi.",
              ],
              [
                "Canva AI (Magic Design)",
                "Gợi ý nhiều bố cục, tốc độ dựng nhanh, có thể chỉnh sửa trực tiếp.",
                "Sản phẩm đề xuất chưa khớp hoàn toàn nội dung; chữ và hình ảnh vẫn cần chỉnh sửa thủ công.",
              ],
            ],
          },
        ],
      },
      {
        id: "bc5-s5-6",
        navLabel: "V–VI. Vai trò AI & Đạo đức",
        blocks: [
          { type: "heading", level: 2, text: "V. Vai trò của AI trong quá trình sáng tạo" },
          { type: "heading", level: 3, text: "1. Những thế mạnh & 2. Những hạn chế của AI" },
          {
            type: "list",
            items: [
              {
                lead: "Thế mạnh",
                text: "Hỗ trợ tìm ý nhanh, tinh gọn văn bản cho không gian infographic, trực quan hóa khái niệm trừu tượng và gợi ý nhiều phương án bố cục.",
              },
              {
                lead: "Hạn chế",
                text: "Độ tin cậy chưa tuyệt đối với số hiệu văn bản/chính sách mới; thiếu tính cụ thể trong bối cảnh Việt Nam; khó duy trì tính nhất quán hình ảnh.",
              },
            ],
          },
          { type: "heading", level: 3, text: "3. Đột phá quy trình sáng tạo" },
          {
            type: "paragraph",
            text: "Thay vì làm tuyến tính thủ công (ước tính ~16 giờ), quy trình ứng dụng AI chuyển thành vòng lặp đặt yêu cầu – đánh giá – điều chỉnh prompt – biên tập, rút ngắn thời gian thực hiện xuống còn 1 giờ mà vẫn kiểm soát chặt chẽ chất lượng.",
          },
          { type: "heading", level: 3, text: "4. Các vấn đề đạo đức cần cân nhắc" },
          {
            type: "list",
            items: [
              {
                lead: "Trách nhiệm và tính chủ động",
                text: "Chủ động định hướng, chọn lọc và quyết định cuối cùng thay vì sao chép nguyên vẹn.",
              },
              {
                lead: "Bản quyền hình ảnh",
                text: "Tuân thủ điều khoản cấp phép của Canva và ghi chú rõ nguồn gốc hình ảnh do AI tạo.",
              },
              {
                lead: "Quyền riêng tư",
                text: "Tuyệt đối không đưa hình ảnh hoặc thông tin cá nhân của giáo viên, học sinh lên công cụ AI khi chưa được phép.",
              },
              {
                lead: "Sự minh bạch",
                text: "Công khai các công cụ sử dụng ở từng khâu và phân biệt rõ phần hỗ trợ của AI với phần biên tập cá nhân.",
              },
            ],
          },
          {
            type: "callout",
            title: "VI. Kết luận",
            tone: "violet",
            paragraphs: [
              "Chất lượng sản phẩm nội dung số không phụ thuộc hoàn toàn vào khả năng tạo nội dung của AI, mà nằm ở quá trình chọn lọc, kiểm chứng và ra quyết định của người thực hiện. Tư duy phản biện, khả năng đánh giá thông tin và sự chủ động là yếu tố then chốt để ứng dụng AI có trách nhiệm.",
            ],
          },
        ],
      },
    ],
  },

  6: {
    lessonId: 6,
    subtitle: "Phân tích chính sách ULIS – HMU, thực hành viết luận kiểm soát AI và 7 nguyên tắc liêm chính học thuật",
    sections: [
      {
        id: "bc6-s1",
        navLabel: "1. Chính sách ULIS & HMU",
        blocks: [
          {
            type: "callout",
            title: "Tóm tắt báo cáo",
            tone: "cyan",
            paragraphs: [
              "Báo cáo phân tích và đối sánh chính sách sử dụng trí tuệ nhân tạo (AI) cùng các quy định liêm chính học thuật giữa Trường Đại học Ngoại ngữ, ĐHQGHN (ULIS) và Trường Đại học Y Hà Nội (HMU), dựa trên khung pháp lý quốc gia của Thông tư số 49/2026/TT-BGDĐT; minh họa quy trình viết bài luận ngắn với kiểm soát AI, phân tích 3 vấn đề đạo đức cốt lõi và đề xuất bộ 7 nguyên tắc cá nhân cùng Infographic hướng dẫn.",
            ],
          },
          { type: "heading", level: 2, text: "1. Nghiên cứu chính sách của ĐHQGHN & Đối sánh ULIS – HMU" },
          {
            type: "paragraph",
            lead: "1.1. Bối cảnh:",
            text: "Theo khảo sát AI Ready ASEAN do Quỹ ASEAN và Google.org thực hiện năm 2026 (dẫn lại trên Tạp chí Giáo dục, 2026), có tới 89,3% sinh viên Việt Nam từng sử dụng AI tạo sinh trong học tập, nhưng chỉ khoảng 25% được đào tạo chính thức. Bộ GD&ĐT đã ban hành Thông tư số 49/2026/TT-BGDĐT (hiệu lực từ 15/8/2026), khẳng định AI là công cụ hỗ trợ và không thể thay thế trách nhiệm học thuật của người học.",
          },
          {
            type: "paragraph",
            lead: "1.2. Chính sách tại Trường Đại học Ngoại ngữ (ULIS):",
            text: "ULIS ban hành Quy định kiểm soát và xử lý đạo văn đối với sinh viên đại học chính quy làm khóa luận tốt nghiệp (Quyết định ngày 15/7/2025), kết hợp học phần bắt buộc VNU1001 (“Nhập môn công nghệ số và ứng dụng trí tuệ nhân tạo”, 3 tín chỉ) và hướng dẫn từ Trung tâm Thư viện và Tri thức số (VNU-LIC, 2026).",
          },
          {
            type: "list",
            items: [
              {
                lead: "Minh bạch và khai báo",
                text: "Bắt buộc kê khai công cụ, mục đích, phạm vi rà soát tại Phụ lục khai báo kèm khóa luận (Điều 3.3).",
              },
              {
                lead: "Giới hạn phạm vi tạo nội dung",
                text: "AI chỉ hỗ trợ phần tổng hợp như tóm tắt tài liệu hoặc dựng khung lý thuyết ban đầu (Điều 3.3.f).",
              },
              {
                lead: "Trách nhiệm học thuật & chuẩn APA7",
                text: "Đưa tài liệu tham khảo giả do AI tạo vào bài bị xử lý như lỗi đạo văn (Điều 2.3.c); bắt buộc trích dẫn chuẩn APA 7th edition.",
              },
              {
                lead: "Kiểm soát & xử lý",
                text: "Sử dụng Turnitin (tích hợp phát hiện AI) với ngưỡng trùng lặp tối đa 25% (Điều 4).",
              },
            ],
          },
          {
            type: "table",
            caption: "Bảng 1. So sánh chính sách sử dụng AI của ULIS (ĐHQGHN) và HMU",
            headers: ["Tiêu chí", "Trường Đại học Ngoại ngữ (ULIS)", "Trường Đại học Y Hà Nội (HMU)"],
            rows: [
              [
                "Hình thức chính sách",
                "Quy định kiểm soát đạo văn áp dụng cho khóa luận tốt nghiệp; kết hợp học phần VNU1001 và hướng dẫn VNU-LIC.",
                "Văn bản quy phạm riêng (12 điều, 5 chương) về AI tạo sinh trong học tập và NCKH.",
              ],
              [
                "Đối tượng & Phạm vi",
                "Sinh viên đại học chính quy thực hiện khóa luận tốt nghiệp.",
                "Toàn bộ người học (đại học, sau đại học, đào tạo liên tục) cho mọi bài tập, nghiên cứu, khóa luận.",
              ],
              [
                "Mức độ cho phép",
                "Khóa luận: AI chỉ hỗ trợ phần tóm tắt và khung lý thuyết.",
                "Phân 3 mức do giảng viên quyết định; tỷ lệ AI tạo sinh không vượt quá 30% (Điều 6.1).",
              ],
              [
                "Khai báo & Lưu trữ lịch sử",
                "Khai báo công cụ, mục đích, phạm vi rà soát theo Phụ lục 2.",
                "Khai báo công cụ, phiên bản, tỷ lệ AI và lưu trữ toàn bộ lịch sử hội thoại, câu lệnh prompt để giải trình (Điều 4.3, 5.2, 5.5).",
              ],
              [
                "Quy định trích dẫn",
                "Trích dẫn theo chuẩn APA7; tài liệu giả do AI tạo bị coi là đạo văn.",
                "Cấm trích dẫn đầu ra AI như tài liệu khoa học; mọi thông tin phải kiểm chứng từ nguồn uy tín (Điều 4.4, 5.6).",
              ],
              [
                "Công cụ phát hiện",
                "Phần mềm Turnitin (có quét AI), ngưỡng trùng lặp tối đa 25%.",
                "Công cụ xác định tỷ lệ AI chuyên dụng tại Thư viện và Trung tâm Khảo thí (Điều 8, 11).",
              ],
              [
                "Xử lý vi phạm",
                "Khiển trách, cảnh cáo hoặc trừ điểm (25%, 50%, 0 điểm).",
                "Do Hội đồng quyết định: từ hủy kết quả, làm lại bài đến buộc thôi học và thu hồi bằng cấp (Điều 6.2, 7).",
              ],
            ],
          },
        ],
      },
      {
        id: "bc6-s2",
        navLabel: "2. Thực hành viết luận",
        blocks: [
          { type: "heading", level: 2, text: "2. Thực hành viết bài luận ngắn với kiểm soát AI" },
          {
            type: "paragraph",
            text: "Đề tài: “Sử dụng AI trong học tập đại học: công cụ hỗ trợ hay lối tắt?” (dung lượng mục tiêu ~230 từ). Công cụ hỗ trợ: Claude Sonnet 5.5 (Anthropic, truy cập 02/12/2026).",
          },
          {
            type: "table",
            caption: "Bảng 2. Nhật ký prompt, phản hồi của AI và cách xử lý",
            headers: ["Lượt Prompt", "Đánh giá, chỉnh sửa và tích hợp"],
            rows: [
              [
                "1. “Đề xuất dàn ý ba phần cho Bài luận khoảng 250 từ với đề tài: Sử dụng AI trong học tập đại học, công cụ hỗ trợ hay lối tắt?”",
                "Dàn ý logic nhưng lập luận còn chưa đặc sắc. Giữ khung 3 phần, bổ sung góc nhìn cá nhân.",
              ],
              [
                "2. “Dựa trên dàn ý và các ý đã nêu, soạn bản nháp khoảng 250 từ, văn phong học thuật. Đảm bảo số liệu và thông tin chính xác.”",
                "Kiểm chứng số liệu ở bài đăng trên Tạp chí Giáo dục (2026). Sửa lại phần kết bài, viết lại các câu thân bài để thể hiện rõ văn phong cá nhân.",
              ],
              [
                "3. “Nêu hai nhận xét phản biện nổi bật nhất về bài luận.”",
                "Thêm dẫn chứng cụ thể, nêu lập trường về ranh giới dùng AI, đối thoại với quan điểm trái chiều.",
              ],
            ],
          },
          {
            type: "figureGroup",
            caption: "Minh chứng chuỗi tương tác 3 lượt với Claude Sonnet 5.5.",
            items: [
              { src: "/assets/cosmoslio/figures/bc6/fig-1.jpg", alt: "Lượt 1: Đề xuất dàn ý", label: "Lượt 1 (Dàn ý)" },
              { src: "/assets/cosmoslio/figures/bc6/fig-2.jpg", alt: "Lượt 2: Soạn bản nháp", label: "Lượt 2 (Bản nháp)" },
              { src: "/assets/cosmoslio/figures/bc6/fig-3.jpg", alt: "Lượt 3: Phản biện lập luận", label: "Lượt 3 (Phản biện)" },
            ],
          },
          {
            type: "callout",
            title: "2.3. Bài luận hoàn chỉnh sau chỉnh sửa: Sử dụng AI trong học tập đại học: công cụ hỗ trợ hay lối tắt?",
            tone: "violet",
            paragraphs: [
              "Theo nghiên cứu AI Ready ASEAN do Quỹ ASEAN và Google.org thực hiện năm 2026, được dẫn lại trên Tạp chí Giáo dục (2026), có tới 89,3% sinh viên Việt Nam đã từng sử dụng AI tạo sinh, nhưng chỉ khoảng 1/4 được đào tạo chính thức về AI. Khoảng cách lớn giữa mức độ khai thác thực tế và mức độ được hướng dẫn bài bản cho thấy câu hỏi trọng tâm hiện nay không phải là có nên dùng AI hay không, mà là dùng vào mục đích gì và theo phương thức nào.",
              "Đối với người học đại học, AI là trợ thủ lý tưởng cho những công việc mang tính lặp lại và đòi hỏi phản hồi tức thì, chẳng hạn như giải thích khái niệm phức tạp, gợi ý các phương án diễn đạt hoặc phát hiện lỗi chính tả, ngữ pháp trong bài viết. Tuy nhiên, những năng lực cốt lõi mà môi trường đại học đòi hỏi – bao gồm tư duy phân tích, lập luận logic và khả năng lựa chọn thuật ngữ chuyên ngành phù hợp ngữ cảnh – chỉ có thể hình thành khi sinh viên tự mình chủ động tư duy trước khi tham khảo AI. Nếu giai đoạn nghiên cứu bị bỏ qua hoàn toàn, sản phẩm vẫn có thể đạt kết quả tốt nhưng năng lực thực tế của sinh viên gần như không phát triển.",
              "Vì vậy, AI đóng vai trò là công cụ hỗ trợ đắc lực khi nó xuất hiện cùng với nỗ lực tự thân của sinh viên và được khai báo minh bạch. Ngược lại, AI trở thành lối tắt tiêu cực khi thay thế hoàn toàn quá trình tư duy độc lập, hay khi việc sử dụng công cụ bị “giấu nhẹm” đi. Ranh giới này có thể kiểm chứng bằng một câu hỏi tự vấn: Liệu người học có đủ khả năng tự giải thích và bảo vệ từng luận điểm trong bài làm của mình mà không cần hỏi lại AI hay không?",
            ],
          },
          {
            type: "table",
            caption: "Bảng 3. Khai báo sử dụng công cụ AI tạo sinh",
            headers: ["Công cụ & Phiên bản", "Mục đích & Cách thức sử dụng", "Tỷ lệ AI tạo sinh", "Khai báo"],
            rows: [
              [
                "Claude Sonnet 5.5 (Anthropic), truy cập 02/12/2026",
                "Gợi ý dàn ý, tạo bản nháp tham khảo, phản biện lập luận, kiểm tra lỗi chính tả; hỗ trợ tổng hợp văn bản quy định.",
                "15% (đáp ứng ngưỡng <30% theo Điều 6.1 HMU)",
                "Lưu trữ toàn bộ prompt và chuỗi phản hồi (Bảng 2).",
              ],
            ],
          },
        ],
      },
      {
        id: "bc6-s3-4",
        navLabel: "3–4. Đạo đức & 7 Nguyên tắc",
        blocks: [
          { type: "heading", level: 2, text: "3. Phân tích các vấn đề đạo đức cốt lõi" },
          {
            type: "list",
            items: [
              {
                lead: "3.1. Ranh giới giữa hỗ trợ hợp lý và gian lận học thuật",
                text: "AI là hỗ trợ khi giúp tối ưu khâu phụ trợ mà người học vẫn tự thực hiện và giải thích được; là gian lận khi làm thay phần bài đánh giá năng lực hoặc che giấu sự tham gia của công cụ.",
              },
              {
                lead: "3.2. Quyền sở hữu trí tuệ và trích dẫn",
                text: "Chủ thể học thuật chịu trách nhiệm hoàn toàn về nội dung; phòng tránh đạo văn gián tiếp, loại bỏ tài liệu tham khảo giả do AI bịa ra và phân biệt rõ giữa khai báo công cụ với trích dẫn nguồn khoa học.",
              },
              {
                lead: "3.3. Tác động đến quá trình phát triển kỹ năng",
                text: "Tránh “lười biếng nhận thức”; giữ vững định hướng lấy con người làm trung tâm (UNESCO, 2023) để AI trở thành đối tác phản biện nuôi dưỡng tư duy độc lập.",
              },
            ],
          },
          { type: "heading", level: 2, text: "4. Bộ 7 nguyên tắc cá nhân về sử dụng AI có trách nhiệm" },
          {
            type: "principles",
            items: [
              {
                num: 1,
                title: "Tư duy trước, AI sau",
                desc: "Hoàn thành bản phác thảo hoặc dàn ý cá nhân trước khi mở công cụ AI để xin ý kiến phản biện.",
              },
              {
                num: 2,
                title: "Xác định mức độ phép trước khi thực hiện",
                desc: "Tham chiếu quy định của trường và hỏi rõ giảng viên về mức độ AI được phép cho từng bài tập.",
              },
              {
                num: 3,
                title: "Khai báo minh bạch và trung thực",
                desc: "Khai báo đầy đủ tên công cụ, phiên bản, ngày truy cập, mục đích và tỷ lệ ước tính theo mẫu quy định.",
              },
              {
                num: 4,
                title: "Kiểm chứng triệt để và trích dẫn nguồn gốc",
                desc: "Không trích dẫn đầu ra AI như nguồn chính thức; truy tìm tài liệu gốc theo chuẩn APA7 và loại bỏ nguồn không xác minh được.",
              },
              {
                num: 5,
                title: "Bảo vệ năng lực giải thích bài làm",
                desc: "Chỉ nộp sản phẩm mà bản thân hiểu rõ, có khả năng tự giải thích và bảo vệ luận điểm không cần AI trợ giúp.",
              },
              {
                num: 6,
                title: "Lưu lại nhật ký làm việc và bảo mật dữ liệu",
                desc: "Lưu giữ lịch sử prompt, bản nháp đến hết học phần; không tải dữ liệu cá nhân hay nghiên cứu chưa công bố lên AI công cộng.",
              },
              {
                num: 7,
                title: "Tuân thủ tuyệt đối quy chế thi cử",
                desc: "Không sử dụng AI trong các kỳ thi, kiểm tra đánh giá khi chưa được phép trực tiếp.",
              },
            ],
          },
        ],
      },
      {
        id: "bc6-s5-6",
        navLabel: "5–6. Infographic & Tài liệu",
        blocks: [
          { type: "heading", level: 2, text: "5. Infographic: Sử dụng AI có trách nhiệm trong học thuật" },
          {
            type: "figure",
            src: "/assets/cosmoslio/figures/bc6/fig-4.jpg",
            alt: "Infographic 7 nguyên tắc sử dụng AI có trách nhiệm trong học thuật",
            caption: "Hình 1. Infographic “7 Nguyên tắc sử dụng AI có trách nhiệm trong học thuật”.",
            size: "tall",
          },
          {
            type: "callout",
            title: "6. Kết luận",
            tone: "emerald",
            paragraphs: [
              "Cả ULIS và HMU đều thống nhất ở nguyên tắc cốt lõi: AI chỉ là công cụ hỗ trợ, sinh viên là chủ thể chịu trách nhiệm duy nhất về sản phẩm học thuật. Việc áp dụng khai báo minh bạch và lưu lại lịch sử prompt là giải pháp thiết thực giúp sinh viên tận dụng sức mạnh công nghệ đồng thời bảo đảm liêm chính học thuật.",
            ],
          },
          {
            type: "references",
            title: "Tài liệu tham khảo",
            items: [
              "Anthropic. (2026). Claude Sonnet 5.5. https://claude.ai",
              "Bộ Khoa học và Công nghệ. (2026). Từ 15/8, sử dụng AI trong giáo dục phải bảo đảm liêm chính học thuật. https://mst.gov.vn/tu-15-8-su-dung-ai-trong-giao-duc-phai-bao-dam-liem-chinh-hoc-thuat-197260812165744069.htm",
              "Đại học Quốc gia Hà Nội. (2025). Khung năng lực trí tuệ nhân tạo dành cho sinh viên: Nền tảng cho công dân số có trách nhiệm, sáng tạo và làm chủ. https://vnu.edu.vn/khung-nang-luc-tri-tue-danh-cho-sinh-vien-nen-tang-cho-cong-dan-so-co-trach-nhiem-sang-tao-va-lam-chu-post38863.html",
              "Miao, F., & Holmes, W. (2023). Hướng dẫn về AI tạo sinh trong giáo dục và nghiên cứu. UNESCO. https://unesdoc.unesco.org/ark:/48223/pf0000393269",
              "Quốc Bảo. (2025). Sinh viên ĐHQGHN sẽ học AI và công nghệ số từ năm học thứ nhất. Bản tin Đại học Quốc gia Hà Nội, (403), 13–15. https://cdnportal.vnu.edu.vn/data/0/documents/2025/08/12/upload_9/403-p13-15.pdf",
              "Sử dụng trí tuệ nhân tạo có đạo đức và trách nhiệm: Đề xuất khung hành động 3T cho sinh viên Việt Nam. (2026). Tạp chí Giáo dục, 26(11), 15–21. https://tcgd.tapchigiaoduc.edu.vn/index.php/tapchi/article/download/6152/1517/9266",
              "Trung tâm Thư viện và Tri thức số, ĐHQGHN. (2026). VNU-LIC tăng cường năng lực số dành cho sinh viên ĐHQGHN: AI có phát hiện được đạo văn không? https://lic.vnu.edu.vn/news/vnu-lic-tang-cuong-nang-luc-so-danh-cho-sinh-vien-dhqghn-ai-co-phat-hien-duoc-dao-van-khong",
              "Trường Đại học Ngoại ngữ, ĐHQGHN. (2025). Quy định kiểm soát và xử lý đạo văn đối với sinh viên đại học chính quy làm khóa luận tốt nghiệp tại Trường Đại học Ngoại ngữ, ĐHQGHN. https://student.ulis.vnu.edu.vn/files/uploads/2026/09/3559_Quy-dinh-kiem-soat-va-xu-ly-dao-van-doi-voi-sinh-vien-lam-KLTN.pdf",
              "Trường Đại học Y Hà Nội. (2026). Quy định về việc sử dụng các công cụ AI tạo sinh trong học tập và nghiên cứu khoa học tại Trường Đại học Y Hà Nội. https://hmu.edu.vn/images/2026_PDF/2026.%20VBDI.%202793.%20Qy%C4%90-%C4%90HYHN%20Quy%20dinh%20su%20dung%20AI%20Truong%20%C4%90HYHN.pdf",
            ],
          },
        ],
      },
    ],
  },
};
