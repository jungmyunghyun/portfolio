/* =========================================================
   관리자 페이지
   - 왼쪽에서 고치면 오른쪽 미리보기(iframe)가 바로 다시 그려집니다.
   - "GitHub에 저장"을 누르면 이미지와 assets/js/data.js 가 저장소에 올라가고,
     1~2분 뒤 실제 사이트에 반영됩니다.
   ========================================================= */
{
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clone = o => JSON.parse(JSON.stringify(o));
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} }
};
const DRAFT = "pf-admin-draft", CFG = "pf-admin-github";
const LAYOUT0 = { sections: ["work", "skills", "about", "experience"], hiddenSections: [], frame: "fit", maxCardHeight: 82, stagger: true, dots: true, maxWidth: 1680 };
const SEC_NAMES = { work: "작업 목록 (Selected work)", skills: "툴 목록 (Skills)", about: "소개 (About)", experience: "경력 (Experience)" };

/* ---------- 데이터 ---------- */
const fromSite = () => {
  const d = clone({ SITE: window.SITE, CATEGORIES: window.CATEGORIES, WORKS: window.WORKS_ALL || window.WORKS });
  d.SITE.layout = Object.assign(clone(LAYOUT0), d.SITE.layout || {});
  const fix = k => k === "fields" ? "skills" : k;
  d.SITE.layout.sections = d.SITE.layout.sections.map(fix);
  d.SITE.layout.hiddenSections = (d.SITE.layout.hiddenSections || []).map(fix);
  if (!Array.isArray(d.SITE.skills)) d.SITE.skills = [{ group: "2D", tools: ["Photoshop", "Illustrator", "InDesign", "Figma"] }, { group: "3D", tools: ["Blender", "Cinema 4D"] }, { group: "AI", tools: ["Midjourney", "Firefly", "ChatGPT"] }];
  d.WORKS.forEach(w => { w.images = w.images || []; w.focus = w.focus || "50% 50%"; w.hidden = !!w.hidden; });
  return d;
};
let SAVED = fromSite();
let D = clone(SAVED);
const draft = store.get(DRAFT);
if (draft) { try { const p = JSON.parse(draft); if (p && p.base === JSON.stringify(SAVED)) D = p.data; } catch (e) {} }
window.__ADMIN = { get: () => D };

const open = new Set();          // 펼쳐진 작업
let tab = "text";

/* ---------- 상태 표시 / 임시 저장 ---------- */
const toast = (msg, err) => { const t = $("#toast"); t.textContent = msg; t.classList.toggle("err", !!err); t.classList.add("on"); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove("on"), err ? 5000 : 2400); };
function changed() {
  const dirty = JSON.stringify(D) !== JSON.stringify(SAVED);
  const st = $("#status");
  st.textContent = dirty ? "저장 안 됨" : "저장됨";
  st.classList.toggle("dirty", dirty);
  if (dirty) { if (!store.set(DRAFT, JSON.stringify({ base: JSON.stringify(SAVED), data: D }))) st.textContent = "저장 안 됨 · 임시보관 불가"; }
  else store.del(DRAFT);
  $("#brand").textContent = D.SITE.name || "Portfolio";
  schedule();
}

/* ---------- 미리보기 ---------- */
const pv = $("#pv");
let pvTimer, keepY = 0;
function pvUrl() {
  const v = $("#pvPage").value;
  return v === "home" ? "index.html?preview=1" : `project.html?id=${encodeURIComponent(v)}&preview=1`;
}
function reload(fresh) {
  try { keepY = fresh ? 0 : (pv.contentWindow.scrollY || 0); } catch (e) { keepY = 0; }
  pv.src = pvUrl() + "&r=" + Date.now();
}
const schedule = () => { clearTimeout(pvTimer); pvTimer = setTimeout(() => reload(false), 350); };
pv.addEventListener("load", () => {
  if (!keepY) return;
  const y = keepY;
  setTimeout(() => { try { const w = pv.contentWindow; w.__lenis ? w.__lenis.scrollTo(y, { immediate: true }) : w.scrollTo(0, y); } catch (e) {} }, 120);
});
function fillPages() {
  const sel = $("#pvPage"), cur = sel.value || "home";
  sel.innerHTML = `<option value="home">홈</option>` + D.WORKS.map(w => `<option value="${esc(w.id)}">작업 · ${esc(String(w.title).replace(/\s+/g, " "))}</option>`).join("");
  sel.value = [...sel.options].some(o => o.value === cur) ? cur : "home";
}
$("#pvPage").addEventListener("change", () => reload(true));
$("#pvReload").addEventListener("click", () => reload(false));
$("#pvDev").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  [...$("#pvDev").children].forEach(x => x.classList.toggle("on", x === b));
  pv.style.width = b.dataset.w ? b.dataset.w + "px" : "100%";
  pv.style.flex = b.dataset.w ? "none" : "";
});
document.querySelectorAll("[data-pv]").forEach(b => b.addEventListener("click", () => $("#app").classList.toggle("show-pv", b.dataset.pv === "1")));
const showWork = id => { fillPages(); $("#pvPage").value = id; reload(true); if (innerWidth <= 900) $("#app").classList.add("show-pv"); };

