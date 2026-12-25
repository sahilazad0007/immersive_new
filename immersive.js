// One particle field: scattered noise that organises into data shapes.
(() => {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const page = document.body.dataset.page, hero = document.querySelector(".hero-new");
  const buttons = document.querySelectorAll(".switch button");
  let clear = !hero, touched = false, redraw = () => {};
  const press = () => buttons.forEach((b) => b.setAttribute("aria-pressed", (b.dataset.v === "clear") === clear));
  buttons.forEach((b) => (b.onclick = () => { touched = true; clear = b.dataset.v === "clear"; press(); redraw(); }));
  press();
  setTimeout(() => { if (!touched) { clear = true; press(); redraw(); } }, 2600);

  const start = () => {
    const T = window.THREE, small = innerWidth < 800, N = small ? 3500 : 9000, R = Math.random;
    let r; try { r = new T.WebGLRenderer({ alpha: true }); } catch { return; }
    r.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
    r.domElement.className = "bg3d"; r.domElement.setAttribute("aria-hidden", "true"); document.body.prepend(r.domElement);
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(50, 1, .1, 100); cam.position.z = 17;

    const bars = [2.5, 4, 3.4, 5.5, 6.8, 9];
    const shapes = {
      cloud: () => [(R() - .5) * 26, (R() - .5) * 17, (R() - .5) * 14],
      bars: (i) => { const c = i % 6; return [(c - 2.5) * 1.6 + (R() - .5), -4.5 + R() * bars[c], (R() - .5)]; },
      wave: (i) => { const x = (i % 120) / 120 * 18 - 9, z = R() * 10 - 5; return [x, Math.sin(x * .7) * 1.4 + Math.cos(z) + x * .25, z]; },
      sphere: (i) => { const y = 1 - 2 * (i + .5) / N, q = Math.sqrt(1 - y * y), a = i * 2.39996; return [Math.cos(a) * q * 5, y * 5, Math.sin(a) * q * 5]; },
      ring: () => { const a = R() * 6.283, b = R() * 6.283, q = 5.2 + Math.cos(b) * 1.1; return [Math.cos(a) * q, Math.sin(a) * q, Math.sin(b) * 1.1]; }
    };
    const order = { home: ["bars", "sphere", "wave", "ring", "bars"], about: ["sphere", "ring"], projects: ["bars", "wave"], blog: ["wave", "sphere"], contact: ["ring", "sphere"] }[page] || ["sphere"];
    const make = (name) => { const a = new Float32Array(N * 3); for (let i = 0; i < N; i++) a.set(shapes[name](i), i * 3); return a; };
    const data = order.map(make), cloud = make("cloud"), target = new Float32Array(cloud), pos = new Float32Array(cloud);
    const geo = new T.BufferGeometry(); geo.setAttribute("position", new T.BufferAttribute(pos, 3));
    const mat = new T.PointsMaterial({ size: small ? .09 : .075, color: 0xff7ac6, transparent: true, opacity: .85, depthWrite: false, blending: T.AdditiveBlending });
    const pts = new T.Points(geo, mat); scene.add(pts);
    const aqua = new T.Color(0xffd84d), coral = new T.Color(0xff7ac6);

    let mx = 0, my = 0;
    addEventListener("pointermove", (e) => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
    const frame = (now, snap) => {
      const max = document.documentElement.scrollHeight - innerHeight, p = max > 0 ? Math.min(1, scrollY / max) : 0;
      const s = data[Math.min(order.length - 1, Math.round(p * (order.length - 1)))], goal = clear ? s : cloud;
      const k = snap ? 1 : .045;
      for (let i = 0; i < N * 3; i++) { target[i] = goal[i]; pos[i] += (target[i] - pos[i]) * (snap ? 1 : k * (.5 + (i % 7) / 6)); }
      geo.attributes.position.needsUpdate = true;
      mat.color.lerp(clear ? aqua : coral, k);
      const atTop = scrollY < innerHeight * .6;
      pts.position.y += ((atTop && hero ? 3 : 0) - pts.position.y) * k;
      mat.opacity += ((atTop ? .9 : .4) - mat.opacity) * k;
      pts.rotation.y += ((snap ? 0 : Math.sin(now / 4000) * .35) + mx * .7 - pts.rotation.y) * k;
      pts.rotation.x += (my * .35 - pts.rotation.x) * k;
      r.render(scene, cam);
    };
    const fit = () => { r.setSize(innerWidth, innerHeight); cam.aspect = innerWidth / innerHeight; cam.position.z = Math.max(17, 14 / cam.aspect); cam.updateProjectionMatrix(); redraw(); };
    if (still) { redraw = () => frame(0, true); addEventListener("scroll", redraw, { passive: true }); }
    addEventListener("resize", fit); fit();
    if (!still) { const loop = (n) => { frame(n); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
  };
  if (window.THREE) return start();
  const s = document.createElement("script");
  s.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"; s.onload = start; document.head.append(s);
})();
