{
  const C = window.CONTENT, S = window.SCENES, jobs = C.projects;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const store = {
    get: () => { try { return localStorage.getItem("lang"); } catch { return null; } },
    set: (v) => { try { localStorage.setItem("lang", v); } catch { /* chế độ riêng tư */ } },
  };
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let lang = "vi";
  const t = (viText, enText) => (lang === "en" ? enText : viText);
  const clock = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

  /* ---------- Hai ngôn ngữ: tiếng Việt nằm trong HTML, tiếng Anh trong data-en ---------- */
  const saved = new Map();
  const swap = (el, key, en, read, write) => {
    if (!saved.has(el)) saved.set(el, {});
    const old = saved.get(el);
    if (!(key in old)) old[key] = read();
    write(lang === "en" ? en : old[key]);
  };
  function setLang(next) {
    lang = next === "en" ? "en" : "vi";
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-en]").forEach((el) =>
      swap(el, "text", el.dataset.en, () => el.textContent, (v) => (el.textContent = v)));
    document.querySelectorAll("[data-en-label]").forEach((el) =>
      swap(el, "label", el.dataset.enLabel, () => el.getAttribute("aria-label"), (v) => el.setAttribute("aria-label", v)));
    document.querySelectorAll("[data-en-alt]").forEach((el) =>
      swap(el, "alt", el.dataset.enAlt, () => el.alt, (v) => (el.alt = v)));
    document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    $("copy").textContent = t("Sao chép email", "Copy email");
    drawLists(); drawScene(); drawWork();
    if ($("detail").open) fillDetail();
  }

  /* ---------- Khung hình lấy từ ảnh ghép 8 x 3 ---------- */
  const framePos = (i) => `${((i % 8) / 7) * 100}% ${(Math.floor(i / 8) / 2) * 100}%`;
  const frameAt = (p, s) => Math.min(p.frames - 1, Math.floor(s / 2));

  function drawLists() {
    $("stats").innerHTML = C.stats.map((s) => `<div><dt>${esc(s.label[lang])}</dt><dd>${esc(s.value)}</dd></div>`).join("");
    $("info-list").innerHTML = C.info.map((s) => `<div><dt>${esc(s.name[lang])}</dt><dd>${esc(s.value[lang])}</dd></div>`).join("");
    $("tool-list").innerHTML = C.tools.map((s) => `<div><strong>${esc(s.name)}</strong><p>${esc(s.text[lang])}</p></div>`).join("");
    const words = C.marquee.map((w) => `<span>${esc(w[lang])}</span>`).join("");
    $("marquee").innerHTML = words.repeat(6);
    const sats = [
      `<b>${t("Kinh nghiệm", "Experience")}</b><strong>${esc(C.stats[0].value)}</strong>${esc(C.stats[0].label[lang])}`,
      `<b>${t("Công cụ", "Tools")}</b>${C.tools.map((x) => `<i>${esc(x.name)}</i>`).join("")}`,
      `<b>${t("Trạng thái", "Status")}</b>${t("Đang tìm việc toàn thời gian, từ xa", "Open to a full-time remote role")}`,
      `<b>${t("Tác phẩm", "Work")}</b><span class="mini" style="background-image:url('${esc(jobs[0].strip)}');background-position:${framePos(10)}"></span>${esc(jobs[0].title[lang])}`,
      `<b>Timeline</b><span class="rows"><span style="width:88%"></span><span style="width:52%;margin-left:30%;background:var(--sky)"></span><span style="width:74%;margin-left:12%;background:#fff"></span><span style="width:96%;opacity:.5"></span></span>`,
    ];
    $("orbit").innerHTML = sats.map((x) => `<div class="sat">${x}</div>`).join("");
    placeOrbit();
  }

  /* ---------- Vòng thẻ xoay quanh điện thoại ---------- */
  const stage = $("stage");
  let angle = 0.5, spin = 0.25, held = null, stageSeen = true;
  function placeOrbit() {
    const cards = $("orbit").children, R = stage.clientWidth / 2 - (cards[0]?.offsetWidth || 170) / 2 + 6;
    [...cards].forEach((c, i) => {
      const a = angle + (i / cards.length) * Math.PI * 2, z = Math.sin(a); // z = 1: gần nhất
      const y = z * 62 + [-150, 90, -40, 130, 10][i % 5];
      c.style.transform = `translate(${Math.cos(a) * R}px,${y}px) scale(${0.86 + z * 0.14})`;
      c.style.zIndex = Math.round(100 + z * 90) + (z >= 0 ? 1 : -1);
      c.style.opacity = 0.72 + z * 0.28;
    });
  }
  stage.addEventListener("pointerdown", (e) => { held = e.clientX; stage.setPointerCapture(e.pointerId); });
  stage.addEventListener("pointermove", (e) => {
    if (held === null) return;
    const d = (held - e.clientX) / 160;
    angle += d; spin = Math.max(-3, Math.min(3, d * 40)); held = e.clientX;
    placeOrbit();
  });
  ["pointerup", "pointercancel"].forEach((n) => stage.addEventListener(n, () => (held = null)));

  /* ---------- Năm cảnh kỹ năng ---------- */
  const LENGTH = 6;
  let scene = 0, passed = 0, skillsSeen = false, hover = false;
  $("ticks").innerHTML = S.map((_, i) => `<button type="button" data-s="${i}"><i></i></button>`).join("");
  function drawScene() {
    const s = S[scene];
    $("scene-count").textContent = `${t("Cảnh", "Scene")} ${scene + 1} / ${S.length}`;
    $("scene-title").textContent = s.title[lang];
    $("scene-body").textContent = s.body[lang];
    $("scene-punch").textContent = s.punch[lang];
    $("scene-art").innerHTML = s.art;
    [...$("ticks").children].forEach((b, i) => {
      b.setAttribute("aria-label", S[i].title[lang]);
      b.setAttribute("aria-pressed", i === scene);
    });
    drawTicks();
  }
  function drawTicks() {
    [...$("ticks").children].forEach((b, i) => {
      b.firstChild.style.width = i < scene ? "100%" : i > scene ? "0" : calm.matches ? "100%" : `${(passed / LENGTH) * 100}%`;
    });
  }
  $("ticks").addEventListener("click", (e) => {
    const b = e.target.closest("[data-s]");
    if (b) { scene = +b.dataset.s; passed = 0; drawScene(); }
  });
  $("player").addEventListener("pointerenter", (e) => (hover = e.pointerType === "mouse"));
  $("player").addEventListener("pointerleave", () => (hover = false));

  /* Một vòng lặp chung cho thẻ xoay và cảnh */
  let last = 0;
  function tick(now) {
    const d = Math.min(60, now - last) / 1000;
    last = now;
    if (!calm.matches) {
      if (stageSeen && held === null) {
        spin += ((spin < 0 ? -0.25 : 0.25) - spin) * Math.min(1, d * 2);
        angle += spin * d;
        placeOrbit();
      }
      if (skillsSeen && !hover) {
        passed += d;
        if (passed >= LENGTH) { passed = 0; scene = (scene + 1) % S.length; drawScene(); } else drawTicks();
      }
    }
    requestAnimationFrame(tick);
  }

  /* ---------- Tác phẩm ---------- */
  const total = jobs.reduce((a, p) => a + p.seconds, 0);
  const startOf = (i) => jobs.slice(0, i).reduce((a, p) => a + p.seconds, 0);
  let pick = 0, at = 0, scrubbing = false, workSeen = false;
  $("scrub").max = total - 0.5;
  $("clips").innerHTML = jobs.map((p) => `<div class="clip" style="flex:${p.seconds}">${Array.from({ length: 12 }, (_, i) =>
    `<span style="background-image:url('${esc(p.strip)}');background-position:${framePos(frameAt(p, (i / 12) * p.seconds))}"></span>`).join("")}</div>`).join("");

  function drawWork() {
    const p = jobs[pick];
    $("w-count").textContent = `${p.brand} · ${pick + 1} / ${jobs.length}`;
    $("w-title").textContent = p.title[lang];
    $("w-text").textContent = p.text[lang];
    $("w-facts").innerHTML = [
      [t("Nhóm nội dung", "Category"), p.kind[lang]],
      [t("Định dạng", "Format"), t(`Video dọc, ${p.seconds} giây`, `Vertical, ${p.seconds} seconds`)],
      [t("Phần mình làm", "My part"), p.role[lang].replace(/:.*/, "")],
    ].map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("");
    $("w-link").hidden = !p.link;
    if (p.link) { $("w-link").href = p.link; $("w-link").textContent = p.linkText[lang] + " ↗"; }
    $("glow").style.backgroundImage = `url('${p.image}')`;
    $("thumbs").innerHTML = jobs.map((q, i) => `<button type="button" data-i="${i}" aria-pressed="${i === pick}" aria-label="${esc(q.title[lang])}" style="background-image:url('${esc(q.image)}')"></button>`).join("");
    [...$("clips").children].forEach((c, i) => c.classList.toggle("on", i === pick));
    const v = $("preview");
    if (v.dataset.now !== p.preview) { v.dataset.now = p.preview; v.poster = p.image; v.removeAttribute("src"); v.load(); }
    drawHead(); playPreview();
  }
  function drawHead() {
    const p = jobs[pick], open = at > 0 ? t(`Xem từ ${clock(at)}`, `Watch from ${clock(at)}`) : t("Xem có tiếng", "Watch with sound");
    $("frame").hidden = !scrubbing;
    if (scrubbing) { $("frame").style.backgroundImage = `url('${p.strip}')`; $("frame").style.backgroundPosition = framePos(frameAt(p, at)); }
    $("w-open").textContent = open;
    $("screen").setAttribute("aria-label", `${open}: ${p.title[lang]}`);
    $("tc").textContent = `${clock(at)} / ${clock(p.seconds)}`;
    $("scrub").setAttribute("aria-valuetext", `${p.title[lang]}, ${clock(at)}`);
    const clip = $("clips").children[pick];
    $("head").style.left = clip.offsetLeft + (at / p.seconds) * clip.offsetWidth + "px";
  }
  function playPreview() {
    const v = $("preview");
    if (!workSeen || scrubbing || calm.matches || $("detail").open) return v.pause();
    if (!v.getAttribute("src")) v.src = jobs[pick].preview;
    v.play().catch(() => {});
  }
  function select(i) {
    pick = (i + jobs.length) % jobs.length; at = 0; scrubbing = false;
    $("scrub").value = startOf(pick);
    drawWork();
  }
  $("prev").addEventListener("click", () => select(pick - 1));
  $("next").addEventListener("click", () => select(pick + 1));
  $("thumbs").addEventListener("click", (e) => {
    const b = e.target.closest("[data-i]");
    if (!b) return;
    select(+b.dataset.i);
    $("thumbs").children[pick].focus();
  });
  $("scrub").addEventListener("input", (e) => {
    const s = +e.target.value;
    let i = jobs.length - 1;
    while (i > 0 && s < startOf(i)) i--;
    const changed = i !== pick;
    pick = i; at = s - startOf(i); scrubbing = true;
    if (changed) drawWork(); else { drawHead(); playPreview(); }
  });

  function fillDetail() {
    const p = jobs[pick];
    $("d-kind").textContent = `${p.brand} · ${p.kind[lang]}`;
    $("d-title").textContent = p.title[lang];
    $("d-text").textContent = p.text[lang];
    $("d-role").textContent = p.role[lang];
  }
  function openDetail() {
    const p = jobs[pick], from = at;
    $("d-media").innerHTML = `<video src="${esc(p.video)}" poster="${esc(p.image)}" controls playsinline autoplay></video>`;
    const v = $("d-media").firstChild;
    if (from) v.addEventListener("loadedmetadata", async () => {
      // Máy chủ không cho tua thì tải trọn video rồi mới nhảy tới giây đã chọn
      if (!v.seekable.length || v.seekable.end(0) < from) {
        v.pause();
        try {
          const url = URL.createObjectURL(await (await fetch(p.video)).blob());
          if (!v.isConnected) return URL.revokeObjectURL(url);
          v.addEventListener("loadedmetadata", () => (v.currentTime = from), { once: true });
          v.addEventListener("error", () => { v.src = p.video; }, { once: true });
          v.src = url;
        } catch { /* phát từ đầu */ }
        return v.play().catch(() => {});
      }
      v.currentTime = from;
    }, { once: true });
    fillDetail();
    $("detail").showModal();
    $("detail").scrollTop = 0;
    playPreview();
  }
  $("screen").addEventListener("click", openDetail);
  $("w-open").addEventListener("click", openDetail);
  $("d-close").addEventListener("click", () => $("detail").close());
  $("detail").addEventListener("click", (e) => { if (e.target === $("detail")) $("detail").close(); });
  $("detail").addEventListener("close", () => { $("d-media").innerHTML = ""; playPreview(); });

  /* ---------- Liên hệ ---------- */
  $("mail").textContent = C.email;
  $("mail").href = "mailto:" + C.email;
  $("copy").addEventListener("click", async () => {
    let ok = true;
    try { await navigator.clipboard.writeText(C.email); } catch {
      getSelection().selectAllChildren($("mail"));
      ok = document.execCommand("copy");
    }
    $("copy").textContent = ok ? t("Đã sao chép", "Copied") : t("Nhấn Ctrl+C để chép", "Press Ctrl+C to copy");
    setTimeout(() => ($("copy").textContent = t("Sao chép email", "Copy email")), 2200);
  });
  $("social").innerHTML = Object.entries(C.social).filter(([, url]) => url)
    .map(([name, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(name)}</a>`).join("");
  $("year").textContent = new Date().getFullYear();

  /* ---------- Khởi động ---------- */
  const hv = $("hero-video");
  if (C.portrait) { $("portrait").src = C.portrait; $("portrait").hidden = false; hv.hidden = true; }
  else hv.poster = jobs[0].image;
  document.querySelectorAll("[data-lang]").forEach((b) =>
    b.addEventListener("click", () => { setLang(b.dataset.lang); store.set(lang); }));
  setLang(new URLSearchParams(location.search).get("lang") || (/^#(en|vi)$/.exec(location.hash) || [])[1] || store.get() || (/^vi/i.test(navigator.language) ? "vi" : "en"));

  const watch = (el, fn, opt) => new IntersectionObserver((l) => fn(l[l.length - 1].isIntersecting), opt).observe(el);
  watch(stage, (on) => {
    stageSeen = on;
    if (!on || C.portrait || calm.matches) return hv.pause();
    if (!hv.src) hv.src = jobs[0].preview;
    hv.play().catch(() => {});
  });
  watch($("player"), (on) => (skillsSeen = on), { threshold: 0.3 });
  watch($("studio"), (on) => { workSeen = on; playPreview(); }, { threshold: 0.2 });
  const links = [...document.querySelectorAll("#nav a")];
  links.forEach((a) => watch(document.querySelector(a.hash), (on) => {
    if (!on) return a.removeAttribute("aria-current");
    links.forEach((b) => b.removeAttribute("aria-current"));
    a.setAttribute("aria-current", "true");
    $("nav").scrollTo({ left: a.offsetLeft - $("nav").clientWidth / 2 + a.offsetWidth / 2 });
  }, { rootMargin: "-45% 0px -54% 0px" }));
  new ResizeObserver(() => { placeOrbit(); drawHead(); }).observe(document.body);
  requestAnimationFrame(tick);
}