/* ---------- 경로로 값 읽기/쓰기 ---------- */
const getP = p => p.split(".").reduce((o, k) => o == null ? o : o[k], D);
const setP = (p, v) => { const ks = p.split("."), last = ks.pop(); const o = ks.reduce((o, k) => o[k], D); o[last] = v; };
// data-k: 값 경로, data-t: 변환(lines=줄마다 배열, paras=빈 줄로 문단, num=숫자, bool=체크박스)
function bind(root) {
  root.querySelectorAll("[data-k]").forEach(el => {
    const p = el.dataset.k, t = el.dataset.t;
    if (t === "bool-sel") return;
    const v = getP(p);
    if (t === "bool") el.checked = !!v;
    else el.value = t === "lines" ? (v || []).join("\n") : t === "paras" ? (v || []).join("\n\n") : (v ?? "");
    el.addEventListener(el.type === "checkbox" || el.tagName === "SELECT" || el.type === "range" ? "change" : "input", () => {
      let x = el.value;
      if (t === "bool") x = el.checked;
      else if (t === "lines") x = x.split("\n").map(s => s.trim()).filter(Boolean);
      else if (t === "paras") x = x.split(/\n\s*\n/).map(s => s.trim()).filter(Boolean);
      else if (t === "num") x = Number(x) || 0;
      setP(p, x);
      if (el.dataset.re) render();
      changed();
    });
    if (el.type === "range") el.addEventListener("input", () => { setP(p, Number(el.value)); const o = el.parentElement.querySelector("output"); if (o) o.textContent = el.dataset.wout ? (+el.value >= 2560 ? "제한 없음" : el.value + "px") : el.value; changed(); });
  });
}
const field = (label, k, opts = {}) => `<label class="f"><span>${label}${opts.hint ? ` <em>${opts.hint}</em>` : ""}</span>${
  opts.area ? `<textarea data-k="${k}"${opts.t ? ` data-t="${opts.t}"` : ""} rows="${opts.rows || 4}"></textarea>` :
  `<input type="${opts.type || "text"}" data-k="${k}"${opts.t ? ` data-t="${opts.t}"` : ""}${opts.re ? ' data-re="1"' : ""}>`}</label>`;

/* ---------- 이미지 경로 (미리보기용) ---------- */
const imgSrc = u => !u ? "" : /^(https?:|data:|blob:|\/)/.test(u) ? u : "../" + u;

