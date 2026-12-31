import type {
  CraapSource,
  FolderNode,
  PortfolioState,
  PromptComparison,
} from '../types/portfolio';

export const SEED_PORTFOLIO_STATE: PortfolioState = {
  version: 2,
  profile: {
    fullName: 'Cấn Nam Khánh',
    studentId: '26000891',
    className: 'K71',
    faculty: 'Công nghệ bán dẫn',
    university: 'Trường Đại học Khoa học Tự nhiên — ĐHQGHN',
    email: '26000891@hus.edu.vn',
    courseName: 'Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo',
    semester: 'Học kỳ I · 2026–2027',
    heroTitle: 'Hồ sơ năng lực số và ứng dụng AI trong học tập',
    heroLead:
      'Tổng hợp 7 bài tập thực hành về công nghệ số và ứng dụng AI trong học tập.',
    bio: 'Sinh viên lớp K71-Công nghệ bán dẫn — Trường Đại học Khoa học Tự nhiên, ĐHQGHN. Tôi xây dựng Portfolio này để hệ thống hóa kỹ năng làm việc số, các báo cáo thực hành và dự án nhóm ứng dụng AI có trách nhiệm.',
    learningGoals: [
      'Tổ chức tệp tin, thư mục và đặt tên chuẩn hóa.',
      'Tìm kiếm học thuật chính xác, đánh giá nguồn theo CRAAP.',
      'Viết Prompt rõ cấu trúc để tối ưu học tập.',
      'Hợp tác nhóm trực tuyến, dựng video và dùng AI có trách nhiệm.',
    ],
    portfolioGoals: [
      'Gom gọn 6 bài tập (Mục 1.4 – 6.4) và bài giữa kì tại một nơi.',
      'Minh họa trực quan kèm tài liệu PDF và video xem trực tiếp.',
      'Lưu trữ lâu dài, dễ chia sẻ cho giảng viên và bạn bè.',
    ],
    avatarDataUrl: '/assets/aistudio/IMG_7658_1cef9c71.JPG',
  },
  projects: [
    {
      id: 'bai-1',
      order: 1,
      label: 'Bài 1',
      sectionRef: 'Mục 1.4 · Bài tập 1',
      title: 'Thao tác cơ bản với tệp tin và thư mục',
      shortTitle: 'Quản lý tệp & thư mục',
      category: 'foundation',
      categoryLabel: 'Nền tảng số',
      skillLabel: 'Tổ chức dữ liệu cá nhân',
      summary:
        'Cây thư mục học tập 3 cấp và quy tắc đặt tên tệp chuẩn hóa, giúp tìm tài liệu nhanh và tránh nhầm phiên bản.',
      workflow: [
        'Chia 4 nhánh chính: Môn học, Bài tập nhóm, Tham khảo, Cá nhân.',
        'Đặt tên theo chuẩn YYYY-MM-DD_MaMon_NoiDung_vN.ext.',
        'Đổi tên tệp cũ và sao lưu định kỳ cuối tuần.',
      ],
      outcome:
        'Truy xuất nhanh mọi bài giảng và bài nộp chỉ sau 2–3 lần mở thư mục.',
      toolsUsed: ['File Explorer', 'Google Drive', 'YYYY-MM-DD'],
      externalUrl: '',
      evidenceImageUrl: null,
      completed: true,
      updatedAt: '2026-10-12',
    },
    {
      id: 'bai-2',
      order: 2,
      label: 'Bài 2',
      sectionRef: 'Mục 2.4 · Bài tập 2',
      title: 'Tìm kiếm và đánh giá thông tin học thuật',
      shortTitle: 'Tìm kiếm & thẩm định tin',
      category: 'foundation',
      categoryLabel: 'Nền tảng số',
      skillLabel: 'Khai thác thông tin học thuật',
      summary:
        'Tìm kiếm và thẩm định 10 tài liệu học thuật về chủ đề Vật lý chất rắn (Solid State Physics) từ Google Scholar, MIT OCW, Oxford và trích dẫn chuẩn Harvard.',
      workflow: [
        'Chọn chủ đề chuyên ngành Vật lý chất rắn (Solid State Physics).',
        'Khai thác Google Scholar, tạp chí khoa học và nguồn mở đại học.',
        'Đánh giá độ tin cậy từng nguồn và lập danh mục trích dẫn Harvard.',
      ],
      outcome:
        'Tuyển chọn 10 tài liệu uy tín (giáo trình Kittel, Simon, MIT OCW và 5 bài báo khoa học kinh điển) kèm bảng đánh giá chi tiết.',
      toolsUsed: ['Google Scholar', 'MIT OCW', 'Trích dẫn Harvard'],
      externalUrl: '',
      evidenceImageUrl: null,
      evidencePdf: {
        name: '26000891_Can_Nam_Khanh_Bai2_VatLyChatRan.pdf',
        size: 1038121,
        updatedAt: '2026-12-30',
        url: '/assets/aistudio/26000891_C_n_Nam_Kh_nh.docx_2097162e.pdf',
      },
      completed: true,
      updatedAt: '2026-10-26',
    },
    {
      id: 'bai-3',
      order: 3,
      label: 'Bài 3',
      sectionRef: 'Mục 3.4 · Bài tập 2',
      title: 'Viết Prompt hiệu quả cho các tác vụ học tập',
      shortTitle: 'Kỹ thuật viết Prompt',
      category: 'ai-skills',
      categoryLabel: 'Kỹ năng AI',
      skillLabel: 'Thiết kế câu lệnh AI',
      summary:
        'Bảng so sánh các mẫu prompt từ cơ bản, cải tiến đến nâng cao cho 3 tác vụ: tóm tắt nghiên cứu Einstein, giải thích Cơ học lượng tử và tạo câu hỏi ôn tập.',
      workflow: [
        'Thử nghiệm Prompt cơ bản và ghi nhận hạn chế về chiều sâu.',
        'Nâng cấp theo vai trò, ngữ cảnh, đối tượng và định dạng đầu ra.',
        'Lập bảng so sánh kết quả và rút ra bộ nguyên tắc viết Prompt hiệu quả.',
      ],
      outcome:
        'Phản hồi của AI bám sát yêu cầu sinh viên năm nhất, rõ cấu trúc và giảm hẳn câu trả lời chung chung.',
      toolsUsed: ['ChatGPT / Gemini', 'Khung R-C-T-F', 'So sánh đối chứng'],
      externalUrl: '',
      evidenceImageUrl: null,
      evidencePdf: {
        name: 'Bang_so_sanh_mau_prompt_co_ban_den_nang_cao.pdf',
        size: 449603,
        updatedAt: '2026-12-30',
        url: '/assets/aistudio/b_ng_so_s_nh_c_c_m_u_prompt_t__c__b_n___n_n_ng_cao.docx_676d0f80.pdf',
      },
      completed: true,
      updatedAt: '2026-11-09',
    },
    {
      id: 'bai-4',
      order: 4,
      label: 'Bài 4',
      sectionRef: 'Mục 4.4 · Bài tập 3',
      title: 'Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm',
      shortTitle: 'Hợp tác trực tuyến',
      category: 'collab-ethics',
      categoryLabel: 'Hợp tác & Đạo đức',
      skillLabel: 'Quản lý dự án nhóm',
      summary:
        'Báo cáo thực hành nhóm 3 (5 thành viên) tổ chức phiên họp trực tuyến 4 tiếng về “Ứng dụng IoT & AI quản lý năng lượng KTX” bằng Google Meet, Discord, Docs và Trello.',
      workflow: [
        'Lập bảng Kanban trên Trello, kết nối thông báo thời gian thực qua Discord.',
        'Điều phối phiên họp 4 Block giờ, đồng biên tập biên bản trên Google Docs.',
        'Tổng hợp bảng khảo sát điện năng, dự toán linh kiện và đánh giá thành viên.',
      ],
      outcome:
        'Hoàn tất 100% Action Items đúng hạn kèm báo cáo 21 trang minh chứng đầy đủ quy trình phối hợp nhóm.',
      toolsUsed: ['Trello', 'Google Meet & Docs', 'Discord', 'Google Drive'],
      externalUrl: '',
      evidenceImageUrl: null,
      evidencePdf: {
        name: '26000891_Can_Nam_Khanh_Nhom03_Bai4.pdf',
        size: 2062960,
        updatedAt: '2026-12-30',
        url: '/assets/aistudio/26000891_C_n_Nam_Kh_nh-Nh_m03_.docx_d6e55966.pdf',
      },
      completed: true,
      updatedAt: '2026-11-23',
    },
    {
      id: 'bai-5',
      order: 5,
      label: 'Bài 5',
      sectionRef: 'Mục 5.4 · Bài tập 2',
      title: 'Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung',
      shortTitle: 'Sáng tạo nội dung AI',
      category: 'ai-skills',
      categoryLabel: 'Kỹ năng AI',
      skillLabel: 'Sản xuất nội dung số',
      summary:
        'Thiết kế infographic “Lối sống xanh cho sinh viên: 5 thói quen nhỏ, tác động lớn” kết hợp Gemini/ChatGPT, DALL·E 3 và Canva AI kèm nhật ký prompt chi tiết.',
      workflow: [
        'Lên ý tưởng và đối chiếu nội dung qua Google Gemini và ChatGPT.',
        'Tạo hình minh họa 3D Flat bằng DALL·E 3 và dàn trang trên Canva AI.',
        'So sánh công cụ, phân tích bản quyền và biên tập sản phẩm hoàn thiện.',
      ],
      outcome:
        'Hoàn thiện infographic trực quan “Small habits, big impact!” kèm phân tích rõ vai trò và hạn chế của AI tạo sinh.',
      toolsUsed: ['Gemini & ChatGPT', 'DALL·E 3', 'Canva AI'],
      externalUrl: '',
      evidenceImageUrl: null,
      evidencePdf: {
        name: 'Can_Nam_Khanh_Bai5_Infographic_LoiSongXanh.pdf',
        size: 906932,
        updatedAt: '2026-12-30',
        url: '/assets/aistudio/Can_Nam_Khanh_0b176461.pdf',
      },
      completed: true,
      updatedAt: '2026-12-04',
    },
    {
      id: 'bai-6',
      order: 6,
      label: 'Bài 6',
      sectionRef: 'Mục 6.4 · Bài tập 4',
      title: 'Sử dụng AI có trách nhiệm trong học tập và nghiên cứu',
      shortTitle: 'Sử dụng AI có trách nhiệm',
      category: 'collab-ethics',
      categoryLabel: 'Hợp tác & Đạo đức',
      skillLabel: 'Đạo đức & liêm chính AI',
      summary:
        'Báo cáo phân tích chính sách AI tại ĐHQGHN, thực hành nghiên cứu “Tác động của AI đến thị trường lao động Việt Nam 2025–2030” và bộ 6 nguyên tắc đạo đức AI kèm infographic.',
      workflow: [
        'Phân tích chính sách sử dụng AI học thuật của ĐHQGHN.',
        'Thực hành lập dàn ý cùng AI, kiểm chứng số liệu từ Tổng cục Thống kê & ILO.',
        'Trích dẫn APA, tuyên bố minh bạch AI và thiết kế infographic 6 nguyên tắc.',
      ],
      outcome:
        'Hoàn thiện báo cáo có trích dẫn minh bạch và bộ 6 quy tắc thực hành AI có trách nhiệm dễ áp dụng.',
      toolsUsed: ['Chính sách ĐHQGHN', 'Kiểm chứng ILO', 'Trích dẫn APA'],
      externalUrl: '',
      evidenceImageUrl: null,
      evidencePdf: {
        name: 'Can_Nam_Khanh_Bai6_SuDungAI_CoTrachNhiem.pdf',
        size: 341634,
        updatedAt: '2026-12-30',
        url: '/assets/aistudio/C_n_Nam_Kh_nh_f1a6d567.pdf',
      },
      completed: true,
      updatedAt: '2026-12-16',
    },
    {
      id: 'giua-ki',
      order: 7,
      label: 'Giữa kì',
      sectionRef: 'Bài tập giữa kì · Làm nhóm',
      title: 'Dựng video ngắn (làm nhóm)',
      shortTitle: 'Video ngắn giữa kì',
      category: 'collab-ethics',
      categoryLabel: 'Hợp tác & Đạo đức',
      skillLabel: 'Quay dựng & kể chuyện video',
      summary:
        'Nhóm 3 (lớp QHT8) thực hiện video “Phiên tòa xét xử AI — AI trước vành móng ngựa: Công cụ hay thủ phạm?” dài 06 phút 03 giây (Cấn Nam Khánh — vai Kiểm sát viên), kèm hồ sơ làm việc nhóm đầy đủ.',
      workflow: [
        'Xây dựng kịch bản 6 phân cảnh (35 lượt thoại) và phân vai 5 thành viên.',
        'Chạy thử prompt AI thực tế, quay 35 clip thoại và thu âm trực tiếp.',
        'Dựng hậu kỳ trên CapCut, làm phụ đề Clipchamp và xuất bản lên YouTube.',
      ],
      outcome:
        'Video hoàn chỉnh 06:03 sắc nét, phản biện đa chiều về đạo đức & pháp lý AI kèm báo cáo hồ sơ làm việc nhóm.',
      toolsUsed: ['YouTube', 'CapCut & OBS', 'Clipchamp', 'Canva'],
      externalUrl: '',
      youtubeUrl: 'https://www.youtube.com/watch?v=sjmwTpE8PPg&t=9s',
      evidenceImageUrl: null,
      evidencePdf: {
        name: 'Can_Nam_Khanh_26000891_Nhom3_QHT8_HoSoLamViecNhom.pdf',
        size: 197522,
        updatedAt: '2026-12-30',
        url: '/assets/aistudio/C_n_Nam_Kh_nh_-_26000891_-_Nh_m_3_-_QHT8_-_H__s__l_m_vi_c_nh_m.docx_d63a99be.pdf',
      },
      completed: true,
      updatedAt: '2026-12-30',
    },
  ],
  kanbanTasks: [
    {
      id: 'k-1',
      title: 'Thống nhất đề cương và phân công nhiệm vụ',
      assignee: 'Trưởng nhóm',
      dueDate: '2026-11-12',
      tool: 'Google Docs',
      status: 'done',
      deliverable: 'Biên bản họp v1.pdf',
    },
    {
      id: 'k-2',
      title: 'Tìm và tổng hợp 5 tài liệu tham khảo CRAAP',
      assignee: 'Thành viên B',
      dueDate: '2026-11-16',
      tool: 'Google Scholar',
      status: 'done',
      deliverable: 'Bang_CRAAP_Nhom.xlsx',
    },
    {
      id: 'k-3',
      title: 'Soạn thảo nội dung phần Ứng dụng AI thực tế',
      assignee: 'Tôi (26000891)',
      dueDate: '2026-11-19',
      tool: 'Google Docs',
      status: 'done',
      deliverable: 'NoiDung_Phan2_v2.docx',
    },
    {
      id: 'k-4',
      title: 'Thiết kế slide thuyết trình theo mẫu thống nhất',
      assignee: 'Thành viên C',
      dueDate: '2026-11-21',
      tool: 'Google Slides',
      status: 'doing',
      deliverable: 'Slide_BaoCao_Draft.pptx',
    },
    {
      id: 'k-5',
      title: 'Rà soát trích dẫn và chạy thử thuyết trình',
      assignee: 'Cả nhóm',
      dueDate: '2026-11-22',
      tool: 'Google Meet',
      status: 'todo',
      deliverable: 'Checklist_TruocKhiNop.md',
    },
    {
      id: 'k-6',
      title: 'Xuất tệp PDF cuối cùng và nộp trên hệ thống',
      assignee: 'Trưởng nhóm',
      dueDate: '2026-11-23',
      tool: 'LMS / Drive',
      status: 'todo',
      deliverable: '2026-11-23_Nhom04_BaoCao_v1.pdf',
    },
  ],
  principles: [
    {
      id: 'p-1',
      number: '01',
      title: 'Minh bạch và trung thực khi dùng AI',
      description:
        'Luôn khai báo rõ phần nào có sự hỗ trợ của công cụ AI (gợi ý ý tưởng, sửa lỗi diễn đạt, tóm tắt thô) và không trình bày sản phẩm do AI tạo hoàn toàn như công sức độc lập.',
      exampleAction: 'Ghi chú ngắn mục “Công cụ hỗ trợ” ở cuối báo cáo hoặc phụ lục bài nộp.',
      pledged: true,
    },
    {
      id: 'p-2',
      number: '02',
      title: 'Kiểm chứng mọi dữ kiện và trích dẫn',
      description:
        'Xem câu trả lời của AI là giả thuyết ban đầu. Đối chiếu số liệu, tên tác giả, năm xuất bản và liên kết với nguồn học thuật gốc trước khi đưa vào bài làm.',
      exampleAction: 'Mở trực tiếp bài báo trên Google Scholar hoặc trang chủ tổ chức để xác thực.',
      pledged: true,
    },
    {
      id: 'p-3',
      number: '03',
      title: 'Bảo vệ dữ liệu cá nhân và thông tin nhạy cảm',
      description:
        'Không nhập mật khẩu, thông tin định danh cá nhân, bảng điểm riêng tư hoặc tài liệu chưa công bố của nhóm/giảng viên vào các nền tảng AI công cộng.',
      exampleAction: 'Ẩn danh tên riêng và mã số trước khi nhờ AI chỉnh sửa văn bản.',
      pledged: true,
    },
    {
      id: 'p-4',
      number: '04',
      title: 'Giữ vững tư duy độc lập và phản biện',
      description:
        'Tự phác thảo luận điểm chính trước khi mở AI. Dùng công cụ để mở rộng góc nhìn và kiểm tra lỗ hổng lập luận, không giao phó toàn bộ quá trình suy nghĩ.',
      exampleAction: 'Luôn viết dàn ý nháp bằng tay hoặc văn bản thô ít nhất 10 phút trước khi hỏi AI.',
      pledged: true,
    },
    {
      id: 'p-5',
      number: '05',
      title: 'Nhận diện và giảm thiểu thiên kiến',
      description:
        'Hiểu rằng mô hình AI có thể thiên lệch về ngôn ngữ, văn hóa hoặc nguồn dữ liệu huấn luyện; chủ động tìm thêm nguồn đa chiều bằng cả tiếng Việt và tiếng Anh.',
      exampleAction: 'Đặt câu hỏi phản biện: “Quan điểm trái chiều hoặc hạn chế của nhận định này là gì?”.',
      pledged: true,
    },
    {
      id: 'p-6',
      number: '06',
      title: 'Tuân thủ quy định riêng của từng học phần',
      description:
        'Đọc kỹ hướng dẫn của giảng viên cho từng bài tập để biết mức độ cho phép sử dụng AI và ưu tiên phát triển kỹ năng nền tảng thật sự.',
      exampleAction: 'Hỏi xác nhận giảng viên khi đề bài không nêu rõ phạm vi sử dụng AI.',
      pledged: true,
    },
  ],
  reflection: {
    highlights:
      '7 bài tập kết nối thành một quy trình liền mạch: sắp xếp dữ liệu, lọc nguồn chuẩn, viết prompt rõ, dựng video nhóm và dùng AI có trách nhiệm.',
    challenges:
      'Ban đầu dễ phụ thuộc vào AI khi bí ý tưởng. Tôi khắc phục bằng cách tự phác thảo khung trước, chia nhỏ prompt và luôn kiểm chứng nguồn gốc.',
    futureVision:
      'Duy trì thói quen làm việc số này xuyên suốt đại học và tiếp tục cập nhật thêm đồ án, nghiên cứu mới vào Portfolio.',
    overallNote:
      'Đã rà soát bố cục, liên kết, PDF và khu vực xem video YouTube giữa kì.',
  },
  checklist: [
    {
      id: 'c-1',
      label: 'Trang chủ & thông tin cá nhân',
      detail: 'Bước 1: giới thiệu bản thân và mục tiêu.',
      checked: true,
    },
    {
      id: 'c-2',
      label: 'Đủ bài tập (Mục 1.4 – 6.4 & Giữa kì)',
      detail: 'Bước 2: tóm tắt, quy trình, PDF và video nhóm.',
      checked: true,
    },
    {
      id: 'c-3',
      label: 'Minh họa & công cụ tương tác',
      detail: 'Cây thư mục, CRAAP, Prompt, Kanban, nội dung & cam kết AI.',
      checked: true,
    },
    {
      id: 'c-4',
      label: 'Đường dẫn rõ ràng tới từng bài',
      detail: 'Mỗi bài có liên kết riêng và ô gắn tệp gốc.',
      checked: true,
    },
    {
      id: 'c-5',
      label: 'Phần tổng kết cá nhân',
      detail: 'Bước 3: bài học, khó khăn và định hướng.',
      checked: true,
    },
    {
      id: 'c-6',
      label: 'Cập nhật tên thật & ảnh',
      detail: 'Đã gắn ảnh chân dung và thông tin chính thức.',
      checked: true,
    },
  ],
};

