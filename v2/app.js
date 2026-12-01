/* =========================================================
   Portfolio v2 — 화면 구성 + 인터랙션
   데이터는 기존 사이트와 같은 ../assets/js/data.js 를 함께 씁니다.
   ========================================================= */
{
// 관리자 페이지 미리보기: 부모 창(admin.html)에서 편집 중인 데이터를 그대로 사용
let PREVIEW = false;
try {
  if (window.parent !== window && /(^|[?&])preview/.test(location.search) && window.parent.__ADMIN) {
    const d = window.parent.__ADMIN.get();
    window.SITE = d.SITE; window.CATEGORIES = d.CATEGORIES; window.WORKS = d.WORKS.filter(w => !w.hidden);
    PREVIEW = true;
  }
} catch (e) {}
const S = window.SITE, CATS = window.CATEGORIES, WORKS = window.WORKS;
// 레이아웃 설정 (관리자 페이지 → 레이아웃 탭)
const L = Object.assign({ sections: ["work", "skills", "about", "experience"], hiddenSections: [], frame: "fit", maxCardHeight: 82, stagger: true, dots: true, maxWidth: 1680 }, S.layout || {});
// 예전 "분류 목록(fields)" 구역은 SKILLS 구역으로 바뀜
L.sections = L.sections.map(k => k === "fields" ? "skills" : k);
L.hiddenSections = (L.hiddenSections || []).map(k => k === "fields" ? "skills" : k);
// 툴 목록 (관리자 → 텍스트 → SKILLS)
const SKILLS = Array.isArray(S.skills) ? S.skills : [{ group: "2D", tools: ["Photoshop", "Illustrator", "InDesign", "Figma"] }, { group: "3D", tools: ["Blender", "Cinema 4D"] }, { group: "AI", tools: ["Midjourney", "Firefly", "ChatGPT"] }];
// 콘텐츠 최대 폭 (2560 이상이면 제한 없음)
document.documentElement.style.setProperty("--maxw", (+L.maxWidth >= 2560 ? 100000 : (+L.maxWidth || 1680)) + "px");
// 이름 표기 (좁은 화면에서는 짧은 이름)
const NAME = S.name || "JUNGMYUNGHYUN", SHORT = S.shortName || NAME;
// 이미지 경로: assets/images/... 처럼 저장된 경로는 v2 폴더 기준으로 보정
const src = u => !u ? "" : /^(https?:|data:|blob:|\/)/.test(u) ? u : "../" + u;
const root = document.documentElement;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
if (reduce) root.classList.add("reduce");
const page = document.body.dataset.page || "home";
const qs = new URLSearchParams(location.search);

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const catLabel = id => (CATS.find(c => c.id === id) || {}).label || id;
const thumb = u => src(u).replace("/2048/", "/1024/");
const byCat = id => WORKS.filter(w => w.cat === id);
const SCOPE = { symposium: "Event Graphics", keyvisual: "Campaign Visual", editorial: "Editorial Design", package: "Package Design" };
// 작업 한 줄 설명: data.js 에 desc 를 적으면 그 문장이 우선합니다.
const DESC = { symposium: "학술 심포지엄 아이덴티티와 행사 그래픽", keyvisual: "제약 브랜드 캠페인 키비주얼", editorial: "보고서·브로슈어 편집 디자인", package: "제품 패키지와 브랜드 적용" };
const desc = w => w.desc || DESC[w.cat] || "";
const catDesc = c => c.desc || DESC[c.id] || "";
const bold = t => esc(t).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");

/* ---------- 공통: 헤더 / 점 격자 / 푸터 ---------- */
document.body.insertAdjacentHTML("afterbegin", `
  <canvas class="dots" aria-hidden="true"></canvas>
  <header class="hdr">
    <nav class="pills" aria-label="주요 메뉴">
      <a class="pill" href="index.html"><span class="nm-l">${esc(NAME)}</span><span class="nm-s">${esc(SHORT)}</span></a>
      <a class="pill" href="index.html#work">Work</a>
      <a class="pill" href="index.html#about">About</a>
      <a class="pill" href="#contact">Contact</a>
    </nav>
    <a class="pill pill--mail" href="mailto:${esc(S.email)}"><span class="dot"></span>Open to work</a>
  </header>`);

const footer = `
  <footer class="ftr" id="contact">
    <div class="ftr__row">
      <div class="ftr__links">
        <a href="${esc(S.instagram)}" target="_blank" rel="noopener">Instagram</a>
        <a href="${esc(S.behance)}" target="_blank" rel="noopener">Behance</a>
        <span class="mute" style="color:var(--mute)">${esc(S.phone)}</span>
      </div>
      <a class="ftr__mail" href="mailto:${esc(S.email)}">${esc(S.email)}</a>
    </div>
    <span class="fit rv" data-fit>${esc(NAME)}</span>
  </footer>`;

/* ---------- 상세 구성: 이미지와 텍스트 블록을 순서대로 ----------
   w.images 항목: "이미지 주소" 또는 { t: "소제목", b: "내용" } */
const isText = g => g && typeof g === "object";
function projectBody(w) {
  let n = 0;
  const items = (w.images || []).map(g => {
    if (isText(g)) {
      if (!String(g.t || "").trim() && !String(g.b || "").trim()) return "";
      return `<section class="tb rv">
        <h2 class="tb-h">${esc(g.t || "")}</h2>
        <div class="tb-b">${String(g.b || "").split(/\n\s*\n/).map(t => `<p>${bold(t.trim()).replace(/\n/g, "<br>")}</p>`).join("")}</div>
      </section>`;
    }
    return `<img class="rv" src="${esc(src(g))}" alt="${esc(w.title)} 상세 이미지 ${++n}" loading="lazy" decoding="async">`;
  });
  return `<div class="gallery">${items.join("")}</div>`;
}

/* ---------- 페이지 ---------- */
const app = document.getElementById("app");
const pages = {
  home() {
    const SECTIONS = {
      work: () => `
      <section class="sec" id="work">
        <div class="sh rv"><h2><b>Selected<br>work</b></h2><span>${WORKS.length} Projects</span></div>
        <div class="filters rv" role="tablist" aria-label="카테고리">
          <button class="pill is-on" data-f="all" role="tab">All<sup>${WORKS.length}</sup></button>
          ${CATS.map(c => `<button class="pill" data-f="${esc(c.id)}" role="tab">${esc(c.label)}<sup>${byCat(c.id).length}</sup></button>`).join("")}
        </div>
        <div class="board${L.stagger ? "" : " board--grid"}" id="board"></div>
      </section>`,
      skills: () => `
      <section class="sec" id="skills">
        <div class="sh rv"><h2><b>Skills</b></h2><span>Tools I use</span></div>
        <ul class="rows">${SKILLS.map((g, i) => `
          <li><div class="row row--skill rv">
            <span class="row__n">${String(i + 1).padStart(2, "0")}</span>
            <span class="row__t">${esc(g.group)}</span>
            <span class="row__d">${(g.tools || []).map(esc).join(" · ")}</span>
            <span class="row__v">${(g.tools || []).length} tool${(g.tools || []).length === 1 ? "" : "s"}</span>
          </div></li>`).join("")}
        </ul>
      </section>`,
      about: () => `
      <section class="sec" id="about">
        <div class="sh rv"><h2><b>About</b></h2><span>${esc(S.role)}, ${esc(S.location)}</span></div>
        <div class="about">
          <div class="lbl rv">${esc(NAME)}</div>
          <div class="rv">${S.about.map(p => `<p>${esc(p)}</p>`).join("")}</div>
        </div>
      </section>`,
      experience: () => `
      <section class="sec" id="experience">
        <div class="sh rv"><h2><b>Experience</b></h2><span>Career</span></div>
        <ul class="rows">${S.experience.map((e, i) => `
          <li><div class="row rv">
            <span class="row__n">${String(i + 1).padStart(2, "0")}</span>
            <span class="row__t">${esc(e.title)}</span>
            <span class="row__d">${esc(e.place)}</span>
            <span class="row__v">${esc(e.year)}</span>
          </div></li>`).join("")}
        </ul>
      </section>`
    };
    return `
      <section class="hero">
        <h1 class="fit" data-fit data-chars>${esc(S.heroTitle || S.role)}</h1>
        <div class="hero__row">
          <button class="copy" type="button" data-copy="${esc(S.email)}">${esc(S.email)} <span class="ok">· Copied</span></button>
          <div class="tagline">${esc(NAME)} · Portfolio ©${new Date().getFullYear()}<br>${CATS.map(c => esc(c.label)).join(" · ")}</div>
        </div>
        <div class="intro">
          <p class="lead rv">${bold(S.lead || S.intro || "")}</p>
          <div class="expert rv"><h3>Expertise</h3><ul>${S.services.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
        </div>
      </section>
      ${L.sections.filter(k => SECTIONS[k] && !L.hiddenSections.includes(k)).map(k => SECTIONS[k]()).join("")}`;
  },

  project() {
    if (!WORKS.length) return `<section class="p-top"><p>작업이 없어요.</p></section>`;
    const i = Math.max(0, WORKS.findIndex(w => w.id === qs.get("id")));
    const w = WORKS[i], nx = WORKS[(i + 1) % WORKS.length];
    document.title = `${String(w.title).replace(/\s+/g, " ")} — ${NAME}`;
    return `
      <section class="p-top">
        <div>
          <a class="pill" href="index.html#work"><span class="arrow" style="transform:none">←</span> ${esc(catLabel(w.cat))}</a>
          <h1 class="p-title" data-chars>${esc(w.title)}</h1>
          <dl class="p-meta rv">
            <div><dt>Category</dt><dd>${esc(catLabel(w.cat))}</dd></div>
            <div><dt>Year</dt><dd>${w.year}</dd></div>
            <div><dt>${w.client ? "Client" : "Scope"}</dt><dd>${esc(w.client || SCOPE[w.cat] || "Design")}</dd></div>
            <div><dt>Role</dt><dd>Graphic Design</dd></div>
          </dl>
                  </div>
        <div class="p-cover rv"><img src="${esc(src(w.cover))}" alt="${esc(w.title)} 대표 이미지"></div>
      </section>
      ${projectBody(w)}
      <a class="next" href="project.html?id=${encodeURIComponent(nx.id)}">
        <div><div class="lbl">Next project</div><div class="big">${esc(nx.title)}</div></div>
        <span class="big arrow">↗</span>
      </a>`;
  }
};
app.innerHTML = (pages[page] || pages.home)();
app.insertAdjacentHTML("afterend", footer);


/* ---------- 작업 보드 + 필터 ---------- */
const board = document.getElementById("board");
const FRAME = { portrait: "4/5", square: "1/1", landscape: "4/3" };
function drawBoard(cat) {
  if (!board) return;
  const list = cat === "all" ? WORKS : byCat(cat);
  board.innerHTML = list.length ? list.map(w => `
    <a class="w rv" href="project.html?id=${encodeURIComponent(w.id)}">
      <div class="w__top"><span class="w__t">${esc(w.title)}</span><span class="w__d">${w.client ? esc(w.client) + " · " : ""}${esc(w.year)}</span></div>
      <div class="w__frame"${FRAME[L.frame] ? ` style="aspect-ratio:${FRAME[L.frame]}"` : ""}><img src="${esc(thumb(w.cover))}" alt="${esc(w.title)}" loading="lazy" decoding="async" style="object-position:${esc(w.focus || "50% 50%")}"></div>
      <div class="w__bot"><span>${esc(catLabel(w.cat))}</span><span>View <span class="arrow">↗</span></span></div>
    </a>`).join("") : `<p class="empty">아직 등록된 작업이 없어요.</p>`;
  // 프레임 비율을 이미지 원본 비율에 맞춰 꽉 채움 (너무 길거나 넓은 이미지만 살짝 잘림)
  board.querySelectorAll(".w__frame img").forEach(img => {
    const fit = () => {
      if (!img.naturalWidth) return;
      const fixed = FRAME[L.frame];
      const r = fixed ? (([a, b]) => a / b)(fixed.split("/").map(Number)) : Math.min(1.6, Math.max(.7, img.naturalWidth / img.naturalHeight));
      if (!fixed) img.parentElement.style.aspectRatio = r;
      // 세로로 긴 작업이 화면보다 커지지 않도록 카드 폭을 제한 (높이 최대: 레이아웃 설정값, 기본 화면의 82%)
      if (L.stagger) img.closest(".w").style.maxWidth = `calc(${+L.maxCardHeight || 82}svh * ${r.toFixed(3)})`;
      if (window.__lenis) window.__lenis.resize();
    };
    img.complete ? fit() : img.addEventListener("load", fit, { once: true });
  });
  observe(board.querySelectorAll(".rv"));
  if (window.__lenis) window.__lenis.resize();
}
document.querySelectorAll("[data-jump]").forEach(a => a.addEventListener("click", () => {
  const b = document.querySelector(`[data-f="${a.dataset.jump}"]`);
  if (b && !b.classList.contains("is-on")) b.click();
}));
document.querySelectorAll("[data-f]").forEach(b => b.addEventListener("click", () => {
  if (b.classList.contains("is-on")) return;
  document.querySelectorAll("[data-f]").forEach(x => x.classList.toggle("is-on", x === b));
  drawBoard(b.dataset.f);
}));

/* ---------- 나타나기(스크롤 리빌) ---------- */
let io;
function observe(els) {
  if (reduce || !("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
  if (!io) io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const sibs = [...el.parentElement.children].filter(x => x.classList.contains("rv") && !x.classList.contains("in"));
    el.style.transitionDelay = Math.min(sibs.indexOf(el), 3) * 80 + "ms";
    el.classList.add("in"); io.unobserve(el);
  }), { rootMargin: "0px 0px -8% 0px" });
  els.forEach(e => io.observe(e));
}
const st = document.createElement("style");
st.textContent = ".rv{transition:opacity .9s var(--ease),transform 1.1s var(--ease)}.rv.in{opacity:1;transform:none}";
document.head.appendChild(st);
drawBoard("all");
observe(document.querySelectorAll(".rv"));