/* ---------- 텍스트 탭 ---------- */
function paneText() {
  return `
    <h3>기본 정보</h3>
    <div class="two">${field("이름", "SITE.name")}${field("짧은 이름 <em>(휴대폰 메뉴)</em>", "SITE.shortName")}</div>
    <div class="two">${field("직함", "SITE.role")}${field("지역", "SITE.location")}</div>
    ${field("첫 화면 큰 제목", "SITE.heroTitle", { area: 1, rows: 2, hint: "Enter로 줄바꿈 · 비우면 직함" })}
    ${field("첫 화면 소개 문장", "SITE.lead", { area: 1, rows: 4, hint: "**두 별표** 사이 글자는 검게 강조" })}
    <h3>연락처</h3>
    <div class="two">${field("이메일", "SITE.email", { type: "email" })}${field("전화", "SITE.phone")}</div>
    ${field("인스타그램 주소", "SITE.instagram", { type: "url" })}
    ${field("비핸스 주소", "SITE.behance", { type: "url" })}
    <h3>소개 (About)</h3>
    ${field("소개 글", "SITE.about", { area: 1, rows: 7, t: "paras", hint: "빈 줄로 문단을 나눠요" })}
    ${field("잘하는 분야 (Expertise)", "SITE.services", { area: 1, rows: 5, t: "lines", hint: "한 줄에 하나씩" })}
    <h3>SKILLS (툴 목록)</h3>
    <p class="note">그룹 이름(예: 2D)과 툴을 적어요. 툴은 한 줄에 하나씩 쓰면 사이트에 "·"로 이어져 보여요.</p>
    <div id="skillList">${D.SITE.skills.map((g, i) => `
      <div class="item"><div class="ib" style="border:0;padding:10px">
        <div class="row"><input type="text" data-k="SITE.skills.${i}.group" placeholder="그룹 이름 (예: 2D)" aria-label="그룹 이름">
          <button class="btn icon" data-act="sk-up" data-i="${i}" aria-label="위로">↑</button>
          <button class="btn icon" data-act="sk-down" data-i="${i}" aria-label="아래로">↓</button>
          <button class="btn icon danger" data-act="sk-del" data-i="${i}" aria-label="삭제">✕</button></div>
        <textarea data-k="SITE.skills.${i}.tools" data-t="lines" rows="4" placeholder="Photoshop&#10;Illustrator" aria-label="툴 목록"></textarea>
      </div></div>`).join("")}</div>
    <button class="btn sm" data-act="sk-add">+ 그룹 추가</button>
    <h3>경력 (Experience)</h3>
    <div id="expList">${D.SITE.experience.map((e, i) => `
      <div class="item"><div class="ib" style="border:0;padding:10px">
        <div class="two">${field("기간", `SITE.experience.${i}.year`)}${field("직함", `SITE.experience.${i}.title`)}</div>
        <div class="row">${`<input type="text" data-k="SITE.experience.${i}.place" placeholder="회사·스튜디오" aria-label="회사">`}
          <button class="btn icon" data-act="exp-up" data-i="${i}" aria-label="위로">↑</button>
          <button class="btn icon" data-act="exp-down" data-i="${i}" aria-label="아래로">↓</button>
          <button class="btn icon danger" data-act="exp-del" data-i="${i}" aria-label="삭제">✕</button></div>
      </div></div>`).join("")}</div>
    <button class="btn sm" data-act="exp-add">+ 경력 추가</button>
    <h3>분류 이름과 설명</h3>
    ${D.CATEGORIES.map((c, i) => `<div class="two">${field(`분류 ${i + 1}`, `CATEGORIES.${i}.label`)}${field("한 줄 설명", `CATEGORIES.${i}.desc`)}</div>`).join("")}
    <p class="note">분류 설명을 비워 두면 기본 문장이 들어가요.</p>`;
}

