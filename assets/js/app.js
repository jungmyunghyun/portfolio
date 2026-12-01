/* =========================================================
   Portfolio — 화면 구성 + 인터랙션
   GSAP(ScrollTrigger) + Lenis 사용. 데이터는 data.js 에서 가져옵니다.
   ========================================================= */
{
const S = window.SITE, CATS = window.CATEGORIES, WORKS = window.WORKS;
const root = document.documentElement;
const hasGsap = !!(window.gsap && window.ScrollTrigger);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches || !hasGsap;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
if (reduce) root.classList.add("reduce");
if (hasGsap) gsap.registerPlugin(ScrollTrigger);
const page = document.body.dataset.page || "home";
const qs = new URLSearchParams(location.search);

/* ---------- helpers ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const catLabel = id => (CATS.find(c => c.id === id) || {}).label || id;
const thumb = u => u.replace("/2048/", "/1024/");
const byCat = id => WORKS.filter(w => w.cat === id);
const store = {
  get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
};
const roll = t => `<span class="roll"><span data-t="${esc(t)}">${esc(t)}</span></span>`;
const SCOPE = { symposium: "Event Graphics", keyvisual: "Campaign Visual", editorial: "Editorial Design", package: "Package Design" };

const card = (w, eager) => `
  <a class="card" href="project.html?id=${encodeURIComponent(w.id)}" data-cursor="view">
    <div class="card__media reveal-mask"><img src="${esc(thumb(w.cover))}" alt="${esc(w.title)}" ${eager ? "" : 'loading="lazy"'} decoding="async"></div>
    <div class="card__info"><span class="card__title">${esc(w.title)}</span><span class="card__meta">${esc(catLabel(w.cat))} · ${w.year}</span></div>
  </a>`;

/* ---------- shared chrome ---------- */
const navItems = [["works", "works.html", "Work"], ["about", "about.html", "About"], ["contact", "contact.html", "Contact"]];
document.body.insertAdjacentHTML("afterbegin", `
  <header class="hdr">
    <a class="logo" href="index.html">${roll(S.name)}</a>
    <nav class="nav" aria-label="주요 메뉴">${navItems.map(([id, href, t]) =>
      `<a href="${href}" class="${page === id || (page === "project" && id === "works") ? "is-on" : ""}">${roll(t)}</a>`).join("")}</nav>
  </header>
  <div class="curtain" aria-hidden="true"></div>
  <div class="cursor" aria-hidden="true"><span>View</span></div>`);

const footerHTML = `
  <footer class="ftr">
    <a class="ftr__cta magnetic" href="contact.html" data-split>Let's <span class="serif">talk</span></a>
    <dl class="ftr__grid">
      <div><dt>Email</dt><dd><a href="mailto:${esc(S.email)}">${roll(S.email)}</a></dd></div>
      <div><dt>Social</dt><dd><a href="${esc(S.instagram)}" target="_blank" rel="noopener">${roll("Instagram")}</a><br><a href="${esc(S.behance)}" target="_blank" rel="noopener">${roll("Behance")}</a></dd></div>
      <div><dt>Location</dt><dd>${esc(S.location)}</dd></div>
      <div><dt>Local time</dt><dd class="clock">—</dd></div>
    </dl>
    <p class="mute" style="margin:60px 0 0;font-size:13px">© ${new Date().getFullYear()} ${esc(S.name)}. All works shown belong to their respective clients.</p>
  </footer>`;

/* ---------- pages ---------- */
const app = document.getElementById("app");

const pages = {
  home() {
    return `
      <section class="hero">
        <h1 class="hero__title" data-split data-hero>
          <span class="row">Graphic</span>
          <span class="row row--r"><span class="serif">Design</span></span>
          <span class="row">Portfolio</span>
        </h1>
        <div class="hero__foot">
          <p class="hero__intro" data-fade>${esc(S.intro)}</p>
          <div class="hero__meta" data-fade><span>${esc(S.role)}<br>${esc(S.location)}</span><span class="scroll-hint"><i></i>Scroll</span></div>
        </div>
      </section>
      <div class="marquee" aria-hidden="true"><div class="marquee__track">${
        Array(2).fill(CATS.map(c => `<span class="marquee__item">${esc(c.label)}</span>`).join("")).join("")}</div></div>
      <div id="vx-home"></div>
      <section class="sec" style="padding-top:clamp(60px,8vw,120px)">
        <div class="sec__head"><h2 class="sec__title" data-split>Index<sup>(${WORKS.length})</sup></h2><span class="mute">Category</span></div>
        <ul class="idx">${CATS.map(c => `
          <li><a href="works.html?cat=${c.id}" data-cat="${c.id}">
            <span class="idx__name">${esc(c.label)}</span>
            <span class="idx__count"><span class="n">${String(byCat(c.id).length).padStart(2, "0")} works</span><span class="idx__arrow">→</span></span>
          </a></li>`).join("")}</ul>
      </section>
`;
  },

  works() {
    const cur = CATS.some(c => c.id === qs.get("cat")) ? qs.get("cat") : "all";
    return `
      <section class="page-head">
        <h1 class="page-title" data-split data-hero>Work<sup class="total">(${WORKS.length})</sup></h1>
        <div class="toolbar">
          <div class="filters" role="tablist" aria-label="카테고리">
            <button class="chip ${cur === "all" ? "is-on" : ""}" data-filter="all" role="tab">All<sup>${WORKS.length}</sup></button>
            ${CATS.map(c => `<button class="chip ${cur === c.id ? "is-on" : ""}" data-filter="${c.id}" role="tab">${esc(c.label)}<sup>${byCat(c.id).length}</sup></button>`).join("")}
          </div>
          <div class="views" aria-label="보기 방식">
            ${reduce ? "" : `<button class="chip is-on" data-view="vertical">Vertical</button>`}<button class="chip ${reduce ? "is-on" : ""}" data-view="grid">Grid</button><button class="chip" data-view="list">List</button>
          </div>
        </div>
        <div id="works" data-cat="${cur}" data-view="${reduce ? "grid" : "vertical"}"></div>
      </section>`;
  },

  project() {
    const i = Math.max(0, WORKS.findIndex(w => w.id === qs.get("id")));
    const w = WORKS[i], next = WORKS[(i + 1) % WORKS.length];
    document.title = `${w.title} — ${S.name}`;
    return `
      <section class="proj-top">
        <div class="proj-info">
          <a href="works.html?cat=${w.cat}" class="mute" style="font-size:14px">${roll("← " + catLabel(w.cat))}</a>
          <h1 class="proj-title" data-split data-hero>${esc(w.title)}</h1>
          <dl class="proj-meta" data-fade>
            <div><dt>Category</dt><dd>${esc(catLabel(w.cat))}</dd></div>
            <div><dt>Year</dt><dd>${w.year}</dd></div>
            <div><dt>Scope</dt><dd>${esc(SCOPE[w.cat] || "Design")}</dd></div>
            <div><dt>Role</dt><dd>Graphic Design</dd></div>
          </dl>
        </div>
        <div class="proj-cover__media reveal-mask"><img src="${esc(w.cover)}" alt="${esc(w.title)} 대표 이미지"></div>
      </section>
      <div class="gallery">${w.images.filter(g => typeof g === "string").map((src, n) => `<figure class="reveal-up"><img src="${esc(src)}" alt="${esc(w.title)} 상세 이미지 ${n + 1}" loading="lazy" decoding="async"></figure>`).join("")}</div>
      <a class="next" href="project.html?id=${encodeURIComponent(next.id)}" data-cursor="view">
        <div class="next__label">Next project</div>
        <div class="next__title" data-split>${esc(next.title)}</div>
      </a>`;
  },

  about() {
    return `
      <section class="page-head"><h1 class="page-title" data-split data-hero>About</h1></section>
      <section class="sec"><p class="statement" data-fill>${esc(S.intro)}</p></section>
      <section class="sec" style="padding-top:0">
        <div class="about-grid"><h3>소개</h3><div class="body" data-fade>${S.about.map(p => `<p>${esc(p)}</p>`).join("")}</div></div>
      </section>
      <section class="sec" style="padding-top:0">
        <div class="sec__head"><h2 class="sec__title" data-split>Services</h2></div>
        <ul class="svc">${S.services.map(s => `<li data-fade>${esc(s)}</li>`).join("")}</ul>
      </section>
      <section class="sec" style="padding-top:0">
        <div class="sec__head"><h2 class="sec__title" data-split>Experience</h2></div>
        <table class="exp"><tbody>${S.experience.map(e => `<tr data-fade><td>${esc(e.year)}</td><td>${esc(e.title)}</td><td>${esc(e.place)}</td></tr>`).join("")}</tbody></table>
      </section>`;
  },

  contact() {
    return `
      <section class="page-head"><h1 class="page-title" data-split data-hero>Contact</h1></section>
      <section class="sec">
        <p class="mute" data-fade style="margin:0 0 18px">새 프로젝트, 협업, 채용 문의 모두 환영합니다.</p>
        <a class="mail-big magnetic" href="mailto:${esc(S.email)}">${esc(S.email)}</a>
        <dl class="info-rows" data-fade>
          <div><dt>Phone</dt><dd>${esc(S.phone)}</dd></div>
          <div><dt>Social</dt><dd><a href="${esc(S.instagram)}" target="_blank" rel="noopener">${roll("Instagram")}</a> · <a href="${esc(S.behance)}" target="_blank" rel="noopener">${roll("Behance")}</a></dd></div>
          <div><dt>Location</dt><dd>${esc(S.location)}</dd></div>
        </dl>
      </section>
      <section class="sec" style="padding-top:0">
        <div class="sec__head"><h2 class="sec__title" data-split>Say <span class="serif">hello</span></h2></div>
        <form class="form" id="form" novalidate>
          <div class="field" data-fade><label for="f-name">이름</label><input id="f-name" name="name" autocomplete="name" required></div>
          <div class="field" data-fade><label for="f-mail">이메일</label><input id="f-mail" name="email" type="email" autocomplete="email" required></div>
          <div class="field" data-fade><label for="f-msg">문의 내용</label><textarea id="f-msg" name="message" required></textarea></div>
          <button class="btn magnetic" type="submit">메일로 보내기 →</button>
          <p class="form-note" id="form-note">보내기를 누르면 메일 앱이 열리고 내용이 채워집니다.</p>
        </form>
      </section>`;
  }
};

app.innerHTML = (pages[page] || pages.home)();
app.insertAdjacentHTML("afterend", footerHTML);

/* ---------- vertical showcase (obys 스타일 세로 스크롤) ----------
   스크롤하면 가운데 열의 작업물이 위로 흘러가고,
   화면 중앙에 온 작업만 커지면서 컬러로 바뀌고 괄호 프레임이 감쌉니다. */
// 괄호 모양: 가로:세로 비율을 항상 22:100으로 고정해서 찌그러지지 않게 함
const BR = '<path d="M22 0C7.5 8 0 27 0 50s7.5 42 22 50v-3.2C10.4 88.6 4 71 4 50S10.4 11.4 22 3.2z"/>';
function vertical(box, list) {
  if (box._vxKill) box._vxKill();
  const N = list.length;
  box.innerHTML = `
    <section class="vx" style="--n:${N}" aria-label="작업물 세로 보기">
      <div class="vx__stage">
        <div class="vx__listwrap"><ul class="vx__list">${list.map((w, i) => `<li><button type="button" data-i="${i}">${esc(w.title)}</button></li>`).join("")}</ul></div>
        <div class="vx__label vx__label--l"><span class="vx__txt"></span></div>
        <div class="vx__label vx__label--r"><span class="vx__txt"></span></div>
        <div class="vx__col">${list.map((w, i) => `<a class="vx__item" href="project.html?id=${encodeURIComponent(w.id)}" data-cursor="view" aria-label="${esc(w.title)}"><img src="${esc(thumb(w.cover))}" alt="" ${i < 6 ? "" : 'loading="lazy"'} decoding="async"></a>`).join("")}</div>
        <svg class="vx__br vx__br--l" viewBox="0 0 22 100" aria-hidden="true">${BR}</svg>
        <svg class="vx__br vx__br--r" viewBox="0 0 22 100" aria-hidden="true">${BR}</svg>
        <div class="vx__mob"><b class="vx__txt"></b><span class="vx__txt"></span></div>
      </div>
    </section>`;
  const sec = box.querySelector(".vx"), stage = sec.querySelector(".vx__stage");
  const items = [...sec.querySelectorAll(".vx__item")];
  const lis = [...sec.querySelectorAll(".vx__list li")];
  const ul = sec.querySelector(".vx__list");
  const brL = sec.querySelector(".vx__br--l"), brR = sec.querySelector(".vx__br--r");
  const lblBox = [...sec.querySelectorAll(".vx__label")], lbl = [...sec.querySelectorAll(".vx__label .vx__txt")], mob = [...sec.querySelectorAll(".vx__mob .vx__txt")];
  const ratio = items.map(() => 1.25);
  items.forEach((a, i) => {
    const img = a.querySelector("img");
    const set = () => { if (img.naturalWidth) ratio[i] = gsap.utils.clamp(.62, 1.5, img.naturalHeight / img.naturalWidth); };
    img.complete ? set() : img.addEventListener("load", set, { once: true });
  });

  let target = 0, t = 0, active = -1;
  const st = ScrollTrigger.create({ trigger: sec, start: "top top", end: "bottom bottom", onUpdate: s => { target = s.progress * (N - 1); } });
  const go = (i, dur = 1.2) => {
    const top = sec.getBoundingClientRect().top + scrollY, len = sec.offsetHeight - innerHeight;
    const y = top + (N > 1 ? len * i / (N - 1) : 0);
    window.__lenis ? window.__lenis.scrollTo(y, { duration: dur, easing: x => 1 - Math.pow(1 - x, 3) }) : scrollTo({ top: y, behavior: "smooth" });
  };
  sec.querySelectorAll(".vx__list button").forEach(b => b.addEventListener("click", () => go(+b.dataset.i)));
  // 가운데(괄호 안) 작업만 상세 페이지로 이동. 흐릿한 위·아래 작업을 누르면 그 작업으로 스크롤만 합니다.
  items.forEach((el, i) => el.addEventListener("click", e => {
    if (i !== Math.round(target)) { e.preventDefault(); e.stopPropagation(); go(i, .8); }
  }, true));

  // 스크롤을 멈추면 가장 가까운 작업이 괄호 정중앙에 오도록 맞춤
  let snapT;
  const snap = () => {
    if (!st.isActive) return;
    const i = Math.round(target);
    if (Math.abs(target - i) < .004) return;
    go(i, .7);
  };
  const onScroll = () => { clearTimeout(snapT); snapT = setTimeout(snap, 160); };
  addEventListener("scroll", onScroll, { passive: true });

  const setText = (els, txt) => els.forEach((el, k) => {
    if (el.textContent === txt[k]) return;
    el.textContent = txt[k];
    gsap.fromTo(el, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .5, ease: "expo.out" });
  });

  const render = () => {
    t += (target - t) * .55;
    if (Math.abs(target - t) < .001) t = target;
    const vh = stage.clientHeight, vw = stage.clientWidth, mobile = vw < 900;
    const baseW = mobile ? Math.min(vw * .34, 150) : gsap.utils.clamp(120, 180, vw * .11);
    const K = mobile ? .45 : .4, gap = 6;
    const w = [], h = [], y = [];
    let acc = 0;
    for (let i = 0; i < N; i++) {
      const s = 1 + K * Math.max(0, 1 - Math.abs(i - t));
      w[i] = baseW * s; h[i] = w[i] * ratio[i]; y[i] = acc; acc += h[i] + gap;
    }
    const f = Math.min(N - 1, Math.floor(t)), fr = t - f, n = Math.min(N - 1, f + 1);
    const c0 = y[f] + h[f] / 2, c1 = y[n] + h[n] / 2;
    const off = vh / 2 - (c0 + (c1 - c0) * fr);
    for (let i = 0; i < N; i++) {
      const top = y[i] + off;
      const el = items[i];
      if (top > vh + 40 || top + h[i] < -40) { el.style.visibility = "hidden"; continue; }
      const d = Math.min(1, Math.abs(i - t));
      // 채도: 중앙에서 0.12칸 안이면 완전 컬러, 0.5칸 밖이면 흑백 (스크롤 위치에 바로 반응)
      const g = gsap.utils.clamp(0, 1, (d - .12) / .38);
      el.style.visibility = "visible";
      el.style.width = w[i] + "px"; el.style.height = h[i] + "px";
      el.style.transform = `translate3d(-50%,${top}px,0)`;
      el.style.filter = `grayscale(${g})`;
      el.style.opacity = 1 - g * .2;
    }
    // 괄호 프레임
    const ch = h[f] + (h[n] - h[f]) * fr, cw = w[f] + (w[n] - w[f]) * fr;
    const bw = ch * .22, bx = cw / 2 + (mobile ? 6 : 10);
    [brL, brR].forEach((b, k) => {
      b.style.width = bw + "px"; b.style.height = ch + "px";
      b.style.transform = `translate(${k ? bx : -bx - bw}px,${-ch / 2}px)${k ? " scaleX(-1)" : ""}`;
    });
    const lx = bx + bw + 28;
    lblBox[0].style.right = `calc(50% + ${lx}px)`; lblBox[1].style.left = `calc(50% + ${lx}px)`;
    // 왼쪽 목록
    const lh = lis[0] ? lis[0].offsetHeight : 20;
    ul.style.transform = `translate3d(0,${-(t * lh + lh / 2)}px,0)`;
    const a = Math.round(t);
    if (a !== active) {
      active = a;
      lis.forEach((li, i) => li.classList.toggle("is-on", i === a));
      items.forEach((el, i) => el.classList.toggle("is-on", i === a));
      const hov = items.find(x => x.matches(":hover"));
      if (hov) { const on = hov === items[a]; cursor.classList.toggle("is-view", on); cursor.classList.toggle("is-link", !on); }
      const wk = list[a];
      setText(lbl, [catLabel(wk.cat), `${SCOPE[wk.cat] || "Design"}, ${wk.year}`]);
      setText(mob, [wk.title, `${catLabel(wk.cat)} · ${wk.year}`]);
    }
  };
  gsap.ticker.add(render);
  render();
  box._vxKill = () => { gsap.ticker.remove(render); st.kill(); clearTimeout(snapT); removeEventListener("scroll", onScroll); box._vxKill = null; };
  bindCursorTargets(box);
}

