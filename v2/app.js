/* =========================================================
   Portfolio v2 — 화면 구성 + 인터랙션
   데이터는 기존 사이트와 같은 ../assets/js/data.js 를 함께 씁니다.
   ========================================================= */
{
const S = window.SITE, CATS = window.CATEGORIES, WORKS = window.WORKS;
const root = document.documentElement;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
if (reduce) root.classList.add("reduce");
const page = document.body.dataset.page || "home";
const qs = new URLSearchParams(location.search);

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const catLabel = id => (CATS.find(c => c.id === id) || {}).label || id;
const thumb = u => u.replace("/2048/", "/1024/");
const byCat = id => WORKS.filter(w => w.cat === id);
const SCOPE = { symposium: "Event Graphics", keyvisual: "Campaign Visual", editorial: "Editorial Design", package: "Package Design" };
// 작업 한 줄 설명: data.js 에 desc 를 적으면 그 문장이 우선합니다.
const DESC = { symposium: "학술 심포지엄 아이덴티티와 행사 그래픽", keyvisual: "제약 브랜드 캠페인 키비주얼", editorial: "보고서·브로슈어 편집 디자인", package: "제품 패키지와 브랜드 적용" };
const desc = w => w.desc || DESC[w.cat] || "";

/* ---------- 공통: 헤더 / 점 격자 / 푸터 ---------- */
document.body.insertAdjacentHTML("afterbegin", `
  <canvas class="dots" aria-hidden="true"></canvas>
  <header class="hdr">
    <nav class="pills" aria-label="주요 메뉴">
      <a class="pill" href="index.html">${esc(S.name)}</a>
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
    <span class="fit" data-fit>${esc(S.name)}</span>
  </footer>`;

/* ---------- 페이지 ---------- */
const app = document.getElementById("app");
const pages = {
  home() {
    return `
      <section class="hero">
        <h1 class="fit" data-fit data-chars>${esc(S.role)}</h1>
        <div class="hero__row">
          <button class="copy" type="button" data-copy="${esc(S.email)}">${esc(S.email)} <span class="ok">· Copied</span></button>
          <div class="tagline">${CATS.map(c => esc(c.label)).join(" · ")}<br>${esc(S.location)}</div>
        </div>
        <div class="intro">
          <p class="lead rv"><b>정보를 정확하게</b> 정리하고, 브랜드가 <b>오래 기억되도록</b> 만드는 그래픽 디자이너입니다. 심포지엄부터 패키지까지 매체에 맞는 언어로 풀어냅니다.</p>
          <div class="expert rv"><h3>Expertise</h3><ul>${S.services.map(s => `<li>${esc(s)}</li>`).join("")}</ul></div>
        </div>
      </section>

      <section class="sec" id="work">
        <div class="sec__h">
          <h2 class="big rv">Selected<br>work</h2>
          <div class="filters rv" role="tablist" aria-label="카테고리">
            <button class="pill is-on" data-f="all" role="tab">All<sup>${WORKS.length}</sup></button>
            ${CATS.map(c => `<button class="pill" data-f="${c.id}" role="tab">${esc(c.label)}<sup>${byCat(c.id).length}</sup></button>`).join("")}
          </div>
        </div>
        <div class="board" id="board"></div>
      </section>

      <section class="sec" id="about">
        <div class="sec__h"><h2 class="big rv">About</h2></div>
        <div class="about">
          <div class="lbl rv">${esc(S.role)} — ${esc(S.location)}</div>
          <div class="rv">${S.about.map(p => `<p>${esc(p)}</p>`).join("")}</div>
        </div>
        <ul class="rows">${S.experience.map((e, i) => `
          <li class="rv"><span class="n">${String(i + 1).padStart(2, "0")}</span><span class="t">${esc(e.title)}</span><span class="d">${esc(e.place)}</span><span class="r">${esc(e.year)}</span></li>`).join("")}
        </ul>
      </section>`;
  },

  project() {
    const i = Math.max(0, WORKS.findIndex(w => w.id === qs.get("id")));
    const w = WORKS[i], nx = WORKS[(i + 1) % WORKS.length];
    document.title = `${w.title} — ${S.name}`;
    return `
      <section class="p-top">
        <div>
          <a class="pill" href="index.html#work"><span class="arrow" style="transform:none">←</span> ${esc(catLabel(w.cat))}</a>
          <h1 class="p-title" data-chars>${esc(w.title)}</h1>
          <dl class="p-meta rv">
            <div><dt>Category</dt><dd>${esc(catLabel(w.cat))}</dd></div>
            <div><dt>Year</dt><dd>${w.year}</dd></div>
            <div><dt>Scope</dt><dd>${esc(SCOPE[w.cat] || "Design")}</dd></div>
            <div><dt>Role</dt><dd>Graphic Design</dd></div>
          </dl>
        </div>
        <div class="p-cover rv"><img src="${esc(w.cover)}" alt="${esc(w.title)} 대표 이미지"></div>
      </section>
      <div class="gallery">${w.images.map((s, n) => `<img class="rv" src="${esc(s)}" alt="${esc(w.title)} 상세 이미지 ${n + 1}" loading="lazy" decoding="async">`).join("")}</div>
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
function drawBoard(cat) {
  if (!board) return;
  const list = cat === "all" ? WORKS : byCat(cat);
  board.innerHTML = list.length ? list.map(w => `
    <a class="w rv" href="project.html?id=${encodeURIComponent(w.id)}">
      <div class="w__top"><span class="w__t">${esc(w.title)}</span><span class="w__d">${esc(desc(w))}</span></div>
      <div class="w__frame"><img src="${esc(thumb(w.cover))}" alt="${esc(w.title)}" loading="lazy" decoding="async"></div>
      <div class="w__bot"><span>${esc(catLabel(w.cat))} · ${w.year}</span><span>View <span class="arrow">↗</span></span></div>
    </a>`).join("") : `<p class="empty">아직 등록된 작업이 없어요.</p>`;
  observe(board.querySelectorAll(".rv"));
  if (window.__lenis) window.__lenis.resize();
}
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
document.querySelectorAll("[data-chars]").forEach(el => {
  el.innerHTML = [...el.textContent].map(c => c === " " ? " " : `<span class="ch"><span>${esc(c)}</span></span>`).join("");
});
fitAll();
(document.fonts ? document.fonts.ready : Promise.resolve()).then(fitAll);
addEventListener("resize", () => { clearTimeout(fitAll._t); fitAll._t = setTimeout(fitAll, 100); });

if (!reduce && window.gsap) {
  gsap.from("[data-chars] .ch>span", { yPercent: 110, duration: 1.1, stagger: .025, ease: "expo.out", delay: .1 });
  // 큰 이름은 화면에 들어올 때 아래에서 올라옴
  const big = document.querySelector(".ftr .fit");
  if (big && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from(big, { yPercent: 40, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: big, start: "top 95%" } });
  }
}

/* ---------- 부드러운 스크롤 + 메뉴 이동 ---------- */
if (!reduce && window.Lenis) {
  const lenis = new Lenis({ lerp: .1 });
  window.__lenis = lenis;
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  if (window.ScrollTrigger) lenis.on("scroll", ScrollTrigger.update);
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
  if (a.target === "_blank" || url.origin !== location.origin || e.metaKey || e.ctrlKey || reduce) return;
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

/* ---------- 점 격자: 마우스 근처 점이 커지고 진해짐 ---------- */
const cv = document.querySelector(".dots"), ctx = cv.getContext("2d");
let mx = -999, my = -999, sx = -999, sy = -999, need = true;
const GAP = 28;
function size() { const d = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * d; cv.height = innerHeight * d; ctx.setTransform(d, 0, 0, d, 0, 0); need = true; }
function draw() {
  sx += (mx - sx) * .15; sy += (my - sy) * .15;
  if (need || Math.abs(mx - sx) > .3 || Math.abs(my - sy) > .3) {
    need = false;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (let x = GAP / 2; x < innerWidth; x += GAP) for (let y = GAP / 2; y < innerHeight; y += GAP) {
      const d = Math.hypot(x - sx, y - sy), k = Math.max(0, 1 - d / 140);
      ctx.fillStyle = `rgba(18,18,17,${.13 + k * .5})`;
      ctx.beginPath(); ctx.arc(x, y, 1 + k * 1.6, 0, 6.283); ctx.fill();
    }
  }
  requestAnimationFrame(draw);
}
size(); addEventListener("resize", size);
if (fine && !reduce) addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; });
requestAnimationFrame(draw);
}