export const FOLDER_TREE_DATA: FolderNode = {
  id: 'root',
  name: '2026_HocTap_DaiHoc',
  type: 'folder',
  description: 'Thư mục gốc đồng bộ hai chiều với Google Drive',
  children: [
    {
      id: 'f-01',
      name: '01_NhapMon_CongNgheSo_AI',
      type: 'folder',
      description: 'Học phần chính — tổng hợp bài giảng và 6 bài tập thành phần',
      children: [
        {
          id: 'f-01-bg',
          name: '01_BaiGiang',
          type: 'folder',
          description: 'Slide bài giảng theo tuần',
          children: [
            {
              id: 'file-1',
              name: '2026-09-18_CNSAI_Chuong1_QuanLyTep_v1.pdf',
              type: 'file',
              ruleNote: 'Chuẩn: Ngày tháng + Mã môn + Nội dung + Phiên bản',
            },
            {
              id: 'file-2',
              name: '2026-10-02_CNSAI_Chuong2_TimKiemHocThuat_v1.pdf',
              type: 'file',
              ruleNote: 'Không dấu tiếng Việt, dùng dấu gạch dưới (_) phân tách',
            },
          ],
        },
        {
          id: 'f-01-bt',
          name: '02_BaiTap_CaNhan',
          type: 'folder',
          description: 'Sản phẩm chính thức cho Portfolio',
          children: [
            {
              id: 'file-3',
              name: '2026-10-12_CNSAI_Bai1_CayThuMuc_v2.png',
              type: 'file',
              ruleNote: 'Ảnh chụp minh họa cấu trúc thư mục phiên bản v2',
            },
            {
              id: 'file-4',
              name: '2026-10-26_CNSAI_Bai2_DanhGiaCRAAP_v1.xlsx',
              type: 'file',
              ruleNote: 'Bảng chấm điểm nguồn học thuật theo 5 tiêu chí',
            },
            {
              id: 'file-5',
              name: '2026-11-09_CNSAI_Bai3_BoPromptHocTap_v2.pdf',
              type: 'file',
              ruleNote: 'Tài liệu so sánh Prompt trước và sau tối ưu',
            },
          ],
        },
      ],
    },
    {
      id: 'f-02',
      name: '02_DuAn_Nhom',
      type: 'folder',
      description: 'Tài liệu cộng tác trực tuyến và nhật ký phân công',
      children: [
        {
          id: 'file-6',
          name: '2026-11-23_Nhom04_BaoCaoHoatDong_v1.pdf',
          type: 'file',
          ruleNote: 'Ghi rõ mã nhóm để tránh nhầm lẫn khi chia sẻ liên kết',
        },
        {
          id: 'file-7',
          name: '2026-11-21_Nhom04_SlideThuyetTrinh_v3.pptx',
          type: 'file',
          ruleNote: 'Phiên bản v3 trước buổi chạy thử cuối cùng',
        },
      ],
    },
    {
      id: 'f-03',
      name: '03_TaiLieu_ThamKhao',
      type: 'folder',
      description: 'Bài báo khoa học, giáo trình và báo cáo đã thẩm định',
      children: [
        {
          id: 'file-8',
          name: '2023-09-07_UNESCO_GuidanceGenAI_Education_v1.pdf',
          type: 'file',
          ruleNote: 'Nguồn tổ chức quốc tế uy tín cho Bài 2 và Bài 6',
        },
      ],
    },
    {
      id: 'f-04',
      name: '04_HoSo_Portfolio',
      type: 'folder',
      description: 'Phiên bản sao lưu tổng hợp và ảnh đại diện',
      children: [
        {
          id: 'file-9',
          name: '2026-12-16_CNSAI_NguyenTacSuDungAI_v1.pdf',
          type: 'file',
          ruleNote: 'Bộ 6 nguyên tắc sử dụng AI có trách nhiệm',
        },
        {
          id: 'file-10',
          name: '2026-12-20_Portfolio_SaoLuu_v1.json',
          type: 'file',
          ruleNote: 'Tệp sao lưu dữ liệu Portfolio có thể nhập lại bất kỳ lúc nào',
        },
      ],
    },
  ],
};