/* ---------- 화면 폭에 꽉 맞는 큰 글자 ---------- */
function fitAll() {
  document.querySelectorAll("[data-fit]").forEach(el => {
    const box = el.parentElement, cs = getComputedStyle(box);
    const w = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    el.style.fontSize = "100px";
    el.style.fontSize = Math.max(32, 100 * w / el.scrollWidth) + "px";
  });
}
/* 글자 단위로 올라오는 제목 */
// 줄바꿈: 관리자 페이지에서 Enter로 넣은 줄바꿈 그대로, 그 외에는 단어 사이에서만 줄이 바뀜
document.querySelectorAll("[data-chars]").forEach(el => {
  el.innerHTML = el.textContent.trim().split(/\n/).map(line =>
    line.trim().split(/\s+/).filter(Boolean).map(word =>
      `<span class="wd">${[...word].map(c => `<span class="ch"><span>${esc(c)}</span></span>`).join("")}</span>`
    ).join(" ")
  ).join("<br>");
});
// 한 단어가 화면보다 길면 제목 글자 크기를 줄여서 맞춤
function fitTitles() {
  document.querySelectorAll(".p-title").forEach(el => {
    el.style.fontSize = "";
    let fs = parseFloat(getComputedStyle(el).fontSize);
    const widest = () => Math.max(...[...el.querySelectorAll(".wd")].map(w => w.scrollWidth));
    while (fs > 20 && widest() > el.clientWidth) { fs -= 2; el.style.fontSize = fs + "px"; }
  });
}
fitTitles();
(document.fonts ? document.fonts.ready : Promise.resolve()).then(fitTitles);
addEventListener("resize", () => { clearTimeout(fitTitles._t); fitTitles._t = setTimeout(fitTitles, 120); });
fitAll();
(document.fonts ? document.fonts.ready : Promise.resolve()).then(fitAll);
addEventListener("resize", () => { clearTimeout(fitAll._t); fitAll._t = setTimeout(fitAll, 100); });