/* ---------- 작업물 탭 ---------- */
const catName = id => (D.CATEGORIES.find(c => c.id === id) || {}).label || id;
function focusXY(w) { const m = String(w.focus || "50% 50%").match(/([\d.]+)%\s+([\d.]+)%/); return m ? [+m[1], +m[2]] : [50, 50]; }
function paneWorks() {
  return `
    <div class="row" style="margin-bottom:12px"><button class="btn sm" data-act="work-add">+ 새 작업 추가</button>
      <span class="note" style="margin:0">총 ${D.WORKS.length}개 · 숨김 ${D.WORKS.filter(w => w.hidden).length}개</span></div>
    ${D.WORKS.map((w, i) => {
      const [fx, fy] = focusXY(w);
      return `
      <div class="item${w.hidden ? " off" : ""}">
        <div class="ih">
          <img class="th" src="${esc(imgSrc(w.cover))}" alt="" style="object-position:${esc(w.focus)}">
          <div class="nm" data-act="toggle" data-i="${i}" role="button" tabindex="0"><b>${esc((w.title || "제목 없음").replace(/\s+/g, " "))}</b><small>${esc(catName(w.cat))} · ${esc(w.year)}${w.hidden ? " · 숨김" : ""}</small></div>
          <div class="acts">
            <button class="btn icon" data-act="up" data-i="${i}" aria-label="위로" ${i ? "" : "disabled"}>↑</button>
            <button class="btn icon" data-act="down" data-i="${i}" aria-label="아래로" ${i < D.WORKS.length - 1 ? "" : "disabled"}>↓</button>
            <button class="btn sm" data-act="hide" data-i="${i}">${w.hidden ? "표시" : "숨김"}</button>
          </div>
        </div>
        ${open.has(w.id) ? `<div class="ib">
          ${field("제목", `WORKS.${i}.title`, { area: 1, rows: 2, hint: "Enter로 줄을 바꾸면 상세 페이지 제목도 그 자리에서 바뀌어요" })}
          <div class="two">
            <label class="f"><span>분류</span><select data-k="WORKS.${i}.cat" data-re="1">${D.CATEGORIES.map(c => `<option value="${esc(c.id)}">${esc(c.label)}</option>`).join("")}</select></label>
            ${field("연도", `WORKS.${i}.year`, { type: "number", t: "num" })}
          </div>
          ${field("클라이언트", `WORKS.${i}.client`, { hint: "작업 카드 오른쪽 위에 연도와 함께 표시" })}
          <span class="note" style="display:block;margin:0 0 4px">대표 이미지 · 썸네일 보이는 위치</span>
          <div class="cover">
            <div class="crop"><img src="${esc(imgSrc(w.cover))}" alt="" style="object-position:${esc(w.focus)}"></div>
            <div>
              <div class="row"><button class="btn sm" data-act="cover-file" data-i="${i}">이미지 바꾸기</button></div>
              <label class="f"><span>가로 위치 <output>${fx}</output>%</span><input type="range" min="0" max="100" value="${fx}" data-act-range="fx" data-i="${i}"></label>
              <label class="f"><span>세로 위치 <output>${fy}</output>%</span><input type="range" min="0" max="100" value="${fy}" data-act-range="fy" data-i="${i}"></label>
            </div>
          </div>
          ${field("대표 이미지 주소", `WORKS.${i}.cover`, { hint: "직접 붙여넣어도 돼요" })}
          <span class="note" style="display:block;margin:6px 0 4px">상세 이미지 (상세 페이지에 위에서부터 차례로)</span>
          <div class="gl">${w.images.map((g, j) => `
            <div class="gi"><img src="${esc(imgSrc(g))}" alt=""><span>${esc(g.startsWith("data:") ? "새 이미지 (저장 전)" : g.split("/").pop())}</span>
              <button class="btn icon" data-act="g-up" data-i="${i}" data-j="${j}" aria-label="위로">↑</button>
              <button class="btn icon" data-act="g-down" data-i="${i}" data-j="${j}" aria-label="아래로">↓</button>
              <button class="btn icon danger" data-act="g-del" data-i="${i}" data-j="${j}" aria-label="삭제">✕</button></div>`).join("") || `<p class="note" style="margin:0">아직 없어요. 상세 페이지에는 대표 이미지만 보여요.</p>`}</div>
          <div class="row"><button class="btn sm" data-act="g-file" data-i="${i}">+ 이미지 추가</button><button class="btn sm" data-act="g-url" data-i="${i}">+ 주소로 추가</button></div>
          <div class="row" style="margin-top:14px;justify-content:space-between">
            <button class="btn sm" data-act="view" data-i="${i}">미리보기에서 보기</button>
            <button class="btn sm danger" data-act="work-del" data-i="${i}">작업 삭제</button>
          </div>
        </div>` : ""}
      </div>`;
    }).join("")}`;
}

/* ---------- 레이아웃 탭 ---------- */
function paneLayout() {
  const L = D.SITE.layout;
  return `
    <h3>홈 화면 구역 순서</h3>
    <p class="note">첫 화면(큰 제목·소개) 아래에 놓일 구역의 순서와 표시 여부예요.</p>
    ${L.sections.map((k, i) => `
      <div class="item"><div class="ih">
        <label class="check nm" style="cursor:pointer"><input type="checkbox" data-act="sec-show" data-k2="${k}" ${L.hiddenSections.includes(k) ? "" : "checked"}> ${SEC_NAMES[k] || k}</label>
        <div class="acts"><button class="btn icon" data-act="sec-up" data-i="${i}" ${i ? "" : "disabled"} aria-label="위로">↑</button><button class="btn icon" data-act="sec-down" data-i="${i}" ${i < L.sections.length - 1 ? "" : "disabled"} aria-label="아래로">↓</button></div>
      </div></div>`).join("")}
    <h3>작업 카드</h3>
    <label class="f"><span>배치</span><select data-k="SITE.layout.stagger" data-t="bool-sel"><option value="true">엇갈린 2열 (레퍼런스 스타일)</option><option value="false">고른 3열 그리드</option></select></label>
    <label class="f"><span>썸네일 프레임 비율</span><select data-k="SITE.layout.frame">
      <option value="fit">작업 원본 비율 (꽉 차게)</option><option value="portrait">세로 4:5</option><option value="square">정사각형 1:1</option><option value="landscape">가로 4:3</option></select></label>
    <label class="f"><span>카드 최대 높이 <output>${L.maxCardHeight}</output>% <em>(화면 높이 대비, 엇갈린 2열에서)</em></span><input type="range" min="50" max="100" step="2" data-k="SITE.layout.maxCardHeight" data-t="num"></label>
    <h3>화면 폭</h3>
    <label class="f"><span>콘텐츠 최대 폭 <output>${+L.maxWidth >= 2560 ? "제한 없음" : L.maxWidth + "px"}</output> <em>(큰 모니터에서 내용이 이 폭 안에 모여요)</em></span><input type="range" min="1200" max="2560" step="40" data-k="SITE.layout.maxWidth" data-t="num" data-wout="1"></label>
    <p class="note">기본값 1680px · 오른쪽 끝(2560)은 제한 없이 화면 전체를 써요.</p>
    <h3>배경</h3>
    <label class="check"><input type="checkbox" data-k="SITE.layout.dots" data-t="bool"> 점 격자 배경 사용</label>`;
}