export const CRAAP_SOURCES_DATA: CraapSource[] = [
  {
    id: 's-1',
    title: 'Guidance for generative AI in education and research',
    authorYear: 'UNESCO · 2023',
    sourceType: 'Báo cáo tổ chức',
    queryUsed: '"generative AI" "higher education" site:unesco.org filetype:pdf',
    currency: 5,
    relevance: 5,
    authority: 5,
    accuracy: 5,
    purpose: 5,
    url: 'https://www.unesco.org/en/digital-education/ai-future-learning',
    verdict: 'Đạt chuẩn học thuật',
  },
  {
    id: 's-2',
    title: 'Artificial Intelligence and the Future of Teaching and Learning',
    authorYear: 'U.S. Department of Education · 2023',
    sourceType: 'Báo cáo tổ chức',
    queryUsed: '"artificial intelligence" AND "teaching and learning" site:.gov filetype:pdf',
    currency: 5,
    relevance: 4,
    authority: 5,
    accuracy: 5,
    purpose: 5,
    url: 'https://tech.ed.gov/ai-future-of-teaching-and-learning/',
    verdict: 'Đạt chuẩn học thuật',
  },
  {
    id: 's-3',
    title: 'Generative AI in higher education: Opportunities and academic integrity',
    authorYear: 'Cotton, Cotton & Shipway · 2024',
    sourceType: 'Bài báo khoa học',
    queryUsed: '"ChatGPT" OR "generative AI" AND "academic integrity" "higher education"',
    currency: 5,
    relevance: 5,
    authority: 4,
    accuracy: 5,
    purpose: 4,
    url: 'https://scholar.google.com/',
    verdict: 'Đạt chuẩn học thuật',
  },
  {
    id: 's-4',
    title: 'Hướng dẫn kỹ năng thông tin và trích dẫn tài liệu học thuật',
    authorYear: 'Thư viện ĐHQGHN · 2024',
    sourceType: 'Giáo trình',
    queryUsed: '"đánh giá nguồn thông tin" site:.edu.vn filetype:pdf',
    currency: 4,
    relevance: 5,
    authority: 5,
    accuracy: 4,
    purpose: 5,
    url: 'https://lic.vnu.edu.vn/',
    verdict: 'Đạt chuẩn học thuật',
  },
  {
    id: 's-5',
    title: 'Tổng hợp 10 mẹo dùng AI làm bài tập nhanh không cần suy nghĩ',
    authorYear: 'Blog ẩn danh · 2024',
    sourceType: 'Blog chuyên môn',
    queryUsed: 'mẹo dùng AI làm tiểu luận nhanh',
    currency: 3,
    relevance: 2,
    authority: 1,
    accuracy: 2,
    purpose: 1,
    url: '',
    verdict: 'Cần kiểm chứng',
  },
];

