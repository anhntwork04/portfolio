/* Năm cảnh trong phần Kỹ năng: chữ và hình minh hoạ */
{
  const n = (count, fn) => Array.from({ length: count }, (_, i) => fn(i)).join("");
  const svg = (body) => `<svg viewBox="0 0 520 400"><defs>
    <linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#6aa2f5"/><stop offset="1" stop-color="#2460cf"/></linearGradient>
    <linearGradient id="k" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffffff"/><stop offset="1" stop-color="#eaf2ff"/></linearGradient></defs>${body}</svg>`;
  const card = (x, y, w, h, r = 14, fill = "url(#k)") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="#1d4fb82e"/>`;
  const bar = (x, y, w, c = "#ffffff55", h = 9) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${c}"/>`;

  window.SCENES = [
    {
      title: { vi: "Chọn tư liệu", en: "Pick footage" },
      body: { vi: "Xem hết thư viện, đánh dấu những khoảnh khắc đáng giữ, kể cả trong đoạn không ai để ý.", en: "I watch the whole library and mark what is worth keeping, even in clips nobody flagged." },
      punch: { vi: "Cảnh hay nhất thường bị bỏ quên.", en: "The best shot is often the forgotten one." },
      art: svg(n(12, (i) => {
        const x = 34 + (i % 4) * 116, y = 44 + Math.floor(i / 4) * 108, on = [1, 6, 8].includes(i);
        return `<g class="${on ? "pop" : ""}" style="--d:${i * 0.08}s">${card(x, y, 104, 94, 12, on ? "url(#b)" : "url(#k)")}
          <path d="M${x + 12} ${y + 76}l22-30 16 18 14-16 28 28z" fill="${on ? "#ffffffd9" : "#1d4fb83d"}"/><circle cx="${x + 76}" cy="${y + 26}" r="9" fill="${on ? "#fff" : "#1d4fb83d"}"/>
          ${on ? `<circle cx="${x + 98}" cy="${y + 6}" r="15" fill="#14284f"/><path d="M${x + 91} ${y + 6}l5 5 9-10" stroke="#fff" stroke-width="3.5" fill="none"/>` : ""}</g>`;
      })),
    },
    {
      title: { vi: "Kịch bản", en: "Script" },
      body: { vi: "Viết câu mở đầu trước, rồi chia lời thoại và hình theo từng giây.", en: "The opening line comes first, then voice and picture are planned second by second." },
      punch: { vi: "Ba giây đầu quyết định phần còn lại.", en: "The first three seconds decide the rest." },
      art: svg(`<g transform="rotate(-5 260 200)">${card(120, 34, 280, 332, 16, "#c6dbfb")}</g>
        ${card(120, 34, 280, 332, 16, "#ffffff")}${bar(148, 64, 120, "#14284f", 14)}
        <g class="pop"><rect x="106" y="100" width="308" height="62" rx="12" fill="url(#b)"/><text x="126" y="139" fill="#fff" font-size="21" font-weight="700">0–3s</text>${bar(200, 116, 184, "#fff", 10)}${bar(200, 136, 130, "#ffffffb3", 10)}</g>
        ${n(4, (i) => `<text x="148" y="${199 + i * 42}" fill="#5a6684" font-size="16" font-weight="600">${3 + i * 9}s</text>${bar(200, 186 + i * 42, [170, 140, 176, 110][i], "#aeb9d3")}${bar(200, 201 + i * 42, [120, 160, 90, 70][i], "#d3dbec")}`)}`),
    },
    {
      title: { vi: "Dựng video", en: "Edit" },
      body: { vi: "Cắt theo nhịp, ghép cảnh, thêm chữ, âm thanh và hiệu ứng vừa đủ.", en: "Cutting to the beat, then adding type, sound and just enough effect." },
      punch: { vi: "Không giữ thừa một khung hình.", en: "No frame stays without a reason." },
      art: svg(`${card(20, 60, 480, 290, 18, "#ffffff")}
        ${n(9, (i) => `<text x="${40 + i * 52}" y="92" fill="#5a6a8f" font-size="13">${i * 2}s</text>`)}
        ${[[40, 110, 120], [166, 110, 84], [256, 110, 150], [412, 110, 70]].map(([x, y, w], i) => `<rect x="${x}" y="${y}" width="${w}" height="66" rx="8" fill="${i % 2 ? "#3b7bff" : "url(#b)"}"/><path d="M${x + 10} ${y + 54}l16-22 12 13 9-9 14 18z" fill="#ffffff80"/>`).join("")}
        ${[[60, 80], [200, 130], [370, 90]].map(([x, w]) => `<rect x="${x}" y="188" width="${w}" height="34" rx="8" fill="#d5e4fd"/>${bar(x + 12, 201, w - 36, "#2563eb", 8)}`).join("")}
        <rect x="40" y="236" width="442" height="86" rx="8" fill="#e8f1ff"/>${n(54, (i) => { const h = 10 + 56 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.31)); return `<rect x="${48 + i * 8}" y="${279 - h / 2}" width="4" height="${h}" rx="2" fill="#5b93ec"/>`; })}
        <g class="sweep"><path d="M40 100v230" stroke="#14284f" stroke-width="3"/><path d="M30 92h20v10l-10 11-10-11z" fill="#14284f"/></g>`),
    },
    {
      title: { vi: "Chữ và nhận diện", en: "Type and brand" },
      body: { vi: "Logo, kiểu chữ và màu theo đúng bộ nhận diện, để nhìn là biết của thương hiệu nào.", en: "Logo, type and colour follow the brand guide, so viewers know whose video it is." },
      punch: { vi: "Tắt tiếng vẫn hiểu.", en: "It still works on mute." },
      art: svg(`<rect x="170" y="20" width="190" height="360" rx="30" fill="#ffffff" stroke="#1d4fb840" stroke-width="2"/><rect x="180" y="30" width="170" height="340" rx="22" fill="url(#b)"/>
        <circle cx="306" cy="120" r="34" fill="#ffffff40"/><path d="M180 270c40-60 70-40 98-66 26-24 46-14 72-34v178a22 22 0 0 1-22 22H202a22 22 0 0 1-22-22z" fill="#0f2f8a"/>
        <rect x="196" y="48" width="58" height="20" rx="6" fill="#fff"/><g class="pop"><rect x="150" y="226" width="230" height="58" rx="10" fill="#fff"/><text x="265" y="267" text-anchor="middle" font-family="Playfair Display,Georgia,serif" font-weight="700" font-size="29" fill="#1d4ed8">Stop here</text></g>
        ${card(34, 84, 110, 110)}<text x="89" y="158" text-anchor="middle" font-family="Playfair Display,Georgia,serif" font-style="italic" font-weight="700" font-size="54" fill="#1d4fb8">Aa</text>
        ${card(392, 120, 96, 186)}${["#2563eb", "#7fabff", "#f3f6ff"].map((c, i) => `<rect x="408" y="${136 + i * 53}" width="64" height="45" rx="9" fill="${c}" stroke="#1d4fb82e"/>`).join("")}`),
    },
    {
      title: { vi: "Lên lịch đăng", en: "Schedule" },
      body: { vi: "Viết chú thích, chọn ảnh bìa và lên lịch cho Instagram, TikTok.", en: "Captions, covers and scheduling for Instagram and TikTok." },
      punch: { vi: "Kênh đều bài, thương hiệu đều giọng.", en: "A steady feed in a steady voice." },
      art: svg(`${card(60, 40, 400, 320, 18, "#ffffff")}<rect x="60" y="40" width="400" height="56" rx="18" fill="url(#b)"/><rect x="60" y="76" width="400" height="20" fill="#2f6bf0"/>${bar(84, 62, 120, "#fff", 13)}
        ${n(28, (i) => { const x = 80 + (i % 7) * 52, y = 114 + Math.floor(i / 7) * 58, on = [2, 5, 8, 11, 15, 18, 22].includes(i);
          return `<g class="${on ? "pop" : ""}" style="--d:${i * 0.04}s"><rect x="${x}" y="${y}" width="46" height="50" rx="8" fill="${on ? "url(#b)" : "#e4eeff"}"/>${on ? `<path d="M${x + 18} ${y + 15}v20l16-10z" fill="#fff"/>` : ""}</g>`; })}`),
    },
  ];
}