/* ---------- works page: filter + view ---------- */
const worksBox = document.getElementById("works");
function drawWorks(animate) {
  if (!worksBox) return;
  const cat = worksBox.dataset.cat, view = worksBox.dataset.view;
  const list = cat === "all" ? WORKS : byCat(cat);
  const html = !list.length ? `<p class="empty">아직 등록된 작업이 없어요.</p>` :
    view === "list"
      ? `<div class="list idx-like">${list.map(w => `<a class="row-item" href="project.html?id=${encodeURIComponent(w.id)}" data-img="${esc(thumb(w.cover))}"><span class="row-item__t">${esc(w.title)}</span><span class="row-item__c">${esc(catLabel(w.cat))}</span><span class="row-item__y">${w.year}</span></a>`).join("")}</div>`
      : `<div class="grid">${list.map((w, i) => card(w, i < 4)).join("")}</div>`;
  const swap = () => {
    if (worksBox._vxKill) worksBox._vxKill();
    if (view === "vertical" && !reduce && list.length) { vertical(worksBox, list); ScrollTrigger.refresh(); return; }
    worksBox.innerHTML = html;
    bindFloat(worksBox.querySelectorAll(".row-item"), el => [el.dataset.img]);
    bindCursorTargets(worksBox);
    if (!reduce) {
      initMasks(worksBox);
      gsap.fromTo(worksBox.querySelectorAll(".card,.row-item"), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: .9, stagger: .05, ease: "expo.out" });
      ScrollTrigger.refresh();
    }
  };
  if (animate && !reduce) gsap.to(worksBox, { opacity: 0, duration: .25, onComplete: () => { swap(); gsap.set(worksBox, { opacity: 1 }); } });
  else swap();
}
document.querySelectorAll("[data-filter]").forEach(b => b.addEventListener("click", () => {
  if (b.classList.contains("is-on")) return;
  document.querySelectorAll("[data-filter]").forEach(x => x.classList.toggle("is-on", x === b));
  worksBox.dataset.cat = b.dataset.filter;
  const u = new URL(location.href);
  b.dataset.filter === "all" ? u.searchParams.delete("cat") : u.searchParams.set("cat", b.dataset.filter);
  history.replaceState(null, "", u);
  drawWorks(true);
}));
document.querySelectorAll("[data-view]").forEach(b => b.addEventListener("click", () => {
  if (b.classList.contains("is-on")) return;
  document.querySelectorAll("[data-view]").forEach(x => x.classList.toggle("is-on", x === b));
  worksBox.dataset.view = b.dataset.view;
  drawWorks(true);
}));

