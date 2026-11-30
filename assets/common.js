/* 公共部件：导航、页脚、图标、进入视口淡入。root = 到站点根目录的相对路径（"" 或 "../"） */
window.UI = (function () {
  const svg = (d, w) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w || 1.6}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const I = {
    shield: svg('<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/>'),
    check: svg('<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.6 2.5L16 9.5"/>'),
    pause: svg('<circle cx="12" cy="12" r="9"/><path d="M10 9v6M14 9v6"/>'),
    key: svg('<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l2 2M14 9l2 2"/>'),
    screen: svg('<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>'),
    doc: svg('<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>'),
    tick: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 3)
  };
  const ruleIcons = [I.shield, I.check, I.pause, I.key, I.screen];

  function nav(root, active) {
    const L = [["首页", "index.html", "home"], ["课程体系", "curriculum.html", "cur"], ["十四课", "index.html#lessons", "ls"], ["术语手册", "glossary.html", "terms"]];
    return `<nav class="nav" id="nav"><div class="in"><a class="brand" href="${root}index.html">教师 AI 培训</a>
<div class="links">${L.map(x => `<a class="${x[2] === active ? "on" : ""}${x[2] === "cur" ? " keep" : ""}" href="${root}${x[1]}">${x[0]}</a>`).join("")}<a class="cta" href="${root}lessons/T01.html">从 T01 开始</a></div></div></nav>`;
  }
  function footer() {
    return `<footer><div class="w"><span>Lucky Campus · ${COURSE.title} ${COURSE.version}</span><span>示例均为虚构，不含真实学生信息；材料不写工具品牌、部署位置与登录信息；结业只做本地展示。</span><span>学员课件：<a href="${KIDS_BASE}" target="_blank" rel="noopener">luckycampus-basic-course</a></span></div></footer>`;
  }
  function boot() {
    const n = document.getElementById("nav");
    if (n) { const f = () => n.classList.toggle("scrolled", scrollY > 8); addEventListener("scroll", f, { passive: true }); f(); }
    const els = document.querySelectorAll(".rv");
    if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px" });
    els.forEach(el => io.observe(el));
    /* 打印时全部显示 */
    addEventListener("beforeprint", () => els.forEach(e => e.classList.add("in")));
  }
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  };
  return { I, ruleIcons, nav, footer, boot, reduced, store };
})();
