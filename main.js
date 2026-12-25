// Sample projects. Replace text, numbers and tools with your real work.
// chart = 7 values (0-100) shown in the dashboard preview. res = [value, label] KPIs.
const PROJECTS = [
  { s: "sales-dashboard", t: "Sales Performance Dashboard", tag: "Power BI",
    blurb: "One live view of revenue, targets and regional performance for the sales team.",
    tools: ["Power BI", "DAX", "Excel", "SQL"], role: "Analyst and report owner", time: "6 weeks",
    problem: "Sales numbers lived in five spreadsheets. Leadership waited until the 5th of each month for a report that was already out of date.",
    steps: ["Mapped every source file and agreed on one definition for revenue and target.", "Built a clean data model with SQL views and Power Query.", "Designed the dashboard around the three questions managers ask most.", "Trained the team and set up a scheduled refresh."],
    res: [["70%", "less time on reporting"], ["Daily", "refresh, was monthly"], ["5 to 1", "files merged"]],
    chart: [45, 58, 52, 70, 66, 82, 90] },
  { s: "auto-mis-report", t: "Automated Daily MIS Report", tag: "Apps Script",
    blurb: "A script that builds and emails the daily report before the team logs in.",
    tools: ["Google Sheets", "Apps Script"], role: "Developer", time: "2 weeks",
    problem: "Someone spent about two hours every morning copying data, formatting it and emailing the report.",
    steps: ["Listed the manual steps and the checks done at each one.", "Wrote Apps Script to pull, clean and format the data.", "Added a time trigger and an email with the summary.", "Added error alerts so a failed run is never silent."],
    res: [["2 hrs", "saved every day"], ["0", "manual steps left"], ["100%", "on-time delivery"]],
    chart: [30, 40, 55, 62, 75, 80, 95] },
  { s: "inventory-tracker", t: "Inventory Tracker", tag: "Google Sheets",
    blurb: "Stock levels and reorder alerts in one sheet.",
    tools: ["Google Sheets", "Apps Script"], role: "Builder", time: "1 week",
    problem: "Stock-outs were found only after orders failed.",
    steps: ["Defined reorder levels per item.", "Built the stock sheet with conditional alerts.", "Added a weekly low-stock email."],
    res: [["40%", "fewer stock-outs"], ["Weekly", "alert email"], ["1", "source of truth"]],
    chart: [80, 70, 62, 55, 48, 40, 35] },
  { s: "payroll-reconciliation", t: "Payroll Reconciliation", tag: "Excel",
    blurb: "Matching attendance and payroll data automatically, with exceptions flagged.",
    tools: ["Excel", "Power Query", "SQL"], role: "Analyst", time: "3 weeks",
    problem: "Attendance and payroll were reconciled by hand each month, and mismatches were caught late.",
    steps: ["Standardised both data sources with Power Query.", "Built match rules and an exceptions list.", "Added a summary tab for HR sign-off."],
    res: [["3 days", "to 3 hours"], ["95%", "auto-matched"], ["Fewer", "payroll disputes"]],
    chart: [90, 74, 60, 48, 38, 30, 22] },
  { s: "churn-analysis", t: "Customer Churn Analysis", tag: "SQL",
    blurb: "Finding which customers leave, when, and what they had in common.",
    tools: ["SQL", "Excel", "Power BI"], role: "Analyst", time: "4 weeks",
    problem: "The business knew churn was rising but not where it was coming from.",
    steps: ["Cleaned two years of customer and order history in SQL.", "Grouped customers into cohorts by signup month and plan.", "Found the drop-off points and shared them as a short report."],
    res: [["3", "high-risk segments found"], ["18%", "churn reduced after changes"], ["1", "monthly watch-list"]],
    chart: [60, 64, 70, 75, 68, 60, 52] },
  { s: "vendor-payments", t: "Vendor Payment Tracker", tag: "Excel",
    blurb: "Due dates, aging and approvals for every vendor invoice.",
    tools: ["Excel", "Power Query"], role: "Builder", time: "2 weeks",
    problem: "Late payments were common because due dates were tracked in email threads.",
    steps: ["Collected invoices into one structured table.", "Built an aging view with due-soon highlights.", "Shared a weekly payment plan with finance."],
    res: [["60%", "fewer late payments"], ["Weekly", "payment plan"], ["1", "shared tracker"]],
    chart: [40, 52, 58, 66, 74, 80, 88] }
];