/* ---------- contact form → mailto ---------- */
const form = document.getElementById("form");
if (form) form.addEventListener("submit", e => {
  e.preventDefault();
  const d = new FormData(form), note = document.getElementById("form-note");
  if (!d.get("name") || !d.get("email") || !d.get("message")) { note.textContent = "이름, 이메일, 문의 내용을 모두 적어 주세요."; return; }
  const body = `${d.get("message")}\n\n— ${d.get("name")} (${d.get("email")})`;
  location.href = `mailto:${S.email}?subject=${encodeURIComponent("[Portfolio] " + d.get("name") + "님의 문의")}&body=${encodeURIComponent(body)}`;
  note.textContent = `메일 앱이 열리지 않으면 ${S.email} 로 직접 보내 주세요.`;
});

/* ---------- clock ---------- */
const clock = document.querySelector(".clock");
const tick = () => { clock.textContent = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Seoul", hour: "2-digit", minute: "2-digit" }).format(new Date()) + " KST"; };
tick(); setInterval(tick, 15000);

/* ---------- text split (단어 단위로 감싸기) ---------- */
function split(el) {
  [...el.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const parts = n.textContent.split(/(\s+)/);
      const frag = document.createDocumentFragment();
      parts.forEach(p => {
        if (!p) return;
        if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(" ")); return; }
        const w = document.createElement("span"); w.className = "w";
        const i = document.createElement("span"); i.className = "wi"; i.textContent = p;
        w.appendChild(i); frag.appendChild(w);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1 && !n.matches("sup,.roll,.w")) split(n);
  });
}