export const SEARCH_OPERATORS_GUIDE = [
  {
    operator: '"cụm từ chính xác"',
    purpose: 'Tìm đúng trật tự cụm từ học thuật',
    example: '"academic integrity" "generative AI"',
  },
  {
    operator: 'AND / OR',
    purpose: 'Kết hợp bắt buộc hoặc mở rộng từ khóa đồng nghĩa',
    example: '("trí tuệ nhân tạo" OR AI) AND giáo dục',
  },
  {
    operator: 'filetype:pdf',
    purpose: 'Lọc trực tiếp giáo trình, báo cáo và bài báo khoa học',
    example: 'CRAAP information literacy filetype:pdf',
  },
  {
    operator: 'site:.edu.vn',
    purpose: 'Giới hạn nguồn từ trường đại học và cơ sở nghiên cứu',
    example: '"phương pháp nghiên cứu" site:.edu.vn',
  },
];

export const PROMPT_COMPARISONS_DATA: PromptComparison[] = [
  {
    id: 'pr-1',
    taskLabel: 'Tóm tắt bài báo khoa học',
    taskGoal: 'Nắm nhanh cấu trúc, luận điểm chính và hạn chế của tài liệu dài bằng tiếng Anh.',
    beforePrompt: 'Tóm tắt cho tôi tài liệu AI trong giáo dục này.',
    afterPrompt:
      'Bạn là trợ giảng môn Nhập môn Công nghệ số cho sinh viên năm nhất. Hãy tóm tắt đoạn tài liệu dưới đây bằng tiếng Việt dễ hiểu theo đúng 4 mục: (1) Vấn đề nghiên cứu, (2) 3 kết luận chính kèm dẫn chứng ngắn, (3) Hạn chế hoặc lưu ý đạo đức, (4) 2 câu hỏi ôn tập để tôi tự kiểm tra. Giới hạn trong 250 từ và không tự suy diễn thêm số liệu ngoài văn bản.',
    frameworkParts: [
      { label: 'Vai trò', content: 'Trợ giảng môn Nhập môn Công nghệ số' },
      { label: 'Ngữ cảnh', content: 'Sinh viên năm nhất đọc tài liệu tiếng Anh' },
      { label: 'Nhiệm vụ', content: 'Tóm tắt theo 4 mục cố định kèm câu hỏi ôn tập' },
      { label: 'Ràng buộc', content: 'Tối đa 250 từ, không bịa thêm số liệu ngoài văn bản' },
    ],
    beforeIssue:
      'Câu trả lời dàn trải, lặp lại lời mở đầu chung chung và không giúp sinh viên tự kiểm tra mức độ hiểu bài.',
    afterResult:
      'Nhận về bản tóm tắt cô đọng đúng 4 phần rõ ràng, dễ đưa vào ghi chú học tập và đối chiếu trực tiếp với văn bản gốc.',
    improvements: [
      'Ngăn ảo giác thông tin bằng ràng buộc chỉ dùng dữ kiện trong văn bản',
      'Xác định rõ độ dài giúp dễ quét ý chính trước khi thảo luận nhóm',
      'Tích hợp câu hỏi tự ôn giúp chuyển từ đọc thụ động sang học chủ động',
    ],
  },
  {
    id: 'pr-2',
    taskLabel: 'Lập dàn ý tiểu luận',
    taskGoal: 'Xây dựng khung bài mạch lạc cho bài viết 1.500 từ về liêm chính học thuật.',
    beforePrompt: 'Viết dàn ý tiểu luận về đạo đức AI.',
    afterPrompt:
      'Tôi cần lập dàn ý cho bài tiểu luận cá nhân dài 1.500 từ với chủ đề “Sinh viên đại học sử dụng AI có trách nhiệm”. Hãy đề xuất bố cục 3 phần (Mở bài, 3 luận điểm thân bài, Kết bài) dưới dạng bảng gồm 4 cột: Phần, Mục tiêu đoạn văn, Gợi ý ví dụ thực tế tại Việt Nam, Dung lượng từ ước tính. Không viết sẵn nội dung đoạn văn hoàn chỉnh để tôi tự triển khai.',
    frameworkParts: [
      { label: 'Vai trò', content: 'Người hướng dẫn cấu trúc bài viết học thuật' },
      { label: 'Ngữ cảnh', content: 'Tiểu luận 1.500 từ cho sinh viên đại học' },
      { label: 'Định dạng', content: 'Bảng 4 cột có phân bổ dung lượng từ hợp lý' },
      { label: 'Ràng buộc', content: 'Chỉ lập dàn ý, không viết thay toàn bộ đoạn văn' },
    ],
    beforeIssue:
      'Dàn ý quá rộng (đi sâu cả kỹ thuật huấn luyện mô hình) và không khớp độ dài 1.500 từ.',
    afterResult:
      'Bảng khung bài chặt chẽ, tổng dung lượng khớp đúng 1.500 từ và giữ vai trò tự viết cho sinh viên.',
    improvements: [
      'Phân bổ số từ từng mục tránh tình trạng mở bài dài, kết bài sơ sài',
      'Gợi ý ví dụ gần gũi bối cảnh học đường Việt Nam',
      'Tôn trọng liêm chính học thuật vì không yêu cầu AI viết hộ bài nộp',
    ],
  },
  {
    id: 'pr-3',
    taskLabel: 'Giải thích khái niệm khó',
    taskGoal: 'Hiểu bản chất “ảo giác AI” (hallucination) bằng ví dụ trực quan.',
    beforePrompt: 'Hallucination trong AI là gì?',
    afterPrompt:
      'Hãy giải thích khái niệm “hallucination” (ảo giác) của mô hình ngôn ngữ lớn cho sinh viên không chuyên Khoa học Máy tính. Trình bày theo 3 bước: (1) Định nghĩa 2 câu dễ hiểu, (2) Một ví dụ thực tế dễ gặp khi sinh viên nhờ AI tìm tài liệu tham khảo, (3) 3 bước cụ thể để phòng tránh khi làm bài tập.',
    frameworkParts: [
      { label: 'Vai trò', content: 'Người giải thích khái niệm khoa học phổ thông' },
      { label: 'Đối tượng', content: 'Sinh viên không chuyên Khoa học Máy tính' },
      { label: 'Cấu trúc', content: 'Định nghĩa → Ví dụ thực tế → 3 bước phòng tránh' },
      { label: 'Mục tiêu', content: 'Áp dụng được ngay vào kỹ năng tìm tài liệu' },
    ],
    beforeIssue:
      'Câu trả lời chứa nhiều thuật ngữ xác suất khó nhớ, ít gắn với tình huống học tập thường ngày.',
    afterResult:
      'Giải thích súc tích, chỉ rõ rủi ro AI tự ghép tên tác giả + DOI giả và đưa ra cách kiểm chứng tức thì.',
    improvements: [
      'Điều chỉnh ngôn ngữ phù hợp đúng trình độ người học',
      'Chuyển lý thuyết trừu tượng thành quy trình kiểm chứng 3 bước thực hành',
      'Liên kết trực tiếp với tiêu chí Accuracy của Bài 2',
    ],
  },
];