const ROOT = location.pathname.includes("/notes/") ? "../" : "";
const navigation = [
  ["home", "index.html", "Home"], ["about", "about.html", "About"],
  ["projects", "projects.html", "Projects"], ["blog", "blog.html", "Blog"],
  ["contact", "contact.html", "Contact"]
];
const currentPage = document.body.dataset.page;
const arrow = '<span aria-hidden="true">↗</span>';
const navLink = ([page, href, label]) => `<a href="${ROOT}${href}"${page === currentPage ? ' aria-current="page"' : ""}${page === "contact" ? ' class="nav-contact"' : ""}>${label}${page === "contact" ? arrow : ""}</a>`;
const wordmark = `<a href="${ROOT}index.html" class="brand logo" aria-label="Sahil Azad, home"><span aria-hidden="true">sah<span class="dot-i">ı</span>l<b>azad</b></span></a>`;
document.body.insertAdjacentHTML("afterbegin", `
  <div class="progress" aria-hidden="true"></div>
  <a href="#main" class="skip-link">Skip to content</a>
  <header class="site-header">
    <div class="wrap header-inner">
      ${wordmark}
      <button class="menu-button" type="button" aria-controls="site-nav" aria-expanded="false">Menu <svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true"><path d="M2 6h14M2 12h14" stroke="currentColor" stroke-width="1.5"/></svg></button>
      <nav class="site-nav" aria-label="Main navigation" id="site-nav">${navigation.map(navLink).join("")}<button class="theme-toggle" type="button" aria-label="Switch between light and dark mode"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 4a8 8 0 0 0 0 16z" fill="currentColor"/></svg></button></nav>
    </div>
  </header>`);
document.body.insertAdjacentHTML("beforeend", `
  <footer class="site-footer">
    <div class="wrap footer-top"><p class="footer-line">Messy data in. Clear answers out.</p><a class="button" href="${ROOT}contact.html">Start a conversation ${arrow}</a></div>
    <div class="wrap footer-inner"><p>© ${new Date().getFullYear()} Sahil Azad</p><nav aria-label="Footer navigation"><a href="${ROOT}about.html">About</a><a href="${ROOT}blog.html">Blog</a><a href="${ROOT}contact.html">Contact ${arrow}</a><a href="https://www.linkedin.com/in/sahil-azad-64802a252/" target="_blank" rel="noopener noreferrer">LinkedIn ${arrow}</a><a href="https://github.com/sahilazad0007" target="_blank" rel="noopener noreferrer">GitHub ${arrow}</a></nav><a class="to-top" href="#">Back to top <span aria-hidden="true">↑</span></a></div>
  </footer>`);

const menuButton = document.querySelector(".menu-button");
const siteNav = document.getElementById("site-nav");
function setMenu(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  siteNav.classList.toggle("is-open", open);
}
menuButton.addEventListener("click", () => setMenu(menuButton.getAttribute("aria-expanded") !== "true"));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuButton.focus();
  }
});

const projectUrl = (project) => `project.html?p=${project.s}`;
const card = (project, index, heading) => `
  <a class="project-card" href="${projectUrl(project)}">
    <div class="project-visual" aria-hidden="true">
      <span class="eyebrow">STUDY / ${String(index + 1).padStart(2, "0")}</span>
      <div class="mini-chart">${project.chart.map((value) => `<i style="--size:${value}%"></i>`).join("")}</div>
    </div>
    <div class="project-info"><div><p class="eyebrow">${project.tag}</p><${heading} class="project-title">${project.t}</${heading}><p>${project.blurb}</p></div><span class="circle-arrow" aria-hidden="true">↗</span></div>
  </a>`;