/* ---------- cursor ---------- */
const cursor = document.querySelector(".cursor");
function bindCursorTargets(scope) {
  if (!finePointer) return;
  scope.querySelectorAll("[data-cursor=view]").forEach(el => {
    el.addEventListener("mouseenter", () => { if (!el.classList.contains("vx__item") || el.classList.contains("is-on")) cursor.classList.add("is-view"); else cursor.classList.add("is-link"); });
    el.addEventListener("mouseleave", () => cursor.classList.remove("is-link"));
    el.addEventListener("mouseleave", () => cursor.classList.remove("is-view"));
  });
  scope.querySelectorAll("a:not([data-cursor]),button").forEach(el => {
    el.addEventListener("mouseenter", () => cursor.classList.add("is-link"));
    el.addEventListener("mouseleave", () => cursor.classList.remove("is-link"));
  });
}

/* ---------- floating hover image ---------- */
let floatBox, fx, fy, fr, lastX = 0;
function bindFloat(items, getImgs) {
  if (!finePointer || reduce || !items.length) return;
  if (!floatBox) {
    floatBox = document.createElement("div"); floatBox.className = "float-img"; document.body.appendChild(floatBox);
    fx = gsap.quickTo(floatBox, "x", { duration: .6, ease: "power3" });
    fy = gsap.quickTo(floatBox, "y", { duration: .6, ease: "power3" });
    fr = gsap.quickTo(floatBox, "rotation", { duration: .8, ease: "power3" });
    addEventListener("mousemove", e => {
      const w = floatBox.offsetWidth, h = floatBox.offsetHeight;
      fx(e.clientX - w / 2); fy(e.clientY - h / 2);
      fr(gsap.utils.clamp(-12, 12, (e.clientX - lastX) * .6)); lastX = e.clientX;
    });
  }
  items.forEach(el => {
    const srcs = getImgs(el);
    el.addEventListener("mouseenter", () => {
      floatBox.innerHTML = srcs.map((s, i) => `<img src="${esc(s)}" alt="" class="${i === 0 ? "on" : ""}">`).join("");
      gsap.to(floatBox, { opacity: 1, scale: 1, duration: .5, ease: "expo.out" });
      let k = 0; clearInterval(floatBox._t);
      if (srcs.length > 1) floatBox._t = setInterval(() => {
        const imgs = floatBox.querySelectorAll("img"); if (!imgs.length) return;
        imgs[k].classList.remove("on"); k = (k + 1) % imgs.length; imgs[k].classList.add("on");
      }, 700);
    });
    el.addEventListener("mouseleave", () => { clearInterval(floatBox._t); gsap.to(floatBox, { opacity: 0, scale: .6, duration: .4, ease: "power3.out" }); });
  });
}

