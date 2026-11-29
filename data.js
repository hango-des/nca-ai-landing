/* =====================================================================
   DỮ LIỆU TRANG | Campaign Hub "Giữ điều tử tế trong thế giới AI"
   ---------------------------------------------------------------------
   Nội dung chính được quản lý trên Google Sheet (xem sheetId bên dưới).
   File này là nội dung dự phòng khi không đọc được sheet.

   Trạng thái thẻ (status):
     'soon' : Sắp ra mắt. Hiện nhãn kèm ngày dự kiến (date), không bấm được.
     'live' : Đã phát hành. Bấm mở link (tab mới) hoặc phát video.

   Video:
     youtube: 'ID'  -> nhúng phát trực tiếp trên trang (ví dụ 'dQw4w9WgXcQ')
     url:     'https://...' -> nguồn không cho nhúng (VTV Digital): mở link gốc
   ===================================================================== */
window.NCA_DATA = {

  /* ---------- Google Sheet quản lý nội dung ----------
     Trang đọc nội dung từ sheet này. Sheet cần để quyền "Bất kỳ ai có đường liên kết đều có thể xem".
     Phần bên dưới là nội dung dự phòng, dùng khi không đọc được sheet. Để trống sheetId để chỉ dùng file này. */
  sheetId: '1FSRqb8pBXreoiwFvSTtU7KPBdlzN_vus_YS3HTNPPBQ',

  /* ---------- Liên kết chung ---------- */
  links: {
    question: '#',            // Link ngoài cho nút "Gửi câu hỏi của bạn" (khách cung cấp)
    aboutArticle: '#',        // Bài "Về chiến dịch" đầy đủ trên trang bài viết (LadiPage)
    pressRelease: '#',        // File PDF thông cáo báo chí tọa đàm NCA
    vtvDigital: 'https://vtv.vn',
    dataPolicy: '#'           // Trang chính sách dữ liệu
  },

  /* ---------- Logo các đơn vị đăng ---------- */
  outlets: {
    vtv1:      { name: 'VTV1',                    logo: 'assets/lg-vtv1.webp' },
    vtvdigital:{ name: 'VTV Digital',             logo: 'assets/lg-vtvdigital.webp' },
    baochinhphu:{ name: 'Báo Điện tử Chính phủ',  logo: '' },   // TODO: thêm logo khi có file
    dantri:    { name: 'Báo Dân trí',             logo: 'assets/lg-dantri.webp' },
    tienphong: { name: 'Báo Tiền Phong',          logo: 'assets/lg-tienphong.webp' },
    anm:       { name: 'Tạp chí An ninh mạng',    logo: 'assets/lg-anm.webp' },
    nca:       { name: 'NCA',                     logo: '' }
  },

  /* ---------- 4. Sáu vùng xám AI (thẻ dẫn sang trang bài viết) ---------- */
  zones: [
    { title: 'Thật / Giả',  img: 'assets/c1.webp', imgL: 'assets/c1-l.webp', alt: 'Hai mặt nạ, một thật một dạng lưới',
      desc: 'Hình ảnh, giọng nói và video do AI tạo ra ngày càng khó phân biệt với thật.',
      q: 'Bạn dựa vào đâu để tin một đoạn video là thật?', status: 'soon', date: '', url: '' },
    { title: 'Danh tính',   img: 'assets/c2.webp', imgL: 'assets/c2-l.webp', alt: 'Dấu vân tay',
      desc: 'Khuôn mặt và giọng nói có thể bị sao chép để mạo danh từ chính những gì ta đăng tải.',
      q: 'Ai đang nắm giữ khuôn mặt và giọng nói của bạn?', status: 'soon', date: '', url: '' },
    { title: 'Dữ liệu',     img: 'assets/c3.webp', imgL: 'assets/c3-l.webp', alt: 'Khối dữ liệu',
      desc: 'Mỗi câu lệnh, mỗi tấm ảnh gửi cho AI đều có thể trở thành dữ liệu của bên khác.',
      q: 'Bạn đã đọc điều khoản trước khi tải ảnh lên ứng dụng AI?', status: 'soon', date: '', url: '' },
    { title: 'Trách nhiệm', img: 'assets/c4.webp', imgL: 'assets/c4-l.webp', alt: 'Cán cân',
      desc: 'Khi AI đưa ra lời khuyên sai, ai chịu trách nhiệm vẫn chưa được trả lời rõ ràng.',
      q: 'Người dùng, nhà phát triển hay nền tảng chịu trách nhiệm?', status: 'soon', date: '', url: '' },
    { title: 'Quyết định',  img: 'assets/c5.webp', imgL: 'assets/c5-l.webp', alt: 'Ngã rẽ hai hướng',
      desc: 'AI đang tham gia chấm điểm, tuyển dụng và xét duyệt hồ sơ thay con người.',
      q: 'Quyết định nào bạn không muốn giao cho máy?', status: 'soon', date: '', url: '' },
    { title: 'Niềm tin',    img: 'assets/c6.webp', imgL: 'assets/c6-l.webp', alt: 'Hai bàn tay bắt tay',
      desc: 'Khi thật giả lẫn lộn, niềm tin giữa người với người trở thành điều dễ tổn thương nhất.',
      q: 'Làm sao để chúng ta vẫn tin nhau trong thế giới AI?', status: 'soon', date: '', url: '' },
  ],

  /* ---------- 5. Tọa đàm phát động NCA ---------- */
  talk: {
    title: 'AI trong đời sống: Những vùng xám đang hiện hữu',
    status: 'live',                         // 'live' = đã diễn ra
    time: 'Đang cập nhật',
    place: 'Đang cập nhật',
    desc: 'Chuyên gia an ninh mạng, pháp lý, công nghệ và truyền thông cùng gọi tên những rủi ro AI đang đặt ra trong đời sống hằng ngày.',
    speakers: [
      { name: 'Họ và tên diễn giả', role: 'Chức danh, đơn vị', photo: '' },
      { name: 'Họ và tên diễn giả', role: 'Chức danh, đơn vị', photo: '' },
      { name: 'Họ và tên diễn giả', role: 'Chức danh, đơn vị', photo: '' },
      { name: 'Họ và tên diễn giả', role: 'Chức danh, đơn vị', photo: '' }
    ],
    clips: [
      { t: 'Toàn bộ tọa đàm', type: 'Toàn bộ', img: 'assets/talk.webp', dur: 'Thời lượng đang cập nhật', zones: ['Cả 6 vùng xám'],
        d: 'Ghi hình trọn vẹn tọa đàm phát động chiến dịch, từ phát biểu khai mạc đến phần hỏi đáp.', youtube: '', url: '' },
      { t: 'Video tóm tắt', type: 'Tóm tắt', img: 'assets/al2.webp', dur: 'Thời lượng đang cập nhật', zones: ['Điểm nhấn tọa đàm'],
        d: 'Những thông điệp chính của tọa đàm trong vài phút, phù hợp để xem nhanh và chia sẻ.', youtube: '', url: '' },
      { t: 'Phát biểu khai mạc', type: 'Phát biểu', img: 'assets/al1.webp', dur: 'Thời lượng đang cập nhật', zones: ['Mục tiêu chiến dịch'],
        d: 'Đại diện NCA phát biểu khai mạc, chia sẻ lý do khởi xướng chiến dịch và mục tiêu Giai đoạn 1.', youtube: '', url: '' },
      { t: 'Thảo luận: Thật, giả và danh tính', type: 'Thảo luận', img: 'assets/dt2.webp', dur: 'Thời lượng đang cập nhật', zones: ['Thật / Giả', 'Danh tính'],
        d: 'Chuyên gia phân tích deepfake, giả giọng nói và cách người dùng tự kiểm chứng.', youtube: '', url: '' },
      { t: 'Thảo luận: Dữ liệu và trách nhiệm', type: 'Thảo luận', img: 'assets/dt1.webp', dur: 'Thời lượng đang cập nhật', zones: ['Dữ liệu', 'Trách nhiệm'],
        d: 'Dữ liệu cá nhân đi đâu khi dùng AI, và ai chịu trách nhiệm khi AI gây thiệt hại.', youtube: '', url: '' },
      { t: 'Hỏi đáp cùng chuyên gia', type: 'Hỏi đáp', img: 'assets/al3.webp', dur: 'Thời lượng đang cập nhật', zones: ['Quyết định', 'Niềm tin'],
        d: 'Các câu hỏi từ khán giả và câu trả lời của diễn giả về quyết định và niềm tin trong thế giới AI.', youtube: '', url: '' }
    ],
    photos: [
      { src: 'assets/al1.webp',  cap: 'Diễn giả phát biểu tại tọa đàm' },
      { src: 'assets/al2.webp',  cap: 'Phiên thảo luận cùng chuyên gia' },
      { src: 'assets/al3.webp',  cap: 'Đại biểu tham dự tọa đàm' },
      { src: 'assets/dt1.webp',  cap: 'Phát biểu khai mạc' },
      { src: 'assets/talk.webp', cap: 'Toàn cảnh phiên thảo luận' },
      { src: 'assets/dt2.webp',  cap: 'Trao đổi giữa diễn giả và khán giả' }
    ],
    questions: [
      { q: 'Nếu cuộc gọi video cũng có thể bị giả mạo, chúng ta xác minh người thân bằng cách nào?', by: 'Họ và tên diễn giả, đơn vị' },
      { q: 'Trẻ em đang học cùng AI mỗi ngày. Ai sẽ dạy các em biết đặt câu hỏi?', by: 'Họ và tên diễn giả, đơn vị' },
      { q: 'Doanh nghiệp dùng AI chăm sóc khách hàng cần minh bạch đến mức nào?', by: 'Họ và tên diễn giả, đơn vị' },
      { q: 'Dữ liệu cá nhân có cần được bảo vệ như một loại tài sản?', by: 'Họ và tên diễn giả, đơn vị' },
      { q: 'Điều tử tế nào cần được giữ, dù công nghệ thay đổi nhanh đến đâu?', by: 'Họ và tên diễn giả, đơn vị' }
    ]
  },

  /* ---------- 6. Vùng xám AI trên VTV1 (4 số) ---------- */
  vtv: [
    { no: '01', title: 'AI làm được, liệu có nên dùng?',      img: 'assets/vtv1.webp', status: 'soon', date: '', youtube: '', url: '' },
    { no: '02', title: 'Khi thật, giả không còn dễ phân biệt', img: 'assets/vtv2.webp', status: 'soon', date: '', youtube: '', url: '' },
    { no: '03', title: 'Khi AI tham gia vào quyết định',      img: 'assets/vtv3.webp', status: 'soon', date: '', youtube: '', url: '' },
    { no: '04', title: 'Dữ liệu, hình ảnh, danh tính',        img: 'assets/vtv4.webp', status: 'soon', date: '', youtube: '', url: '' }
  ],

  /* ---------- 7. Tọa đàm chuyên sâu ---------- */
  deep: [
    { outlet: 'baochinhphu', title: 'AI và niềm tin xã hội', week: 'Tuần 23/11 - 29/11/2026', img: 'assets/dt1.webp',
      guests: 'Đang cập nhật', status: 'live', date: '', livestream: '#', report: '#' },
    { outlet: 'dantri', title: 'Bảo mật khi sử dụng AI trong đời sống', week: 'Tuần 30/11 - 06/12/2026', img: 'assets/dt2.webp',
      guests: 'Đang cập nhật', status: 'soon', date: '30/11 - 06/12', livestream: '', report: '' }
  ],

  /* ---------- 8. Chuyên đề báo chí: 2 cổng hub ---------- */
  portals: [
    { outlet: 'tienphong', title: 'Chuyên trang Giữ điều tử tế trong thế giới AI', count: 10, img: 'assets/press1.webp', status: 'live', date: '', url: '#' },
    { outlet: 'anm', title: 'Đúng hay sai khi dùng AI', count: 10, img: 'assets/press2.webp', status: 'live', date: '', url: '#' }
  ],

  /* ---------- 8. Bài PR mở rộng & bài đưa tin (thêm dần 20-30 link) ---------- */
  articles: [
    { outlet: 'dantri',      title: 'Nhận diện video deepfake: những dấu hiệu người dùng có thể tự kiểm tra', date: '28/11/2026', status: 'live', url: '#' },
    { outlet: 'tienphong',   title: 'Giọng nói của bạn có thể bị sao chép từ một đoạn video ngắn',             date: '29/11/2026', status: 'live', url: '#' },
    { outlet: 'anm',         title: 'Điều gì xảy ra với bức ảnh bạn gửi cho ứng dụng chỉnh sửa bằng AI?',       date: '30/11/2026', status: 'live', url: '#' },
    { outlet: 'baochinhphu', title: 'Xây dựng niềm tin số trong kỷ nguyên trí tuệ nhân tạo',                   date: '01/12/2026', status: 'soon', url: '' },
    { outlet: 'tienphong',   title: 'Khi AI đưa lời khuyên sai, người dùng được bảo vệ đến đâu?',               date: '02/12/2026', status: 'soon', url: '' },
    { outlet: 'dantri',      title: 'Để AI sàng lọc hồ sơ tuyển dụng: nhanh hơn nhưng có công bằng hơn?',       date: '03/12/2026', status: 'soon', url: '' },
    { outlet: 'anm',         title: 'Cuộc gọi video từ "người thân" và cách xác minh trước khi chuyển tiền',    date: '04/12/2026', status: 'soon', url: '' },
    { outlet: 'baochinhphu', title: 'Bảo vệ hình ảnh cá nhân trước các công cụ ghép mặt bằng AI',               date: '05/12/2026', status: 'soon', url: '' },
    { outlet: 'tienphong',   title: 'Trẻ em và AI: cha mẹ cần trò chuyện với con điều gì?',                      date: '08/12/2026', status: 'soon', url: '' },
    { outlet: 'dantri',      title: 'Dùng chatbot cho công việc: những dữ liệu không nên chia sẻ',              date: '10/12/2026', status: 'soon', url: '' }
  ],
  articlesPerPage: 8   // số bài hiện trước, còn lại bấm "Xem thêm"
};