const projectGrid = document.querySelector("#projects, #featured-projects");
if (projectGrid) {
  const limit = Number(projectGrid.dataset.limit) || PROJECTS.length;
  const heading = projectGrid.id === "projects" ? "h2" : "h3";
  projectGrid.innerHTML = PROJECTS.slice(0, limit).map((project, index) => card(project, index, heading)).join("");
}

const detail = document.getElementById("detail");
if (detail) {
  const slug = new URLSearchParams(location.search).get("p") ?? PROJECTS[0].s;
  const index = PROJECTS.findIndex((project) => project.s === slug);
  const back = '<a class="text-link" href="projects.html"><span aria-hidden="true">←</span> All projects</a>';
  if (index < 0) {
    document.title = "Project Not Found — Sahil Azad";
    detail.innerHTML = `${back}<header class="reading-head"><h1>Project not found.</h1><p class="lead">Browse the projects page to find an available case study.</p></header>`;
  } else {
    const project = PROJECTS[index];
    const next = PROJECTS[(index + 1) % PROJECTS.length];
    document.title = `${project.t} — Sahil Azad`;
    detail.innerHTML = `
      ${back}
      <header class="reading-head"><p class="eyebrow">EXAMPLE CASE STUDY / ${project.tag}</p><h1>${project.t}</h1><p class="lead">${project.blurb}</p></header>
      <div class="chips">${project.tools.map((tool) => `<span>${tool}</span>`).join("")}<span>Role: ${project.role}</span><span>Timeline: ${project.time}</span></div>
      <div class="dashboard">
        <p class="eyebrow">DASHBOARD PREVIEW / SAMPLE DATA</p>
        <div class="kpis">${project.res.map(([value, label]) => `<div><strong>${value}</strong><span>${label}</span></div>`).join("")}</div>
        <div class="mini-chart" aria-hidden="true">${project.chart.map((value) => `<i style="--size:${value}%"></i>`).join("")}</div>
      </div>
      <h2>The problem</h2><p>${project.problem}</p>
      <h2>The approach</h2><ol>${project.steps.map((step) => `<li>${step}</li>`).join("")}</ol>
      <h2>Example results</h2><ul>${project.res.map(([value, label]) => `<li><strong>${value}</strong> ${label}</li>`).join("")}</ul>
      <a class="article-next" href="${projectUrl(next)}">Next project <strong>${next.t} ${arrow}</strong></a>`;
  }
}

