{
  const C = window.CONTENT, S = window.SCENES, jobs = C.projects;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const store = {
    get: () => { try { return localStorage.getItem("lang"); } catch { return null; } },
    set: (v) => { try { localStorage.setItem("lang", v); } catch { /* chế độ riêng tư */ } },
  };
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const ICONS = {
    pen: '<path d="M6 26l2-7L21 6l5 5-13 13z"/><path d="M18 9l5 5"/>',
    phone: '<rect x="9" y="3" width="14" height="26" rx="4"/><path d="M14 12v8l6-4z"/>',
    target: '<circle cx="15" cy="17" r="11"/><circle cx="15" cy="17" r="5"/><path d="M15 17L27 5"/>',
    chart: '<path d="M4 4v24h24"/><path d="M9 21l6-7 5 4 7-10"/>',
  };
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
    drawLists(); drawStack(); drawScene(); drawJobs();
  }

  function drawLists() {
    $("stats").innerHTML = C.stats.map((s) => `<div><dt>${esc(s.label[lang])}</dt><dd>${esc(s.value)}</dd></div>`).join("");
    $("info-list").innerHTML = C.info.map((s) => `<div><dt>${esc(s.name[lang])}</dt><dd>${esc(s.value[lang])}</dd></div>`).join("");
    $("tool-list").innerHTML = C.tools.map((s) => `<div><strong>${esc(s.name)}</strong><p>${esc(s.text[lang])}</p></div>`).join("");
    $("edu").innerHTML = C.education.map((s) => `<div><span class="years">${esc(s.years)}</span><h3>${esc(s.major[lang])}</h3><p>${esc(s.school[lang])}</p></div>`).join("");
    $("mk").innerHTML = C.marketing.map((s) => `<div><svg viewBox="0 0 32 32" width="40" height="40" aria-hidden="true">${ICONS[s.icon] || ""}</svg><h3>${esc(s.name[lang])}</h3><p>${esc(s.text[lang])}</p></div>`).join("");
  }
  /* ---------- Chồng ảnh: bấm để lật ---------- */
  let top = 0;
  function drawStack() {
    $("stack").innerHTML = C.photos.map((p) => `<span class="shot"><img src="${esc(p.image)}" alt=""><b>${esc(p.name[lang])}</b></span>`).join("");
    placeStack();
  }
  function placeStack() {
    const n = C.photos.length;
    [...$("stack").children].forEach((c, i) => (c.dataset.p = Math.min(2, (i - top + n) % n)));
  }
  $("stack").addEventListener("click", () => { top = (top + 1) % C.photos.length; placeStack(); });

  /* ---------- Năm cảnh kỹ năng ---------- */
  const LENGTH = 6;
  let scene = 0, passed = 0, skillsSeen = false, hover = false;
  $("ticks").innerHTML = S.map((_, i) => `<button type="button" data-s="${i}"><i></i></button>`).join("");
  function drawScene() {
    const s = S[scene];
    $("scene-count").textContent = `${t("Khâu", "Stage")} ${scene + 1} / ${S.length}`;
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
  let last = 0;
  function tick(now) {
    const d = Math.min(60, now - last) / 1000;
    last = now;
    if (!calm.matches && skillsSeen && !hover) {
      passed += d;
      if (passed >= LENGTH) { passed = 0; scene = (scene + 1) % S.length; drawScene(); } else drawTicks();
    }
    requestAnimationFrame(tick);
  }

  /* ---------- Dự án. Khung hình lấy từ ảnh ghép 8 x 3, mỗi khung 2 giây ---------- */
  const framePos = (i) => `${((i % 8) / 7) * 100}% ${(Math.floor(i / 8) / 2) * 100}%`;
  const frameAt = (p, s) => Math.min(p.frames - 1, Math.floor(s / 2));
  const still = (p, i) => `background-image:url('${esc(p.strip)}');background-position:${framePos(i)}`;
  const state = jobs.map(() => ({ at: 0, scrubbing: false, seen: false }));
  let jobWatch = null;

  function drawJobs() {
    if (jobWatch) jobWatch.disconnect();
    $("projects").innerHTML = jobs.map((p, i) => `<article class="job" data-i="${i}">
      <div class="job-top">
        <div class="fan">
          ${p.fan.map((f) => `<span style="${still(p, f)}"></span>`).join("")}
          <button type="button" class="screen" data-open aria-haspopup="dialog">
            <video muted loop playsinline preload="none" poster="${esc(p.image)}"></video>
            <span class="frame" style="${still(p, 0)}" hidden></span>
            <span class="play"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/></svg></span>
          </button>
        </div>
        <div class="job-text">
          <p class="chip">${esc(p.kind[lang])}</p>
          <h3>${esc(p.title[lang])}</h3>
          <p>${esc(p.text[lang])}</p>
          <div class="acts"><button type="button" class="btn" data-open data-label aria-haspopup="dialog"></button><span class="long">${t(`Video dọc, ${p.seconds} giây`, `Vertical, ${p.seconds} seconds`)}</span></div>
        </div>
      </div>
      <div class="ribbon" aria-hidden="true"><div>${p.words.map((w) => `<span>${esc(w[lang])}</span>`).join("").repeat(8)}</div></div>
      <div class="job-low">
        <p class="script">${t("Mình đã làm", "What I did")}</p>
        <ol class="steps">${p.steps.map((s) => `<li>${esc(s[lang])}</li>`).join("")}</ol>
        <div class="line-top"><span>${t("Kéo để lướt qua từng cảnh", "Drag to look through every scene")}</span><output></output></div>
        <div class="reel">
          <div class="clip" aria-hidden="true">${Array.from({ length: 24 }, (_, k) => `<span style="${still(p, frameAt(p, (k / 24) * p.seconds))}"></span>`).join("")}</div>
          <i class="head"></i>
          <input type="range" min="0" max="${p.seconds - 0.5}" step="0.5" value="${state[i].at}" aria-label="${t("Kéo đầu phát", "Move the playhead")}: ${esc(p.title[lang])}">
        </div>
      </div>
    </article>`).join("");
    jobWatch = new IntersectionObserver((list) => list.forEach((e) => {
      const i = +e.target.closest(".job").dataset.i;
      state[i].seen = e.isIntersecting; playPreview(i);
    }), { threshold: 0.3 });
    [...$("projects").children].forEach((el, i) => { drawHead(i); jobWatch.observe(el.querySelector(".fan")); });
  }
  function drawHead(i) {
    const p = jobs[i], { at, scrubbing } = state[i], el = $("projects").children[i];
    const label = at > 0 ? t(`Xem từ ${clock(at)}`, `Watch from ${clock(at)}`) : t("Xem có tiếng", "Watch with sound");
    const frame = el.querySelector(".frame");
    frame.hidden = !scrubbing;
    frame.style.backgroundPosition = framePos(frameAt(p, at));
    el.querySelector("[data-label]").textContent = label;
    el.querySelector(".screen").setAttribute("aria-label", `${label}: ${p.title[lang]}`);
    el.querySelector("output").textContent = `${clock(at)} / ${clock(p.seconds)}`;
    el.querySelector("input").setAttribute("aria-valuetext", clock(at));
    el.querySelector(".head").style.left = (at / p.seconds) * 100 + "%";
  }
  function playPreview(i) {
    const v = $("projects").children[i].querySelector("video"), s = state[i];
    if (!s.seen || s.scrubbing || calm.matches || $("detail").open) return v.pause();
    if (!v.getAttribute("src")) v.src = jobs[i].preview;
    v.play().catch(() => {});
  }
  $("projects").addEventListener("input", (e) => {
    const i = +e.target.closest(".job").dataset.i;
    state[i].at = +e.target.value; state[i].scrubbing = state[i].at > 0;
    drawHead(i); playPreview(i);
  });
  $("projects").addEventListener("click", (e) => {
    const b = e.target.closest("[data-open]");
    if (b) openDetail(+b.closest(".job").dataset.i);
  });

  function openDetail(i) {
    const p = jobs[i], from = state[i].at;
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
    $("d-kind").textContent = `${p.brand} · ${p.kind[lang]}`;
    $("d-title").textContent = p.title[lang];
    $("d-text").textContent = p.text[lang];
    $("d-role").textContent = p.steps.map((s) => s[lang]).join(", ");
    $("detail").showModal();
    $("detail").scrollTop = 0;
    jobs.forEach((_, k) => playPreview(k));
  }
  $("d-close").addEventListener("click", () => $("detail").close());
  $("detail").addEventListener("click", (e) => { if (e.target === $("detail")) $("detail").close(); });
  $("detail").addEventListener("close", () => { $("d-media").innerHTML = ""; jobs.forEach((_, k) => playPreview(k)); });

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
  watch($("stage"), (on) => {
    if (!on || C.portrait || calm.matches) return hv.pause();
    if (!hv.src) hv.src = jobs[0].preview;
    hv.play().catch(() => {});
  });
  watch($("player"), (on) => (skillsSeen = on), { threshold: 0.3 });
  const links = [...document.querySelectorAll("#nav a")];
  links.forEach((a) => watch(document.querySelector(a.hash), (on) => {
    if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
  }, { rootMargin: "-45% 0px -54% 0px" }));
  requestAnimationFrame(tick);
}