if (!reduce && window.gsap) {
  gsap.from("[data-chars] .ch>span", { yPercent: 110, duration: 1.1, stagger: .025, ease: "expo.out", delay: .1 });
}

/* ---------- 부드러운 스크롤 + 메뉴 이동 ---------- */
if (!reduce && window.Lenis) {
  const lenis = new Lenis({ lerp: .1 });
  window.__lenis = lenis;
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
}
const goHash = (hash, now) => {
  const el = hash && hash.length > 1 && document.querySelector(hash);
  if (!el) return false;
  window.__lenis ? window.__lenis.scrollTo(el, { offset: -70, immediate: !!now }) : el.scrollIntoView();
  return true;
};
document.addEventListener("click", e => {
  const a = e.target.closest("a"); if (!a) return;
  const url = new URL(a.href, location.href);
  // 같은 페이지 안의 #이동은 부드럽게 스크롤
  const norm = p => p.replace(/index\.html$/, "");
  if (norm(url.pathname) === norm(location.pathname) && url.hash) { if (goHash(url.hash)) { e.preventDefault(); history.replaceState(null, "", url.hash); } return; }
  // 다른 페이지로 갈 때 살짝 페이드
  if (a.target === "_blank" || url.origin !== location.origin || e.metaKey || e.ctrlKey) return;
  if (PREVIEW) { e.preventDefault(); url.searchParams.set("preview", "1"); location.href = url.href; return; }
  if (reduce) return;
  e.preventDefault();
  document.body.style.transition = "opacity .25s"; document.body.style.opacity = "0";
  setTimeout(() => { location.href = url.href; }, 230);
});
addEventListener("pageshow", () => { document.body.style.opacity = "1"; });
if (location.hash) setTimeout(() => goHash(location.hash, true), 60);