/* ---------- 저장 설정 탭 ---------- */
const cfg = Object.assign({ owner: "jungmyunghyun", repo: "portfolio", branch: "main", token: "" }, (() => { try { return JSON.parse(store.get(CFG) || "{}"); } catch (e) { return {}; } })());
let sessionToken = "";
function paneSave() {
  return `
    <h3>GitHub 연결</h3>
    <p class="note">저장하면 이 저장소의 <b>assets/js/data.js</b>와 새로 올린 이미지(<b>assets/images/</b>)가 바뀌고, 1~2분 뒤 사이트에 반영돼요.</p>
    <div class="two"><label class="f"><span>계정</span><input type="text" id="cOwner" value="${esc(cfg.owner)}"></label><label class="f"><span>저장소</span><input type="text" id="cRepo" value="${esc(cfg.repo)}"></label></div>
    <label class="f"><span>브랜치</span><input type="text" id="cBranch" value="${esc(cfg.branch)}"></label>
    <label class="f"><span>GitHub 토큰 <em>${cfg.token || sessionToken ? "· 입력됨" : ""}</em></span><input type="password" id="cToken" autocomplete="off" placeholder="${cfg.token || sessionToken ? "••••••••  (바꾸려면 새로 입력)" : "github_pat_ 로 시작하는 토큰"}"></label>
    <label class="check"><input type="checkbox" id="cRemember" ${cfg.token ? "checked" : ""}> 이 브라우저에 토큰 기억하기</label>
    <div class="row" style="margin-top:8px"><button class="btn sm" id="cApply">설정 적용</button><button class="btn sm" id="cTest">연결 확인</button><button class="btn sm danger" id="cForget">토큰 지우기</button></div>
    <p class="note">토큰 만드는 법: GitHub → Settings → Developer settings → <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">Fine-grained tokens</a> → Repository access에서 <b>portfolio</b>만 선택 → Permissions의 <b>Contents</b>를 <b>Read and write</b>로 → 만들기. 토큰은 비밀번호와 같으니 다른 사람에게 보여주지 마세요. 공용 컴퓨터에서는 "기억하기"를 끄세요.</p>
    <h3>백업</h3>
    <div class="row"><button class="btn sm" id="bExport">지금 내용 파일로 내려받기</button><label class="btn sm">파일에서 불러오기<input type="file" id="bImport" accept="application/json,.json" hidden></label></div>
    <h3>저장 기록</h3>
    <div class="log" id="log">${esc(logLines.join("\n"))}</div>`;
}