export const AI_CONTENT_SHOWCASE = {
  title: '5 nguyên tắc học tập chủ động cùng AI cho sinh viên năm nhất',
  format: 'Bài viết truyền thông học thuật & kịch bản Infographic 1 trang',
  audience: 'Sinh viên năm nhất mới làm quen với công cụ AI tạo sinh',
  aiRole: 'Hỗ trợ đề xuất 3 phương án tiêu đề, tinh gọn câu chữ và kiểm tra mạch chuyển ý; tác giả tự chọn lọc thông điệp, kiểm chứng trích dẫn và thiết kế bố cục.',
  sections: [
    {
      index: '01',
      heading: 'Tự suy nghĩ 10 phút trước khi mở AI',
      body: 'Ghi nhanh 3 câu hỏi hoặc dàn ý sơ lược của riêng bạn. Khi đã có góc nhìn ban đầu, bạn sẽ đặt prompt chính xác hơn và không bị cuốn theo câu trả lời mặc định của công cụ.',
    },
    {
      index: '02',
      heading: 'Coi câu trả lời của AI là bản nháp thứ nhất',
      body: 'Đừng sao chép nguyên văn vào bài nộp. Đọc lại từng ý, cắt bỏ phần rườm rà và viết lại bằng giọng văn, lập luận phù hợp với hiểu biết thực tế của mình.',
    },
    {
      index: '03',
      heading: 'Kiểm chứng mọi con số và tài liệu trích dẫn',
      body: 'Một tên tác giả hay năm xuất bản trông rất thuyết phục vẫn có thể không tồn tại. Luôn mở lại nguồn gốc trên Google Scholar hoặc trang web tổ chức uy tín.',
    },
    {
      index: '04',
      heading: 'Giữ kín dữ liệu cá nhân và thông tin lớp học',
      body: 'Trước khi dán bất kỳ đoạn văn nào vào AI, hãy lược bỏ tên thật, mã số sinh viên, địa chỉ email và các tài liệu nội bộ chưa được phép chia sẻ.',
    },
    {
      index: '05',
      heading: 'Ghi chú minh bạch cách bạn đã sử dụng AI',
      body: 'Một dòng ghi chú rõ ràng ở cuối tài liệu vừa thể hiện sự tôn trọng liêm chính học thuật, vừa cho thấy bạn biết làm chủ công cụ một cách có ý thức.',
    },
  ],
  processPrompt:
    'Hãy đóng vai biên tập viên bản tin sinh viên. Từ 5 ý thô tôi đã viết dưới đây, hãy gợi ý 3 tiêu đề ngắn gọn (dưới 14 từ) không giật gân, sau đó rút gọn mỗi mục còn tối đa 2 câu rõ ý, giữ nguyên giọng văn gần gũi và khách quan.',
};