// Progressive scroll reveals. Native IntersectionObserver keeps the site lightweight.
(function addScrollMotion() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealTargets = [
    '.section-head', '.expertise-card', '.project-card', '.background-group',
    '.timeline-entry', '.skill', '.feature-post', '.post-row', '.page-intro',
    '.reading-head', '.chips', '.dashboard', '.reading > h2', '.reading > p',
    '.reading > ol', '.reading > ul', '.contact-layout > *', '.contact-form',
    '.closing > *', '.article-next'
  ].join(',');

  if (reduceMotion) return;
  document.body.classList.add('js-motion');

  const targets = [...document.querySelectorAll(revealTargets)];
  targets.forEach((element, index) => {
    if (element.closest('.hero')) return;
    const direction = element.matches('.contact-form, .feature-art') ? 'reveal-right' : 'reveal-up';
    element.classList.add(direction);
    const siblingIndex = [...element.parentElement.children].indexOf(element);
    element.style.setProperty('--reveal-delay', `${Math.min(siblingIndex * 75, 300)}ms`);
  });

  if (!('IntersectionObserver' in window)) {
    targets.forEach(element => element.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      activeObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -45px 0px' });

  targets.forEach(element => {
    if (!element.closest('.hero')) observer.observe(element);
  });
})();

const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Home: group the long service sections into tabs.
(function tabs() {
  const items = [["analytics-title", "Analytics"], ["automation-title", "AI and automation"], ["bi-title", "Business intelligence"], ["reports-title", "Business process automation"], ["web-title", "Web"], ["tools-title", "Tech stack"]]
    .map(([id, name]) => ({ name, panel: document.getElementById(id)?.closest("section") })).filter((i) => i.panel);
  if (!items.length) return;
  const bar = document.createElement("div");
  bar.className = "tabs"; bar.setAttribute("role", "tablist"); bar.setAttribute("aria-label", "Services in detail");
  items[0].panel.before(bar);
  const select = (n) => items.forEach((item, i) => {
    item.panel.hidden = i !== n;
    item.tab.setAttribute("aria-selected", i === n);
    item.tab.tabIndex = i === n ? 0 : -1;
  });
  items.forEach((item, i) => {
    item.tab = Object.assign(document.createElement("button"), { type: "button", textContent: item.name, id: `tab-${i}` });
    item.tab.setAttribute("role", "tab");
    item.panel.id ||= `panel-${i}`;
    item.tab.setAttribute("aria-controls", item.panel.id);
    item.panel.setAttribute("role", "tabpanel");
    item.tab.onclick = () => select(i);
    item.tab.onkeydown = (e) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      const n = (i + step + items.length) % items.length;
      select(n); items[n].tab.focus();
    };
    bar.append(item.tab);
  });
  select(0);
})();

// Tabs: show one section at a time (home services, about skills)
function makeTabs(panels, mount, label) {
  if (!panels.length) return;
  const bar = document.createElement("div");
  bar.className = "tabbar";
  bar.setAttribute("role", "tablist");
  bar.setAttribute("aria-label", label);
  mount(bar);
  const buttons = panels.map((panel) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = panel.querySelector("h2, h3").textContent;
    b.setAttribute("role", "tab");
    panel.setAttribute("role", "tabpanel");
    bar.append(b);
    return b;
  });
  const select = (n) => panels.forEach((panel, i) => {
    panel.hidden = i !== n;
    panel.classList.toggle("tab-in", i === n);
    buttons[i].setAttribute("aria-selected", i === n);
  });
  buttons.forEach((b, i) => (b.onclick = () => select(i)));
  const fromHash = () => panels.findIndex((p) => p.id && "#" + p.id === location.hash);
  select(Math.max(fromHash(), 0));
  addEventListener("hashchange", () => { if (fromHash() >= 0) select(fromHash()); });
}

const areas = [...document.querySelectorAll(".area")];
makeTabs(areas, (bar) => { document.querySelector(".jump")?.remove(); areas[0].before(bar); }, "Services");

document.querySelectorAll(".skills-grid").forEach((grid) => {
  grid.classList.add("tabbed");
  makeTabs([...grid.querySelectorAll(".skill")], (bar) => grid.prepend(bar), "Skills");
});
// Ticker: show logos instead of names
const LOGOS = {
  "Power BI": "logos/microsoft-power-bi",
  "SQL": "vscode-icons/file-type-sql",
  "Excel": "vscode-icons/file-type-excel",
  "Python": "logos/python",
  "Apps Script": "simple-icons/googleappsscript",
  "VBA": "vscode-icons/file-type-vba",
  "n8n": "logos/n8n-icon",
  "LangChain": "logos/langchain-icon",
  "Looker Studio": "logos/looker-icon",
  "PostgreSQL": "logos/postgresql"
};

document.querySelectorAll(".ticker span:not(.dup)").forEach((item) => {
  const name = item.textContent.trim();
  if (!LOGOS[name]) return;
  const img = new Image();
  img.alt = img.title = name;
  img.onerror = () => item.replaceChildren(name); // show the name if a logo fails
  img.src = `https://api.iconify.design/${LOGOS[name]}.svg` + (name === "Apps Script" ? "?color=%234285F4" : "");
  item.replaceChildren(img);
});