/* ---------- 이메일 복사 ---------- */
document.querySelectorAll("[data-copy]").forEach(b => b.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(b.dataset.copy); }
  catch (err) { const t = document.createElement("textarea"); t.value = b.dataset.copy; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); } catch (e2) {} t.remove(); }
  b.classList.add("is-done"); clearTimeout(b._t); b._t = setTimeout(() => b.classList.remove("is-done"), 1800);
}));

/* ---------- 점 격자 ----------
   50px 간격의 작은 점이 페이지와 함께 스크롤됩니다.
   마우스 근처 점은 커서에서 살짝 밀려나고, 누르고 있으면 커서 쪽으로 모였다가 놓으면 돌아갑니다. */
const cv = document.querySelector(".dots"), ctx = cv.getContext("2d");
const GAP = 50, R_PUSH = GAP * 6, PUSH = GAP * .25, R_PULL = R_PUSH * 1.25, PULL = GAP * .32;
const smooth = x => x * x * (3 - 2 * x), easeOut = (x, p) => 1 - Math.pow(1 - x, p);
let ptr = null, press = { x: 0, y: 0, from: 0, to: 0, t0: 0, ms: 1, p: 2 }, raf = 0;
const pressNow = now => press.from + (press.to - press.from) * easeOut(Math.min(1, (now - press.t0) / press.ms), press.p);
function paint(now) {
  raf = 0;
  const W = innerWidth, H = innerHeight, k = pressNow(now);
  ctx.clearRect(0, 0, W, H);
  ctx.beginPath();
  for (let x = 0; x <= W + GAP; x += GAP) for (let y = -(scrollY % GAP); y <= H + GAP; y += GAP) {
    let px = x, py = y;
    if (ptr) { const dx = x - ptr.x, dy = y - ptr.y, d = Math.hypot(dx, dy); if (d > 0 && d < R_PUSH) { const m = smooth(1 - d / R_PUSH) * PUSH; px += dx / d * m; py += dy / d * m; } }
    if (k > 0) { const dx = x - press.x, dy = y - press.y, d = Math.hypot(dx, dy); if (d > 0 && d < R_PULL) { const m = smooth(1 - d / R_PULL) * PULL * k; px -= dx / d * m; py -= dy / d * m; } }
    ctx.moveTo(px + 1, py); ctx.arc(px, py, 1, 0, 6.283);
  }
  ctx.fill();
  if (now - press.t0 < press.ms) raf = requestAnimationFrame(paint);
}
const ask = () => { raf ||= requestAnimationFrame(paint); };
function size() { const d = devicePixelRatio || 1; cv.width = Math.round(innerWidth * d); cv.height = Math.round(innerHeight * d); ctx.setTransform(d, 0, 0, d, 0, 0); ctx.fillStyle = "rgba(50,50,50,.35)"; ask(); }
const animPress = (to, ms, p) => { press = Object.assign(press, { from: pressNow(performance.now()), to, t0: performance.now(), ms, p }); ask(); };
if (!L.dots) cv.style.display = "none";
size();
addEventListener("resize", size);
addEventListener("scroll", ask, { passive: true });
if (fine && !reduce) {
  addEventListener("pointermove", e => { if (e.pointerType === "mouse") { ptr = { x: e.clientX, y: e.clientY }; ask(); } }, { passive: true });
  addEventListener("pointerdown", e => { if (e.pointerType === "mouse") { press.x = e.clientX; press.y = e.clientY; animPress(1, 250, 2); } }, { passive: true });
  addEventListener("pointerup", () => animPress(0, 600, 3));
  document.documentElement.addEventListener("pointerleave", () => { ptr = null; ask(); });
}
}
