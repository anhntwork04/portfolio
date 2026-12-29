/* ============================================================
   NỘI DUNG CỦA BẠN: chỉ cần sửa file này để thay dự án và liên hệ.
   Chữ có hai thứ tiếng viết dạng { vi: "...", en: "..." }.
   ============================================================ */

window.CONTENT = {
  // Email nhận liên hệ
  email: "anhntwork04@gmail.com",

  // Ảnh của bạn ở đầu trang, ví dụ "chan-dung.png"
  // (đẹp nhất là ảnh dọc đã tách nền, PNG). Để trống thì hiện điện thoại đang phát video.
  portrait: "",

  // Chồng ảnh ở phần Về mình (3 ảnh). Đang dùng cảnh trong video, thay bằng ảnh của bạn khi có.
  photos: [
    { image: "khoanh-khac-1.jpg", name: { vi: "Hội An", en: "Hoi An" } },
    { image: "khoanh-khac-2.jpg", name: { vi: "Cầu Rồng", en: "Dragon Bridge" } },
    { image: "khoanh-khac-3.jpg", name: { vi: "Rừng dừa", en: "Coconut forest" } },
  ],

  // Mạng xã hội: dán link vào. Mục nào để trống sẽ không hiện.
  social: {
    Facebook: "",
    Zalo: "",
    TikTok: "",
    Instagram: "",
    YouTube: "",
    LinkedIn: "",
  },

  // Số liệu ở đầu trang
  stats: [
    { value: "2+", label: { vi: "năm kinh nghiệm", en: "years of experience" } },
    { value: "5", label: { vi: "khâu tự làm trọn", en: "stages, one editor" } },
    { value: "9:16", label: { vi: "Reels và TikTok", en: "Reels and TikTok" } },
  ],

  // Các ô trong phần Thông tin cá nhân
  info: [
    { name: { vi: "Họ tên", en: "Name" }, value: { vi: "Tuấn Anh", en: "Tuấn Anh" } },
    { name: { vi: "Công việc", en: "Role" }, value: { vi: "Dựng video Reels và TikTok", en: "Reels and TikTok editor" } },
    { name: { vi: "Kinh nghiệm", en: "Experience" }, value: { vi: "Từ 2 năm trở lên", en: "2+ years" } },
    { name: { vi: "Nơi ở", en: "Based in" }, value: { vi: "Việt Nam", en: "Vietnam" } },
    { name: { vi: "Thời gian", en: "Availability" }, value: { vi: "Toàn thời gian, từ xa", en: "Full-time, remote" } },
    { name: { vi: "Giờ làm việc", en: "Working hours" }, value: { vi: "Theo giờ hành chính Mỹ", en: "US business hours" } },
  ],

  // Học vấn
  education: [
    { years: "2022–2026", major: { vi: "Thương mại điện tử", en: "E-commerce" }, school: { vi: "Trường Đại học Thương mại", en: "Thuongmai University, Hanoi" } },
    { years: "2022–2024", major: { vi: "Digital Marketing", en: "Digital Marketing" }, school: { vi: "FPT Polytechnic Hà Nội", en: "FPT Polytechnic, Hanoi" } },
  ],

  // Digital Marketing: những việc bạn đã làm
  marketing: [
    { icon: "pen", name: { vi: "Nội dung mạng xã hội", en: "Social content" }, text: { vi: "Lên ý tưởng, viết kịch bản và chú thích, xếp lịch nội dung.", en: "Ideas, scripts, captions and the content calendar." } },
    { icon: "phone", name: { vi: "Quản lý kênh", en: "Channel management" }, text: { vi: "Đăng bài và chăm sóc kênh để nội dung đều đặn, đúng giọng thương hiệu.", en: "Posting and looking after channels so the feed stays steady and on brand." } },
    { icon: "target", name: { vi: "Chạy quảng cáo", en: "Paid ads" }, text: { vi: "Thiết lập và theo dõi quảng cáo cho nội dung cần tới đúng người xem.", en: "Setting up and monitoring ads for content that needs the right audience." } },
    { icon: "chart", name: { vi: "Đọc số liệu", en: "Reading the numbers" }, text: { vi: "Xem lượt xem, tương tác và rút ra điều nên làm khác ở bài sau.", en: "Checking views and engagement, then deciding what to change next time." } },
  ],

  // Công cụ
  tools: [
    { name: "CapCut", text: { vi: "Cắt ghép, phụ đề, hiệu ứng, nhạc và âm thanh cho video dọc.", en: "Cutting, captions, effects, music and sound for vertical video." } },
    { name: "Claude", text: { vi: "Phát triển ý tưởng, viết kịch bản và chú thích bài đăng.", en: "Developing concepts, scripts and post captions." } },
    { name: "Canva", text: { vi: "Ảnh bìa, hình đi kèm và chữ theo bộ nhận diện thương hiệu.", en: "Covers, supporting graphics and type that follow the brand." } },
  ],

  /* Mỗi dự án (video dọc 9:16):
       brand   : tên thương hiệu / khách hàng
       image   : ảnh bìa
       preview : đoạn ngắn 5–6 giây, không tiếng, chạy lặp
       video   : bản đầy đủ có tiếng, phát khi bấm xem
       seconds : độ dài video (giây)
       strip   : ảnh ghép các khung hình, cứ 2 giây một khung, xếp 8 cột x 3 hàng (dùng cho timeline)
       frames  : số khung hình trong ảnh ghép
       fan     : hai khung hình xòe sau video (số thứ tự trong ảnh ghép, bắt đầu từ 0)
       words   : chữ chạy trên dải xanh
       steps   : những việc bạn đã làm */
  projects: [
    {
      brand: "GlamJet", seconds: 44, frames: 22,
      fan: [8, 14], words: [{ vi: "Phố cổ Hội An", en: "Hoi An old town" }, { vi: "Rừng dừa", en: "Coconut forest" }, { vi: "Thuyền thúng", en: "Basket boats" }, { vi: "Nụ cười mới", en: "A new smile" }],
      image: "glamjet-hoi-an.jpg",
      preview: "glamjet-hoi-an-preview.mp4",
      video: "glamjet-hoi-an.mp4",
      strip: "glamjet-hoi-an-strip.jpg",
      title: { vi: "Bố mẹ còn ngầu hơn con", en: "Cooler than you" },
      kind: { vi: "Du lịch và làm đẹp", en: "Travel and beauty" },
      text: {
        vi: "Một cặp vợ chồng sang Việt Nam làm răng cùng GlamJet, rồi dạo phố cổ Hội An và chèo thuyền thúng trong rừng dừa. Kể bằng góc nhìn của người con ở nhà, lời chứng thực của khách trở thành một câu chuyện vui.",
        en: "A couple flew to Vietnam to have their teeth done with GlamJet, then wandered Hoi An’s old town and took a basket boat through the coconut forest. Told by their child back home, the testimonial becomes a funny story.",
      },
      steps: [{ vi: "Ý tưởng", en: "Concept" }, { vi: "Kịch bản", en: "Script" }, { vi: "Dựng video", en: "Editing" }, { vi: "Chữ trên hình", en: "On-screen type" }, { vi: "Âm thanh", en: "Sound" }],
    },
    {
      brand: "GlamJet", seconds: 41, frames: 21,
      fan: [4, 10], words: [{ vi: "Sông Hàn", en: "Han River" }, { vi: "Cầu Rồng phun lửa", en: "The fire-breathing Dragon Bridge" }, { vi: "Du thuyền ăn tối", en: "Dinner cruise" }, { vi: "DJ trên boong", en: "DJ on deck" }],
      image: "glamjet-da-nang.jpg",
      preview: "glamjet-da-nang-preview.mp4",
      video: "glamjet-da-nang.mp4",
      strip: "glamjet-da-nang-strip.jpg",
      title: { vi: "Checklist một đêm Đà Nẵng", en: "A night in Da Nang, checked off" },
      kind: { vi: "Du lịch và làm đẹp", en: "Travel and beauty" },
      text: {
        vi: "Chuyến du lịch nha khoa của một khách hàng Philippines, kể theo dạng danh sách cần đánh dấu: du thuyền ăn tối trên sông Hàn, cầu Rồng phun lửa, DJ trên boong tàu. Lời thoại giữ nguyên chất Taglish của khách.",
        en: "A Filipino client’s dental holiday told as a checklist: a dinner cruise on the Han River, the fire-breathing Dragon Bridge and a DJ on deck. The voice keeps her natural Taglish.",
      },
      steps: [{ vi: "Ý tưởng", en: "Concept" }, { vi: "Kịch bản", en: "Script" }, { vi: "Dựng video", en: "Editing" }, { vi: "Chữ trên hình", en: "On-screen type" }, { vi: "Âm thanh", en: "Sound" }],
    },
  ],
};