// ===== Upgrade: theme, progress, motion, 3D =====
const webgl = () => { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl") || c.getContext("experimental-webgl")); } catch { return false; } };
let threeLoad;
const loadThree = () => (threeLoad ??= new Promise((ok, no) => {
  if (window.THREE) return ok(window.THREE);
  const s = document.createElement("script");
  s.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
  s.onload = () => ok(window.THREE); s.onerror = no; document.head.append(s);
}));

document.querySelector(".theme-toggle")?.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch {}
});

(function progress() {
  const bar = document.querySelector(".progress"); let queued = false;
  const update = () => { queued = false; const max = document.documentElement.scrollHeight - innerHeight; bar.style.setProperty("--p", max > 0 ? scrollY / max : 0); };
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  update();
})();

(function words() {
  const h = document.querySelector(".home-hero h1"); if (!h || still) return;
  let i = 0;
  const walk = (node) => [...node.childNodes].forEach((c) => {
    if (c.nodeType === 3) {
      const frag = document.createDocumentFragment();
      c.textContent.split(/(\s+)/).forEach((t) => {
        if (!t.trim()) return frag.append(t);
        const s = document.createElement("span"); s.className = "w"; s.style.setProperty("--i", i++); s.textContent = t; frag.append(s);
      });
      c.replaceWith(frag);
    } else if (c.nodeType === 1 && c.tagName !== "BR") walk(c);
  });
  walk(h);
})();

