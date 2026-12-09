/* =====================================================================
   DỮ LIỆU TRANG | Campaign Hub "Giữ điều tử tế trong thế giới A.I"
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
    vietinbankBanner: 'https://www.vietinbank.vn/ietinbank-ra-mat-ipay-phien-ban-6-0-tan-huong-nhip-song-so-51-html', // Banner VietinBank iPay cuối khối Đồng hành
    vietinbank: 'https://www.vietinbank.vn/', // Nút "Tìm hiểu" ở box thông tin VietinBank dưới hero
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

  /* ---------- 4. Sáu vùng xám A.I (thẻ dẫn sang trang bài viết) ---------- */
  zones: [
    { title: 'Thật hay giả?',  img: 'assets/c1.webp', imgL: 'assets/c1-l.webp', alt: 'Hai mặt nạ, một thật một dạng lưới',
      desc: 'Hình ảnh, video, giọng nói có thể được tái tạo hoặc biến đổi đến mức khó phân biệt bằng cảm quan.',
      q: 'Khi một video trông rất thật, bạn dựa vào đâu để kiểm chứng?', status: 'soon', date: '', url: '' },
    { title: 'Danh tính',   img: 'assets/c2.webp', imgL: 'assets/c2-l.webp', alt: 'Dấu vân tay',
      desc: 'A.I làm tăng khả năng mạo danh cá nhân, tổ chức, người thân hoặc người có ảnh hưởng.',
      q: 'Khi gương mặt và giọng nói có thể bị sao chép, bạn xác minh thế nào?', status: 'soon', date: '', url: '' },
    { title: 'Dữ liệu',     img: 'assets/c3.webp', imgL: 'assets/c3-l.webp', alt: 'Khối dữ liệu',
      desc: 'Người dùng đưa ngày càng nhiều dữ liệu cá nhân, dữ liệu công việc và tài liệu nội bộ vào các công cụ A.I.',
      q: 'Bạn cần kiểm tra gì trước khi chia sẻ dữ liệu với A.I?', status: 'soon', date: '', url: '' },
    { title: 'Trách nhiệm', img: 'assets/c4.webp', imgL: 'assets/c4-l.webp', alt: 'Cán cân',
      desc: 'Nội dung do A.I tạo có thể được sử dụng như sản phẩm của con người, làm mờ ranh giới về tác giả và trách nhiệm.',
      q: 'Làm thế nào để "có trách nhiệm" khi sử dụng A.I?', status: 'soon', date: '', url: '' },
    { title: 'Quyết định',  img: 'assets/c5.webp', imgL: 'assets/c5-l.webp', alt: 'Ngã rẽ hai hướng',
      desc: 'A.I được dùng để tham khảo hoặc ảnh hưởng tới những lựa chọn ngày càng quan trọng trong học tập, công việc và đời sống.',
      q: 'Trước một quyết định quan trọng, bạn sẽ tham khảo A.I đến đâu?', status: 'soon', date: '', url: '' },
    { title: 'Niềm tin',    img: 'assets/c6.webp', imgL: 'assets/c6-l.webp', alt: 'Hai bàn tay bắt tay',
      desc: 'Sự xuất hiện của nội dung giả làm tăng chi phí xã hội của việc xác thực bởi “mắt thấy tai nghe” chưa chắc đã là sự thật.',
      q: 'Khi một thông tin được nhiều người chia sẻ, bạn cần thêm căn cứ gì để tin?', status: 'soon', date: '', url: '' },
  ],

  /* ---------- 5. Tọa đàm phát động NCA ---------- */
  talk: {
    title: 'A.I trong đời sống: Những vùng xám đang hiện hữu',
    status: 'live',                         // 'live' = đã diễn ra
    time: 'Đang cập nhật',
    place: 'Đang cập nhật',
    desc: 'Chuyên gia an ninh mạng, pháp lý, công nghệ và truyền thông cùng gọi tên những rủi ro A.I đang đặt ra trong đời sống hằng ngày.',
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
      { t: 'Thảo luận: Thật, giả và danh tính', type: 'Thảo luận', img: 'assets/dt2.webp', dur: 'Thời lượng đang cập nhật', zones: ['Thật hay giả?', 'Danh tính'],
        d: 'Chuyên gia phân tích deepfake, giả giọng nói và cách người dùng tự kiểm chứng.', youtube: '', url: '' },
      { t: 'Thảo luận: Dữ liệu và trách nhiệm', type: 'Thảo luận', img: 'assets/dt1.webp', dur: 'Thời lượng đang cập nhật', zones: ['Dữ liệu', 'Trách nhiệm'],
        d: 'Dữ liệu cá nhân đi đâu khi dùng A.I, và ai chịu trách nhiệm khi A.I gây thiệt hại.', youtube: '', url: '' },
      { t: 'Hỏi đáp cùng chuyên gia', type: 'Hỏi đáp', img: 'assets/al3.webp', dur: 'Thời lượng đang cập nhật', zones: ['Quyết định', 'Niềm tin'],
        d: 'Các câu hỏi từ khán giả và câu trả lời của diễn giả về quyết định và niềm tin trong thế giới A.I.', youtube: '', url: '' }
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
      { q: 'Trẻ em đang học cùng A.I mỗi ngày. Ai sẽ dạy các em biết đặt câu hỏi?', by: 'Họ và tên diễn giả, đơn vị' },
      { q: 'Doanh nghiệp dùng A.I chăm sóc khách hàng cần minh bạch đến mức nào?', by: 'Họ và tên diễn giả, đơn vị' },
      { q: 'Dữ liệu cá nhân có cần được bảo vệ như một loại tài sản?', by: 'Họ và tên diễn giả, đơn vị' },
      { q: 'Điều tử tế nào cần được giữ, dù công nghệ thay đổi nhanh đến đâu?', by: 'Họ và tên diễn giả, đơn vị' }
    ]
  },

  /* ---------- 6. Vùng xám A.I trên VTV1 (4 số) ---------- */
  vtv: [
    { no: '01', title: 'A.I làm được, liệu có nên dùng?',      img: 'assets/vtv1.webp', status: 'soon', date: '', youtube: '', url: '' },
    { no: '02', title: 'Khi thật, giả không còn dễ phân biệt', img: 'assets/vtv2.webp', status: 'soon', date: '', youtube: '', url: '' },
    { no: '03', title: 'Khi A.I tham gia vào quyết định',      img: 'assets/vtv3.webp', status: 'soon', date: '', youtube: '', url: '' },
    { no: '04', title: 'Dữ liệu, hình ảnh, danh tính',        img: 'assets/vtv4.webp', status: 'soon', date: '', youtube: '', url: '' }
  ],

  /* ---------- 7. Tọa đàm chuyên sâu ---------- */
  deep: [
    { outlet: 'baochinhphu', title: 'A.I và niềm tin xã hội', week: 'Tuần 23/11 - 29/11/2026', img: 'assets/dt1.webp',
      guests: 'Đang cập nhật', status: 'live', date: '', livestream: '#', report: '#' },
    { outlet: 'dantri', title: 'Bảo mật khi sử dụng A.I trong đời sống', week: 'Tuần 30/11 - 06/12/2026', img: 'assets/dt2.webp',
      guests: 'Đang cập nhật', status: 'soon', date: '30/11 - 06/12', livestream: '', report: '' }
  ],

  /* ---------- 8. Chuyên đề báo chí: 2 cổng hub ---------- */
  portals: [
    { outlet: 'tienphong', title: 'Chuyên trang Giữ điều tử tế trong thế giới A.I', count: 10, img: 'assets/press1.webp', status: 'live', date: '', url: '#' },
    { outlet: 'anm', title: 'Đúng hay sai khi dùng A.I', count: 10, img: 'assets/press2.webp', status: 'live', date: '', url: '#' }
  ],

  /* ---------- 8. Bài PR mở rộng & bài đưa tin (thêm dần 20-30 link) ---------- */
  articles: [
    { outlet: 'dantri',      title: 'Nhận diện video deepfake: những dấu hiệu người dùng có thể tự kiểm tra', date: '28/11/2026', status: 'live', url: '#' },
    { outlet: 'tienphong',   title: 'Giọng nói của bạn có thể bị sao chép từ một đoạn video ngắn',             date: '29/11/2026', status: 'live', url: '#' },
    { outlet: 'anm',         title: 'Điều gì xảy ra với bức ảnh bạn gửi cho ứng dụng chỉnh sửa bằng A.I?',       date: '30/11/2026', status: 'live', url: '#' },
    { outlet: 'baochinhphu', title: 'Xây dựng niềm tin số trong kỷ nguyên trí tuệ nhân tạo',                   date: '01/12/2026', status: 'soon', url: '' },
    { outlet: 'tienphong',   title: 'Khi A.I đưa lời khuyên sai, người dùng được bảo vệ đến đâu?',               date: '02/12/2026', status: 'soon', url: '' },
    { outlet: 'dantri',      title: 'Để A.I sàng lọc hồ sơ tuyển dụng: nhanh hơn nhưng có công bằng hơn?',       date: '03/12/2026', status: 'soon', url: '' },
    { outlet: 'anm',         title: 'Cuộc gọi video từ "người thân" và cách xác minh trước khi chuyển tiền',    date: '04/12/2026', status: 'soon', url: '' },
    { outlet: 'baochinhphu', title: 'Bảo vệ hình ảnh cá nhân trước các công cụ ghép mặt bằng A.I',               date: '05/12/2026', status: 'soon', url: '' },
    { outlet: 'tienphong',   title: 'Trẻ em và A.I: cha mẹ cần trò chuyện với con điều gì?',                      date: '08/12/2026', status: 'soon', url: '' },
    { outlet: 'dantri',      title: 'Dùng chatbot cho công việc: những dữ liệu không nên chia sẻ',              date: '10/12/2026', status: 'soon', url: '' }
  ],
  articlesPerPage: 8   // số bài hiện trước, còn lại bấm "Xem thêm"
};

