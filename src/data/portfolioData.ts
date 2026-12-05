export interface LessonStep {
  code: string;
  heading: string;
  summary: string;
  bullets: string[];
}

export interface ReportPage {
  pageNumber: number;
  imageUrl: string;
  textLines: string[];
}

export interface PlanetConfig {
  r: number;
  size: number;
  a: number;
  w: number;
  c: string;
  sp: number;
  ring: boolean;
}

export interface LessonData {
  id: number;
  code: string;
  planet: string;
  title: string;
  tagline: string;
  accent: string;
  objective: string;
  steps: LessonStep[];
  summary: string;
  planetConfig: PlanetConfig;
  report: {
    pdfUrl: string;
    downloadName: string;
    originalFileName: string;
    pageCount: number;
    pages: ReportPage[];
  };
}

export const PORTFOLIO_ASSETS = {
  galaxyBg: "/assets/cosmoslio/galaxy-bg.jpg",
  logo: "/assets/cosmoslio/logo.jpg",
  hero: "/assets/cosmoslio/hero.jpg",
  vnuLogo: "/assets/aistudio/C_m_Logo_c_a___i_h_c_Qu_c_gia_H__N_i.svg_dbd31a80.webp",
};

export const LESSONS: LessonData[] = [
  {
    "id": 1,
    "code": "01",
    "planet": "Mercury",
    "title": "Thao tác cơ bản với tệp tin và thư mục",
    "tagline": "Báo cáo thực hành 1 • 9 trang",
    "accent": "from-cyan-400 to-indigo-500",
    "objective": "Làm chủ thao tác cơ bản với tệp tin và thư mục trên máy tính cá nhân, đánh giá thực trạng dữ liệu hiện có, thiết kế hệ thống phân loại khoa học và xây dựng quy trình quản lý, dọn dẹp và sao lưu dữ liệu an toàn, bền vững.",
    "steps": [
      {
        "code": "1.4",
        "heading": "Đánh giá thực trạng dữ liệu trên thiết bị cá nhân",
        "summary": "Khảo sát hệ thống dữ liệu trên laptop cá nhân Dell Inspiron 5425 qua các khu vực Desktop, Downloads, Documents, Pictures, Videos và các kênh trao đổi trực tuyến, ước tính khoảng 1.200 tệp tin (gồm ~820 tệp tài liệu học tập Word/PDF/PPT/Excel, ~380 hình ảnh và ~55 video).",
        "bullets": [
          "Thư mục Downloads và ổ hệ thống quá tải, chứa nhiều tệp nằm lẫn lộn không theo mục đích sử dụng.",
          "Tên tệp thiếu nhất quán hoặc vô nghĩa như Document1.docx, IMG_20240312_xxx.jpg, Untitled.pdf, bai tap final (2).docx.",
          "Khoảng 12% số tệp là bản sao trùng lặp hoặc nhiều phiên bản, làm lãng phí khoảng 1,5 GB dung lượng.",
          "Cây thư mục lồng quá sâu (hơn 6 cấp) và chưa có cơ chế sao lưu dự phòng khi hỏng ổ cứng hoặc mất thiết bị."
        ]
      },
      {
        "code": "2.4",
        "heading": "Thiết kế hệ thống phân loại và quy tắc tổ chức dữ liệu",
        "summary": "Xây dựng cấu trúc thư mục rõ ràng, dễ mở rộng và dễ tra cứu dựa trên ba nguyên tắc cốt lõi thay vì sắp xếp theo định dạng tệp rời rạc.",
        "bullets": [
          "Phân loại theo mục đích sử dụng thay vì theo định dạng tệp tin.",
          "Giới hạn độ sâu cây thư mục tối đa 4 cấp để tìm kiếm nhanh chóng.",
          "Đánh số thứ tự thư mục gốc (00–99) để hiển thị theo mức độ ưu tiên và dễ mở rộng: 00_Inbox, 01_HocTap (ví dụ HK1_2026-2027/TADD1_HocLieuQuanTrong gồm BaiGiang, BaiTap, TaiLieuThamKhao), 02_GiayToCaNhan, 03_HinhAnh, 04_Video, 05_CongViec_DuAn và 99_LuuTru."
        ]
      },
      {
        "code": "3.4",
        "heading": "Thực thi dọn dẹp, sắp xếp và chuẩn hóa hệ thống tệp",
        "summary": "Triển khai sắp xếp lại toàn bộ kho dữ liệu theo trình tự an toàn để không làm thất lạc tài liệu đang sử dụng.",
        "bullets": [
          "Sao lưu toàn bộ dữ liệu hiện có sang ổ cứng ngoài trước khi thao tác chỉnh sửa.",
          "Tạo cây thư mục chuẩn theo thiết kế và xóa tệp trùng lặp, tệp rác, tệp tạm.",
          "Di chuyển tệp về đúng thư mục, đổi tên hàng loạt theo quy tắc thống nhất và đưa các tệp chưa phân loại vào 00_Inbox."
        ]
      },
      {
        "code": "4.4",
        "heading": "Duy trì thói quen quản lý và sao lưu dữ liệu lâu dài",
        "summary": "Biến việc quản lý dữ liệu thành thói quen thường xuyên thay vì chỉ dọn dẹp một lần rồi tái diễn tình trạng quá tải.",
        "bullets": [
          "Đặt lịch rà soát và làm sạch 00_Inbox mỗi tuần.",
          "Áp dụng chiến lược sao lưu 3-2-1 để bảo vệ dữ liệu học tập và tài liệu cá nhân trước rủi ro phần cứng."
        ]
      },
      {
        "code": "5.4",
        "heading": "Phối hợp thiết bị và thao tác File Explorer thành thạo",
        "summary": "Vận hành linh hoạt máy tính và các thiết bị ngoại vi/lưu trữ ngoài trong quá trình học tập và làm việc thực tế.",
        "bullets": [
          "Thao tác nhanh trên File Explorer để tạo, di chuyển, đổi tên và quản lý thư mục đúng chuẩn quy ước."
        ]
      },
      {
        "code": "6.4",
        "heading": "Kiểm tra tính nhất quán và khả năng truy xuất sau tổ chức",
        "summary": "Rà soát lại toàn bộ thư mục sau khi sắp xếp để đảm bảo mọi tài liệu đều nằm đúng vị trí và sẵn sàng sử dụng cho các học phần tiếp theo.",
        "bullets": [
          "Đối chiếu lại các nhóm tài liệu học tập, giấy tờ, hình ảnh, video và lưu trữ cũ.",
          "Giữ cấu trúc gọn gàng, trực quan để phục vụ hiệu quả cho việc học tập, giảng dạy và nghiên cứu."
        ]
      }
    ],
    "summary": "Qua Bài 1, mình chuyển từ trạng thái dữ liệu phân tán, trùng lặp và thiếu sao lưu sang một hệ thống lưu trữ 4 cấp mạch lạc, dễ tìm kiếm và an toàn hơn. Quản lý dữ liệu tốt chính là bệ phóng đầu tiên giúp mọi thao tác công nghệ sau đó diễn ra trơn tru.",
    "planetConfig": {
      "r": 130,
      "size": 60,
      "a": -100,
      "w": 2.6,
      "c": "#cbd5e1",
      "sp": 90,
      "ring": false
    },
    "report": {
      "pdfUrl": "/assets/aistudio/26040002_B_i_Ph__ng_Anh_BC1_Thao_t_c_c__b_n_v_i_t_p_tin_v__th__m_c_969fd930.pdf",
      "downloadName": "26040002_BuiPhuongAnh_BC1_Thao_tac_co_ban_voi_tep_tin_va_thu_muc.pdf",
      "originalFileName": "26040002_Bùi Phương Anh_BC1 Thao tác cơ bản với tệp tin và thư mục.pdf",
      "pageCount": 9,
      "pages": [
        {
          "pageNumber": 1,
          "imageUrl": "/assets/cosmoslio/reports/r1-p1.jpg",
          "textLines": [
            "Họ và tên sinh viên: Bùi Phương Anh",
            "Mã sinh viên: 26040002",
            "BÁO CÁO THỰC HÀNH 1 Thao tác cơ bản với tệp tin và thư mục",
            "1. Mở File Explorer: Nhấn tổ hợp phím Windows + E hoặc nhấp vào biểu tượng thư mục màu vàng trên thanh tác vụ.",
            "2. Truy cập ổ đĩa/thư mục:",
            "- Ở cột bên trái, nhấp vào This PC, sau đó nhấp đúp vào một ổ đĩa không phải ổ hệ thống (ví dụ: ổ D: hoặc E:). Nếu chỉ có ổ C:, hãy vào thư mục Documents."
          ]
        },
        {
          "pageNumber": 2,
          "imageUrl": "/assets/cosmoslio/reports/r1-p2.jpg",
          "textLines": [
            "3. Tạo thư mục mới: Nhấp chuột phải vào một khoảng trống -> chọn New -> Folder. Đặt tên thư mục là ThucHanh_hotensinhvien (ví dụ: ThucHanh_NguyenVanA). Nhấn Enter.",
            "4. Vào thư mục vừa tạo: Nhấp đúp vào thư mục ThucHanh_BuiPhuongAnh."
          ]
        },
        {
          "pageNumber": 3,
          "imageUrl": "/assets/cosmoslio/reports/r1-p3.jpg",
          "textLines": [
            "5. Tạo tệp tin văn bản:",
            "- Nhấp chuột phải vào khoảng trống -> New -> Text Document.",
            "- Đặt tên là GhiChu.txt. Nhấn Enter"
          ]
        },
        {
          "pageNumber": 4,
          "imageUrl": "/assets/cosmoslio/reports/r1-p4.jpg",
          "textLines": [
            "6. Đổi tên tệp tin:",
            "- Nhấp chuột phải vào tệp GhiChu.txt -> chọn Rename.",
            "- Đổi tên thành GhiChuQuanTrong.txt. Nhấn Enter."
          ]
        },
        {
          "pageNumber": 5,
          "imageUrl": "/assets/cosmoslio/reports/r1-p5.jpg",
          "textLines": [
            "7. Tạo thư mục con: Trong thư mục ThucHanh_BuiPhuongAnh, nhấp chuột phải -> New -> Folder. Đặt tên là TaiLieu.",
            "8. Sao chép tệp tin (Copy & Paste):",
            "- Nhấp chuột phải vào tệp GhiChuQuanTrong.txt -> chọn Copy (hoặc chọn tệp rồi nhấn Ctrl + C)."
          ]
        },
        {
          "pageNumber": 6,
          "imageUrl": "/assets/cosmoslio/reports/r1-p6.jpg",
          "textLines": [
            "- Nhấp đúp vào thư mục TaiLieu, nhấp chuột phải vào khoảng trống bên trong -> chọn Paste (hoặc nhấn Ctrl + V). Bây giờ bạn có một bản sao của tệp trong thư mục TaiLieu.",
            "9. Di chuyển tệp tin (Cut & Paste):",
            "- Quay lại thư mục ThucHanh_BuiPhuongAnh. Tạo một tệp mới tên là DiChuyen.txt."
          ]
        },
        {
          "pageNumber": 7,
          "imageUrl": "/assets/cosmoslio/reports/r1-p7.jpg",
          "textLines": [
            "- Nhấp chuột phải vào tệp DiChuyen.txt -> chọn Cut (hoặc chọn tệp rồi nhấn Ctrl + X).",
            "- Nhấp đúp vào thư mục TaiLieu, nhấp chuột phải vào khoảng trống -> chọn Paste (hoặc nhấn Ctrl + V). Tệp gốc đã biến mất khỏi vị trí cũ và chỉ còn ở vị trí mới. + VỊ TRÍ MỚI",
            "+ VỊ TRÍ CŨ",
            "10. Xóa tệp tin: Trong thư mục TaiLieu, nhấp chuột phải vào tệp GhiChuQuanTrong.txt -> chọn Delete. Tệp sẽ được chuyển vào Thùng rác (Recycle Bin)."
          ]
        },
        {
          "pageNumber": 8,
          "imageUrl": "/assets/cosmoslio/reports/r1-p8.jpg",
          "textLines": [
            "RECYCLE BIN:",
            "11. Xóa vĩnh viễn: Chọn tệp DiChuyen.txt, nhấn giữ phím Shift và nhấn phím Delete. Một cảnh báo sẽ hiện ra. Nếu đồng ý, tệp sẽ bị xóa vĩnh viễn mà không qua Thùng rác."
          ]
        },
        {
          "pageNumber": 9,
          "imageUrl": "/assets/cosmoslio/reports/r1-p9.jpg",
          "textLines": [
            "12. Khôi phục từ Thùng rác (Tùy chọn): Tìm biểu tượng Recycle Bin trên màn hình nền, nhấp đúp để mở. Tìm tệp GhiChuQuanTrong.txt đã xóa, nhấp chuột phải vào nó và chọn Restore. Tệp sẽ quay trở lại vị trí ban đầu."
          ]
        }
      ]
    }
  },
  {
    "id": 2,
    "code": "02",
    "planet": "Venus",
    "title": "Tổ chức và quản lý dữ liệu cá nhân",
    "tagline": "Báo cáo thực hành 2 • 4 trang",
    "accent": "from-indigo-400 to-fuchsia-500",
    "objective": "Rèn luyện kỹ năng khai thác, phân tích và tổng hợp thông tin học thuật thông qua việc thiết kế câu lệnh (prompt) theo nhiều cấp độ và kiểm chứng độ chính xác của thông tin so với tài liệu nguồn.",
    "steps": [
      {
        "code": "1.4",
        "heading": "Lựa chọn và phân tích các tác vụ học tập cốt lõi",
        "summary": "Xác định các tác vụ gắn liền với nhịp học tập hằng ngày để quan sát rõ tác động của cách đặt câu lệnh lên chất lượng đầu ra.",
        "bullets": [
          "Tác vụ đọc hiểu tài liệu học thuật (đầu ra dạng văn bản nén/tóm tắt).",
          "Tác vụ tiếp cận khái niệm mới (đầu ra dạng văn bản giải thích rõ ràng, có phân loại).",
          "Tác vụ tự ôn tập kiến thức (đầu ra dạng bộ câu hỏi luyện tập và củng cố)."
        ]
      },
      {
        "code": "2.4",
        "heading": "Xây dựng ba phiên bản prompt cho từng tác vụ",
        "summary": "Phát triển hệ thống câu lệnh từ mức đơn giản đến mức chuyên sâu nhằm kiểm soát ngữ cảnh, cấu trúc và độ bám nguồn.",
        "bullets": [
          "Phiên bản cơ bản: Yêu cầu ngắn gọn để nắm ý tổng quan ban đầu.",
          "Phiên bản cải tiến: Bổ sung ngữ cảnh người học (sinh viên năm nhất), cấu trúc mục lục, giới hạn độ dài và giữ thuật ngữ chuyên ngành kèm tiếng Anh.",
          "Phiên bản nâng cao: Áp dụng gán vai trò, chuỗi bước xử lý (trích xuất -> tổng hợp -> tự kiểm tra) và ràng buộc chống suy diễn ngoài nguồn."
        ]
      },
      {
        "code": "3.4",
        "heading": "Thử nghiệm và tự đánh giá kết quả theo bộ tiêu chí",
        "summary": "Chạy thử nghiệm các phiên bản prompt và đánh giá đầu ra dựa trên bốn tiêu chí cốt lõi (mỗi tiêu chí 5 điểm, thang 20 điểm).",
        "bullets": [
          "Độ chính xác / bám nguồn (CX) và Cấu trúc trình bày (CT).",
          "Mức độ phù hợp với người học (PH) và Tính sử dụng ngay (SD).",
          "Ghi nhận sự vượt trội của prompt nâng cao khi có bước tự kiểm tra và nêu rõ những mục tài liệu không đề cập."
        ]
      },
      {
        "code": "4.4",
        "heading": "Kiểm chứng độc lập số liệu và nguồn tài liệu gốc",
        "summary": "Không chấp nhận thụ động thông tin hay số liệu do công cụ tổng hợp nếu chưa được đối chiếu với nguồn chính thống.",
        "bullets": [
          "Tra cứu và đối chiếu số liệu từ nguồn gốc như Tạp chí Giáo dục (2026) và các báo cáo chuyên ngành (như nghiên cứu của ILO năm 2026 về giám sát công việc bằng AI)."
        ]
      },
      {
        "code": "5.4",
        "heading": "Chỉnh sửa ngôn ngữ và cá nhân hóa văn phong học thuật",
        "summary": "Biên tập lại câu chữ sau khi khai thác thông tin để đảm bảo mạch lạc, chuẩn xác và mang giọng văn của chính người học.",
        "bullets": [
          "Viết lại các đoạn diễn giải còn chung chung hoặc thiếu sắc thái học thuật.",
          "Giữ nguyên các thuật ngữ then chốt kèm bản gốc tiếng Anh khi cần thiết để tránh sai lệch khái niệm."
        ]
      },
      {
        "code": "6.4",
        "heading": "Lưu trữ và hệ thống hóa thông tin đã khai thác",
        "summary": "Sắp xếp các bản tóm tắt, ghi chú và câu hỏi ôn tập vào đúng hệ thống học liệu để phục vụ ôn tập lâu dài.",
        "bullets": [
          "Phân loại rõ ràng giữa thông tin đã được xác thực từ nguồn gốc và phần gợi ý tham khảo."
        ]
      }
    ],
    "summary": "Bài 2 cho mình thấy sức mạnh của việc đặt câu hỏi đúng cách: khi prompt càng rõ ràng và có cơ chế tự đối chiếu nguồn, thông tin khai thác được càng chính xác và hữu ích. Tuy nhiên, bước kiểm chứng độc lập của con người vẫn là chốt chặn không thể thay thế.",
    "planetConfig": {
      "r": 205,
      "size": 76,
      "a": -35,
      "w": 2.1,
      "c": "#fcd34d",
      "sp": 140,
      "ring": false
    },
    "report": {
      "pdfUrl": "/assets/aistudio/26040002_BuiPhuongAnh_BC_2_T__ch_c_v__qu_n_l__d__li_u_c__nh_n_71327013.pdf",
      "downloadName": "26040002_BuiPhuongAnh_BC2_To_chuc_va_quan_ly_du_lieu_ca_nhan.pdf",
      "originalFileName": "26040002_BuiPhuongAnh_BC 2 Tổ chức và quản lý dữ liệu cá nhân.pdf",
      "pageCount": 4,
      "pages": [
        {
          "pageNumber": 1,
          "imageUrl": "/assets/cosmoslio/reports/r2-p1.jpg",
          "textLines": [
            "Họ và tên sinh viên: Bùi Phương Anh",
            "Mã sinh viên: 26040002",
            "BÁO CÁO THỰC HÀNH 2 Tổ chức và quản lý dữ liệu cá nhân",
            "1. Đánh giá tình trạng dữ liệu hiện tại",
            "● Thiết bị: Laptop cá nhân Dell Inspiron 5425",
            "● Phạm vi: Các thư mục Desktop, Downloads, Documents, Pictures, Videos,...",
            "Kết quả thống kê trước khi tổ chức lại:",
            "Số lượng (ước tính)",
            "Nhóm dữ liệu Tài liệu học tập (Word, PDF, PPT, Excel)",
            "~820 file",
            "Vị trí lưu hiện tại Desktop, Downloads, Documents, rải rác",
            "Hình ảnh (ảnh chụp, ảnh màn ~380 file hình, ảnh tải về)",
            "Pictures, Downloads, Desktop, Zalo/Messenger",
            "Video",
            "~55 file",
            "Videos, Downloads",
            "Tổng cộng",
            "~1200 file",
            "Khảo sát cho thấy những vấn đề chính:",
            "• Thư mục “Downloads” và ổ C quá tải: hàng nghìn file nằm lẫn lộn, không phân loại theo mục đích sử dụng.",
            "• Tên file thiếu nhất quán và vô nghĩa: các tên như “Document1.docx”, “IMG_20240312_xxx.jpg”, “Untitled.pdf”, “bai tap final (2).docx”.",
            "• File trùng lặp và nhiều phiên bản: khoảng 12% số file là bản sao, gây lãng phí khoảng 1,5 GB dung lượng.",
            "• Cấu trúc thư mục thiếu logic: ảnh và tài liệu học tập cùng nằm trong một thư mục; có thư mục lồng quá sâu (hơn 6 cấp).",
            "• Chưa có cơ chế sao lưu: dữ liệu chỉ tồn tại trên thiết bị, có nguy cơ mất toàn bộ khi hỏng ổ cứng hoặc mất máy.",
            "Tình trạng dữ liệu trước khi tổ chức lại"
          ]
        },
        {
          "pageNumber": 2,
          "imageUrl": "/assets/cosmoslio/reports/r2-p2.jpg",
          "textLines": [
            "2. Thiết kế hệ thống phân loại và tổ chức dữ liệu",
            "2.1. Nguyên tắc thiết kế Hệ thống được xây dựng theo ba nguyên tắc: (1) phân loại theo mục đích sử dụng thay vì theo định dạng file; (2) cấu trúc tối đa 4 cấp để dễ tìm kiếm; (3) đánh số thứ tự thư mục gốc (00–99) để luôn hiển thị theo mức độ ưu tiên và dễ mở rộng. DuLieuCaNhan/ ├── 00_Inbox (file mới tải về/chụp; dọn sạch mỗi tuần) ├── 01_HocTap │ ├── HK1_2026-2027 │ │ ├── TADD1_HocLieuQuanTrong (gồm: BaiGiang, BaiTap, TaiLieuThamKhao) ├── 02_GiayToCaNhan │ ├── ChungChiNgoaiNgu │ └── CV_XinViec ├── 03_HinhAnh │ ├── 2026 │ │ └── 20-10_LienHoan ├── 04_Video ├── 05_CongViec_DuAn └── 99_LuuTru (Archive: dữ liệu cũ, ít dùng)",
            "2.2. Quy tắc đặt tên file Quy tắc chung: viết tiếng Việt không dấu; không dùng khoảng trắng (dùng dấu gạch dưới “_” để ngăn cách các phần, viết hoa chữ cái đầu mỗi từ); ngày tháng theo định dạng YYYY-MM-DD để tự động sắp xếp theo thời gian; thêm hậu tố thể hiện phiên bản _v01, _v02 cho các file cần biên tập nhiều lần. Loại file",
            "Mẫu đặt tên",
            "Ví dụ",
            "Tài liệu học tập",
            "MaMon_LoaiTaiLieu_NoiDung_ vXX",
            "TIN101_BaiTap_Chuong3_v02.d ocx",
            "Hình ảnh, video",
            "YYYY-MM-DD_Noidung_STT",
            "2026-10-12_ChuyenDiHaLong_0 15.jpg",
            "Giấy tờ cá nhân",
            "LoaiGiayTo_HoTen",
            "Giaykhaisinh_NguyenVanA.pdf",
            "Công việc / dự án",
            "TenDuAn_NoiDung_YYYYMMD D_vXX",
            "NhomA_BaoCaoTienDo_202610 20_v03.pptx",
            "3. Thực hiện tổ chức lại dữ liệu",
            "1. Sao lưu toàn bộ dữ liệu hiện có sang ổ cứng ngoài trước khi thao tác để tránh làm mất, thất lạc.",
            "2. Tạo cây thư mục mới theo thiết kế ở mục 2.1.",
            "3. Dọn dẹp: xóa file trùng bằng công cụ Duplicate Cleaner / dupeGuru, xóa file rác, file tạm.",
            "4. Di chuyển file về đúng thư mục, sắp xếp theo loại/ngày, đổi tên hàng loạt bằng PowerRename (PowerToys) / Bulk Rename Utility theo quy tắc ở mục 2.2.",
            "5. Kiểm tra lại, đưa phần chưa phân loại vào 00_Inbox và đặt lịch dọn Inbox mỗi tuần."
          ]
        },
        {
          "pageNumber": 3,
          "imageUrl": "/assets/cosmoslio/reports/r2-p3.jpg",
          "textLines": [
            "Cấu trúc thư mục trước khi tổ chức lại",
            "Cấu trúc thư mục sau khi tổ chức lại",
            "Tên file nhất quán sau khi đổi tên hàng loạt.",
            "4. Chiến lược sao lưu dữ liệu (quy tắc 3-2-1)",
            "Chiến lược áp dụng quy tắc 3-2-1: 3 bản dữ liệu (1 bản gốc + 2 bản sao), trên 2 loại phương tiện khác nhau, trong đó 1 bản nằm ngoài thiết bị (đám mây). Tiêu chí",
            "Phương pháp 1: Ổ cứng ngoài",
            "Phương pháp 2: Lưu trữ đám mây",
            "SSD/HDD 1TB",
            "Google Drive + OneDrive + My Documents (Zalo)",
            "Dữ liệu sao lưu",
            "Toàn bộ thư mục DuLieuCaNhan (kể cả ảnh, video dung lượng lớn)",
            "Thư mục 01_HocTap, 02_TaiLieuCaNhan, 05_CongViec_DuAn (dữ liệu quan trọng, dung lượng nhỏ)",
            "Tần suất",
            "Tăng dần hằng tuần; sao lưu đầy đủ hằng tháng",
            "Tự động đồng bộ theo thời gian thực/hằng ngày",
            "Công cụ"
          ]
        },
        {
          "pageNumber": 4,
          "imageUrl": "/assets/cosmoslio/reports/r2-p4.jpg",
          "textLines": [
            "Tiêu chí",
            "Phương pháp 1: Ổ cứng ngoài",
            "Phương pháp 2: Lưu trữ đám mây",
            "Ưu điểm",
            "Tốc độ nhanh, không cần Internet, dung lượng lớn, chi phí một lần",
            "Truy cập mọi nơi, tự động, an toàn khi mất máy hoặc cháy nổ, có lịch sử phiên bản",
            "Hạn chế",
            "Có thể hỏng/mất, phải kết nối thủ công",
            "Phụ thuộc Internet, dung lượng miễn phí giới hạn (≈ 15 GB), lo ngại bảo mật",
            "Sao lưu trên Google Drive",
            "5. Thách thức gặp phải và lợi ích đạt được",
            "Thách thức",
            "• Khối lượng file lớn, mất khoảng 3–4 giờ để phân loại; nhiều file không nhớ rõ nguồn gốc nên khó quyết định xóa hay giữ.",
            "• Đổi tên hàng loạt dễ nhầm lẫn; giải quyết bằng cách xem trước (preview) kết quả và luôn giữ bản sao lưu.",
            "• Duy trì thói quen: file mới dễ lại bị lưu bừa; khắc phục bằng thư mục 00_Inbox và lịch dọn dẹp cố định mỗi tuần.",
            "Lợi ích",
            "• Tiết kiệm thời gian: tìm file nhanh hơn rõ rệt (từ 2–3 phút xuống < 20 giây), giải phóng hơn 1 GB dung lượng.",
            "• An toàn dữ liệu: có 2 bản sao ở 2 nơi khác nhau, giảm nguy cơ mất dữ liệu quan trọng như bài tập, giấy tờ.",
            "• Tăng tính chuyên nghiệp: dữ liệu được sắp xếp khoa học, dễ chia sẻ, dễ thêm/bớt file khi cần thiết.",
            "Kết luận: Việc tổ chức dữ liệu cá nhân không chỉ là dọn dẹp và sắp xếp các file một lần mà cần được phát triển thành thói quen duy trì lâu dài. Hệ thống thư mục, quy tắc đặt tên và chiến lược sao lưu 3-2-1 đã xây dựng giúp người dùng quản lý dữ liệu hiệu quả và an toàn hơn."
          ]
        }
      ]
    }
  },
  {
    "id": 3,
    "code": "03",
    "planet": "Earth",
    "title": "Sử dụng công cụ AI hỗ trợ phân tích và tổng hợp thông tin học thuật",
    "tagline": "Báo cáo thực hành 3 • 10 trang",
    "accent": "from-fuchsia-400 to-cyan-400",
    "objective": "Hiểu rõ cách trí tuệ nhân tạo hỗ trợ quá trình học tập và sáng tạo, đồng thời nhận diện chính xác các hạn chế kỹ thuật để làm chủ công cụ một cách tỉnh táo.",
    "steps": [
      {
        "code": "1.4",
        "heading": "Nhận diện các thế mạnh nổi bật của AI trong học tập",
        "summary": "Tổng hợp những khâu mà AI giúp rút ngắn thời gian và mở rộng ý tưởng cho người học.",
        "bullets": [
          "Hỗ trợ gợi ý khung ý tưởng ban đầu và tinh gọn văn bản dài thành các ý cô đọng.",
          "Trực quan hóa các khái niệm trừu tượng qua hình ảnh ẩn dụ, gợi ý bố cục, màu sắc và biểu tượng."
        ]
      },
      {
        "code": "2.4",
        "heading": "Phân tích hạn chế về độ tin cậy và tính cập nhật",
        "summary": "Chỉ ra rủi ro khi AI đưa ra thông tin sai lệch, thiếu cập nhật hoặc tạo tài liệu tham khảo không có thật nhưng diễn đạt rất tự tin.",
        "bullets": [
          "Đặc biệt thận trọng với các văn bản chính sách giáo dục, số hiệu văn bản và mốc thời gian mới."
        ]
      },
      {
        "code": "3.4",
        "heading": "Đánh giá tính cụ thể trong bối cảnh Việt Nam",
        "summary": "Nhận diện những trường hợp đầu ra của AI còn mang tính khái quát cao hoặc chưa sát với thực tiễn giáo dục trong nước.",
        "bullets": [
          "Chủ động bổ sung bối cảnh thực tế, quy định nội bộ và đặc thù người học Việt Nam."
        ]
      },
      {
        "code": "4.4",
        "heading": "Xem xét tính nhất quán và khả năng kiểm soát đầu ra",
        "summary": "Ghi nhận các điểm yếu thường gặp khi tạo nội dung trực quan hoặc cấu trúc phức tạp.",
        "bullets": [
          "Khó giữ phong cách đồng nhất giữa nhiều hình ảnh, chữ trong ảnh dễ sai lệch và bố cục gợi ý cần tinh chỉnh thủ công."
        ]
      },
      {
        "code": "5.4",
        "heading": "Chuyển đổi quy trình làm việc sang vòng lặp có kiểm soát",
        "summary": "Thay vì làm tuyến tính thụ động, kết hợp vòng lặp đặt yêu cầu – đánh giá – điều chỉnh – biên tập.",
        "bullets": [
          "Coi đầu ra của AI là điểm khởi đầu để đối chiếu và nâng cấp, không xem là đáp án cuối cùng."
        ]
      },
      {
        "code": "6.4",
        "heading": "Xác lập ranh giới trách nhiệm giữa AI và người học",
        "summary": "Khẳng định vai trò trung tâm của tư duy phản biện và năng lực tự giải thích của sinh viên.",
        "bullets": [
          "AI tăng tốc độ xử lý, còn người học quyết định tính đúng đắn, phù hợp và liêm chính của sản phẩm."
        ]
      }
    ],
    "summary": "Qua Bài 3, mình nhìn AI với lăng kính cân bằng hơn: công cụ rất mạnh để khơi gợi và rút gọn thông tin, nhưng dễ vấp phải ảo giác thông tin hoặc thiếu sắc thái thực địa. Hiểu rõ giới hạn của AI giúp mình làm chủ công nghệ thay vì bị dẫn dắt.",
    "planetConfig": {
      "r": 285,
      "size": 80,
      "a": 30,
      "w": 1.7,
      "c": "#60a5fa",
      "sp": 50,
      "ring": false
    },
    "report": {
      "pdfUrl": "/assets/aistudio/B_i_Ph__ng_Anh_BC_3_S__d_ng_c_ng_c__AI_h__tr__ph_n_t_ch_v__t_ng_h_p_th_ng_tin_h_c_thu_t_c3764135.pdf",
      "downloadName": "26040002_BuiPhuongAnh_BC3_Su_dung_AI_ho_tro_phan_tich_va_tong_hop_thong_tin_hoc_thuat.pdf",
      "originalFileName": "Bùi Phương Anh_BC 3 Sử dụng công cụ AI hỗ trợ phân tích và tổng hợp thông tin học thuật.pdf",
      "pageCount": 10,
      "pages": [
        {
          "pageNumber": 1,
          "imageUrl": "/assets/cosmoslio/reports/r3-p1.jpg",
          "textLines": [
            "Họ và tên sinh viên: Bùi Phương Anh",
            "Mã sinh viên: 26040002",
            "BÁO CÁO THỰC HÀNH 3 SỬ DỤNG CÔNG CỤ AI HỖ TRỢ PHÂN TÍCH VÀ TỔNG HỢP THÔNG TIN HỌC THUẬT",
            "1. Lựa chọn và phân tích tác vụ học tập Báo cáo chọn ba tác vụ gắn với hoạt động học tập thường ngày của sinh viên: đọc hiểu tài liệu học thuật, hiểu khái niệm mới và tự ôn tập kiến thức. Ba tác vụ tương ứng ba kiểu đầu ra khác nhau (văn bản nén, văn bản giải thích, bộ câu hỏi), nên giúp quan sát rõ tác động của cấu trúc prompt.",
            "Bảng 1. Phân tích ba tác vụ học tập",
            "Tác vụ",
            "1. Tóm tắt bài đọc học thuật",
            "Nội dung cụ thể Bài báo AI-driven intrusive surveillance and loss of autonomy at work linked to psychosocial risks for employees, ILO, 2026.",
            "Yêu cầu của tác vụ",
            "Thách thức chính",
            "Tóm tắt được các luận điểm chính kèm bằng chứng, trích dẫn số liệu quan trọng, rút ra thông điệp.",
            "Bài tiếng Anh dài, nhiều thuật ngữ; dễ bỏ sót phương pháp hoặc số liệu; mô hình có thể “bịa” số liệu hoặc thêm ý ngoài bài; chủ đề nhạy cảm (quyền riêng tư, quyền của người lao động) cần tóm tắt trung lập Khái niệm đa chiều (pháp luật, tôn giáo, văn hoá, nhân quyền); dễ nhầm với ngoại tình hoặc chung sống như vợ chồng; cần giữ giọng trung lập Phải đúng với giáo trình và Hiến pháp 2013; đáp án chính xác; phương án nhiễu hợp lý; câu hỏi không chỉ dừng ở ghi nhớ",
            "2. Giải thích khái niệm phức tạp",
            "Polygamy (chế độ đa phu thê)",
            "Giải thích dễ hiểu, phân biệt các dạng (polygyny, polyandry, group marriage), nêu bối cảnh văn hoá – pháp lý, có ví dụ",
            "3. Tạo bộ câu hỏi ôn tập",
            "Bài 1: Nhà nước pháp quyền xã hội chủ nghĩa Việt Nam (môn Nhà nước và Pháp luật đại cương, ĐHQGHN)",
            "Bộ câu hỏi bao phủ đủ nội dung bài, nhiều dạng và nhiều mức độ nhận thức, có đáp án và giải thích",
            "2. Xây dựng ba phiên bản prompt cho mỗi tác vụ Mỗi tác vụ có ba phiên bản: cơ bản (một yêu cầu ngắn), cải tiến (bổ sung ngữ cảnh, đối tượng, cấu trúc, định dạng đầu ra) và nâng cao (áp dụng role prompting, chain-of-thought, few-shot và ràng buộc chống suy diễn ngoài nguồn)."
          ]
        },
        {
          "pageNumber": 2,
          "imageUrl": "/assets/cosmoslio/reports/r3-p2.jpg",
          "textLines": [
            "2.1. Tác vụ 1: Tóm tắt bài báo học thuật",
            "Prompt 1A – Cơ bản Tóm tắt bài báo sau: AI-driven intrusive surveillance and loss of autonomy at work linked to psychosocial risks for employees, ILO, 2026.",
            "Prompt 1B – Cải tiến Tôi là sinh viên năm nhất cần nắm nhanh nội dung bài báo dưới đây. Hãy tóm tắt bằng tiếng Việt trong khoảng 200–250 từ, theo 5 mục: (1) Vấn đề nghiên cứu, (2) Phương pháp, (3) Kết quả chính, (4) Hạn chế, (5) Ý nghĩa/ứng dụng. Dùng ngôn ngữ dễ hiểu, giữ nguyên các thuật ngữ quan trọng kèm bản gốc tiếng Anh trong ngoặc đơn. AI-driven intrusive surveillance and loss of autonomy at work linked to psychosocial risks for employees, ILO, 2026."
          ]
        },
        {
          "pageNumber": 3,
          "imageUrl": "/assets/cosmoslio/reports/r3-p3.jpg",
          "textLines": [
            "Prompt 1C – Nâng cao (role prompting + chain-of-thought + few-shot + ràng buộc nguồn)",
            "Bạn là một trợ lý nghiên cứu có kinh nghiệm đọc và thẩm định bài báo khoa học về công nghệ và quản trị nhân sự. Hãy thực hiện theo các bước sau và hiển thị kết quả của từng bước:",
            "Bước 1 – Trích xuất: liệt kê câu hỏi nghiên cứu, phương pháp và mẫu, các phát hiện chính (kèm số liệu nếu có), hạn chế mà tác giả tự nêu.",
            "Bước 2 – Tổng hợp: viết bản tóm tắt tiếng Việt 200–250 từ dựa trên Bước 1.",
            "Bước 3 – Tự kiểm tra: đối chiếu từng ý trong bản tóm tắt với bài gốc, xóa ý nào không có trong bài. Ràng buộc: chỉ dùng thông tin có trong bài; nếu bài không đề cập mục nào, ghi “Bài báo không đề cập”; không tự thêm số liệu. Kết thúc bằng 3 từ khóa và 1 câu nhận xét về điểm mạnh/điểm yếu của nghiên cứu. AI-driven intrusive surveillance and loss of autonomy at work linked to psychosocial risks for employees, ILO, 2026."
          ]
        },
        {
          "pageNumber": 4,
          "imageUrl": "/assets/cosmoslio/reports/r3-p4.jpg",
          "textLines": [
            "2.2. Tác vụ 2: Giải thích khái niệm “Polygamy”",
            "Prompt 2A – Cơ bản Polygamy là gì?",
            "Prompt 2B – Cải tiến Hãy giải thích khái niệm “polygamy” cho sinh viên năm nhất ngành Luật, chưa có kiến thức nền về nhân học. Trình bày theo cấu trúc: (1) Định nghĩa ngắn gọn, (2) Các dạng chính, (3) Bối cảnh văn hoá – lịch sử, (4) Quy định pháp luật (có nhắc đến Việt Nam), (5) Một ví dụ minh họa. Dài khoảng 300 từ, văn phong rõ ràng, không dùng thuật ngữ khó mà không giải thích."
          ]
        },
        {
          "pageNumber": 5,
          "imageUrl": "/assets/cosmoslio/reports/r3-p5.jpg",
          "textLines": [
            "Prompt 2C – Nâng cao (role prompting + chain-of-thought + few-shot)",
            "Bạn là một giảng viên xã hội học và luật so sánh, quen giải thích khái niệm khó cho sinh viên năm nhất. Hãy giải thích “polygamy” theo từng bước suy luận: (1) đặt khái niệm trong nhóm lớn “các hình thức hôn nhân”, (2) định nghĩa và phân biệt polygyny, polyandry, group marriage, (3) giải thích vì sao hình thức này tồn tại ở một số xã hội,",
            "(4) nêu các quan điểm ủng hộ và phản đối một cách cân bằng, (5) đối chiếu với nguyên tắc hôn nhân một vợ một chồng trong Luật Hôn nhân và gia đình Việt Nam 2014, (6) đưa một phép so sánh đời thường giúp dễ nhớ, (7) kết thúc bằng 2 câu hỏi tự kiểm tra hiểu bài. Hãy giữ giọng trung lập, không đưa ý kiến cá nhân, và nói rõ phần nào là thông tin chắc chắn, phần nào còn tranh luận."
          ]
        },
        {
          "pageNumber": 6,
          "imageUrl": "/assets/cosmoslio/reports/r3-p6.jpg",
          "textLines": [
            "2.3. Tác vụ 3: Tạo bộ câu hỏi ôn tập Bài 1",
            "Prompt 3A – Cơ bản Tạo 10 câu hỏi ôn tập về Nhà nước pháp quyền xã hội chủ nghĩa Việt Nam.",
            "Prompt 3B – Cải tiến Tạo bộ 15 câu hỏi ôn tập Bài 1 “Nhà nước pháp quyền xã hội chủ nghĩa Việt Nam” cho sinh viên năm nhất môn Nhà nước và Pháp luật đại cương. Gồm 8 câu trắc nghiệm 4 lựa chọn, 4 câu đúng/sai kèm giải thích, 3 câu tự luận ngắn. Bao quát: khái niệm, đặc điểm, nguyên tắc tổ chức quyền lực nhà nước, quyền con người và quyền công dân, vai trò lãnh đạo của Đảng. Sắp xếp từ dễ đến khó, có đáp án và giải thích ngắn."
          ]
        },
        {
          "pageNumber": 7,
          "imageUrl": "/assets/cosmoslio/reports/r3-p7.jpg",
          "textLines": [
            "Prompt 3C – Nâng cao (role prompting + chain-of-thought + few-shot + phương án nhiễu có chủ đích) Bạn là giảng viên môn Nhà nước và Pháp luật đại cương, có kinh nghiệm ra đề ôn tập theo thang nhận thức Bloom. Hãy làm theo các bước:",
            "Bước 1: liệt kê 6–8 mục tiêu kiến thức cốt lõi của Bài 1 (theo giáo trình và Hiến pháp 2013).",
            "Bước 2: với mỗi mục tiêu, xác định mức nhận thức phù hợp (nhớ, hiểu, vận dụng).",
            "Bước 3: viết 15 câu hỏi (8 trắc nghiệm, 4 đúng/sai, 3 tình huống vận dụng) ánh xạ với các mục tiêu trên; phương án nhiễu phải dựa trên các nhầm lẫn thường gặp, ví dụ nhầm “phân công, phối hợp, kiểm soát” với “tam quyền phân lập tuyệt đối”.",
            "Bước 4: kiểm tra lại đáp án từng câu; nếu không chắc về một nội dung, ghi “cần đối chiếu giáo trình” thay vì đoán. Kết thúc bằng bảng ánh xạ: số câu – mục tiêu – mức nhận thức. Ví dụ mẫu về chất lượng và định dạng mong muốn: Câu 1 (Nhớ). Theo Hiến pháp 2013, quyền lực nhà nước ở Việt Nam là: A. Phân chia tuyệt đối cho ba cơ quan độc lập; B. Thống nhất, có sự phân công, phối hợp, kiểm soát giữa các cơ quan nhà nước trong thực hiện quyền lập pháp, hành pháp, tư pháp; C. Tập trung hoàn toàn vào một cá nhân; D. Phân chia theo vùng lãnh thổ. Đáp án: B. Giải thích: …"
          ]
        },
        {
          "pageNumber": 8,
          "imageUrl": "/assets/cosmoslio/reports/r3-p8.jpg",
          "textLines": [
            "3. Thử nghiệm và so sánh kết quả Cả chín prompt được chạy trên ChatGPT-6 của OpenAI, mỗi prompt trong một cuộc trò chuyện mới. Kết quả được tự chấm theo bốn tiêu chí, mỗi tiêu chí 5 điểm: Độ chính xác/bám nguồn (CX), Cấu trúc (CT), Mức phù hợp với người học (PH), Tính sử dụng ngay (SD).",
            "Bảng 2. So sánh kết quả của các phiên bản prompt",
            "Tác vụ",
            "Phiên bản",
            "CX",
            "CT",
            "PH",
            "SD",
            "Tổng /20",
            "Nhận xét chính",
            "1. Tóm tắt",
            "A – Cơ bản",
            "3",
            "2",
            "2",
            "2",
            "9/20",
            "Tóm tắt chung chung, độ dài không kiểm soát, dễ thiếu phương pháp và hạn chế",
            "1. Tóm tắt",
            "B – Cải tiến",
            "4",
            "4",
            "4",
            "4",
            "16/20 Đủ 5 mục, đúng độ dài; vẫn có thể diễn giải thêm ý ngoài bài",
            "1. Tóm tắt",
            "C– Nâng cao",
            "5",
            "5",
            "4",
            "5",
            "19/20 Có bước trích xuất và tự kiểm tra nên bám nguồn hơn; nêu rõ mục “không đề cập”; có nhận xét phản biện",
            "2. Giải thích",
            "A – Cơ bản",
            "4",
            "2",
            "2",
            "2",
            "10/20 Định nghĩa đúng nhưng ngắn, thiếu phân loại và bối cảnh Việt Nam",
            "2. Giải thích",
            "B – Cải tiến",
            "4",
            "4",
            "4",
            "4",
            "16/20 Có cấu trúc, phù hợp người mới; ví dụ còn chung chung",
            "2. Giải thích",
            "C– Nâng cao",
            "5",
            "5",
            "5",
            "4",
            "19/20 Phân biệt rõ các dạng, có đối chiếu pháp luật, giọng trung lập, có câu hỏi tự kiểm tra",
            "3. Câu hỏi",
            "A – Cơ bản",
            "3",
            "2",
            "2",
            "2",
            "9/20",
            "3. Câu hỏi",
            "B – Cải tiến",
            "4",
            "4",
            "3",
            "4",
            "15/20 Đa dạng dạng câu, có đáp án; độ khó chưa phân hoá, phương án nhiễu còn yếu",
            "3. Câu hỏi",
            "C– Nâng cao",
            "4",
            "5",
            "5",
            "5",
            "19/20 Có bảng ánh xạ mục tiêu – mức độ, phương án nhiễu bám nhầm lẫn thực tế, có câu tình huống",
            "Câu hỏi thiên về ghi nhớ, một dạng, thường không có đáp án",
            "Nhìn chung, chất lượng đầu ra tăng theo từng cấp độ prompt. Bước nhảy lớn nhất thường nằm ở khoảng cách giữa phiên bản cơ bản và cải tiến (nhờ có đối tượng và định dạng), còn phiên bản nâng cao bổ sung chiều sâu và độ tin cậy.",
            "4. Phân tích lý do một số prompt hiệu quả hơn Ngữ cảnh và đối tượng quyết định mức độ phù hợp. Prompt cơ bản không nói người học là ai nên mô hình phải đoán và thường chọn mức chung chung. Khi nêu “sinh viên năm nhất ngành Luật” (Prompt 2B), mô hình điều chỉnh từ vựng, độ sâu và ví dụ. Đây là lý do cùng một khái niệm nhưng 2B dễ dùng hơn 2A."
          ]
        },
        {
          "pageNumber": 9,
          "imageUrl": "/assets/cosmoslio/reports/r3-p9.jpg",
          "textLines": [
            "Định dạng đầu ra giúp giảm sự ngẫu nhiên. Việc quy định số mục, độ dài và thứ tự (Prompt 1B, 3B) biến yêu cầu mơ hồ thành đặc tả kiểm tra được. Kết quả vì vậy ổn định giữa các lần chạy và có thể dùng ngay làm ghi chú học tập. Chain-of-thought cải thiện tính đầy đủ và chính xác. Theo Wei et al. (2022), yêu cầu mô hình lập luận theo từng bước giúp cải thiện các tác vụ cần suy luận. Trong bài này, bước trích xuất trước khi tóm tắt (Prompt 1C) buộc mô hình tìm đủ phương pháp và số liệu trước khi nén thông tin, nên ít bỏ sót hơn; bước liệt kê mục tiêu trước khi ra câu hỏi (Prompt 3C) giúp bộ đề bao phủ nội dung thay vì dồn vào vài ý quen thuộc. Few-shot giúp “neo” phong cách và độ khó. Brown et al. (2020) cho thấy mô hình học được mẫu đầu ra từ vài ví dụ trong prompt. Câu mẫu về “quyền lực nhà nước” trong",
            "Prompt 3C làm rõ độ dài phương án, kiểu giải thích và mức nhiễu mong muốn mà mô tả bằng lời khó diễn đạt hết. Role prompting định hướng văn phong và góc nhìn, nhưng không bảo đảm đúng sự thật. Vai “giảng viên” hay “trợ lý nghiên cứu” khiến câu trả lời có cấu trúc sư phạm hơn. Tuy nhiên, vai trò không làm mô hình biết thêm kiến thức. Với Tác vụ 3, nội dung pháp luật vẫn có nguy cơ sai, nên các ràng buộc “chỉ dựa trên bài”, “ghi cần đối chiếu giáo trình khi không chắc” và bước tự kiểm tra mới là yếu tố làm tăng độ tin cậy. Dài hơn không đồng nghĩa với tốt hơn. Điều làm 1C vượt 1B không phải số chữ mà là mỗi phần của prompt có một chức năng riêng (vai, quy trình, ràng buộc, ví dụ). Prompt quá nhiều ràng buộc cũng có thể khiến kết quả cứng nhắc, hoặc mô hình sao chép sát ví dụ mẫu. Vì vậy ví dụ nên ngắn và ghi rõ “chỉ minh họa cấu trúc”.",
            "5. Tổng hợp nguyên tắc và mẹo viết prompt hiệu quả",
            "Bảng 3. Nguyên tắc viết prompt rút ra từ thực nghiệm STT",
            "Nguyên tắc",
            "Minh họa từ bài thực hành",
            "Mẹo áp dụng",
            "1",
            "Nêu rõ mục tiêu và “Sinh viên năm nhất người dùng đầu ra ngành Luật” (2B)",
            "Luôn trả lời: ai đọc, dùng để làm gì",
            "2",
            "Chỉ định cấu trúc và độ dài",
            "5 mục, 200–250 từ (1B)",
            "Đánh số các mục, nêu số từ hoặc số câu cụ thể",
            "3",
            "Chia nhiệm vụ lớn thành các bước",
            "Trích xuất → tổng hợp → tự kiểm tra (1C)",
            "Dùng “Bước 1, Bước 2…”, yêu cầu hiển thị từng bước",
            "4",
            "Cho ví dụ mẫu ngắn",
            "Câu hỏi mẫu về quyền lực 1–2 ví dụ, ghi rõ chỉ để tham nhà nước (3C) khảo định dạng",
            "5",
            "Gán vai phù hợp với nhiệm vụ",
            "Giảng viên, trợ lý nghiên cứu (1C, 2C, 3C)",
            "Chọn vai có chuyên môn liên quan, không thay cho kiểm chứng",
            "6",
            "Đặt ràng buộc để hạn chế suy diễn",
            "“Chỉ dùng thông tin có trong bài” (1C)",
            "Cho phép mô hình nói “không đề cập/không chắc”",
            "7",
            "Kiểm chứng và lặp lại",
            "Đối chiếu đáp án với giáo Coi kết quả là bản nháp, sửa trình (3C) prompt rồi chạy lại",
            "Một cấu trúc prompt có thể dùng lại cho nhiều tác vụ học tập: Vai trò → Bối cảnh/đối tượng → Nhiệm vụ theo bước → Định dạng đầu ra → Ràng buộc → Ví dụ mẫu. Với cách"
          ]
        },
        {
          "pageNumber": 10,
          "imageUrl": "/assets/cosmoslio/reports/r3-p10.jpg",
          "textLines": [
            "này, người học có thể chuyển nhanh từ một yêu cầu một dòng thành một prompt đủ chất lượng để dùng trong học tập. Danh mục tài liệu tham khảo International Labour Organization (2026) AI-driven intrusive surveillance and loss of autonomy at work linked to psychosocial risks for employees. Brown, T.B. et al. (2020) ‘Language models are few-shot learners’, Advances in Neural Information Processing Systems, 33, pp. 1877–1901. Quốc hội (2013) Hiến pháp nước Cộng hòa xã hội chủ nghĩa Việt Nam năm 2013. Hà Nội. Quốc hội (2014) Luật Hôn nhân và gia đình số 52/2014/QH13. Hà Nội. Đào Trí Úc và Hoàng Thị Kim Quế (đồng chủ biên) (2017) Giáo trình Đại cương về Nhà nước và Pháp luật. Nhà xuất bản Đại học Quốc gia Hà Nội. Wei, J. et al. (2022) ‘Chain-of-thought prompting elicits reasoning in large language models’, Advances in Neural Information Processing Systems, 35, pp. 24824–24837. White, J. et al. (2023) ‘A prompt pattern catalog to enhance prompt engineering with ChatGPT’, arXiv preprint, arXiv:2302.11382."
          ]
        }
      ]
    }
  },
  {
    "id": 4,
    "code": "04",
    "planet": "Mars",
    "title": "Ứng dụng công cụ hợp tác trực tuyến trong dự án nhóm",
    "tagline": "Báo cáo thực hành 4 • 6 trang",
    "accent": "from-sky-400 to-violet-500",
    "objective": "Vận dụng hiệu quả các công cụ cộng tác trực tuyến trong dự án nhóm (tiêu biểu là dự án video cuộc thi 'Tìm kiếm tài năng sư phạm' chủ đề 'Người giáo viên truyền cảm hứng trong thời đại mới'), đảm bảo tiến độ và sự thống nhất dữ liệu.",
    "steps": [
      {
        "code": "1.4",
        "heading": "Xác định phạm vi công việc và chuỗi nhiệm vụ cá nhân",
        "summary": "Phối hợp trong dự án video thời lượng 3–6 phút với chuỗi công việc: viết kịch bản trên Google Docs, quay cảnh và thu âm lưu trên Google Drive, dựng và hoàn thiện video bằng CapCut.",
        "bullets": [
          "Theo dõi tiến độ xuyên suốt trên Trello và lưu trữ, nộp sản phẩm hoàn chỉnh trên Google Drive."
        ]
      },
      {
        "code": "2.4",
        "heading": "Phân định chức năng rõ ràng cho từng nền tảng cộng tác",
        "summary": "Khắc phục tình trạng phân tán thông tin bằng cách quy định vai trò riêng cho mỗi công cụ.",
        "bullets": [
          "Trello quản lý nhiệm vụ, deadline và checklist đầu việc; Google Docs biên tập và góp ý kịch bản chung.",
          "Google Drive lưu trữ video thô, âm thanh, project và bản hoàn chỉnh; Zalo trao đổi nhanh và nhắc tiến độ; CapCut dựng phim và xuất bản."
        ]
      },
      {
        "code": "3.4",
        "heading": "Vận hành nhật ký nhiệm vụ và quản lý tiến độ theo ngày",
        "summary": "Duy trì cập nhật đều đặn qua các mốc công việc trong tuần thực hiện dự án (từ thảo luận ý tưởng, thiết lập bảng/thư mục chung, viết và chốt kịch bản đến quay phim, lồng tiếng, dựng bản demo và xuất bản FINAL).",
        "bullets": [
          "Gắn mô tả, hạn chót, checklist và đường dẫn tệp liên quan trực tiếp trên các thẻ nhiệm vụ."
        ]
      },
      {
        "code": "4.4",
        "heading": "Cộng tác soạn thảo và phản hồi có cấu trúc trên tài liệu chung",
        "summary": "Trình bày kịch bản rõ phân cảnh và hiệu ứng để thuận lợi cho khâu quay và hậu kỳ.",
        "bullets": [
          "Sử dụng tính năng bình luận để thành viên góp ý từng phân đoạn và thống nhất phiên bản chốt."
        ]
      },
      {
        "code": "5.4",
        "heading": "Tổ chức cây thư mục và quy ước đặt tên trên không gian lưu trữ chung",
        "summary": "Sắp xếp tài nguyên video, âm thanh và bản dựng theo từng giai đoạn rõ ràng.",
        "bullets": [
          "Phân tách các thư mục như 01_Lồng tiếng, 02_Video demo, 03_Final version và phân quyền truy cập hợp lý."
        ]
      },
      {
        "code": "6.4",
        "heading": "Rà soát chất lượng bản hoàn chỉnh và đồng bộ bài nộp",
        "summary": "Kiểm tra ghép cảnh, phụ đề và chất lượng xuất tệp trước khi đưa vào thư mục hoàn thiện.",
        "bullets": [
          "Đảm bảo mọi thành viên đều tiếp cận được nguồn tư liệu thống nhất và đúng tiến độ đã cam kết."
        ]
      }
    ],
    "summary": "Bài 4 giúp mình nhận ra công cụ tốt chỉ phát huy tối đa khi cả nhóm thống nhất quy ước sử dụng ngay từ đầu—từ đặt tên tệp, phân quyền đến thời hạn phản hồi. Khi mọi kênh có chức năng rõ ràng, việc hợp tác online trở nên nhịp nhàng và ít sai sót hơn hẳn.",
    "planetConfig": {
      "r": 365,
      "size": 66,
      "a": 95,
      "w": 1.4,
      "c": "#fb923c",
      "sp": 60,
      "ring": false
    },
    "report": {
      "pdfUrl": "/assets/aistudio/26040002_BuiPhuongAnh_BC4__ng_d_ng_c_ng_c__h_p_t_c_tr_c_tuy_n_trong_d___n_nh_m_40162282.pdf",
      "downloadName": "26040002_BuiPhuongAnh_BC4_Ung_dung_cong_cu_hop_tac_truc_tuyen_trong_du_an_nhom.pdf",
      "originalFileName": "26040002_BuiPhuongAnh_BC4 Ứng dụng công cụ hợp tác trực tuyến trong dự án nhóm.pdf",
      "pageCount": 6,
      "pages": [
        {
          "pageNumber": 1,
          "imageUrl": "/assets/cosmoslio/reports/r4-p1.jpg",
          "textLines": [
            "Họ và tên sinh viên: Bùi Phương Anh",
            "Mã sinh viên: 26040002",
            "BÁO CÁO THỰC HÀNH 4 Ứng dụng công cụ hợp tác trực tuyến trong dự án nhóm Dự án: Video tham dự vòng sơ loại cuộc thi “Tìm kiếm tài năng sư phạm”",
            "1. Tổng quan dự án và vai trò cá nhân Trong khuôn khổ cuộc thi “Tìm kiếm tài năng sư phạm”, nhóm chúng tôi thực hiện một video tham dự vòng sơ loại với thời lượng từ 3 đến 6 phút xoay quanh chủ đề “Người giáo viên truyền cảm hứng trong thời đại mới”. Trong 1 tuần cuối thực hiện dự án, nhóm chủ yếu làm việc online và ứng dụng các công cụ hỗ trợ để đảm bảo tiến độ và tối ưu hóa hiệu quả công việc. Trong dự án, tôi phụ trách chuỗi công việc bao gồm: (1) viết kịch bản trên Google Docs; (2) quay các cảnh được phân công và thu âm lời thoại, lưu trữ toàn bộ trên Google Drive; (3) dựng và hoàn thiện video bằng CapCut. Sơ đồ khối lượng công việc cá nhân của tôi như sau: Theo dõi tiến độ (Trello) Viết kịch bản (Google Docs)",
            "→",
            "Video, thu âm (Google Drive)",
            "→",
            "Dựng phim CapCut",
            "Lưu trữ và nộp → sản phẩm dự thi (Google Drive)",
            "2. Thiết lập và sử dụng công cụ",
            "2.1. Các công cụ được sử dụng Nhóm công cụ",
            "Công cụ",
            "Mục đích",
            "Vai trò của tôi Tạo và quản lý 7 thẻ nhiệm vụ cá nhân (T1–T7), cập nhật tiến độ hằng ngày",
            "Quản lý dự án",
            "Trello",
            "Phân chia công việc, đặt ra deadlines, theo dõi tiến độ chung",
            "Soạn thảo cộng tác",
            "Google Docs",
            "Viết kịch bản, cả nhóm Người viết chính, tiếp nhận và cùng xem và góp ý xử lý bình luận, chốt kịch bản",
            "Lưu trữ, chia sẻ tệp",
            "Google Drive",
            "Lưu video thô, âm thanh, project, bản hoàn chỉnh",
            "Thiết kế cây thư mục và quy tắc đặt tên cho phần tôi phụ trách; phân quyền",
            "Giao tiếp nhóm",
            "Zalo",
            "Thảo luận, nhắc deadlines",
            "Báo cáo tiến độ, hỏi đáp, hỗ trợ thành viên khác",
            "Công cụ chuyên môn",
            "CapCut",
            "Dựng video",
            "Hỗ trợ ghép cảnh, làm phụ đề, xuất bản hoàn chỉnh rồi upload lên Drive"
          ]
        },
        {
          "pageNumber": 2,
          "imageUrl": "/assets/cosmoslio/reports/r4-p2.jpg",
          "textLines": [
            "2.2. Thiết lập tài khoản và tối ưu không gian làm việc",
            "• Tài khoản cá nhân đầy đủ thông tin: tôi dùng một tài khoản Google duy nhất để đăng nhập Trello, Google Docs và Google Drive, cập nhật tên thật để thực hiện mọi đóng góp (bình luận, chỉnh sửa, thêm thẻ mới...).",
            "• Tối ưu bảng Trello: bảng gồm 7 cột, mỗi cột tương ứng với nhiệm vụ trong ngày; mỗi thẻ gắn nhãn màu khác nhau để phân biệt.",
            "• Kết nối giữa các công cụ: bật chế độ “Power-Ups” trên Trello, tích hợp tự động với Google Drive; đồng thời, các link Trello, link kịch bản trên Google Docs, link thư mục lưu trữ trên Google Drive đều được gửi lên nhóm chat Zalo và ghim lại để các thành viên cùng nhau truy cập, cập nhật tiến độ bất cứ lúc nào.",
            "Hình 1,2. Minh chứng tích hợp tự động và kết hợp các công cụ khác nhau (Trello, Zalo, Google Docs, Google Drive)",
            "3. Nhật ký thực hiện nhiệm vụ cá nhân trong 1 tuần",
            "3.1. Tổng quan công việc Ngày",
            "Nhiệm vụ (thẻ Trello)",
            "Công cụ",
            "Kết quả",
            "22/10",
            "Thảo luận ý tưởng → Dàn ý kịch bản → Thiết lập bảng Trello → Tạo thư mục Drive để lưu trữ chung (cả nhóm cùng thực hiện)",
            "Trello, Docs, Drive, Zalo",
            "Hình thành mối liên hệ giữa các thành viên, thiết lập không gian làm việc chung",
            "23/10",
            "Viết kịch bản chi tiết",
            "Google Docs",
            "Hoàn thành kịch bản đề xuất",
            "24/10",
            "Tiếp nhận góp ý, chỉnh sửa kịch bản",
            "Docs, Trello, Zalo",
            "Chốt kịch bản",
            "25/10",
            "Quay các cảnh được phân công tại ULIS",
            "Drive",
            "Video thô tải lên thư mục “TNSP”"
          ]
        },
        {
          "pageNumber": 3,
          "imageUrl": "/assets/cosmoslio/reports/r4-p3.jpg",
          "textLines": [
            "Ngày",
            "Nhiệm vụ (thẻ Trello)",
            "Công cụ",
            "Kết quả",
            "26/10",
            "Thu âm lời thoại",
            "Drive",
            "File thu âm các phân đoạn của mình tải lên thư mục “01_Lồng tiếng”",
            "27/10",
            "Dựng video trên CapCut",
            "CapCut, Drive",
            "Bản demo video lưu tại “02_Video demo”",
            "28/10",
            "Chỉnh sửa video, thêm phụ đề, xuất và lưu trữ trên drive, nộp bài",
            "CapCut, Drive",
            "Bản FINAL video lưu tại “03_Final version”",
            "Bảng 1. Tổng hợp nhiệm vụ cá nhân",
            "3.2. Tự quản lý nhiệm vụ trên Trello Nhóm trưởng tạo 7 thẻ trên Trello để các thành viên theo dõi tiến độ, đánh dấu khi nhiệm vụ cá nhân được hoàn thành. 100% thẻ đều có mô tả, deadline và checklist các đầu việc nhỏ, link tệp liên quan được đính kèm ngay trong thẻ.",
            "Hình 3,4. Minh chứng sử dụng công cụ quản lý",
            "3.3. Soạn và chỉnh sửa kịch bản trên Google Docs Kịch bản được trình bày dạng văn xuôi, ghi rõ các phân cảnh và hiệu ứng liên quan để việc biên tập, hậu kỳ diễn ra thuận lợi. Mở quyền bình luận để các thành viên vào đề xuất thay đổi cho các phân đoạn trong kịch bản.",
            "Hình 5. Minh chứng quá trình viết kịch bản và trao đổi cùng các thành viên trên Google Docs"
          ]
        },
        {
          "pageNumber": 4,
          "imageUrl": "/assets/cosmoslio/reports/r4-p4.jpg",
          "textLines": [
            "3.4. Tổ chức và lưu trữ tệp trên Google Drive Cả nhóm thống nhất thiết lập thư mục nhiều cấp, cho phép các thành viên tải tệp lên và quy ước cách đặt tên để các file video, âm thanh không bị lẫn: TNSP (viết tắt của “Tài năng sư phạm”) ├── 01_Lồng tiếng ├── 02_Video demo ├── 03_Final └── Các shoot quay được up trong không gian chung",
            "Hình 6. Lưu trữ tệp và đặt tên tệp trên Google Drive",
            "3.5. Tương tác, thảo luận trên công cụ giao tiếp Trên nhóm chat Zalo, tôi chủ động đăng tin báo tiến độ công việc, gửi link sản phẩm cá nhân để mọi người xem và góp ý. Trong vòng 1 tuần, tôi duy trì tương tác ≥ 10 lượt để báo cáo tiến độ của mình. Ngoài nhiệm vụ cá nhân, tôi cũng đóng góp tích cực cho các công việc chung: góp ý cho các thành viên, nhắc nhở công việc, hỗ trợ biên tập video,....",
            "Hình 7,8. Minh chứng đóng góp tích cực cho dự án nhóm"
          ]
        },
        {
          "pageNumber": 5,
          "imageUrl": "/assets/cosmoslio/reports/r4-p5.jpg",
          "textLines": [
            "4. Phân tích hiệu quả của công cụ với công việc cá nhân Công cụ",
            "Ưu điểm",
            "Hạn chế",
            "Trello",
            "Trực quan, nhìn thấy ngay các đầu việc cần làm; nhãn màu và checklist giúp việc theo dõi tiến độ trở nên rõ ràng.",
            "Công cụ không quá phổ biến, bản thân chưa quen cách sử dụng.",
            "Google Docs",
            "Công cụ phổ biến, dễ sử dụng, cho phép các thành viên cùng nhận xét và chỉnh sửa online.",
            "Chế độ hiển thị và các bước thao tác trên điện thoại chưa tối ưu, thích hợp sử dụng trên máy tính.",
            "Google Drive",
            "Dung lượng miễn phí có hạn Rất thích hợp để lưu trữ và chia trong khi các video lại rất nặng, sẻ vì có thể truy cập từ mọi thiết tốc độ tải phụ thuộc mạng; dễ bị, cho phép người dùng xem nội trở nên lộn xộn nếu không tuân dung mà không cần tải file nặng. thủ quy tắc.",
            "Nhóm chat Zalo",
            "Ứng dụng phổ biến, có các tính năng tạo nhắc hẹn, tạo bình chọn,... khá tiện lợi.",
            "Thông tin trôi nhanh, khó tìm lại; dễ lẫn quyết định quan trọng với trò chuyện thông thường.",
            "Bảng 2. Đánh giá ưu điểm và hạn chế của từng công cụ Nhận xét chung: việc dùng đồng bộ các công cụ giúp tôi biết rõ phải làm gì và làm đến đâu, giảm thời gian hỏi lại thông tin, đồng thời minh bạch phần đóng góp của từng người. Hiệu quả cao nhất đạt được khi các công cụ có sự kết nối với nhau (thẻ Trello ↔ link Docs/Drive ↔ thông báo trong nhóm chat) thay vì các tin nhắn rời rạc.",
            "5. Thách thức khi làm việc nhóm và cách giải quyết Trong quá trình thực hiện dự án, nhóm gặp phải một số khó khăn liên quan đến công tác phối hợp, quản lý dữ liệu và kiểm soát tiến độ. Để khắc phục, tôi đã chủ động đề xuất và triển khai một số giải pháp nhằm nâng cao hiệu quả phối hợp giữa các thành viên, hạn chế sai sót và đảm bảo tiến độ chung của dự án. Cụ thể:",
            "Thách thức 1: Khó khăn trong theo dõi thời hạn và nhắc nhở nhiệm vụ.",
            "Mặc dù Trello hỗ trợ phân công và thiết lập thời hạn cho từng đầu việc, việc phụ thuộc hoàn toàn vào nền tảng này khiến một số thành viên dễ bỏ lỡ thông báo, dẫn đến nguy cơ chậm tiến độ. Để khắc phục, tôi kết hợp Trello với Zalo bằng cách thiết lập nhắc hẹn trên Zalo đối với những nhiệm vụ quan trọng, đồng thời chủ động nhắc nhở các thành viên phụ trách trước thời hạn hoàn thành 24h. Nhờ đó, cả nhóm hoàn thành kịp thời deadline, hạn chế tình trạng quá hạn và đảm bảo tiến độ chung của dự án.",
            "Thách thức 2: Khó khăn trong quản lý dữ liệu đa phương tiện.",
            "Số lượng lớn tệp quay và thu âm quá lớn nên dù đã quy ước cách đặt tên thống nhất, việc tìm kiếm dữ liệu phục vụ hậu kỳ vẫn tốn khá nhiều thời gian. Tôi chủ động đề xuất các thành viên cùng nhau xem lại các cảnh quay và đánh dấu lại"
          ]
        },
        {
          "pageNumber": 6,
          "imageUrl": "/assets/cosmoslio/reports/r4-p6.jpg",
          "textLines": [
            "những cảnh có thể sử dụng, đồng thời xóa bớt những cảnh quay hỏng. Nhờ vậy, việc lưu trữ và truy xuất dữ liệu trở nên thuận tiện, tiết kiệm thời gian dựng video.",
            "Thách thức 3: Giới hạn dung lượng của các công cụ lưu trữ.",
            "Số lượng tệp video và âm thanh có dung lượng lớn khiến không gian lưu trữ trên Google Drive nhanh chóng bị thu hẹp, gây khó khăn cho việc chia sẻ và quản lý dữ liệu. Để giải quyết, tôi đề xuất nén các tệp video khi phù hợp, loại bỏ những bản quay không cần thiết và phân loại dữ liệu theo mức độ ưu tiên. Đồng thời, nhóm thống nhất chỉ lưu trữ các phiên bản cuối cùng trên thư mục dùng chung và sao lưu những dữ liệu quan trọng. Nhờ đó, dung lượng được sử dụng hiệu quả hơn mà vẫn đảm bảo các tài liệu cần thiết cho quá trình hậu kỳ.",
            "6. Kết luận và bài học kinh nghiệm Qua quá trình tham gia và triển khai dự án, tôi đã hoàn thành các nhiệm vụ cá nhân đúng thời hạn, đồng thời đảm bảo các sản phẩm và tiến độ công việc được cập nhật đầy đủ trên những không gian làm việc chung. Quan trọng hơn, quá trình này giúp tôi nhận thức rõ hơn về vai trò của kỹ năng quản lý công việc, phối hợp nhóm và sử dụng công nghệ trong môi trường làm việc cộng tác. Từ những trải nghiệm thực tế, tôi rút ra ba bài học chính:",
            "Thứ nhất, cần thiết lập quy tắc và quy trình làm việc thống nhất ngay từ đầu. Việc lựa chọn những công cụ phù hợp chỉ là điều kiện ban đầu, bởi hiệu quả cộng tác còn phụ thuộc vào cách các thành viên sử dụng chúng. Những quy ước tưởng chừng nhỏ như cách đặt tên tệp, chia sẻ quyền chỉnh sửa, đóng góp ý kiến hay thời hạn phản hồi đều có ảnh hưởng trực tiếp đến chất lượng và tiến độ công việc. Vì vậy, việc thống nhất nguyên tắc và quy trình ngay từ đầu sẽ giúp hạn chế những sai sót không đáng có, giúp các thành viên cộng tác tốt hơn.",
            "Thứ hai, cần xây dựng hệ thống quản lý thông tin khoa học và phân định rõ chức năng của từng nền tảng. Trong quá trình làm việc nhóm, thông tin nếu bị phân tán trên nhiều công cụ mà không có quy ước cụ thể sẽ dễ dẫn đến thất lạc, trùng lặp và khó kiểm soát. Tôi nhận thấy mỗi nền tảng nên đảm nhiệm một chức năng chính: Trello quản lý nhiệm vụ và tiến độ, Google Docs biên tập nội dung, Google Drive lưu trữ dữ liệu và Zalo hỗ trợ trao đổi, nhắc nhở. Cách tổ chức này không chỉ giúp việc tìm kiếm và truy xuất thông tin thuận tiện hơn mà còn đảm bảo mọi thành viên có thể tiếp cận nguồn dữ liệu thống nhất, từ đó nâng cao tính minh bạch và hiệu quả công việc.",
            "Thứ ba, tinh thần chủ động và trách nhiệm cá nhân là yếu tố quan trọng quyết định hiệu quả làm việc nhóm. Hoàn thành nhiệm vụ được giao đúng hạn không đồng nghĩa với việc đã hoàn thành toàn bộ trách nhiệm đối với dự án. Mỗi thành viên cần chủ động cập nhật tiến độ, kịp thời thông báo những khó khăn phát sinh và sẵn sàng hỗ trợ đồng đội khi cần thiết. Qua dự án, tôi nhận ra rằng khả năng đánh giá vấn đề, đưa ra quan điểm và phối hợp với các thành viên khác không chỉ thể hiện tinh thần trách nhiệm, nâng cao chất lượng công việc mà còn giúp bản thân rèn luyện tính kỷ luật và năng lực lãnh đạo trong tương lai."
          ]
        }
      ]
    }
  },
  {
    "id": 5,
    "code": "05",
    "planet": "Jupiter",
    "title": "Sử dụng công cụ AI tạo sinh trong sáng tạo nội dung số",
    "tagline": "Báo cáo thực hành 5 • 8 trang",
    "accent": "from-pink-400 to-indigo-500",
    "objective": "Vận dụng chuỗi công cụ AI tạo sinh kết hợp biên tập thủ công để thiết kế infographic 'Tổng quan về English Medium Instruction (EMI)' cho học sinh THPT và sinh viên năm nhất, đồng thời đảm bảo chất lượng thẩm mỹ, tính chính xác và đạo đức số.",
    "steps": [
      {
        "code": "1.4",
        "heading": "Xây dựng cấu trúc và tinh gọn nội dung với Google Gemini",
        "summary": "Xác định mục tiêu truyền thông và chia nội dung infographic thành 5 phần mạch lạc, dễ đọc.",
        "bullets": [
          "Bao gồm khái niệm, ứng dụng, lợi ích, thách thức tại Việt Nam và triển vọng của EMI."
        ]
      },
      {
        "code": "2.4",
        "heading": "Tạo hình ảnh minh họa ẩn dụ với công cụ tạo ảnh AI",
        "summary": "Mô tả ý tưởng, màu sắc và phong cách chủ đạo để tạo hình minh họa phù hợp chủ đề giáo dục.",
        "bullets": [
          "Lựa chọn và điều chỉnh vị trí, kích thước hình ảnh để tăng tính trực quan mà không làm rối bố cục."
        ]
      },
      {
        "code": "3.4",
        "heading": "Khám phá bố cục và hoàn thiện thiết kế trên Canva AI",
        "summary": "So sánh các phương án gợi ý bố cục, bảng màu và biểu tượng để chọn mẫu dễ theo dõi nhất.",
        "bullets": [
          "Tinh chỉnh thủ công các chi tiết còn lệch, cỡ chữ hoặc lỗi hiển thị để đảm bảo tính cân đối."
        ]
      },
      {
        "code": "4.4",
        "heading": "Kiểm chứng thông tin và duy trì tỷ lệ đóng góp chủ động",
        "summary": "Đối chiếu số liệu và bối cảnh chính sách với nguồn chính thống thay vì sao chép nguyên vẹn gợi ý từ AI.",
        "bullets": [
          "Duy trì tỷ lệ đóng góp cá nhân khoảng 60% (chọn lọc, kiểm chứng, biên tập, hoàn thiện thiết kế) so với khoảng 40% hỗ trợ tạo nháp/gợi ý ban đầu của AI."
        ]
      },
      {
        "code": "5.4",
        "heading": "Tuân thủ bản quyền hình ảnh và bảo vệ quyền riêng tư",
        "summary": "Kiểm soát nguồn gốc tài nguyên hình ảnh và thông tin cá nhân trong suốt quá trình thiết kế.",
        "bullets": [
          "Tuân thủ điều khoản cấp phép của nền tảng và ghi chú nguồn gốc rõ ràng; tuyệt đối không đưa ảnh hay thông tin cá nhân của giáo viên, học sinh vào công cụ AI khi chưa được phép."
        ]
      },
      {
        "code": "6.4",
        "heading": "Minh bạch hóa vai trò công cụ và đánh giá tổng thể",
        "summary": "Công khai các công cụ sử dụng ở từng khâu để phân biệt rõ phần hỗ trợ kỹ thuật và phần biên tập cá nhân.",
        "bullets": [
          "Đánh giá ưu – nhược điểm bổ trợ lẫn nhau giữa các công cụ để áp dụng hiệu quả cho các sản phẩm số tiếp theo."
        ]
      }
    ],
    "summary": "Qua dự án infographic về EMI ở Bài 5, mình rút ra rằng giá trị của một sản phẩm nội dung số nằm ở quá trình sàng lọc, kiểm chứng và ra quyết định của người làm. AI giúp tăng tốc độ tạo nháp và hình ảnh, còn sự chỉn chu và chuẩn xác đến từ việc tự tay biên tập.",
    "planetConfig": {
      "r": 465,
      "size": 120,
      "a": 160,
      "w": 1,
      "c": "#fdba74",
      "sp": 25,
      "ring": false
    },
    "report": {
      "pdfUrl": "/assets/aistudio/26040002_B_i_Ph__ng_Anh_Bc_5_S__d_ng_c_ng_c__AI_t_o_sinh_trong_s_ng_t_o_n_i_dung_s__7bddc095.pdf",
      "downloadName": "26040002_BuiPhuongAnh_BC5_Su_dung_cong_cu_AI_tao_sinh_trong_sang_tao_noi_dung_so.pdf",
      "originalFileName": "26040002_Bùi Phương Anh_Bc 5 Sử dụng công cụ AI tạo sinh trong sáng tạo nội dung số.pdf",
      "pageCount": 8,
      "pages": [
        {
          "pageNumber": 1,
          "imageUrl": "/assets/cosmoslio/reports/r5-p1.jpg",
          "textLines": [
            "Họ và tên sinh viên: Bùi Phương Anh",
            "Mã sinh viên: 26040002",
            "BÁO CÁO THỰC HÀNH 5 SỬ DỤNG CÔNG CỤ AI TẠO SINH TRONG SÁNG TẠO NỘI DUNG SỐ Dự án: Thiết kế infographic “Tổng quan về English Medium Instruction (EMI)”",
            "I. Giới thiệu dự án English Medium Instruction (EMI) là mô hình giảng dạy các môn học (Toán, Khoa học, Vật lý,...) bằng tiếng Anh trong môi trường mà tiếng Anh không phải ngôn ngữ mẹ đẻ. Từ năm 2025, EMI ngày càng nhận được sự quan tâm tại Việt Nam trong bối cảnh Nghị quyết 71-NQ/ TW và Quyết định 2371/QĐ-TTg đặt mục tiêu từng bước đưa tiếng Anh trở thành ngôn ngữ thứ hai trong trường học. Tuy nhiên, bản chất của EMI cũng như việc phân biệt mô hình này với việc học Tiếng Anh thông thường vẫn còn khá xa lạ với cả người dạy và người học. Xuất phát từ thực tiễn đó, tôi lựa chọn thực hiện dự án thiết kế infographic với chủ đề “Tổng quan về English Medium Instruction (EMI)”. Sản phẩm hệ thống hóa 5 nội dung cốt lõi theo bố cục tuyến tính từ trên xuống: khái niệm, ứng dụng thực tiễn, ưu điểm, thách thức tại Việt Nam và triển vọng phát triển. Bằng cách ưu tiên ngôn ngữ cô đọng kết hợp yếu tố trực quan, dự án không chỉ tối ưu hóa trải nghiệm tiếp nhận thông tin mà còn mang đến cho người xem một góc nhìn khách quan: EMI mở ra nhiều cơ hội trong giáo dục, song chỉ có thể phát huy hiệu quả khi được triển khai với những điều kiện phù hợp.",
            "Hình 1. Sản phẩm infographic Link infographic:",
            "26040002_Bùi Phương Anh_Báo cáo thực hành 5.png"
          ]
        },
        {
          "pageNumber": 2,
          "imageUrl": "/assets/cosmoslio/reports/r5-p2.jpg",
          "textLines": [
            "II. Các công cụ AI tạo sinh được sử dụng Ba công cụ AI tạo sinh được kết hợp theo một quy trình nối tiếp: Google Gemini xây dựng nội dung infographic bằng văn bản, DALL·E tạo hình minh họa, Canva AI (Magic Design) gợi ý bố cục và hỗ trợ hoàn thiện thiết kế. Kết quả từ mỗi bước là cơ sở để thực hiện bước tiếp theo, giúp các thành phần của infographic có sự thống nhất và liên kết với nhau.",
            "1. Công cụ AI tạo văn bản: Google Gemini Ở giai đoạn đầu, tôi sử dụng Gemini để xác định các nội dung chính và cô đọng thông tin thành những câu ngắn, dễ hiểu, phù hợp với không gian của infographic. Cụ thể, Gemini hỗ trợ đề xuất các nhóm thông tin cần thiết, rút gọn cách diễn đạt và đóng vai trò phản biện để giúp tôi phát hiện những nội dung có thể chưa chính xác hoặc chưa được cập nhật.",
            "Prompt 1:",
            "“Hãy gợi ý các nhóm nội dung chính cần có trong một infographic giới thiệu tổng quan về English Medium Instruction (EMI) cho học sinh THPT và sinh viên năm đầu ở Việt Nam, gồm: khái niệm, ứng dụng trong giáo dục, ưu điểm, thách thức trong bối cảnh Việt Nam, triển vọng.”",
            "Hình 2,3,4. Minh chứng prompt 1 với Google Gemini",
            "Prompt 2:",
            "“Viết nội dung cho từng nhóm trên, mỗi nhóm tối đa 40 từ, dùng câu ngắn, dễ hiểu.",
            "Với thông tin về chính sách hoặc số liệu, ghi rõ nguồn; nếu không chắc chắn hãy đánh dấu “cần kiểm chứng”.”"
          ]
        },
        {
          "pageNumber": 3,
          "imageUrl": "/assets/cosmoslio/reports/r5-p3.jpg",
          "textLines": [
            "Hình 5. Minh chứng prompt 2 với Google Gemini Kết quả nhận được:",
            "Từ Prompt 1, Gemini đề xuất năm nhóm nội dung chính, trùng với cấu trúc tôi mong muốn. Từ đó, prompt 2 rút gọn ngôn ngữ sao cho cô động, xúc tích, phù hợp với tính chất của infographic. Kết quả kết hợp đã hoàn thiện nội dung của infographic:",
            "● 1. Khái niệm EMI là việc dạy các môn chuyên ngành (Toán, Kinh tế, CNTT...) bằng tiếng Anh tại quốc gia không nói tiếng Anh bản xứ. Ở đây, tiếng Anh là công cụ tiếp thu kiến thức, khác với tiết học tiếng Anh thông thường.",
            "● 2. Ứng dụng trong giáo dục Tại Việt Nam, EMI phổ biến ở các chương trình Tiên tiến, Chất lượng cao bậc Đại học và hệ song bằng, tích hợp ở bậc THPT. Học sinh, sinh viên dùng giáo trình gốc, nghe giảng và làm bài thi hoàn toàn bằng tiếng Anh.",
            "● 3. Ưu điểm EMI giúp bạn phát triển năng lực kép: vừa nắm vững kiến thức chuyên môn chuẩn quốc tế, vừa thành thạo tiếng Anh học thuật. Nhờ đó, người học dễ tiếp cận tài liệu gốc, săn học bổng du học và cạnh tranh việc làm toàn cầu.",
            "● 4. Thách thức tại Việt Nam Người học thường gặp \"cú sốc ngôn ngữ\" do thiếu từ vựng chuyên ngành và quen học ngữ pháp thụ động ở phổ thông. Ngoài ra, sự chênh lệch trình độ đầu vào của sinh viên và thiếu giảng viên chuẩn EMI cũng là rào cản lớn.",
            "● 5. Triển vọng EMI là xu thế tất yếu theo Đề án Ngoại ngữ Quốc gia (Quyết định 2080/QĐ-TTg của Thủ tướng Chính phủ) nhằm từng bước đưa tiếng Anh thành ngôn ngữ thứ hai trong trường học (Kết luận 91-KL/TW của Bộ Chính trị, 2024)."
          ]
        },
        {
          "pageNumber": 4,
          "imageUrl": "/assets/cosmoslio/reports/r5-p4.jpg",
          "textLines": [
            "2. Công cụ AI tạo hình ảnh: DALL·E Sau khi hoàn thiện nội dung, tôi sử dụng DALL·E để tạo hai hình minh họa chính:",
            "(1) hình ảnh đặt ở đầu infographic, mô tả một lớp học trong đó các môn chuyên ngành được giảng dạy bằng tiếng Anh; (2) hình ảnh ẩn dụ thể hiện thách thức về khoảng cách ngôn ngữ. Để đảm bảo tính thống nhất, tôi yêu cầu hình ảnh sử dụng phong cách đồ họa phẳng (flat vector), kết hợp ba màu chủ đạo xanh navy, xanh ngọc và cam, đồng thời không chứa chữ để tránh lỗi văn bản do AI tạo ra. Phần chữ sẽ được bổ sung và chỉnh sửa trực tiếp trên Canva.",
            "Prompt 1 (hình chủ đạo):",
            "“Create a modern educational illustration of students in Vietnam attending a lesson taught in English: a lecturer, a digital screen with science and math symbols, books, laptops and speech bubbles with abstract symbols. Flat vector style, navy blue, teal and orange palette, no text, no logos.”",
            "Hình 6. Minh chứng prompt 1 với DALL·E",
            "Prompt 2 (hình ẩn dụ thách thức):",
            "“Create a conceptual flat vector illustration of a stone bridge with missing steps over a river, a student with a backpack on one side and a glowing book and globe on the other, representing the language gap when learning through English. Same palette, no text.”"
          ]
        },
        {
          "pageNumber": 5,
          "imageUrl": "/assets/cosmoslio/reports/r5-p5.jpg",
          "textLines": [
            "Hình 7. Minh chứng prompt 2 với DALL·E Kết quả nhận được:",
            "DALL·E tạo ra các hình minh họa có phong cách hiện đại, thể hiện được những yếu tố chính như lớp học, sách vở và các biểu tượng liên quan đến tiếng Anh, khoa học. Đặc biệt, hình ảnh ẩn dụ chiếc cầu truyền tải ý tưởng về khoảng cách ngôn ngữ một cách trực quan, giúp người xem dễ hình dung hơn. Tuy nhiên, một số hình ảnh vẫn có những hạn chế như chi tiết khuôn mặt và bàn tay chưa tự nhiên, một số ký hiệu chưa rõ ý nghĩa và màu sắc chưa hoàn toàn đồng nhất với bảng màu đã lựa chọn. Vì vậy, tôi không sử dụng hình ảnh do AI tạo ra ngay ở dạng ban đầu mà chủ động chọn lọc, cắt ghép và điều chỉnh màu sắc trước khi đưa vào thiết kế trên Canva.",
            "3. Công cụ AI hỗ trợ thiết kế: Canva AI (Magic Design)",
            "Sau khi hoàn thiện nội dung và hình minh họa, tôi sử dụng Canva AI (Magic Design) để tìm kiếm bố cục phù hợp. Vì cách sắp xếp ảnh hưởng trực tiếp đến khả năng đọc và ghi nhớ thông tin, tôi dùng công cụ này để tham khảo các mẫu thiết kế có thể chia nội dung thành năm phần rõ ràng, đồng thời gợi ý cách bố trí tiêu đề, văn bản và hình ảnh. Ngoài ra, Canva AI còn hỗ trợ đề xuất màu sắc và biểu tượng phù hợp với chủ đề giáo dục. Tuy nhiên, tôi vẫn chủ động lựa chọn và điều chỉnh bố cục để đảm bảo tính thống nhất, dễ theo dõi và phù hợp với nội dung infographic.",
            "Prompt sử dụng:",
            "“Create a modern vertical infographic about English Medium Instruction (EMI) in education with 5 sections: concept, applications, benefits, challenges in Vietnam, outlook. Navy blue and orange color palette, clean icons, suitable for students.” Canva AI đề xuất nhiều phương án thiết kế với cách phân chia nội dung và phối màu khác nhau. Tôi đánh giá các mẫu dựa trên một số tiêu chí: tiêu đề cần nổi bật, năm phần nội dung được phân chia rõ ràng, cỡ chữ dễ đọc và màu sắc hài hòa, không gây rối mắt. Sau khi so sánh, tôi lựa chọn mẫu có bố cục đơn giản, dễ theo dõi và phù hợp nhất với lượng thông tin cần trình bày, sau đó tiếp tục điều chỉnh để hoàn thiện infographic."
          ]
        },
        {
          "pageNumber": 6,
          "imageUrl": "/assets/cosmoslio/reports/r5-p6.jpg",
          "textLines": [
            "Hình 8. Minh chứng prompt và chỉnh sửa trực tiếp với Canva AI",
            "III. Quá trình chỉnh sửa và tích hợp đầu ra của AI Tôi không sao chép toàn bộ đầu ra từ AI mà chủ động chọn lọc, chỉnh sửa và hoàn thiện từng thành phần nhằm bảo đảm infographic dễ đọc, chính xác và thống nhất. Các đóng góp cụ thể của tôi gồm:",
            "● Nội dung: Lựa chọn chủ đề, đưa ra định hướng chính, đối chiếu dữ liệu do AI đề xuất với nguồn chính thống để đảm bảo thông tin truyền đạt là chính xác.",
            "● Hình ảnh: Yêu cầu màu sắc theo bảng màu phù hợp, cung cấp ý nghĩa cũng như phong cách chủ đạo của bức hình. Điều chỉnh vị trí và kích thước ở sản phẩm cuối cùng để bảo đảm tính trực quan mà không gây rối bố cục.",
            "● Thiết kế: Tham khảo bố cục do AI gợi ý nhưng có sự điều chỉnh để đảm bảo tính cân đối. Tinh chỉnh thủ công những lỗi thiết kế của AI như sai chính tả, lệch hình ảnh, mờ nét,... Tỷ lệ đóng góp ước tính:",
            "● AI - 40%: gợi ý nội dung, rút gọn bản nháp, tạo hình ảnh sơ bộ và đề xuất bố cục",
            "● Bản thân tôi - 60%: chọn lọc, kiểm chứng, biên soạn lại, bổ sung thông tin chính sách, xử lý hình ảnh và trực tiếp hoàn thiện thiết kế. Với mọi sản phẩm, tôi luôn hướng đến tỷ lệ đóng góp cá nhân từ 50% trở lên, thể hiện vai trò chủ động trong việc kiểm soát nội dung và chất lượng sản phẩm cuối cùng.",
            "IV. So sánh kết quả từ các công cụ AI khác nhau Công cụ AI",
            "Điểm mạnh",
            "Hạn chế",
            "Google Gemini",
            "Đề xuất nhanh năm nhóm nội dung; rút gọn thành câu ngắn theo giới hạn từ.",
            "Phần bối cảnh Việt Nam còn chung chung; có thể thiếu hoặc chưa cập nhật văn bản chính sách; cần đối chiếu nguồn."
          ]
        },
        {
          "pageNumber": 7,
          "imageUrl": "/assets/cosmoslio/reports/r5-p7.jpg",
          "textLines": [
            "Công cụ AI",
            "Điểm mạnh",
            "Hạn chế",
            "DALL·E",
            "Tạo hình minh họa sinh động từ mô tả, có khả năng thể hiện ý tưởng trừu tượng.",
            "Khó giữ phong cách đồng nhất giữa các hình; chi tiết nhỏ và phức tạp trong ảnh dễ bị lỗi.",
            "Canva AI (Magic Design)",
            "Gợi ý nhiều bố cục, tốc độ dựng nhanh, có thể chỉnh sửa trực tiếp.",
            "Sản phẩm đề xuất chưa khớp hoàn toàn nội dung; chữ và hình ảnh vẫn cần chỉnh sửa thủ công.",
            "Qua quá trình thực hiện, tôi nhận thấy ba công cụ AI có thế mạnh riêng và bổ trợ lẫn nhau. Gemini nổi bật về tốc độ và khả năng tổ chức nội dung, DALL·E tạo hình ảnh nhanh và thẩm mỹ, còn Canva AI hỗ trợ hiệu quả, giúp rút ngắn thời gian trong khâu thiết kế chính. Tuy nhiên, các công cụ này vẫn có những hạn chế nhất định và không thể thay thế hoàn toàn sự đánh giá và quyết định của người thực hiện. Việc kết hợp các công cụ đúng mục đích, chủ động kiểm tra và chỉnh sửa, là yếu tố quyết định chất lượng sản phẩm cuối cùng.",
            "V. Vai trò của AI trong quá trình sáng tạo",
            "1. Những thế mạnh của AI",
            "● Hỗ trợ tìm ý: Từ chủ đề ban đầu, AI nhanh chóng đề xuất khung nội dung để tôi tham khảo và chọn lọc.",
            "● Tinh gọn văn bản: AI giúp cô đọng thông tin dài thành các ý ngắn, phù hợp với không gian hạn chế của infographic.",
            "● Trực quan hóa ý tưởng: AI tạo ra các hình ảnh ẩn dụ cho những khái niệm trừu tượng, khó thể hiện bằng cách vẽ thủ công.",
            "● Gợi ý thiết kế: AI cung cấp nhiều phương án bố cục, màu sắc và biểu tượng, tạo cơ sở để tôi lựa chọn và phát triển thiết kế.",
            "2. Những hạn chế của AI",
            "● Độ tin cậy: AI có thể cung cấp thông tin sai lệch hoặc chưa cập nhật nhưng vẫn thể hiện với độ chắc chắn cao, đặc biệt đối với các chính sách giáo dục mới. Vì vậy, số hiệu văn bản và mốc thời gian cần được kiểm chứng.",
            "● Hạn chế về tính cụ thể: Nội dung liên quan đến Việt Nam đôi khi còn khái quát, chưa phản ánh đầy đủ đặc thù thực tế.",
            "● Tính nhất quán và khả năng kiểm soát: Hình ảnh khó duy trì phong cách đồng nhất, chữ trong ảnh dễ sai lệch và bố cục gợi ý chưa chắc phù hợp với đối tượng người xem. Những hạn chế trên cho thấy đầu ra AI chỉ nên được xem là cơ sở tham khảo để tiếp tục hoàn thiện. Đối với infographic, nơi thông tin được trình bày cô đọng và sai sót dễ nhận thấy, việc kiểm tra nội dung, đánh giá tính phù hợp và chỉnh sửa thủ công đóng vai trò đặc biệt quan trọng.",
            "3. AI tạo nên đột phá trong sáng tạo nội dung số Nếu thực hiện thủ công, tôi cần lần lượt tìm kiếm tài liệu, biên soạn nội dung, tìm hoặc tạo hình ảnh và xây dựng bố cục. Khi ứng dụng AI, quy trình chuyển thành một vòng lặp gồm đặt yêu cầu, đánh giá đầu ra, điều chỉnh prompt và biên tập, với ba công"
          ]
        },
        {
          "pageNumber": 8,
          "imageUrl": "/assets/cosmoslio/reports/r5-p8.jpg",
          "textLines": [
            "cụ phối hợp từ khâu nội dung đến hình ảnh và thiết kế. Vai trò của tôi cũng chuyển từ trực tiếp tạo mọi thành phần sang định hướng và kiểm soát quá trình sáng tạo: xây dựng yêu cầu rõ ràng, chọn lọc đề xuất phù hợp, phát hiện điểm chưa hợp lý và kết nối các thành phần thành một sản phẩm thống nhất. Nhờ đó, thời gian thực hiện rút gọn còn 1 giờ, so với ước tính khoảng 16 giờ nếu thực hiện hoàn toàn thủ công. Qua quá trình thiết kế, tôi nhận ra kỹ năng cốt lõi khi ứng dụng AI không chỉ là viết prompt, mà còn là khả năng đánh giá, kiểm chứng và chịu trách nhiệm về chất lượng đầu ra.",
            "4. Các vấn đề đạo đức cần cân nhắc",
            "● Trách nhiệm và tính chủ động: Tôi không phụ thuộc hoàn toàn vào AI mà chủ động xác định mục tiêu, định hướng nội dung, chọn lọc ý tưởng và đưa ra quyết định cuối cùng, thay vì chấp nhận hoặc sao chép nguyên vẹn đầu ra.",
            "● Bản quyền hình ảnh: Tôi cân nhắc vấn đề bản quyền đối với đầu ra của AI tạo sinh, bởi những nội dung này có khả năng được huấn luyện từ dữ liệu thực tế. đồng thời tuân thủ điều khoản sử dụng của các công cụ. Các hình ảnh từ Canva được sử dụng theo điều kiện cấp phép, còn hình ảnh do AI tạo được ghi chú rõ ràng về nguồn gốc.",
            "● Quyền riêng tư: Tôi rà soát hình ảnh liên quan giáo viên, học sinh nhằm tránh tuyệt đối việc đưa hình ảnh hoặc thông tin cá nhân của người khác vào công cụ AI khi chưa được phép.",
            "● Sự minh bạch trong việc sử dụng AI: Tôi công khai các công cụ được sử dụng ở từng khâu nội dung, hình ảnh và thiết kế, đồng thời phân biệt rõ đầu ra AI với những phần do tôi chủ động chọn lọc, biên tập và hoàn thiện.",
            "VI. Kết luận Qua dự án infographic “Tổng quan về EMI”, tôi đã vận dụng ba công cụ AI tạo sinh theo một quy trình liên kết: Gemini hỗ trợ xây dựng và tinh gọn nội dung, DALL·E tạo hình minh họa, còn Canva AI gợi ý và hỗ trợ hoàn thiện bố cục. Bài học quan trọng nhất tôi rút ra là chất lượng sản phẩm không phụ thuộc hoàn toàn vào khả năng tạo nội dung của AI, mà nằm ở quá trình chọn lọc, kiểm chứng và ra quyết định của người thực hiện. AI có thể hỗ trợ sáng tạo, nhưng trách nhiệm về tính chính xác, tính phù hợp và sự thống nhất của sản phẩm cuối cùng vẫn thuộc về tôi. Qua trải nghiệm này, tôi nhận thấy việc ứng dụng AI hiệu quả đòi hỏi không chỉ kỹ năng sử dụng công cụ, mà còn tư duy phản biện, khả năng đánh giá thông tin và sự chủ động trong sáng tạo. Đây cũng là những kỹ năng tôi cần tiếp tục phát triển để ứng dụng AI một cách có trách nhiệm trong học tập và các dự án sau này."
          ]
        }
      ]
    }
  },
  {
    "id": 6,
    "code": "06",
    "planet": "Saturn",
    "title": "Sử dụng AI có trách nhiệm trong học tập và nghiên cứu",
    "tagline": "Báo cáo thực hành 6 • 10 trang",
    "accent": "from-emerald-400 to-cyan-500",
    "objective": "Phân tích và đối sánh quy định sử dụng AI cùng liêm chính học thuật trong giáo dục đại học, thực hành nhiệm vụ học tập có kiểm soát AI và thiết lập bộ nguyên tắc cá nhân để ứng xử có trách nhiệm và an toàn trong môi trường số.",
    "steps": [
      {
        "code": "1.4",
        "heading": "Nghiên cứu khung pháp lý và đối sánh chính sách giữa ULIS và HMU",
        "summary": "Đặt vấn đề trên cơ sở Thông tư số 49/2026/TT-BGDĐT (hiệu lực từ 15/8/2026) về liêm chính học thuật và trách nhiệm của người học, đồng thời so sánh quy định của Trường Đại học Ngoại ngữ – ĐHQGHN (ULIS, 2025) và Trường Đại học Y Hà Nội (HMU, 2026).",
        "bullets": [
          "ULIS nhấn mạnh kê khai công cụ/phạm vi rà soát, chuẩn trích dẫn APA 7th edition, ngưỡng trùng lặp tối đa 25% qua Turnitin và xử lý tài liệu tham khảo ảo do AI tạo ra.",
          "HMU nổi bật ở việc yêu cầu lưu lại lịch sử câu lệnh (prompt engineering trace) làm bằng chứng giải trình trước lỗi báo nhầm (false positive) và phân định rõ các dạng đạo văn."
        ]
      },
      {
        "code": "2.4",
        "heading": "Thực hành viết bài luận với quy trình kiểm soát nghiêm ngặt",
        "summary": "Vận dụng AI hỗ trợ gợi ý khung/phản biện ở mức kiểm soát thấp (khoảng 15% hỗ trợ) trong khi tự chắp bút câu chữ và kiểm chứng toàn bộ dẫn chứng.",
        "bullets": [
          "Kiểm chứng độc lập số liệu và văn bản gốc; khai thác phản biện có chọn lọc; tự viết lại và chỉnh sửa văn phong cá nhân."
        ]
      },
      {
        "code": "3.4",
        "heading": "Khai báo minh bạch và lưu vết quy trình làm việc",
        "summary": "Công khai đầy đủ thông tin công cụ sử dụng, mục đích, ước tính tỷ lệ AI tạo sinh và lưu trữ lịch sử hội thoại, bản nháp.",
        "bullets": [
          "Đảm bảo tính minh bạch và sẵn sàng giải trình khi cần đối chiếu quá trình hình thành bài làm."
        ]
      },
      {
        "code": "4.4",
        "heading": "Phân tích các vấn đề đạo đức cốt lõi trong sử dụng AI",
        "summary": "Làm rõ ranh giới giữa hỗ trợ hợp lý và gian lận học thuật, rủi ro tài liệu tham khảo giả mạo và bảo vệ năng lực tự thân.",
        "bullets": [
          "Kiểm chứng ranh giới qua câu hỏi tự vấn: người học có tự giải thích và bảo vệ được từng luận điểm mà không cần hỏi lại AI hay không."
        ]
      },
      {
        "code": "5.4",
        "heading": "Xây dựng bộ 7 nguyên tắc cá nhân về sử dụng AI có trách nhiệm",
        "summary": "Thiết lập khung hành động rõ ràng cho bản thân trong mọi bài tập và nghiên cứu.",
        "bullets": [
          "(1) Tư duy trước, AI sau; (2) Xác định mức độ được phép trước khi thực hiện; (3) Khai báo minh bạch và trung thực; (4) Kiểm chứng triệt để và trích dẫn nguồn gốc theo chuẩn mực; (5) Bảo vệ năng lực giải thích bài làm; (6) Lưu lại nhật ký làm việc và bảo mật dữ liệu; (7) Tuân thủ tuyệt đối quy chế thi cử."
        ]
      },
      {
        "code": "6.4",
        "heading": "Bảo mật dữ liệu cá nhân và phòng tránh rủi ro an toàn số",
        "summary": "Giữ an toàn cho thông tin cá nhân, dữ liệu chưa công bố và tài khoản học tập trên môi trường trực tuyến.",
        "bullets": [
          "Không đưa dữ liệu nhạy cảm hay thông tin cá nhân chưa được phép lên các công cụ công cộng."
        ]
      }
    ],
    "summary": "Bài 6 là điểm neo đạo đức của toàn bộ portfolio: công nghệ chỉ thực sự có giá trị khi đi đôi với sự trung thực, kiểm chứng nguồn gốc và năng lực tư duy độc lập của chính mình. Bộ 7 nguyên tắc cá nhân sẽ là kim chỉ nam đồng hành cùng mình xuyên suốt chặng đường học tập và nghiên cứu sắp tới.",
    "planetConfig": {
      "r": 575,
      "size": 100,
      "a": 225,
      "w": 0.8,
      "c": "#fde68a",
      "sp": 30,
      "ring": true
    },
    "report": {
      "pdfUrl": "/assets/aistudio/26040002_B_i_Ph__ng_Anh_BC_6_S__d_ng_AI_c__tr_ch_nhi_m_trong_h_c_t_p_v__nghi_n_c_u_0457814f.pdf",
      "downloadName": "26040002_BuiPhuongAnh_BC6_Su_dung_AI_co_trach_nhiem_trong_hoc_tap_va_nghien_cuu.pdf",
      "originalFileName": "26040002_Bùi Phương Anh_BC 6 Sử dụng AI có trách nhiệm trong học tập và nghiên cứu.pdf",
      "pageCount": 10,
      "pages": [
        {
          "pageNumber": 1,
          "imageUrl": "/assets/cosmoslio/reports/r6-p1.jpg",
          "textLines": [
            "Họ và tên sinh viên: Bùi Phương Anh",
            "Mã sinh viên: 26040002",
            "BÁO CÁO THỰC HÀNH 6 Sử dụng AI có trách nhiệm trong học tập và nghiên cứu Phân tích chính sách AI của Trường Đại học Ngoại ngữ Tóm tắt Báo cáo tiến hành phân tích và đối sánh chính sách sử dụng trí tuệ nhân tạo (AI) cùng các quy định liêm chính học thuật giữa Trường Đại học Ngoại ngữ, ĐHQGHN (ULIS) và Trường Đại học Y Hà Nội (HMU), dựa trên khung pháp lý quốc gia của Thông tư số 49/2026/TT-BGDĐT. Báo cáo minh họa quy trình làm việc thực tế với sự hỗ trợ của AI và thực hiện một bài luận ngắn. Trên cơ sở đó, 3 vấn đề đạo đức cốt lõi được phân tích chuyên sâu nhằm đề xuất bộ 7 nguyên tắc cá nhân và mô phỏng Infographic hướng dẫn sinh viên ứng xử có trách nhiệm với công nghệ AI tạo sinh.",
            "1. Nghiên cứu chính sách của Đại học Quốc gia Hà Nội (ĐHQGHN)",
            "1.1. Bối cảnh Sự phát triển bùng nổ của các công cụ AI tạo sinh đã đặt ra thách thức lớn đối với công tác bảo đảm liêm chính học thuật tại các cơ sở giáo dục đại học ở Việt Nam. Theo khảo sát AI Ready ASEAN do Quỹ ASEAN và Google.org thực hiện năm 2026, được dẫn lại trên Tạp chí Giáo dục (2026), có tới 89,3% sinh viên Việt Nam từng sử dụng AI tạo sinh trong học tập, nhưng chỉ khoảng 25% được đào tạo chính thức về cách sử dụng công cụ này. Nhằm thiết lập hành lang pháp lý, Bộ Giáo dục và Đào tạo đã ban hành Thông tư số 49/2026/TT-BGDĐT (có hiệu lực từ ngày 15/8/2026), trong đó khẳng định AI là công cụ hỗ trợ và không thể thay thế trách nhiệm học thuật của người học, đồng thời bắt buộc các trường đại học phải ban hành quy định nội bộ về liêm chính học thuật và quản trị AI (Bộ Khoa học và Công nghệ, 2026).",
            "1.2. Chính sách AI và bảo đảm liêm chính học thuật tại Trường Đại học Ngoại ngữ Trường Đại học Ngoại ngữ (ULIS) tiếp cận quản trị AI thông qua việc lồng ghép quy định vào công tác kiểm soát liêm chính học thuật truyền thống và khung đào tạo chung của Đại học Quốc gia Hà Nội. Tính đến thời điểm tra cứu (tháng 12/2026), ULIS đã ban hành Quy định kiểm soát và xử lý đạo văn đối với sinh viên đại học chính quy làm khóa luận tốt nghiệp theo Quyết định ngày 15/7/2025 (Trường Đại học Ngoại ngữ, 2025). Về mặt học thuật tổng thể, sinh viên ULIS được thụ hưởng nền tảng năng lực số chung của ĐHQGHN thông qua học phần bắt buộc \"Nhập môn công nghệ số và ứng dụng trí tuệ nhân tạo\" (mã học phần VNU1001, 3 tín chỉ), áp dụng từ khóa tuyển sinh 2025. Đồng thời, Trung tâm Thư viện và Tri thức số (VNU-LIC, 2026) cũng phát hành các hướng dẫn định hướng AI là công cụ hỗ trợ, nhấn mạnh người học phải tự kiểm chứng thông tin và hiểu rõ giới hạn của các công cụ phát hiện AI."
          ]
        },
        {
          "pageNumber": 2,
          "imageUrl": "/assets/cosmoslio/reports/r6-p2.jpg",
          "textLines": [
            "● Các điểm cốt lõi trong chính sách của ULIS (2025) bao gồm:",
            "● Minh bạch và khai báo: Sinh viên được phép sử dụng AI như một công cụ hỗ trợ nhưng bắt buộc phải kê khai công cụ, mục đích, phạm vi rà soát tại Phụ lục khai báo kèm theo khóa luận tốt nghiệp (Điều 3.3).",
            "● Giới hạn phạm vi tạo nội dung: AI chỉ được phép hỗ trợ tạo nội dung ở các phần mang tính tổng hợp như tóm tắt tài liệu hoặc xây dựng khung lý thuyết ban đầu (Điều 3.3.f).",
            "● Trách nhiệm học thuật và trích dẫn: Sinh viên chịu trách nhiệm hoàn toàn về tính chính xác của dữ liệu. Nếu AI tạo ra tài liệu tham khảo giả mạo hoặc không thể kiểm chứng mà sinh viên đưa vào bài, hành vi đó bị khống chế và xử lý như lỗi đạo văn (Điều 2.3.c). Chuẩn trích dẫn bắt buộc tại ULIS là chuẩn APA 7th edition.",
            "● Quy trình kiểm soát và xử lý: ULIS sử dụng phần mềm Turnitin (tích hợp tính năng phát hiện AI) với ngưỡng chỉ số trùng lặp tối đa là 25% (Điều 4). Các vi phạm bị xử lý từ mức khiển trách, cảnh cáo đến trừ điểm từ 25%, 50% hoặc nhận",
            "0 điểm tùy theo tỷ lệ sao chép (Điều 4.4).",
            "1.3. Tóm tắt các điểm chính của chính sách",
            "● Tính minh bạch: Được dùng AI như công cụ hỗ trợ nhưng phải khai báo công cụ, mục đích, mức độ rà soát và trích dẫn rõ ràng (ULIS, 2025, Điều 3.3).",
            "● Trách nhiệm học thuật: Người học chịu trách nhiệm về độ chính xác của nội dung, kể cả thông tin sai do AI tạo ra như tài liệu tham khảo không tồn tại (ULIS, 2025, Điều 2.3.c).",
            "● Ranh giới vi phạm: Dùng AI viết sản phẩm mà không ghi nguồn và không phản biện, rà soát là đạo văn (ULIS, 2025, Điều 2.3.f); ở cấp quốc gia, dùng AI để gian lận hoặc không công bố việc dùng AI khi có yêu cầu là vi phạm (Cổng TTĐT Bộ KH&CN, 2026).",
            "1.4. So sánh với quy định của Trường Đại học Y Hà Nội (HMU)",
            "Khác với mô hình tích hợp theo khóa luận của ULIS, Trường Đại học Y Hà Nội ban hành một văn bản quy phạm riêng biệt và toàn diện: Quy định về việc sử dụng các công cụ AI tạo sinh trong học tập và nghiên cứu khoa học tại Trường Đại học Y Hà Nội , bao gồm 12 điều chia thành 5 chương (Trường Đại học Y Hà Nội, 2026). Quy định này căn cứ trên Luật Giáo dục đại học số 125/2025/QH15 và Luật Trí tuệ nhân tạo số 134/2025/QH15.",
            "Bảng 1. So sánh chính sách sử dụng AI của ĐHQGHN và HMU Tiêu chí",
            "Trường Đại học Ngoại ngữ",
            "Trường Đại học Y Hà Nội",
            "Hình thức chính sách",
            "Quy định kiểm soát đạo văn áp dụng cho khóa luận tốt nghiệp; kết hợp học phần VNU1001 và hướng dẫn của VNU-LIC.",
            "Văn bản quy định riêng về AI tạo sinh, áp dụng toàn diện cho mọi hoạt động học tập và nghiên cứu."
          ]
        },
        {
          "pageNumber": 3,
          "imageUrl": "/assets/cosmoslio/reports/r6-p3.jpg",
          "textLines": [
            "Đối tượng & Sinh viên đại học chính quy thực Phạm vi hiện khóa luận tốt nghiệp.",
            "Áp dụng cho toàn bộ người học (bậc đại học, sau đại học và đào tạo liên tục) đối với mọi hình thức bài tập, đánh giá, đề tài nghiên cứu và khóa luận tốt nghiệp",
            "Mức độ sử dụng cho phép",
            "Chưa ghi nhận quy định trong các học phần.",
            "Phân loại 3 mức độ: Giảng viên quyết định mức độ cho phép AI đối với từng bài tập cụ thể: (1) Không được phép; (2) Được phép có giới hạn và ghi nhận; (3) Khuyến khích sử dụng và ghi nhận. Trong mọi trường hợp, tỷ lệ nội dung do AI tạo sinh không vượt quá 30% (Điều 6.1).",
            "Khai báo & Lưu trữ lịch sử",
            "Khai báo công cụ, mục đích, phạm Sinh viên không chỉ khai báo công vi rà soát theo Phụ lục 2. cụ, phiên bản và tỷ lệ AI mà còn phải chủ động lưu trữ toàn bộ lịch sử hội thoại, các câu lệnh prompt và các phiên bản phản hồi để xuất trình cho Hội đồng khi có yêu cầu kiểm tra (Điều 4.3, 5.2, 5.5).",
            "Quy định trích dẫn",
            "Yêu cầu trích dẫn theo chuẩn APA Cấm tuyệt đối việc trích dẫn đầu",
            "7. Tài liệu giả do AI tạo ra bị coi là ra của AI như một nguồn tài liệu hành vi đạo văn. tham khảo chính thống; mọi thông tin từ AI phải được đối chiếu và kiểm chứng bằng các tài liệu khoa học có uy tín (Điều 4.4, 5.6).",
            "Công cụ phát hiện",
            "Sử dụng phần mềm Turnitin (có quét AI), quy định ngưỡng chỉ số trùng lặp tối đa 25%.",
            "Việc phát hiện được thực hiện thông qua công cụ xác định tỷ lệ AI chuyên dụng tại Thư viện và Trung tâm Khảo thí (Điều 8, 11).",
            "Hình thức xử lý vi phạm",
            "Trừ điểm (25%, 50%, 0 điểm), khiển trách hoặc cảnh cáo tùy theo mức độ sao chép.",
            "Mức xử lý do Hội đồng quyết định tùy theo hậu quả và thái độ giải trình, dao động từ hủy kết quả, làm lại bài đến buộc thôi học và thu hồi bằng cấp (Điều 6.2, 7).",
            "Đối với khóa luận: AI chỉ hỗ trợ phần tóm tắt và khung lý thuyết.",
            "1.5. Nhận định và đánh giá đối sánh Phân tích so sánh giữa ULIS và HMU cho thấy hai cách tiếp cận quản trị AI"
          ]
        },
        {
          "pageNumber": 4,
          "imageUrl": "/assets/cosmoslio/reports/r6-p4.jpg",
          "textLines": [
            "điển hình trong giáo dục đại học:",
            "Thứ nhất, ULIS tiếp cận theo hướng tích hợp mềm và gắn liền với kỹ năng ngoại ngữ - nghiên cứu. Nhờ trực thuộc ĐHQGHN, sinh viên ULIS được trang bị nền tảng đạo đức số bài bản qua môn học VNU1001. Tuy nhiên, quy định văn bản chính thức của ULIS hiện mới tập trung vào sản phẩm khóa luận tốt nghiệp mà chưa mở rộng thành quy chuẩn áp dụng cho các bài tập học phần thường xuyên. Ngược lại, HMU chọn mô hình quản lý tập trung và kiểm soát cứng, phản ánh đặc thù ngành Y nơi đòi hỏi sự chính xác tuyệt đối và rủi ro sai sót dữ liệu có thể dẫn đến hậu quả nghiêm trọng.",
            "Thứ hai, sự khác biệt về kỹ thuật minh bạch hóa. HMU vượt trội hơn về tính thực thi khi yêu cầu sinh viên lưu lại câu lệnh (prompt engineering trace), tạo cơ sở bằng chứng để bảo vệ sinh viên trước nguy cơ công cụ phát hiện AI báo lỗi sai (false positive) - một hạn chế đã được VNU-LIC (2026) cảnh báo. Tuy nhiên, quy định của ULIS cũng có điểm ưu việt khi yêu cầu trích dẫn theo khung APA7 và việc gắn trách nhiệm đạo văn đối với hành vi sử dụng tài liệu tham khảo ảo do AI tạo ra.",
            "2. Thực hiện nhiệm vụ học tập với sự hỗ trợ của AI (Viết bài luận)",
            "2.1. Nhiệm vụ và chủ đề Thực hành viết bài luận ngắn (dung lượng mục tiêu ~230 từ) với đề tài: \"Sử dụng AI trong học tập đại học: công cụ hỗ trợ hay lối tắt?\". Công cụ hỗ trợ: Claude Sonnet 5.5 (Anthropic)",
            "2.2. Tạo prompt và ghi lại đầu ra",
            "Bảng 2. Nhật ký prompt, phản hồi của AI và cách xử lý Prompt",
            "1. “Đề xuất dàn ý ba phần cho Bài luận khoảng 250 từ với đề tài: Sử dụng AI trong học tập đại học, công cụ hỗ trợ hay lối tắt?”",
            "Phản hồi của AI",
            "Đánh giá, chỉnh sửa, tích hợp Dàn ý logic nhưng lập luận còn chưa đặc sắc. Giữ khung",
            "3 phần, bổ sung góc nhìn cá nhân."
          ]
        },
        {
          "pageNumber": 5,
          "imageUrl": "/assets/cosmoslio/reports/r6-p5.jpg",
          "textLines": [
            "\"Dựa trên dàn ý và các ý đã nêu, soạn bản nháp khoảng 250 từ, văn phong học thuật. Đảm bảo số liệu và thông tin chính xác.\"",
            "Kiểm chứng số liệu ở bài đăng trên Tạp chí Giáo dục (2026). Sửa lại phần kết bài, viết lại các câu thân bài để thể hiện rõ văn phong cá nhân.",
            "\"Nêu hai nhận xét phản biện nổi bật nhất về bài luận.\"",
            "Thêm dẫn chứng cụ thể, nêu lập trường về ranh giới dùng AI, đối thoại với quan điểm trái chiều.",
            "2.3. Bài luận hoàn chỉnh sau chỉnh sửa Sử dụng AI trong học tập đại học: công cụ hỗ trợ hay lối tắt? Theo nghiên cứu AI Ready ASEAN do Quỹ ASEAN và Google.org thực hiện năm 2026, được dẫn lại trên Tạp chí Giáo dục (2026), có tới 89,3% sinh viên Việt Nam đã từng sử dụng AI tạo sinh, nhưng chỉ khoảng 1/4 được đào tạo chính thức về AI. Khoảng cách lớn giữa mức độ khai thác thực tế và mức độ được hướng dẫn bài bản cho thấy câu hỏi trọng tâm hiện nay không phải là có nên dùng AI hay không, mà là dùng vào mục đích gì và theo phương thức nào. Đối với người học đại học, AI là trợ thủ lý tưởng cho những công việc mang"
          ]
        },
        {
          "pageNumber": 6,
          "imageUrl": "/assets/cosmoslio/reports/r6-p6.jpg",
          "textLines": [
            "tính lặp lại và đòi hỏi phản hồi tức thì, chẳng hạn như giải thích khái niệm phức tạp, gợi ý các phương án diễn đạt hoặc phát hiện lỗi chính tả, ngữ pháp trong bài viết. Tuy nhiên, những năng lực cốt lõi mà môi trường đại học đòi hỏi - bao gồm tư duy phân tích, lập luận logic và khả năng lựa chọn thuật ngữ chuyên ngành phù hợp ngữ cảnh - chỉ có thể hình thành khi sinh viên tự mình chủ động tư duy trước khi tham khảo AI. Nếu giai đoạn nghiên cứu bị bỏ qua hoàn toàn, sản phẩm vẫn có thể đạt kết quả tốt nhưng năng lực thực tế của sinh viên gần như không phát triển. Vì vậy, AI đóng vai trò là công cụ hỗ trợ đắc lực khi nó xuất hiện cùng với nỗ lực tự thân của sinh viên và được khai báo minh bạch. Ngược lại, AI trở thành lối tắt tiêu cực khi thay thế hoàn toàn quá trình tư duy độc lập, hay khi việc sử dụng công cụ bị “giấu nhẹm” đi. Ranh giới này có thể kiểm chứng bằng một câu hỏi tự vấn: Liệu người học có đủ khả năng tự giải thích và bảo vệ từng luận điểm trong bài làm của mình mà không cần hỏi lại AI hay không?",
            "2.4. Đánh giá, chỉnh sửa và tích hợp đầu ra của AI Quá trình xử lý đầu ra của AI được thực hiện dựa trên 4 nguyên tắc kỹ thuật nghiêm ngặt:",
            "1. Kiểm chứng độc lập: Toàn bộ số liệu trích dẫn được tra cứu về bài báo gốc trên Tạp chí Giáo dục (2026). Các điều khoản quy định của ULIS (2025) và HMU (2026) được đối chiếu trực tiếp từ văn bản gốc.",
            "2. Khai thác phản biện có chọn lọc: Sử dụng AI ở Lượt 3 để tìm điểm yếu lập luận.",
            "Người học chủ động quyết định tiếp thu hay bác bỏ phản biện thay vì chấp nhận thụ động.",
            "3. Viết lại và chỉnh sửa văn phong: AI chỉ đóng vai trò gợi ý khung và phản biện.",
            "Câu chữ chi tiết trong bài luận cuối cùng do chính sinh viên tự chắp bút. AI chỉ hỗ trợ rà soát lỗi chính tả cuối cùng dưới dạng danh sách chỉ báo. Khai báo đầy đủ: Lưu lại lịch sử hội thoại và các bản nháp để phục vụ giải trình theo Điều 5.5 của HMU (2026).",
            "2.5. Trích dẫn và khai báo việc sử dụng AI",
            "Bảng 3. Khai báo sử dụng công cụ AI tạo sinh Công cụ & Phiên bản",
            "Mục đích & Cách thức sử dụng",
            "Tỷ lệ AI tạo sinh (Ước tính)",
            "Khai báo",
            "Claude Sonnet",
            "5.5 (Anthropic)",
            "Truy cập ngày: 02/12/2026",
            "Gợi ý dàn ý, tạo bản nháp tham khảo, phản biện lập luận, kiểm tra lỗi chính tả; hỗ trợ tổng hợp văn bản quy định.",
            "15% (Đáp ứng ngưỡng <30% theo Điều 6.1 HMU)",
            "Lưu trữ toàn bộ",
            "Prompt và chuỗi phản hồi (Bảng 2).",
            "Tuyên bố về việc sử dụng AI: “Bài viết này có sử dụng công cụ Claude Sonnet 5.5 (Anthropic, 2026) để hỗ trợ các hoạt động liệt kê tại Bảng 3. Toàn bộ nội dung báo cáo đã được người thực hiện rà soát, kiểm chứng độc lập với các nguồn tài liệu gốc"
          ]
        },
        {
          "pageNumber": 7,
          "imageUrl": "/assets/cosmoslio/reports/r6-p7.jpg",
          "textLines": [
            "được liệt kê tại mục Tài liệu tham khảo. Người thực hiện chịu trách nhiệm hoàn toàn về tính chính xác và liêm chính của báo cáo.”",
            "3. Phân tích các vấn đề đạo đức",
            "3.1. Ranh giới giữa hỗ trợ hợp lý và gian lận học thuật Quy định của ULIS cho phép dùng AI nếu được ghi nguồn, có sự rà soát, phản biện và nằm trong phạm vi cho phép (ULIS, 2025, Điều 2.3.f và 3.3.e–f). Quy định của HMU bổ sung giới hạn tỉ lệ và chỉ rõ ba dạng đạo văn: nộp nguyên văn, diễn đạt lại đầu ra của AI, hoặc dùng AI xào nấu tài liệu của người khác để che giấu việc sao chép (Điều 4.2). Từ đây có thể rút ra nguyên tắc phân định: AI là hỗ trợ khi giúp người học tối ưu một công việc mà họ vẫn trực tiếp thực hiện và giải thích được; AI là gian lận khi làm thay phần bài tập dùng để đánh giá năng lực hoặc khi vai trò của công cụ bị che giấu. Ví dụ, nhờ AI phân biệt “affect” và “effect” rồi tự đặt câu là hỗ trợ; nhờ AI viết bài rồi sửa vài từ để nộp là gian lận, ngay cả khi qua mặt được phần mềm kiểm tra. Ngược lại, công cụ phát hiện AI cũng có thể nhận diện nhầm bài tự viết (VNU-LIC, 2026), do đó người học cần lưu giữ lịch sử làm bài làm bằng chứng đối chứng.",
            "3.2. Quyền sở hữu trí tuệ và trích dẫn Vấn đề bản quyền và trích dẫn xoay quanh bốn nguyên tắc cốt lõi:",
            "● Trách nhiệm học thuật: Người học chịu trách nhiệm toàn bộ về nội dung nộp bài, bởi AI không thể thay thế tư cách chủ thể học thuật (Cổng TTĐT Bộ KH&CN, 2026; HMU, 2026, Điều 9.3).",
            "● Nguy cơ đạo văn gián tiếp: Do được huấn luyện từ kho dữ liệu khổng lồ chứa nhiều tác phẩm có bản quyền, AI có thể diễn đạt lại ý tưởng nghiên cứu mà không dẫn nguồn. Việc dùng nguyên văn đầu ra mà không truy xuất nguồn gốc dễ dẫn đến đạo văn ngoài ý muốn.",
            "● Độ tin cậy của tài liệu: AI thường tạo ra các nguồn tham khảo giả. ULIS quy định việc trích dẫn tài liệu không tồn tại là hành vi đạo văn (ULIS, 2025, Điều 2.3.c), nên mọi nguồn do AI gợi ý đều phải được đối chiếu với bản gốc.",
            "● Phân biệt khai báo và trích dẫn: HMU cấm trích dẫn đầu ra của AI như một nguồn tài liệu khoa học vì thiếu tính xác thực (Điều 4.4), nhưng yêu cầu khai báo rõ công cụ, phiên bản và mục đích sử dụng.",
            "3.3. Tác động đến quá trình học tập và phát triển kỹ năng Rủi ro lớn nhất của việc lạm dụng AI là tình trạng “lười biếng nhận thức”, khiến người học bỏ qua quá trình tự tư duy và nghiên cứu kiến thức - nền tảng để hình thành tư duy phản biện và năng lực giải quyết vấn đề. Kỹ năng viết và lập luận chỉ phát triển khi người học tự đề xuất phương án, nhận diện lỗi sai và điều chỉnh; nếu phó mặc khâu này cho AI, chất lượng bài nộp có thể cao nhưng năng lực thực chất không tăng, đồng thời người học cũng thiếu nền tảng chuyên môn để kiểm chứng ngược lại đầu ra của AI. Ngược lại, nếu đóng vai trò công cụ phản biện, AI sẽ giúp người học mở rộng"
          ]
        },
        {
          "pageNumber": 8,
          "imageUrl": "/assets/cosmoslio/reports/r6-p8.jpg",
          "textLines": [
            "góc nhìn. Điều 10.7 quy định của HMU khuyến khích dùng AI để nuôi dưỡng tư duy độc lập, tương đồng với định hướng lấy con người làm trung tâm của UNESCO (Miao và Holmes, 2023). Khoảng trống giữa thực tế sử dụng và mức độ được đào tạo bài bản hiện nay (Tạp chí Giáo dục, 2026) càng khẳng định vai trò thiết yếu của học phần VNU1001.",
            "3.4. Mối liên hệ giữa ba vấn đề Ba khía cạnh trên tác động qua lại chặt chẽ: khi ranh giới sử dụng bị làm mờ, người học dễ phó mặc cho AI đúng những phần đòi hỏi tự tư duy. Việc thiếu minh bạch ở các khâu này vừa vi phạm quy chuẩn trích dẫn, vừa triệt tiêu cơ hội rèn luyện kỹ năng. Hệ thống nguyên tắc dưới đây được xây dựng nhằm giải quyết đồng thời cả ba bài toán này.",
            "4. Bộ nguyên tắc cá nhân về sử dụng AI có trách nhiệm Bộ 7 nguyên tắc dưới đây được xây dựng nhằm định hướng hành vi cho sinh viên, trong đó mỗi nguyên tắc đều giải quyết cụ thể các vấn đề đạo đức đã phân tích:",
            "1. Tư duy trước, AI sau: Đối với các bài tập đánh giá năng lực cốt lõi (viết, phân tích, dịch thuật, giải quyết vấn đề), sinh viên phải hoàn thành bản phác thảo hoặc dàn ý cá nhân trước khi mở công cụ AI để xin ý kiến phản biện.",
            "2. Xác định mức độ phép trước khi thực hiện: Chủ động tham chiếu quy định của trường và hỏi rõ giảng viên phụ trách học phần về mức độ AI được phép sử dụng cho từng bài tập cụ thể.",
            "3. Khai báo minh bạch và trung thực: Khai báo đầy đủ tên công cụ, phiên bản, ngày truy cập, mục đích sử dụng và ước tính tỷ lệ AI tạo sinh theo đúng mẫu biểu quy định.",
            "4. Kiểm chứng triệt để và trích dẫn nguồn gốc: Tuyệt đối không trích dẫn đầu ra AI như nguồn tài liệu chính thức. Mọi số liệu, trích dẫn, tài liệu do AI gợi ý phải được truy tìm về tác giả và tác phẩm gốc theo chuẩn APA7; loại bỏ ngay các tài liệu không thể xác minh.",
            "5. Bảo vệ năng lực giải thích bài làm: Chỉ nộp những sản phẩm mà bản thân sinh viên hiểu rõ, có khả năng tự giải thích và bảo vệ luận điểm trước giảng viên mà không cần sự trợ giúp của AI.",
            "6. Lưu lại nhật ký làm việc và bảo mật dữ liệu: Lưu giữ toàn bộ lịch sử prompt, các phiên bản phản hồi và bản nháp cho đến khi kết thúc học phần. Không tải các dữ liệu cá nhân, dữ liệu nghiên cứu chưa công bố lên các công cụ AI công cộng.",
            "7. Tuân thủ tuyệt đối quy chế thi cử: Không sử dụng AI trong các kỳ thi, bài kiểm tra đánh giá khi không được sự cho phép trực tiếp của giảng viên hoặc quy chế thi; nhận thức rõ hành vi gian lận AI sẽ bị xử lý nghiêm theo quy định.",
            "5. Infographic: Sử dụng AI có trách nhiệm trong học thuật",
            "Hình 1. Infographic “Sử dụng AI có trách nhiệm trong học thuật”"
          ]
        },
        {
          "pageNumber": 9,
          "imageUrl": "/assets/cosmoslio/reports/r6-p9.jpg",
          "textLines": [
            "Link Infographic:",
            "26040002_Bùi Phương Anh_Báo cáo thực hành 6.png",
            "6. Kết luận Quá trình phân tích đối sánh giữa Trường Đại học Ngoại ngữ (ULIS) và Trường Đại học Y Hà Nội (HMU) cho thấy xu hướng tất yếu trong việc chuyển từ ứng xử thụ động sang quản trị chủ động đối với công nghệ AI tạo sinh trong giáo dục đại học. Mặc dù ULIS chọn phương thức tích hợp mềm dẻo thông qua quy định khóa luận tốt nghiệp và học phần VNU1001, còn HMU áp dụng khung pháp lý tập trung 3 mức độ"
          ]
        },
        {
          "pageNumber": 10,
          "imageUrl": "/assets/cosmoslio/reports/r6-p10.jpg",
          "textLines": [
            "nghiêm ngặt cho toàn bộ hoạt động học tập, cả hai đơn vị đều thống nhất ở nguyên tắc cốt lõi: AI chỉ là công cụ hỗ trợ, sinh viên là chủ thể chịu trách nhiệm duy nhất về sản phẩm học thuật. Việc áp dụng các quy định khai báo minh bạch và lưu lại prompt là giải pháp thiết thực giúp sinh viên vừa tận dụng sức mạnh của công nghệ, vừa đảm bảo sự liêm chính trong học thuật.",
            "Tài liệu tham khảo Anthropic. (2026). Claude Sonnet 5.5. https://claude.ai Bộ Khoa học và Công nghệ. (2026). Từ 15/8, sử dụng AI trong giáo dục phải bảo đảm liêm chính học thuật. https://mst.gov.vn/tu-15-8-su-dung-ai-trong-giao-duc-phai-bao-dam-liem-chinh-hoc -thuat-197260812165744069.htm Đại học Quốc gia Hà Nội. (2025). Khung năng lực trí tuệ nhân tạo dành cho sinh viên: Nền tảng cho công dân số có trách nhiệm, sáng tạo và làm chủ. https://vnu.edu.vn/khung-nang-luc-tri-tue-danh-cho-sinh-vien-nen-tang-cho-cong-d an-so-co-trach-nhiem-sang-tao-va-lam-chu-post38863.html Miao, F., & Holmes, W. (2023). Hướng dẫn về AI tạo sinh trong giáo dục và nghiên cứu. UNESCO. https://unesdoc.unesco.org/ark:/48223/pf0000393269 Quốc Bảo. (2025). Sinh viên ĐHQGHN sẽ học AI và công nghệ số từ năm học thứ nhất. Bản tin Đại học Quốc gia Hà Nội, (403), 13–15. https://cdnportal.vnu.edu.vn/data/0/documents/2025/08/12/upload_9/403-p13-15.p df Sử dụng trí tuệ nhân tạo có đạo đức và trách nhiệm: Đề xuất khung hành động 3T cho sinh viên Việt Nam. (2026). Tạp chí Giáo dục, 26(11), 15–21. https://tcgd.tapchigiaoduc.edu.vn/index.php/tapchi/article/download/6152/1517/926 6 Trung tâm Thư viện và Tri thức số, ĐHQGHN. (2026). VNU-LIC tăng cường năng lực số dành cho sinh viên ĐHQGHN: AI có phát hiện được đạo văn không? https://lic.vnu.edu.vn/news/vnu-lic-tang-cuong-nang-luc-so-danh-cho-sinh-vien-dhq ghn-ai-co-phat-hien-duoc-dao-van-khong Trường Đại học Ngoại ngữ, ĐHQGHN. (2025). Quy định kiểm soát và xử lý đạo văn đối với sinh viên đại học chính quy làm khóa luận tốt nghiệp tại Trường Đại học Ngoại ngữ, ĐHQGHN. https://student.ulis.vnu.edu.vn/files/uploads/2026/09/3559_Quy-dinh-kiem-soat-va-x u-ly-dao-van-doi-voi-sinh-vien-lam-KLTN.pdf Trường Đại học Y Hà Nội. (2026). Quy định về việc sử dụng các công cụ AI tạo sinh trong học tập và nghiên cứu khoa học tại Trường Đại học Y Hà Nội. https://hmu.edu.vn/images/2026_PDF/2026.%20VBDI.%202793.%20Qy%C4%90-%C4 %90HYHN%20Quy%20dinh%20su%20dung%20AI%20Truong%20%C4%90HYHN.pdf"
          ]
        }
      ]
    }
  }
];