if (!still && matchMedia("(pointer:fine)").matches) {
  document.querySelectorAll(".button").forEach((b) => {
    b.addEventListener("pointermove", (e) => { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * .18}px ${(e.clientY - r.top - r.height / 2) * .28}px`; });
    b.addEventListener("pointerleave", () => (b.style.translate = ""));
  });
}

document.querySelectorAll(".focus a").forEach((a) => a.addEventListener("click", (e) => {
  e.preventDefault();
  history.replaceState(null, "", a.hash);
  dispatchEvent(new HashChangeEvent("hashchange"));
  document.querySelector(".bento")?.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "center" });
}));

// Hero 3D: cubes scatter, then stack into a bar chart. Falls back to flat tiles without WebGL.
(function board() {
  const box = document.getElementById("tiles"); if (!box) return;
  const COLS = [3, 4, 4, 6, 7, 9];
  const buttons = document.querySelectorAll(".switch button");
  let touched = false, setView = () => {};
  const press = (v) => buttons.forEach((b) => b.setAttribute("aria-pressed", b.dataset.v === v));
  buttons.forEach((b) => (b.onclick = () => { touched = true; press(b.dataset.v); setView(b.dataset.v); }));

  function flat() {
    const tiles = COLS.flatMap((n, col) => Array.from({ length: n }, (_, row) => ({ tile: box.appendChild(document.createElement("i")), col, row })));
    return (v) => tiles.forEach(({ tile, col, row }, i) => {
      const c = v === "clear";
      tile.style.left = `${c ? 4 + col * 16 : Math.random() * 86}%`;
      tile.style.bottom = `${c ? row * 10.5 : Math.random() * 90}%`;
      tile.style.rotate = c ? "0deg" : `${Math.random() * 90 - 45}deg`;
      tile.style.transitionDelay = `${i * 12}ms`;
      tile.classList.toggle("top", c && col === 5);
    });
  }

  function solid(T) {
    const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    box.append(renderer.domElement);
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(38, 1, .1, 60);
    scene.add(new T.AmbientLight(0xffffff, .6));
    const sun = new T.DirectionalLight(0xffffff, .9); sun.position.set(4, 8, 6); scene.add(sun);
    const glow = new T.PointLight(0xff7ac6, .9, 30); glow.position.set(5, 4, 4); scene.add(glow);
    const group = new T.Group(); scene.add(group);
    const grid = new T.GridHelper(14, 14, 0xffd84d, 0x3a2f8f); grid.material.transparent = true; grid.material.opacity = .35; grid.position.y = -.3; group.add(grid);
    const geo = new T.BoxGeometry(.9, .5, .9), cubes = [];
    COLS.forEach((n, col) => { for (let row = 0; row < n; row++) {
      const m = new T.Mesh(geo, new T.MeshStandardMaterial({ color: col === 5 ? 0xff7ac6 : 0xffd84d, roughness: .45, metalness: .1 }));
      const mess = new T.Vector3((Math.random() - .5) * 10, Math.random() * 6, (Math.random() - .5) * 5);
      m.position.copy(mess); group.add(m);
      cubes.push({ m, mess, seed: Math.random() * 6.28, spin: new T.Vector3(Math.random() * 3, Math.random() * 3, Math.random() * 3), clear: new T.Vector3((col - 2.5) * 1.15, row * .56 + .2, 0) });
    } });
    let view = "messy", t0 = performance.now(), mx = 0, my = 0, sy = 0;
    addEventListener("pointermove", (e) => { const r = box.getBoundingClientRect(); mx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - .5) * 2)); my = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - .5) * 2)); });
    addEventListener("scroll", () => (sy = scrollY), { passive: true });
    const fit = () => { const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); cam.aspect = w / h; cam.position.set(0, 3.6, Math.max(11.6, 13.1 / cam.aspect)); cam.lookAt(0, 2.7, 0); cam.updateProjectionMatrix(); };
    const wrap = (r) => { r %= 2 * Math.PI; return r > Math.PI ? r - 2 * Math.PI : r < -Math.PI ? r + 2 * Math.PI : r; };
    function frame(now, snap) {
      const k = now / 1000, clear = view === "clear";
      cubes.forEach((c, i) => {
        if (!snap && now - t0 < i * 14) return;
        const tgt = clear ? c.clear : c.mess, bob = clear || snap ? 0 : Math.sin(k * .9 + c.seed) * .25, f = snap ? 1 : .09, p = c.m.position, e = c.m.rotation;
        p.x += (tgt.x - p.x) * f; p.y += (tgt.y + bob - p.y) * f; p.z += (tgt.z - p.z) * f;
        if (clear) { e.x = wrap(e.x) * (snap ? 0 : .88); e.y = wrap(e.y) * (snap ? 0 : .88); e.z = wrap(e.z) * (snap ? 0 : .88); }
        else { e.x += c.spin.x * .004; e.y += c.spin.y * .004; e.z += c.spin.z * .004; }
      });
      const f = snap ? 1 : .05;
      group.rotation.y += ((mx * .5 + (clear ? -.35 : 0) + sy * .0008) - group.rotation.y) * f;
      group.rotation.x += ((-.12 + my * .12) - group.rotation.x) * f;
      renderer.render(scene, cam);
    }
    setView = (v) => { view = v; t0 = performance.now(); if (still) frame(0, true); };
    new ResizeObserver(() => { fit(); if (still) frame(0, true); }).observe(box);
    fit();
    if (still) return setView;
    let raf; const loop = (now) => { frame(now); raf = requestAnimationFrame(loop); };
    new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) raf = requestAnimationFrame(loop); }).observe(box);
    return setView;
  }

  const start = (v) => { press(v); setView(v); };
  const finish = () => { if (still) return start("clear"); start("messy"); setTimeout(() => { if (!touched) start("clear"); }, 1400); };
  if (webgl()) loadThree().then((T) => { setView = solid(T); finish(); }).catch(() => { setView = flat(); finish(); });
  else { setView = flat(); finish(); }
})();

// About 3D: a slowly turning data network.
(function orbit() {
  const box = document.getElementById("orbit"); if (!box || !webgl()) return;
  loadThree().then((T) => {
    const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); box.append(renderer.domElement);
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(40, 1, .1, 50), group = new T.Group(); scene.add(group);
    const N = 56, R = 2.3, pts = [];
    for (let i = 0; i < N; i++) { const y = 1 - 2 * (i + .5) / N, r = Math.sqrt(1 - y * y), th = i * 2.399963; pts.push(new T.Vector3(Math.cos(th) * r * R, y * R, Math.sin(th) * r * R)); }
    pts.forEach((p, i) => { const s = new T.Mesh(new T.SphereGeometry(i % 7 === 0 ? .11 : .06, 12, 12), new T.MeshBasicMaterial({ color: i % 7 === 0 ? 0xff7ac6 : 0xffd84d })); s.position.copy(p); group.add(s); });
    const verts = []; pts.forEach((a, i) => pts.slice(i + 1).forEach((b) => { if (a.distanceTo(b) < 1.2) verts.push(a.x, a.y, a.z, b.x, b.y, b.z); }));
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(verts, 3));
    group.add(new T.LineSegments(g, new T.LineBasicMaterial({ color: 0xffd84d, transparent: true, opacity: .45 })));
    let mx = 0, my = 0;
    box.addEventListener("pointermove", (e) => { const r = box.getBoundingClientRect(); mx = ((e.clientX - r.left) / r.width - .5) * 2; my = ((e.clientY - r.top) / r.height - .5) * 2; });
    const fit = () => { const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); cam.aspect = w / h; cam.position.z = Math.max(8, 8.4 / cam.aspect); cam.updateProjectionMatrix(); renderer.render(scene, cam); };
    new ResizeObserver(fit).observe(box); fit();
    if (still) return;
    let raf; const loop = () => { group.rotation.y += .003; group.rotation.x += (my * .4 - group.rotation.x) * .05; group.position.x += (mx * .3 - group.position.x) * .05; renderer.render(scene, cam); raf = requestAnimationFrame(loop); };
    new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) raf = requestAnimationFrame(loop); }).observe(box);
  }).catch(() => box.remove());
})();
// ===== Contact form -> Google Sheet =====
(function contactForm() {
  const form = document.querySelector(".contact-form"); if (!form) return;
  const URL = "https://script.google.com/macros/s/AKfycbwkfPe_SqVc-InQUZZnDStVBvL0jPwz-q4onI32fi331GIHav5nvQRfGa80dwkjNv0/exec";
  const btn = form.querySelector("button[type=submit]"), status = form.querySelector(".form-status");
  const label = btn.innerHTML;
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    btn.disabled = true; btn.textContent = "Sending…"; status.textContent = "";
    try {
      await fetch(URL, { method: "POST", mode: "no-cors", body: new URLSearchParams(new FormData(form)) });
      location.href = "thanks.html";
    } catch {
      btn.disabled = false; btn.innerHTML = label;
      status.textContent = "Something went wrong. Please try again or message me on WhatsApp.";
    }
  });
})();
// ===== Loading screen =====
(function loader() {
  const el = document.getElementById("loader"); if (!el) return;
  let seen = null; try { seen = sessionStorage.getItem("loaded"); } catch {}
  if (seen || still) { el.remove(); return; } // only once per visit, skipped for reduced motion

  const line = el.querySelector(".loader-line i"), count = el.querySelector(".loader-count");
  const MIN = 1400, t0 = performance.now();
  let ready = document.readyState === "complete", shown = 0;
  addEventListener("load", () => (ready = true), { once: true });

  (function tick(now) {
    const t = Math.min((now - t0) / MIN, 1);
    const target = ready ? 1 : Math.min(t, 0.9);        // waits at 90% until the page has truly loaded
    shown += (target - shown) * 0.12;
    if (target - shown < 0.002) shown = target;
    line.style.setProperty("--p", shown);
    count.textContent = Math.round(shown * 100) + "%";
    if (shown >= 1 && t >= 1) {
      el.classList.add("done");
      try { sessionStorage.setItem("loaded", "1"); } catch {}
      setTimeout(() => el.remove(), 1100);
      return;
    }
    requestAnimationFrame(tick);
  })(t0);
})();