/* ---------- Bản tiếng Anh của nội dung dự phòng ----------
   Ghép vào từng mục theo đúng thứ tự ở trên. Khi trang chạy bản tiếng Anh, trường nào có ở đây sẽ thay trường tiếng Việt. */
(function (d) {
  var en = {
    talk: {
      title: 'A.I in everyday life: the grey zones already here',
      time: 'To be updated',
      place: 'To be updated',
      desc: 'Experts in cybersecurity, law, technology and media name the risks A.I poses in everyday life.'
    },
    zones: [
      { title: 'Real or fake?', alt: 'Two masks, one real and one wireframe',
        desc: 'Images, videos and voices can be recreated or altered until they are hard to tell apart by eye and ear.',
        q: 'When a video looks completely real, what do you rely on to verify it?' },
      { title: 'Identity', alt: 'A fingerprint',
        desc: 'A.I makes it easier to impersonate individuals, organisations, relatives or influential people.',
        q: 'When faces and voices can be copied, how do you verify who is who?' },
      { title: 'Data', alt: 'Blocks of data',
        desc: 'People are putting more and more personal data, work data and internal documents into A.I tools.',
        q: 'What should you check before sharing data with A.I?' },
      { title: 'Responsibility', alt: 'A balance scale',
        desc: 'A.I-generated content can be passed off as human work, blurring the lines of authorship and responsibility.',
        q: 'How do you use A.I "responsibly"?' },
      { title: 'Decisions', alt: 'A fork in the road',
        desc: 'A.I is used to inform or influence increasingly important choices in study, work and life.',
        q: 'Before a major decision, how far would you rely on A.I?' },
      { title: 'Trust', alt: 'Two hands shaking',
        desc: 'Fake content raises the social cost of verification, because “seeing and hearing” is no longer proof of truth.',
        q: 'When information is widely shared, what more do you need before you believe it?' }
    ],
    speakers: [
      { name: 'Speaker name', role: 'Title, organisation' },
      { name: 'Speaker name', role: 'Title, organisation' },
      { name: 'Speaker name', role: 'Title, organisation' },
      { name: 'Speaker name', role: 'Title, organisation' }
    ],
    clips: [
      { t: 'Full talk', type: 'Full', dur: 'Duration to be updated', zones: ['All six grey zones'],
        d: 'The complete launch talk, from the opening remarks to the Q&A.' },
      { t: 'Highlights', type: 'Highlights', dur: 'Duration to be updated', zones: ['Key moments'],
        d: 'The talk’s key messages in a few minutes, easy to watch and share.' },
      { t: 'Opening remarks', type: 'Remarks', dur: 'Duration to be updated', zones: ['Campaign goals'],
        d: 'NCA opens the talk and explains why it launched the campaign and what Phase 1 aims to do.' },
      { t: 'Panel: real, fake and identity', type: 'Panel', dur: 'Duration to be updated', zones: ['Real or fake?', 'Identity'],
        d: 'Experts break down deepfakes and voice cloning, and how users can check for themselves.' },
      { t: 'Panel: data and responsibility', type: 'Panel', dur: 'Duration to be updated', zones: ['Data', 'Responsibility'],
        d: 'Where personal data goes when we use A.I, and who is liable when A.I causes harm.' },
      { t: 'Q&A with the experts', type: 'Q&A', dur: 'Duration to be updated', zones: ['Decisions', 'Trust'],
        d: 'Audience questions and speakers’ answers on decisions and trust in the A.I world.' }
    ],
    photos: [
      { cap: 'A speaker at the talk' },
      { cap: 'Panel discussion with experts' },
      { cap: 'Guests at the talk' },
      { cap: 'Opening remarks' },
      { cap: 'The panel session' },
      { cap: 'Speakers and audience in conversation' }
    ],
    vtv: [
      { title: 'A.I can do it, but should we use it?' },
      { title: 'When real and fake are hard to tell apart' },
      { title: 'When A.I takes part in decisions' },
      { title: 'Data, images and identity' }
    ],
    deep: [
      { title: 'A.I and social trust', week: 'Week of 23–29 Nov 2026', guests: 'To be updated' },
      { title: 'Staying secure when using A.I in everyday life', week: 'Week of 30 Nov – 6 Dec 2026', guests: 'To be updated' }
    ],
    portals: [
      { title: 'Special page: Keep Kindness in the A.I World' },
      { title: 'Right or wrong when using A.I' }
    ],
    articles: [
      { title: 'Spotting deepfake videos: signs anyone can check' },
      { title: 'Your voice can be cloned from a short video' },
      { title: 'What happens to the photo you send to an A.I editing app?' },
      { title: 'Building digital trust in the age of artificial intelligence' },
      { title: 'When A.I gives bad advice, how far are users protected?' },
      { title: 'Letting A.I screen job applications: faster, but fairer?' },
      { title: 'Video calls from “relatives” and how to verify before sending money' },
      { title: 'Protecting your image from A.I face-swap tools' },
      { title: 'Children and A.I: what should parents talk about?' },
      { title: 'Using chatbots at work: data you should not share' }
    ]
  };
  d.talk.en = en.talk;
  ['zones', 'vtv', 'deep', 'portals', 'articles'].forEach(function (k) {
    (d[k] || []).forEach(function (x, i) {
      if (en[k][i]) x.en = en[k][i];
    });
  });
  ['speakers', 'clips', 'photos'].forEach(function (k) {
    (d.talk[k] || []).forEach(function (x, i) {
      if (en[k][i]) x.en = en[k][i];
    });
  });
})(window.NCA_DATA);