/* ---------- 그리기 ---------- */
const panes = { text: paneText, works: paneWorks, layout: paneLayout, save: paneSave };
function render() {
  const el = $("#pane-" + tab), y = el.scrollTop;
  el.innerHTML = panes[tab]();
  bind(el);
  // 저장 전 새 이미지는 긴 데이터 대신 안내 문구로 표시
  el.querySelectorAll('input[data-k$=".cover"]').forEach(i => { if (i.value.startsWith("data:")) { i.value = ""; i.placeholder = "새 이미지 (저장하면 주소가 자동으로 생겨요)"; } });
  // 엇갈림/그리드 선택 (문자열 ↔ 불리언)
  el.querySelectorAll('[data-t="bool-sel"]').forEach(s => { s.value = String(!!getP(s.dataset.k)); s.addEventListener("change", () => { setP(s.dataset.k, s.value === "true"); changed(); }); });
  if (tab === "save") bindSave();
  el.scrollTop = y;
}
document.querySelectorAll(".tab").forEach(b => b.addEventListener("click", () => {
  tab = b.dataset.tab;
  document.querySelectorAll(".tab").forEach(x => x.classList.toggle("on", x === b));
  document.querySelectorAll(".pane").forEach(p => p.classList.toggle("on", p.id === "pane-" + tab));
  render();
}));

/* ---------- 버튼 동작 ---------- */
const move = (arr, i, d) => { const j = i + d; if (j < 0 || j >= arr.length) return; [arr[i], arr[j]] = [arr[j], arr[i]]; };
const slug = t => (String(t).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "work") ;
const uniqueId = base => { let id = base, n = 2; while (D.WORKS.some(w => w.id === id)) id = `${base}-${n++}`; return id; };
let armedDelete = null;
document.addEventListener("click", async e => {
  const b = e.target.closest("[data-act]"); if (!b || b.dataset.actRange) return;
  const a = b.dataset.act, i = +b.dataset.i, j = +b.dataset.j, W = D.WORKS[i];
  switch (a) {
    case "toggle": open.has(W.id) ? open.delete(W.id) : open.add(W.id); render(); return;
    case "up": move(D.WORKS, i, -1); break;
    case "down": move(D.WORKS, i, 1); break;
    case "hide": W.hidden = !W.hidden; break;
    case "view": showWork(W.id); return;
    case "work-add": {
      const id = uniqueId("new-work");
      D.WORKS.unshift({ id, title: "새 작업", cat: D.CATEGORIES[0].id, year: new Date().getFullYear(), client: "", desc: "", cover: "", images: [], focus: "50% 50%", hidden: true });
      open.add(id); toast("맨 위에 새 작업을 만들었어요. 다 채우면 '표시'를 눌러 주세요."); break;
    }
    case "work-del":
      if (armedDelete !== W.id) { armedDelete = W.id; b.textContent = "한 번 더 누르면 삭제"; setTimeout(() => { if (armedDelete === W.id) { armedDelete = null; render(); } }, 3000); return; }
      D.WORKS.splice(i, 1); armedDelete = null; toast("작업을 지웠어요. 저장 전이면 '되돌리기'로 되살릴 수 있어요."); break;
    case "cover-file": { const [url] = await pickImages(false); if (url) W.cover = url; break; }
    case "g-file": { const urls = await pickImages(true); W.images.push(...urls); break; }
    case "g-url": { const u = (window.prompt ? prompt("이미지 주소를 붙여넣어 주세요") : "") || ""; if (u.trim()) W.images.push(u.trim()); break; }
    case "g-up": move(W.images, j, -1); break;
    case "g-down": move(W.images, j, 1); break;
    case "g-del": W.images.splice(j, 1); break;
    case "sk-add": D.SITE.skills.push({ group: "", tools: [] }); break;
    case "sk-del": D.SITE.skills.splice(i, 1); break;
    case "sk-up": move(D.SITE.skills, i, -1); break;
    case "sk-down": move(D.SITE.skills, i, 1); break;
    case "exp-add": D.SITE.experience.push({ year: "", title: "", place: "" }); break;
    case "exp-del": D.SITE.experience.splice(i, 1); break;
    case "exp-up": move(D.SITE.experience, i, -1); break;
    case "exp-down": move(D.SITE.experience, i, 1); break;
    case "sec-up": move(D.SITE.layout.sections, i, -1); break;
    case "sec-down": move(D.SITE.layout.sections, i, 1); break;
    case "sec-show": {
      const k = b.dataset.k2, h = new Set(D.SITE.layout.hiddenSections);
      b.checked ? h.delete(k) : h.add(k);
      D.SITE.layout.hiddenSections = [...h];
      break;
    }
    default: return;
  }
  fillPages(); render(); changed();
});
document.addEventListener("keydown", e => { const t = e.target.closest('[data-act="toggle"]'); if (t && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); t.click(); } });
// 썸네일 위치 슬라이더
document.addEventListener("input", e => {
  const r = e.target.closest("[data-act-range]"); if (!r) return;
  const W = D.WORKS[+r.dataset.i]; let [fx, fy] = focusXY(W);
  r.dataset.actRange === "fx" ? fx = +r.value : fy = +r.value;
  W.focus = `${fx}% ${fy}%`;
  r.parentElement.querySelector("output").textContent = r.value;
  const item = r.closest(".item");
  item.querySelectorAll(".crop img, .th").forEach(im => im.style.objectPosition = W.focus);
  changed();
});