/* ---------- image masks (열리는 이미지 + 패럴랙스) ---------- */
function initMasks(scope) {
  scope.querySelectorAll(".reveal-mask:not(.is-init)").forEach(m => {
    m.classList.add("is-init");
    const img = m.querySelector("img");
    gsap.to(m, { clipPath: "inset(0% 0 0 0)", duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: m, start: "top 90%" } });
    gsap.fromTo(img, { scale: 1.3 }, { scale: 1, duration: 1.8, ease: "expo.out", scrollTrigger: { trigger: m, start: "top 90%" } });
    // 대표 이미지는 잘리지 않도록 패럴랙스(위아래 이동)를 적용하지 않음
    if (!m.classList.contains("proj-cover__media")) gsap.fromTo(img, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: m, start: "top bottom", end: "bottom top", scrub: true } });
  });
}

/* ---------- motion setup ---------- */
document.querySelectorAll("[data-split]").forEach(split);
bindCursorTargets(document);
bindFloat(document.querySelectorAll(".idx a"), el => byCat(el.dataset.cat).map(w => thumb(w.cover)));
drawWorks(false);
const vxHome = document.getElementById("vx-home");
if (vxHome) {
  if (reduce) vxHome.innerHTML = `<section class="sec"><div class="grid">${WORKS.map(w => card(w)).join("")}</div></section>`;
  else vertical(vxHome, WORKS);
}

