/* ============================================================
   NỘI DUNG CỦA BẠN: chỉ cần sửa file này để thay dự án và liên hệ.
   Chữ có hai thứ tiếng viết dạng { vi: "...", en: "..." }.
   ============================================================ */

window.CONTENT = {
  // Email nhận liên hệ
  email: "anhntwork04@gmail.com",

  // Ảnh của bạn ở giữa vòng xoay đầu trang, ví dụ "media/chan-dung.png"
  // (đẹp nhất là ảnh dọc đã tách nền, PNG). Để trống thì hiện điện thoại đang phát video.
  portrait: "",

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

  // Công cụ
  tools: [
    { name: "CapCut", text: { vi: "Cắt ghép, phụ đề, hiệu ứng, nhạc và âm thanh cho video dọc.", en: "Cutting, captions, effects, music and sound for vertical video." } },
    { name: "Claude", text: { vi: "Phát triển ý tưởng, viết kịch bản và chú thích bài đăng.", en: "Developing concepts, scripts and post captions." } },
    { name: "Canva", text: { vi: "Ảnh bìa, hình đi kèm và chữ theo bộ nhận diện thương hiệu.", en: "Covers, supporting graphics and type that follow the brand." } },
  ],

  // Dòng chữ chạy ngang
  marquee: [
    { vi: "Du lịch", en: "Travel" }, { vi: "Làm đẹp", en: "Beauty" }, { vi: "Sức khỏe", en: "Wellness" },
    { vi: "Reels", en: "Reels" }, { vi: "TikTok", en: "TikTok" }, { vi: "Kể chuyện", en: "Storytelling" },
  ],

  /* Mỗi dự án (video dọc 9:16):
       brand   : tên thương hiệu / khách hàng
       image   : ảnh bìa
       preview : đoạn ngắn 5–6 giây, không tiếng, chạy lặp
       video   : bản đầy đủ có tiếng, phát khi bấm xem
       seconds : độ dài video (giây)
       strip   : ảnh ghép các khung hình, cứ 2 giây một khung, xếp 8 cột x 3 hàng (dùng cho timeline)
       frames  : số khung hình trong ảnh ghép
       link    : đường dẫn mở ngoài (để trống thì ẩn) */
  projects: [
    {
      brand: "GlamJet", seconds: 44, frames: 22,
      image: "media/glamjet-hoi-an.jpg",
      preview: "media/glamjet-hoi-an-preview.mp4",
      video: "media/glamjet-hoi-an.mp4",
      strip: "media/glamjet-hoi-an-strip.jpg",
      link: "https://www.tiktok.com/@glamjetofficial",
      linkText: { vi: "Kênh GlamJet", en: "GlamJet channel" },
      title: { vi: "Bố mẹ còn ngầu hơn con", en: "Cooler than you" },
      kind: { vi: "Du lịch và làm đẹp", en: "Travel and beauty" },
      text: {
        vi: "Một cặp vợ chồng sang Việt Nam làm răng cùng GlamJet, rồi dạo phố cổ Hội An và chèo thuyền thúng trong rừng dừa. Kể bằng góc nhìn của người con ở nhà, lời chứng thực của khách trở thành một câu chuyện vui.",
        en: "A couple flew to Vietnam to have their teeth done with GlamJet, then wandered Hoi An’s old town and took a basket boat through the coconut forest. Told by their child back home, the testimonial becomes a funny story.",
      },
      role: {
        vi: "Toàn bộ: ý tưởng, kịch bản, chữ trên hình, dựng, âm thanh",
        en: "Everything: concept, script, on-screen type, editing, sound",
      },
    },
    {
      brand: "GlamJet", seconds: 41, frames: 21,
      image: "media/glamjet-da-nang.jpg",
      preview: "media/glamjet-da-nang-preview.mp4",
      video: "media/glamjet-da-nang.mp4",
      strip: "media/glamjet-da-nang-strip.jpg",
      link: "https://www.tiktok.com/@glamjetofficial",
      linkText: { vi: "Kênh GlamJet", en: "GlamJet channel" },
      title: { vi: "Checklist một đêm Đà Nẵng", en: "A night in Da Nang, checked off" },
      kind: { vi: "Du lịch và làm đẹp", en: "Travel and beauty" },
      text: {
        vi: "Chuyến du lịch nha khoa của một khách hàng Philippines, kể theo dạng danh sách cần đánh dấu: du thuyền ăn tối trên sông Hàn, cầu Rồng phun lửa, DJ trên boong tàu. Lời thoại giữ nguyên chất Taglish của khách.",
        en: "A Filipino client’s dental holiday told as a checklist: a dinner cruise on the Han River, the fire-breathing Dragon Bridge and a DJ on deck. The voice keeps her natural Taglish.",
      },
      role: {
        vi: "Toàn bộ: ý tưởng, kịch bản, chữ trên hình, dựng, âm thanh",
        en: "Everything: concept, script, on-screen type, editing, sound",
      },
    },
  ],
};