/* ---------- 이미지 고르기 (최대 2400px로 줄여서 보관) ---------- */
function pickImages(multi) {
  return new Promise(res => {
    const f = $("#filePick"); f.multiple = multi; f.value = "";
    f.onchange = async () => { const out = []; for (const file of f.files) { try { out.push(await shrink(file)); } catch (err) { toast("이미지를 읽지 못했어요: " + file.name, 1); } } res(out); };
    f.click();
  });
}
async function shrink(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = url; });
    const k = Math.min(1, 2400 / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement("canvas"); c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    let d = c.toDataURL("image/webp", .86);
    if (!d.startsWith("data:image/webp")) d = c.toDataURL("image/jpeg", .88);
    return d;
  } finally { URL.revokeObjectURL(url); }
}

/* ---------- 저장 설정 동작 ---------- */
const token = () => sessionToken || cfg.token;
function bindSave() {
  $("#cApply").onclick = () => {
    cfg.owner = $("#cOwner").value.trim(); cfg.repo = $("#cRepo").value.trim(); cfg.branch = $("#cBranch").value.trim() || "main";
    const t = $("#cToken").value.trim(); if (t) sessionToken = t;
    cfg.token = $("#cRemember").checked ? token() : "";
    store.set(CFG, JSON.stringify(cfg)); toast("설정을 적용했어요."); render();
  };
  $("#cTest").onclick = async () => { $("#cApply").onclick(); try { const r = await gh(""); toast(r.permissions && r.permissions.push ? "연결됐어요. 저장할 수 있어요." : "연결은 됐지만 쓰기 권한이 없어요.", !(r.permissions && r.permissions.push)); } catch (err) { toast(err.message, 1); } };
  $("#cForget").onclick = () => { sessionToken = ""; cfg.token = ""; store.set(CFG, JSON.stringify(cfg)); toast("토큰을 지웠어요."); render(); };
  $("#bExport").onclick = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(D, null, 2)], { type: "application/json" }));
    a.download = `portfolio-backup-${new Date().toISOString().slice(0, 10)}.json`; a.click();
  };
  $("#bImport").onchange = async e => {
    try { const d = JSON.parse(await e.target.files[0].text()); if (!d.SITE || !d.WORKS) throw 0; D = d; D.SITE.layout = Object.assign(clone(LAYOUT0), D.SITE.layout || {}); fillPages(); render(); changed(); toast("불러왔어요. 확인 후 저장해 주세요."); }
    catch (err) { toast("백업 파일 형식이 아니에요.", 1); }
  };
}

