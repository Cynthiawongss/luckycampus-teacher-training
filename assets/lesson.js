/* 把 data/Txx.js 里的 window.LESSON 渲染成每课页面。课程级信息来自 assets/course.js。 */
(function () {
  const C = COURSE, L = LESSON, S = STAGE_LABEL, I = UI.I;
  const idx = C.lessons.findIndex(x => x.id === L.id);
  const meta = C.lessons[idx];
  const st = meta.stage;
  document.body.classList.add("st" + st);
  document.title = `${L.id} · ${L.name} — ${C.title}`;
  const esc = s => String(s);

  /* 小流程图：节点胶囊 + 箭头；loop:[i,j] 时从 j 画回 i */
  function flowSVG(nodes, color, loop) {
    const tw = t => [...t].reduce((a, ch) => a + (/[\u0000-ÿ]/.test(ch) ? 7.2 : 13), 0);
    const gap = 22, h = 30, y = 12;
    let x = 4; const pos = [];
    nodes.forEach(t => { const w = Math.round(tw(t) + 22); pos.push({ x, w, t }); x += w + gap; });
    const W = x - gap + 4, H = loop ? 96 : 54;
    let s = `<svg viewBox="0 0 ${W} ${H}" width="${Math.round(W * 1.12)}" height="${Math.round(H * 1.12)}" role="img" aria-label="${nodes.join(" → ")}"><defs><marker id="m${color.replace(/\W/g, "")}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="${color}"/></marker></defs>`;
    const mk = `url(#m${color.replace(/\W/g, "")})`;
    pos.forEach((p, i) => {
      const inLoop = loop && i >= loop[0] && i <= loop[1];
      const accent = inLoop || (!loop && i > 0 && i < pos.length - 1);
      s += `<rect x="${p.x}" y="${y}" width="${p.w}" height="${h}" rx="9" fill="${accent ? "#fff" : "#e8e8ed"}" ${accent ? `stroke="${color}" stroke-width="1.3"` : ""}/>`;
      s += `<text x="${p.x + p.w / 2}" y="${y + 20}" font-size="13" text-anchor="middle" fill="${accent ? color : "#1d1d1f"}" font-family="-apple-system,PingFang SC,sans-serif">${p.t}</text>`;
      if (i < pos.length - 1) s += `<path d="M${p.x + p.w + 3} ${y + h / 2}h${gap - 7}" stroke="${accent || (loop && i + 1 >= loop[0] && i + 1 <= loop[1]) ? color : "#86868b"}" stroke-width="1.5" marker-end="${mk}"/>`;
    });
    if (loop) {
      const a = pos[loop[0]], b = pos[loop[1]], ax = a.x + a.w / 2, bx = b.x + b.w / 2, yb = y + h;
      s += `<path d="M${bx} ${yb + 3}v18H${ax}V${yb + 6}" fill="none" stroke="${color}" stroke-width="1.5" stroke-dasharray="3 3" marker-end="${mk}"/>`;
      s += `<text x="${(ax + bx) / 2}" y="${yb + 40}" font-size="11.5" text-anchor="middle" fill="${color}" font-family="-apple-system,PingFang SC,sans-serif">${loop[2] || "没做完就再来一轮"}</text>`;
    }
    return s + "</svg>";
  }

  const tabs = [["goal", "目标"], ["prep", "准备"], ["time", "时长"], ["explain", "讲解"], ["demo", "示范"], ["practice", "练习"], ["stuck", "卡点"], ["accept", "验收"], ["rules", "规范"]];
  let h = UI.nav("../", "ls");
  h += `<div class="subnav"><div class="in"><div class="t"><span>${L.id}</span>${L.name}</div><div class="tabs" id="tabs">${tabs.map(t => `<a href="#${t[0]}" data-s="${t[0]}">${t[1]}</a>`).join("")}</div></div></div>`;

  /* 封面 */
  const kidsLinks = meta.kids.map((p, i) => `<a class="ext" href="${KIDS_BASE}${p}" target="_blank" rel="noopener">学员课件${meta.kids.length > 1 ? " " + (meta.kid.split("–")[0] * 1 + i).toString().padStart(2, "0") : ""}</a>`).join("");
  h += `<section class="lhero" id="goal"><div class="w">
<div class="chips"><span class="st">${S(st)} · ${C.stages[st - 1].name}</span><span>第 ${L.id} 课</span><span>80 分钟</span>${meta.merged ? "<span>合并课</span>" : ""}</div>
<h1 class="h1">${L.name}</h1>
<div class="outcome"><small>学完能做到什么</small><p>${L.outcome}</p></div>
<div class="from"><span class="small">对照${L.kidTitle}</span>${kidsLinks}</div>
${termsRow()}</div></section>`;
  /* 本课涉及的术语（来自附录 · 术语手册） */
  function termsRow() {
    if (!window.GLOSSARY) return "";
    const ts = GLOSSARY.terms.filter(t => t.ls.includes(L.id));
    return ts.length ? `<div class="lterms"><span>本课术语</span>${ts.map(t => `<a href="../glossary.html#${t.id}">${t.t}</a>`).join("")}</div>` : "";
  }

  h += `<section class="band tight"><div class="w"><p class="statement sm rv">${L.why}</p></div></section>`;

  /* 课前准备 */
  h += `<section class="band alt" id="prep"><div class="wide"><div class="head rv"><h2 class="h2">课前准备</h2></div>
<div class="prep ${L.prep.length === 3 ? "n3" : ""}">${L.prep.map((p, i) => `<div class="tile rv"><div class="n">0${i + 1}</div><b>${p.h}</b><p>${p.p}</p></div>`).join("")}</div></div></section>`;

  /* 时长 */
  const tc = ["var(--c)", "#0071e3", "#5e5ce6", "#c7c7cc", "#aeaeb2"];
  const total = L.time.reduce((a, t) => a + t.min, 0);
  h += `<section class="band" id="time"><div class="wide"><div class="head rv"><h2 class="h2">${total} 分钟，这样分配。</h2></div>
<div class="timeline rv"><div class="tbar">${L.time.map((t, i) => `<div style="--m:${t.min};--tc:${tc[i % tc.length]}"><div class="seg"></div><div class="mn">${t.min}<small>分钟</small></div><div class="lb">${t.k}</div><div class="d">${t.d}</div></div>`).join("")}</div></div></div></section>`;

  /* 讲解 */
  let pts = L.points.slice();
  h += `<section class="band alt" id="explain"><div class="wide"><div class="head rv"><h2 class="h2">讲解要点</h2></div>`;
  if (L.compare) {
    const A = L.compare.a, B = L.compare.b, pa = pts.shift(), pb = pts.shift();
    const ca = getComputedStyle(document.body).getPropertyValue("--cd").trim() || "#00807f";
    h += `<div class="compare">
<div class="tile rv"><div class="kick">${A.kick}</div><h3 class="h3">${A.h}</h3>${A.flow ? `<div class="diagram">${flowSVG(A.flow, ca, A.loop)}</div>` : ""}<p>${pa ? pa.p : ""}</p></div>
<div class="tile rv" style="--kc:#0071e3"><div class="kick">${B.kick}</div><h3 class="h3">${B.h}</h3>${B.flow ? `<div class="diagram">${flowSVG(B.flow, "#0071e3", B.loop)}</div>` : ""}<p>${pb ? pb.p : ""}</p></div></div>`;
  }
  if (pts.length) {
    const off = L.compare ? 2 : 0;
    h += `<div class="points ${L.compare ? "after" : ""}">${pts.map((p, i) => `<div class="tile rv ${pts.length % 2 && i === pts.length - 1 ? "full" : ""}"><div class="n">要点 ${i + 1 + off}</div><h3 class="h3">${p.h}</h3><p>${p.p}</p></div>`).join("")}</div>`;
  }
  h += `</div></section>`;

  /* 示范 */
  const cap = w => w === "me" ? "r" : w === "note" ? "c" : "";
  h += `<section class="band dark" id="demo" style="padding-bottom:80px"><div class="w"><div class="head rv"><div class="eyebrow" style="color:#86868b">现场示范</div><h2 class="h2" style="color:#f5f5f7;margin-top:8px">${L.demo.title}</h2></div></div>
<div class="rail" id="rail">${L.demo.steps.map((s, i) => `<div class="card"><div class="n">第 ${i + 1} 步</div><h4>${s.k}</h4><p>${s.p}</p>${s.chat ? `<div class="bubble">${s.chat.map(c => `<div class="${c.who}">${c.text}</div>${c.cap ? `<small class="${cap(c.who)}">${c.cap}</small>` : ""}`).join("")}</div>` : ""}</div>`).join("")}</div>
<div class="railnav"><button aria-label="上一步" data-d="-1">‹</button><button aria-label="下一步" data-d="1">›</button></div></section>`;

  /* 练习 */
  const R = 20, CIRC = 2 * Math.PI * R, mins = (L.time.find(t => /练习|动手|书写|制作/.test(t.k)) || {}).min;
  h += `<section class="band" id="practice"><div class="wide"><div class="head rv"><h2 class="h2">老师动手练习</h2>${mins ? `<p class="lede">${mins} 分钟 · 材料须去掉学生身份信息</p>` : ""}</div>
<div class="practice"><div class="tile rv"><p class="task">${L.practice.task}</p></div>
<div class="tile rv"><div class="ring"><svg viewBox="0 0 50 50"><circle class="bg" cx="25" cy="25" r="${R}"/><circle class="fg" id="ringfg" cx="25" cy="25" r="${R}" stroke-dasharray="${CIRC}" stroke-dashoffset="${CIRC}"/></svg><div><b id="ringt">0 / ${L.practice.steps.length}</b><span>点一下标记完成</span></div></div>
<ul class="chk" id="chk">${L.practice.steps.map(s => `<li><span class="bx">${I.tick}</span><span>${s}</span></li>`).join("")}</ul></div></div></div></section>`;

  /* 卡点 */
  h += `<section class="band alt" id="stuck"><div class="wide"><div class="head rv"><h2 class="h2">常见卡点与应对</h2><p class="lede">这是教学预判，不是统计。</p></div>
<div class="stuck ${L.stuck.length === 2 || L.stuck.length === 4 ? "n2" : ""}">${L.stuck.map(s => `<div class="tile rv"><div class="k">卡点</div><h4>${s.sign}</h4>${s.why ? `<p class="why">${s.why}</p>` : ""}<div class="fix"><div><b>应对</b>${s.fix}</div></div></div>`).join("")}</div></div></section>`;

  /* 验收 */
  h += `<section class="band" id="accept"><div class="wide"><div class="head rv"><h2 class="h2">作品与验收</h2><p class="lede">三档描述，不设分数。</p></div>
<div class="grades">${[["达标", L.accept.pass, "var(--ok)"], ["需辅导", L.accept.help, "var(--warn)"], ["未完成", L.accept.fail, "var(--no)"]].map(g => `<div class="tile rv"><span class="dot" style="--g:${g[2]}"><i></i>${g[0]}</span><p>${g[1]}</p></div>`).join("")}</div></div></section>`;

  /* 规范 */
  const ri = [I.shield, I.key, I.check, I.pause, I.doc];
  h += `<section class="band alt" id="rules"><div class="w"><div class="head rv"><h2 class="h2">AI 使用规范</h2></div>
<ul class="airules">${L.aiRules.map((r, i) => `<li class="rv">${ri[i % ri.length]}<span>${r}</span></li>`).join("")}</ul>
${L.note ? `<p class="lnote">${L.note}</p>` : ""}</div></section>`;

  /* 上一课 / 下一课 */
  const prev = C.lessons[idx - 1], next = C.lessons[idx + 1];
  h += `<section class="band tight"><div class="w"><div class="pager">
${prev ? `<a class="tile tap" href="${prev.id}.html"><small>‹ 上一课 · ${prev.id}</small><b>${prev.name}</b></a>` : `<a class="tile tap" href="../curriculum.html"><small>‹ 课程体系</small><b>定位、规范与 14 课总览</b></a>`}
${next ? `<a class="tile tap nx" href="${next.id}.html"><small>下一课 · ${next.id} ›</small><b>${next.name}</b></a>` : `<a class="tile tap nx" href="../index.html"><small>回到首页 ›</small><b>${C.title}</b></a>`}
</div></div></section>`;
  h += UI.footer();
  document.getElementById("app").innerHTML = h;

  /* 交互 */
  const rail = document.getElementById("rail");
  document.querySelectorAll(".railnav button").forEach(b => b.addEventListener("click", () => {
    const w = rail.querySelector(".card").getBoundingClientRect().width + 20;
    rail.scrollBy({ left: w * +b.dataset.d, behavior: UI.reduced() ? "auto" : "smooth" });
  }));
  const key = "tt-practice-" + L.id, saved = UI.store.get(key) || [];
  const items = [...document.querySelectorAll("#chk li")], fg = document.getElementById("ringfg"), rt = document.getElementById("ringt");
  const upd = () => { const on = items.map(x => x.classList.contains("on")); const n = on.filter(Boolean).length; fg.style.strokeDashoffset = CIRC * (1 - n / items.length); rt.textContent = `${n} / ${items.length}`; UI.store.set(key, on); };
  items.forEach((li, i) => { if (saved[i]) li.classList.add("on"); li.addEventListener("click", () => { li.classList.toggle("on"); upd(); }); });
  upd();
  /* 二级导航高亮当前段落 */
  /* 只横向滚动标签条本身；不能用 scrollIntoView，它会连带把整页往回拉 */
  const tabEls = [...document.querySelectorAll("#tabs a")], tabBar = document.getElementById("tabs");
  const sio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    tabEls.forEach(a => a.classList.toggle("on", a.dataset.s === e.target.id));
    const on = tabEls.find(a => a.dataset.s === e.target.id);
    if (on && tabBar.scrollWidth > tabBar.clientWidth) {
      const l = on.offsetLeft - tabBar.offsetLeft, r = l + on.offsetWidth;
      if (l < tabBar.scrollLeft || r > tabBar.scrollLeft + tabBar.clientWidth) tabBar.scrollLeft = l - 12;
    }
  }), { rootMargin: "-45% 0px -50% 0px" });
  tabs.forEach(t => { const el = document.getElementById(t[0]); if (el) sio.observe(el); });
  UI.boot();
})();