if (finePointer) {
  document.body.classList.add("has-cursor");
  if (hasGsap) {
    const cx = gsap.quickTo(cursor, "x", { duration: .25, ease: "power3" }), cy = gsap.quickTo(cursor, "y", { duration: .25, ease: "power3" });
    addEventListener("mousemove", e => { cx(e.clientX); cy(e.clientY); cursor.classList.add("is-on"); });
  } else addEventListener("mousemove", e => { cursor.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; cursor.classList.add("is-on"); });
}

function heroIn() {
  if (reduce) return;
  gsap.from("[data-hero] .wi", { yPercent: 115, duration: 1.3, stagger: .07, ease: "expo.out" });
  gsap.from(".hero [data-fade], .page-head .toolbar, .proj-info [data-fade]", { y: 30, opacity: 0, duration: 1, delay: .4, stagger: .1, ease: "expo.out" });
}

if (!reduce) {
  // 부드러운 스크롤
  const lenis = new Lenis({ lerp: .09, wheelMultiplier: 1 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  window.__lenis = lenis;

  // 글자가 아래에서 올라오는 효과
  document.querySelectorAll("[data-split]:not([data-hero])").forEach(el => {
    gsap.from(el.querySelectorAll(".wi"), { yPercent: 115, duration: 1.2, stagger: .06, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%" } });
  });
  // 페이드 업
  document.querySelectorAll("[data-fade]").forEach(el => {
    if (el.closest(".hero,.proj-info")) return;
    gsap.from(el, { y: 40, opacity: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 90%" } });
  });
  document.querySelectorAll(".reveal-up").forEach(el => {
    gsap.from(el, { y: 80, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 95%" } });
    gsap.from(el.querySelector("img"), { scale: 1.15, duration: 1.8, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 95%" } });
  });
  initMasks(document);

  // 스크롤에 따라 단어가 하나씩 채워지는 문장
  document.querySelectorAll("[data-fill]").forEach(el => {
    el.innerHTML = el.textContent.split(/\s+/).map(w => `<span class="ww">${esc(w)}</span>`).join(" ");
    gsap.to(el.querySelectorAll(".ww"), { color: "#0e0e0e", stagger: .1, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true } });
  });

  // 히어로 타이틀이 스크롤에 따라 살짝 벌어짐
  const hero = document.querySelector(".hero");
  if (hero) {
    gsap.to(".hero__title .row:nth-child(1)", { xPercent: -8, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".hero__title .row:nth-child(3)", { xPercent: 8, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
  }

  // 마퀴: 스크롤 방향·속도에 반응
  const track = document.querySelector(".marquee__track");
  if (track) {
    let x = 0, dir = -1, boost = 0;
    lenis.on("scroll", ({ velocity }) => { if (velocity) dir = velocity > 0 ? -1 : 1; boost = Math.min(Math.abs(velocity) * .6, 12); });
    gsap.ticker.add(() => {
      const half = track.scrollWidth / 2;
      x += dir * (1 + boost); boost *= .92;
      if (x <= -half) x += half; if (x > 0) x -= half;
      track.style.transform = `translate3d(${x}px,0,0)`;
    });
  }

  // 마그네틱 버튼/링크
  if (finePointer) document.querySelectorAll(".magnetic").forEach(el => {
    const mx = gsap.quickTo(el, "x", { duration: .6, ease: "elastic.out(1,.4)" }), my = gsap.quickTo(el, "y", { duration: .6, ease: "elastic.out(1,.4)" });
    el.addEventListener("mousemove", e => { const r = el.getBoundingClientRect(); mx((e.clientX - r.left - r.width / 2) * .25); my((e.clientY - r.top - r.height / 2) * .35); });
    el.addEventListener("mouseleave", () => { mx(0); my(0); });
  });

  // 이미지가 늦게 로드되면 위치 다시 계산
  let rt; const refresh = () => { clearTimeout(rt); rt = setTimeout(() => ScrollTrigger.refresh(), 200); };
  document.querySelectorAll("img").forEach(i => i.complete || i.addEventListener("load", refresh, { once: true }));
  addEventListener("load", refresh);
}

/* ---------- page transitions ---------- */
const curtain = document.querySelector(".curtain");
// CSS의 translateY(100%)를 GSAP가 px로 읽어 화면을 덮는 문제 방지: 위치를 GSAP 값으로 초기화
if (hasGsap) gsap.set(curtain, { y: 0, yPercent: 100 });
// 안전장치: 어떤 이유로든 검은 화면이 남아 있으면 2.5초 뒤 강제로 치움
let leaving = false;
const clearCurtain = () => { if (leaving) return; if (hasGsap) { gsap.killTweensOf(curtain); gsap.set(curtain, { y: 0, yPercent: 100 }); } else curtain.style.transform = "translateY(100%)"; };
setTimeout(clearCurtain, 2500);
addEventListener("pageshow", e => { if (e.persisted) { leaving = false; clearCurtain(); } });
if (!reduce) {
  document.addEventListener("click", e => {
    const a = e.target.closest("a");
    if (!a || a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.protocol.indexOf("http") !== 0 && url.protocol !== "file:" || a.getAttribute("href").startsWith("#") || a.href.startsWith("mailto:")) return;
    if (url.href === location.href) { e.preventDefault(); return; }
    e.preventDefault();
    store.set("pt", "1"); leaving = true;
    gsap.fromTo(curtain, { yPercent: 100 }, { yPercent: 0, duration: .7, ease: "expo.inOut", onComplete: () => { location.href = url.href; } });
  });
}

/* ---------- intro: loader (첫 방문 홈) / curtain ---------- */
function runLoader() {
  const el = document.createElement("div");
  el.className = "loader";
  el.innerHTML = `
    <div class="loader__top"><span>${esc(S.name)}</span><span>Portfolio ©${new Date().getFullYear()}</span></div>
    <div class="loader__lines">${CATS.map(c => `<div><span>${esc(c.label)}</span></div>`).join("")}</div>
    <div class="loader__count">0</div>`;
  document.body.appendChild(el);
  const num = el.querySelector(".loader__count"), o = { v: 0 };
  const tl = gsap.timeline({ onComplete: () => { el.remove(); } });
  tl.from(el.querySelectorAll(".loader__lines span"), { yPercent: 110, duration: 1, stagger: .12, ease: "expo.out" })
    .to(o, { v: 100, duration: 2, ease: "power2.inOut", onUpdate: () => { num.textContent = Math.round(o.v); } }, 0)
    .to(el.querySelectorAll(".loader__lines span"), { yPercent: -110, duration: .7, stagger: .05, ease: "expo.in" }, 2)
    .to(el, { yPercent: -100, duration: 1, ease: "expo.inOut" }, 2.5)
    .add(heroIn, 2.9);
}

if (reduce) {
  /* 움직임 줄이기 설정이면 애니메이션 없이 바로 보여줌 */
} else if (page === "home" && !store.get("seen")) {
  store.set("seen", "1");
  runLoader();
} else if (store.get("pt")) {
  store.set("pt", "");
  gsap.set(curtain, { yPercent: 0 });
  gsap.to(curtain, { yPercent: -100, duration: .9, ease: "expo.inOut", delay: .05 });
  gsap.delayedCall(.35, heroIn);
} else heroIn();
}