/* ---------- GitHub 저장 ---------- */
async function gh(path, opts = {}) {
  if (!token()) throw new Error("저장 설정 탭에서 GitHub 토큰을 먼저 입력해 주세요.");
  const r = await fetch(`https://api.github.com/repos/${cfg.owner}/${cfg.repo}${path ? "/" + path : ""}`, Object.assign({}, opts, {
    headers: { Authorization: `Bearer ${token()}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" }
  }));
  if (r.status === 401) throw Object.assign(new Error("토큰이 맞지 않거나 만료됐어요."), { status: 401 });
  if (r.status === 403) throw Object.assign(new Error("이 저장소에 쓸 권한이 없어요. 토큰의 Contents 권한을 확인해 주세요."), { status: 403 });
  if (r.status === 404) throw Object.assign(new Error("저장소나 파일을 찾지 못했어요."), { status: 404 });
  if (!r.ok) throw Object.assign(new Error(`GitHub 오류 (${r.status})`), { status: r.status });
  return r.json();
}
async function putFile(path, b64, message) {
  for (let attempt = 0; attempt < 2; attempt++) {
    let sha;
    try { sha = (await gh(`contents/${path}?ref=${encodeURIComponent(cfg.branch)}`)).sha; } catch (e) { if (e.status !== 404) throw e; }
    try { return await gh(`contents/${path}`, { method: "PUT", body: JSON.stringify({ message, content: b64, branch: cfg.branch, sha }) }); }
    catch (e) { if (e.status !== 409 || attempt) throw e; }
  }
}
const b64text = str => { const bytes = new TextEncoder().encode(str); let bin = ""; for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(bin); };
function dataJs(d) {
  return `/* =========================================================
   사이트 정보 & 작업물 데이터
   - v2/admin.html (관리자 페이지)에서 저장하면 이 파일이 자동으로 다시 만들어집니다.
   - 직접 고쳐도 됩니다. 기존 사이트와 v2 사이트가 함께 사용합니다.
   ========================================================= */
window.SITE = ${JSON.stringify(d.SITE, null, 2)};
window.CATEGORIES = ${JSON.stringify(d.CATEGORIES, null, 2)};
window.WORKS_ALL = ${JSON.stringify(d.WORKS, null, 2)};
window.WORKS = window.WORKS_ALL.filter(w => !w.hidden);
`;
}
const logLines = [];
const log = m => { logLines.push(m); const l = $("#log"); if (l) l.textContent = logLines.join("\n"); };
let saving = false;
$("#save").addEventListener("click", async () => {
  if (saving) return;
  if (JSON.stringify(D) === JSON.stringify(SAVED)) { toast("바뀐 내용이 없어요."); return; }
  if (!token()) { document.querySelector('[data-tab="save"]').click(); toast("GitHub 토큰을 입력하고 '설정 적용'을 눌러 주세요.", 1); return; }
  const ids = D.WORKS.map(w => w.id); if (new Set(ids).size !== ids.length) { toast("같은 ID를 가진 작업이 있어요.", 1); return; }
  saving = true; const btn = $("#save"); btn.disabled = true; btn.textContent = "저장 중…";
  const out = clone(D), stamp = Date.now().toString(36);
  try {
    // 1) 새로 올린 이미지(data:)를 assets/images/ 에 저장하고 경로로 바꿈
    let n = 0;
    for (const w of out.WORKS) {
      const fix = async (u, tag) => {
        if (!String(u).startsWith("data:")) return u;
        const ext = u.startsWith("data:image/webp") ? "webp" : u.startsWith("data:image/png") ? "png" : "jpg";
        const path = `assets/images/${slug(w.id)}-${tag}-${stamp}${n++}.${ext}`;
        btn.textContent = `이미지 올리는 중 (${n})…`; log("이미지 저장: " + path);
        await putFile(path, u.split(",")[1], `관리자: ${String(w.title).replace(/\s+/g, " ")} 이미지 추가`);
        return path;
      };
      w.cover = await fix(w.cover, "cover");
      for (let k = 0; k < w.images.length; k++) w.images[k] = await fix(w.images[k], "img");
    }
    // 2) 데이터 파일 저장
    btn.textContent = "내용 저장 중…"; log("데이터 저장: assets/js/data.js");
    await putFile("assets/js/data.js", b64text(dataJs(out)), "관리자 페이지에서 내용 수정");
    SAVED = clone(out); D = clone(out); store.del(DRAFT);
    log("완료 · " + new Date().toLocaleString("ko-KR"));
    toast("저장했어요. 1~2분 뒤 사이트에 반영돼요.");
    render(); changed();
  } catch (err) {
    log("실패: " + err.message); toast(err.message, 1);
  } finally { saving = false; btn.disabled = false; btn.textContent = "GitHub에 저장"; }
});
$("#revert").addEventListener("click", () => {
  if (JSON.stringify(D) === JSON.stringify(SAVED)) { toast("되돌릴 변경이 없어요."); return; }
  const b = $("#revert");
  if (!b.dataset.armed) { b.dataset.armed = "1"; b.textContent = "정말 되돌리기"; setTimeout(() => { delete b.dataset.armed; b.textContent = "되돌리기"; }, 3000); return; }
  delete b.dataset.armed; b.textContent = "되돌리기";
  D = clone(SAVED); store.del(DRAFT); fillPages(); render(); changed(); toast("마지막 저장 상태로 되돌렸어요.");
});
addEventListener("beforeunload", e => { if (JSON.stringify(D) !== JSON.stringify(SAVED) && saving) { e.preventDefault(); e.returnValue = ""; } });

/* ---------- 시작 ---------- */
fillPages(); render(); changed(); reload(true);
if (draft && JSON.stringify(D) !== JSON.stringify(SAVED)) toast("저장하지 않은 수정 내용을 불러왔어요.");
}
