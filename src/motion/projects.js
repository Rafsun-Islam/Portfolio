const { abs, max, min, sin, cos, PI, round, sqrt } = Math;
const tau = Math.PI * 2;
export default function projects({
  root,
  one,
  all,
  reduce,
  reveal,
  frame,
  listen,
  intersections,
  resizes,
  clamp,
}) {
  const area = one(".projects"),
    cards = all(".projects .case"),
    picks = all(".select-work"),
    count = one(".counter"),
    stops = all(".stopcity");
  let current = 0,
    halted = reduce;
  function vaultTransitions() {
    const motions = demos[3].getAnimations?.({ subtree: true }) ?? [];
    return motions.filter((a) => "transitionProperty" in a);
  }
  function updateMotion() {
    area.classList.toggle("stopped", halted);
    for (const motion of vaultTransitions()) {
      if (halted) motion.pause();
      else motion.play();
    }
    requestPaint();
    stops.forEach((b) =>
      b.setAttribute("aria-label", halted ? "Play project animation" : "Pause project animation"),
    );
  }
  function showProject(k, scroll) {
    current = (k + picks.length) % picks.length;
    oldTime = 0;
    requestPaint();
    picks.forEach((b, i) => {
      b.setAttribute("aria-pressed", i === current ? "true" : "false");
      cards[i].hidden = i !== current;
    });
    count.textContent = "0" + (current + 1) + " / 0" + picks.length;
    if (scroll && innerHeight <= 500)
      reveal(cards[current].querySelector(".scene-tile"));
    else if (scroll && area.clientWidth <= 715)
      root.scrollIntoView({ block: "start" });
  }
  picks.forEach((b, i) => (b.onclick = () => showProject(i, true)));
  all(".browse button").forEach((b, i) => (b.onclick = () => showProject(current + (i ? 1 : -1))));
  all(".scope-btn").forEach(
    (b) =>
      (b.onclick = () => {
        const panel = one("#" + b.getAttribute("aria-controls"));
        panel.hidden = !panel.hidden;
        b.setAttribute("aria-expanded", String(!panel.hidden));
        if (!panel.hidden) reveal(panel, "nearest");
      }),
  );
  stops.forEach(
    (b) =>
      (b.onclick = () => {
        halted = !halted;
        updateMotion();
      }),
  );
  all("#work-0 .scene-tile").forEach((tile) => {
    tile.onpointermove = (e) => {
      if (halted || reduce || e.pointerType !== "mouse") return;
      const r = tile.getBoundingClientRect();
      if (!r.width || !r.height) return;
      tile.style.setProperty("--tx", (0.5 - (e.clientY - r.top) / r.height) * 14 + "deg");
      tile.style.setProperty("--ty", ((e.clientX - r.left) / r.width - 0.5) * 21 + "deg");
    };
    tile.onpointerleave = () => {
      tile.style.removeProperty("--tx");
      tile.style.removeProperty("--ty");
    };
  });
  function renderHome(g, t) {
    const c = cos(homeYaw),
      s = sin(homeYaw),
      pitch = 0.62 + homeTop * 0.945,
      sp = sin(pitch),
      cp = cos(pitch);
    const scale = 1.13 + homeTop * 0.14,
      ox = 272,
      oy = 205 + 30 * cp;
    function P(x, y, z) {
      x -= 171;
      y -= 123;
      return [ox + scale * (x * c - y * s), oy + scale * ((x * s + y * c) * sp - z * cp)];
    }
    function poly(points, col, edge, l = 0.62) {
      g.beginPath();
      for (let i = 0; i < points.length; i++) {
        let [x, y] = P(...points[i]);
        if (i) g.lineTo(x, y);
        else g.moveTo(x, y);
      }
      g.closePath();
      if (col) {
        g.fillStyle = col;
        g.fill();
      }
      if (edge) {
        g.lineWidth = l;
        g.strokeStyle = edge;
        g.stroke();
      }
    }
    function flat(x, y, z, w, d, col, edge) {
      poly(
        [
          [x, y, z],
          [x + w, y, z],
          [x + w, y + d, z],
          [x, y + d, z],
        ],
        col,
        edge,
      );
    }
    const plaster = ["#ffffff", "#e2e4e5", "#bcc4d1"],
      navy = ["#586477", "#303e50", "#202939"],
      steel = ["#c5cedb", "#98a7b8", "#68778c"],
      linen = ["#fffcf3", "#e6e1d9", "#bcbec0"],
      cobalt = ["#619aff", "#3469db", "#1c46aa"],
      wood = ["#dec3a5", "#b89978", "#8e765e"],
      glass = ["#e1ecfb", "#8faaca", "#6f8da8"];
    function box(x, y, z, w, d, h, col, edge) {
      const a = x + w,
        b = y + d,
        u = z + h;
      poly(
        [
          [x, b, z],
          [a, b, z],
          [a, b, u],
          [x, b, u],
        ],
        col[1],
      );
      poly(
        [
          [a, y, z],
          [a, b, z],
          [a, b, u],
          [a, y, u],
        ],
        col[2],
      );
      flat(x, y, u, w, d, col[0], edge);
    }
    function disk(x, y, z, r, col) {
      poly(
        Array.from({ length: 24 }, (_, i) => [
          x + cos((i * tau) / 24) * r,
          y + sin((i * tau) / 24) * r,
          z,
        ]),
        col,
      );
    }
    function plant(x, y, size) {
      disk(x + 4, y + 2, 1, size, "#0003");
      box(x - size * 0.35, y - size * 0.35, 1, size * 0.7, size * 0.7, 12, plaster);
      for (let i = 0; i < 12; i++) {
        let a = i * 2.4,
          k = size * (0.58 + (i % 4) * 0.13);
        poly(
          [
            [x, y, 11],
            [x + cos(a - 0.5) * k * 0.6, y + sin(a - 0.5) * k * 0.6, 21],
            [x + cos(a) * k, y + sin(a) * k, 23 + (i % 3) * 6],
            [x + cos(a + 0.5) * k * 0.6, y + sin(a + 0.5) * k * 0.6, 22],
          ],
          ["#315453", "#44776f", "#78a69a", "#608473"][i % 4],
        );
      }
    }
    function shade(x, y, w, d) {
      flat(x + 4, y + 5, 0.3, w + 3, d + 2, "#1a1b2831");
    }
    g.lineJoin = "round";
    flat(-4, -4, -24, 359, 262, "#01030866");
    box(-4, -4, -17, 350, 254, 11, navy);
    box(-4, -4, -6, 350, 254, 3, cobalt);
    box(-4, -4, -3, 350, 254, 3, steel);
    flat(0, 0, 0.01, 342, 246, "#cdb698");
    for (let y = 0; y < 246; y += 12)
      for (let x = 0; x <= 342; x += 59) {
        let a = max(0, x - (y % 24 ? 0 : 29)),
          b = min(342, x + 59 - (y % 24 ? 0 : 29));
        if (b > a)
          flat(a, y, 0.04, b - a, min(12, 246 - y), y % 24 ? "#d9c5ad" : "#d1baa0", "#a78d744d");
      }
    flat(0, 0, 0.1, 342, 10, "#3c415d31");
    box(0, 0, 0, 342, 8, 74, plaster);
    for (let i of [17, 102, 226, 278]) {
      let w = i < 200 ? 78 : 46;
      box(i, 8, 9, w, 2, 56, navy);
      box(i + 2, 10, 11, w - 4, 1, 52, glass);
      box(i + w * 0.48, 11, 10, 2, 1, 55, navy);
      box(i - 2, 9, 6, w + 4, 6, 3, plaster);
    }
    box(0, 4, 0, 8, 242, 74, plaster);
    box(8, 39, 19, 2, 64, 40, navy);
    box(10, 41, 21, 1, 60, 36, cobalt);
    box(9, 133, 26, 3, 60, 34, wood);
    box(12, 136, 29, 1, 54, 28, linen);
    box(13, 144, 35, 1, 15, 12, cobalt);
    box(13, 162, 35, 1, 21, 12, steel);
    plant(26, 25, 15);
    flat(51, 39, 1, 120, 124, "#e9e5df", "#9c958e");
    for (let j = 0; j < 19; j++) flat(55 + j * 6, 42, 1.2, 0.9, 118, "#b8c0cc");
    shade(45, 28, 111, 37);
    box(45, 28, 4, 111, 37, 12, navy);
    box(45, 24, 5, 111, 10, 28, cobalt);
    for (let j = 0; j < 3; j++) {
      let x = 53 + j * 32;
      box(x, 35, 14, 31, 28, 9, cobalt, "#87aeff");
      box(x, 32, 20, 31, 9, 14, cobalt, "#94bcff");
    }
    box(44, 28, 8, 9, 38, 20, cobalt);
    box(150, 28, 8, 8, 38, 20, cobalt);
    box(55, 40, 22, 14, 7, 15, linen);
    box(133, 40, 22, 14, 7, 15, steel);
    disk(111, 113, 2, 29, "#16203d33");
    disk(107, 110, 3, 15, "#283644");
    box(103, 106, 2, 8, 8, 16, navy);
    disk(107, 110, 17, 25, "#70747c");
    disk(107, 110, 19, 25, "#fdfaf2");
    box(94, 104, 19, 16, 13, 2, navy);
    box(94, 104, 21, 16, 13, 1, cobalt);
    disk(118, 109, 20, 4, "#2a364b");
    shade(19, 52, 14, 72);
    box(15, 51, 1, 16, 74, 15, wood);
    box(16, 57, 18, 3, 53, 30, navy);
    plant(184, 27, 14);
    box(197, 8, 0, 7, 108, 63, plaster);
    box(197, 156, 0, 7, 90, 31, plaster);
    flat(211, 27, 1, 118, 128, "#8d9fb4");
    shade(236, 18, 69, 114);
    box(232, 18, 2, 76, 114, 15, wood);
    box(230, 16, 2, 80, 6, 36, navy);
    box(231, 24, 16, 78, 110, 12, linen);
    box(231, 54, 28, 78, 79, 4, steel);
    box(231, 96, 32, 78, 21, 2, cobalt);
    box(236, 27, 28, 31, 19, 6, plaster);
    box(272, 27, 28, 31, 19, 6, plaster);
    for (let a of [208, 311]) {
      box(a, 21, 1, 19, 23, 21, wood);
      disk(a + 10, 32, 22, 5, "#393d42");
      box(a + 9, 31, 22, 2, 2, 11, navy);
      disk(a + 10, 32, 35, 7, "#fff7cd");
    }
    box(278, 177, 1, 55, 17, 28, steel);
    box(278, 177, 29, 55, 17, 3, plaster);
    plant(315, 211, 15);
    shade(22, 207, 133, 33);
    box(10, 211, 0, 146, 29, 29, steel);
    box(10, 209, 29, 148, 33, 4, plaster);
    for (let j = 0; j < 4; j++) box(14 + j * 35, 240, 4, 33, 1, 22, navy);
    box(22, 215, 33, 28, 21, 1, navy);
    for (let j of [29, 42]) for (let k of [221, 231]) disk(j, k, 34.1, 4, "#5c6475");
    box(110, 216, 33, 31, 19, 1, steel);
    box(113, 219, 34, 25, 13, 1, navy);
    box(52, 173, 2, 97, 21, 24, wood);
    box(48, 169, 26, 105, 29, 3, plaster);
    for (let a of [65, 101, 137]) {
      box(a - 2, 155, 1, 4, 4, 16, navy);
      disk(a, 157, 18, 9, wood[0]);
    }
    box(335, 0, 0, 7, 246, 16, plaster);
    box(0, 240, 0, 161, 6, 11, plaster);
    box(197, 240, 0, 144, 6, 11, plaster);
  }
  const sites = Array.from({ length: 54 }, (_, i) => {
    let y = (i + 0.5) / 27 - 1,
      x = sqrt(1 - y * y);
    return [x * cos(i * 2.39996), y, x * sin(i * 2.39996)];
  });
  const links = [];
  sites.forEach((s, i) =>
    sites.forEach((q, j) => {
      if (j < i && s.reduce((n, x, k) => n + x * q[k], 0) > 0.845) links.push([i, j]);
    }),
  );
  function renderMap(g, t) {
    const cx = 272,
      cy = 205,
      r = 154;
    const a = spin,
      c = cos(a),
      s = sin(a),
      b = 0.35 * sin(t * 0.25) + inclination;
    const rot = ([x, y, z]) => {
      const u = x * c - z * s,
        v = z * c + x * s;
      return [u, y * cos(b) - v * sin(b), v * cos(b) + y * sin(b)];
    };
    const dot = (x, y, w, color) => {
      g.fillStyle = color;
      g.beginPath();
      g.arc(x, y, w, 0, 7);
      g.fill();
    };
    function line(p, color, w = 1) {
      g.beginPath();
      g.strokeStyle = color;
      g.lineWidth = w;
      p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
      g.stroke();
    }
    const screen = ([x, y, z], k = 1) => [cx + r * x * k, cy + r * y * k];
    let glow = g.createRadialGradient(cx, cy, 65, cx, cy, 200);
    glow.addColorStop(0, "#0b3d9e");
    glow.addColorStop(0.84, "#0a4bb34a");
    glow.addColorStop(1, "#3265ff00");
    dot(cx, cy, 200, glow);
    for (let j = 0; j < 120; j++) {
      let a = (j * tau) / 120,
        p = j % 5 ? 183 : 188;
      line(
        [
          [cx + cos(a) * 179, cy + sin(a) * 179],
          [cx + cos(a) * p, cy + sin(a) * p],
        ],
        j % 5 ? "#526382" : "#acc5ed",
        1.15,
      );
    }
    const shell = g.createRadialGradient(cx - 17, cy - 20, 15, cx, cy, r);
    shell.addColorStop(0, "#102852");
    shell.addColorStop(0.75, "#102550");
    shell.addColorStop(0.95, "#174997");
    shell.addColorStop(1, "#4f95ff");
    dot(cx, cy, r, shell);
    const pts = sites.map(rot);
    for (let [u, v] of links) {
      let U = pts[u],
        V = pts[v];
      let z = (U[2] + V[2]) / 2;
      line([screen(U), screen(V)], z < 0 ? "#3968bc47" : "#85b0f18c", z < 0 ? 0.65 : 1.15);
    }
    for (let j = -9; j <= 9; j++) {
      let y = j / 10,
        m = sqrt(1 - y * y);
      for (let i = 0; i < 100; i++) {
        let q = rot([m * cos((i * tau) / 100), y, m * sin((i * tau) / 100)]);
        if (q[2] > 0.06) dot(...screen(q), 0.97, "#76aeff9a");
      }
    }
    for (let q of pts) {
      if (q[2] < 0) continue;
      dot(...screen(q), 4.6, "#122445");
      dot(...screen(q), 2.3, "#93bcff");
    }
    for (let i = 0; i < 9; i++) {
      let u = pts[(i * 7 + route * 3) % 54],
        v = pts[(i * 7 + 19 + route * 3) % 54];
      const p = (k) => {
        let m = u.map((x, j) => x + (v[j] - x) * k),
          d = Math.hypot(...m),
          h = 1 + 0.24 * sin(k * PI);
        return screen(m, h / d);
      };
      const path = Array.from({ length: 43 }, (_, i) => p(i / 42));
      if (u[2] + v[2] < -0.18) continue;
      line(path, "#488eff", 2.65);
      line(path, "#c9e5ff", 0.85);
      for (let q of [u, v]) {
        if (q[2] < 0) continue;
        dot(...screen(q), 11, "#447fff70");
        dot(...screen(q), 6, "#639efd");
        dot(...screen(q), 3.5, "#fff");
      }
      const m = p((i * 0.15 + t * 0.37) % 1);
      dot(...m, 9, "#a6deff38");
      dot(...m, 4, "#fff");
    }
    g.save();
    g.translate(cx, cy);
    g.rotate(-0.36);
    g.strokeStyle = "#a5c3f6aa";
    g.lineWidth = 1.5;
    g.beginPath();
    g.ellipse(0, 0, 243, 66, 0, 0.18, PI - 0.1);
    g.stroke();
    let k = sin(t * 0.8 + route) * 1.32 + 1.58;
    g.translate(cos(k) * 243, sin(k) * 66);
    g.rotate(Math.atan2(66 * cos(k), -243 * sin(k)));
    g.fillStyle = "#eff6ff";
    g.fillRect(-14, -6, 28, 12);
    g.fillStyle = "#438afe";
    g.fillRect(-11, -4, 13, 8);
    g.restore();
  }
  const demos = all(".projects .demo"),
    apartment = one(".flat-canvas"),
    map = one(".net-canvas");
  const caption = (n, str) => (demos[n].querySelector(".cue").textContent = str);
  let homeYaw = 0.64,
    homeAngle = 0.64,
    homeTop = 0,
    topMode = false;
  let spin = -0.3,
    inclination = 0.1,
    route = 0,
    shift = 0,
    held = null,
    moved = false;
  let time = 0,
    oldTime = 0,
    seen = false;
  let serial = 42,
    printing = false,
    ticketStep = 0;
  let motionFrame = 0,
    dirty = true;
  function requestPaint() {
    dirty = true;
    if (!motionFrame && seen && !document.hidden) motionFrame = frame(drawScene);
  }
  function renderTo(canvas, draw) {
    if (!canvas.clientWidth || !canvas.clientHeight) return;
    const W = Math.max(
      875,
      Math.round(canvas.clientWidth * Math.min(2.5, Math.max(2, devicePixelRatio))),
    );
    if (canvas.width !== W) {
      canvas.width = W;
      canvas.height = Math.round((W * 410) / 544);
    }
    const g = canvas.getContext("2d");
    if (!g || g.isContextLost?.()) return;
    g.setTransform(W / 544, 0, 0, W / 544, 0, 0);
    g.clearRect(0, 0, 544, 410);
    draw(g, time);
  }
  const journey = one(".gd-truck"),
    steps = all(".gd-steps button"),
    trail = one(".driven");
  let phase = 0,
    stageNow = -1,
    goal = null,
    follow = 0,
    origin = 0;
  const smooth = (k) => {
    k = clamp(k, 0, 1);
    return k * k * (3 - 2 * k);
  };
  function setJourney(i) {
    const stops = [0.078, 0.405, 0.845];
    origin = phase;
    goal = stops[i];
    follow = 0;
    if (i === 0 && phase > 0.15) {
      origin = phase = 0;
    }
    if (reduce || halted) {
      phase = goal;
      goal = null;
    }
    requestPaint();
  }
  steps.forEach((b, i) => (b.onclick = () => setJourney(i)));
  function stepJourney(dt) {
    if (goal !== null) {
      follow = min(1, follow + dt / (0.25 + abs(goal - origin) * 2.45));
      phase = origin + (goal - origin) * smooth(follow);
      if (follow === 1) goal = null;
    } else if (!halted) phase = (phase + dt / 10.5) % 1;
    const state = phase < 0.22 ? 0 : phase < 0.773 ? 1 : 2;
    if (stageNow !== state) {
      stageNow = state;
      steps.forEach((b, i) => {
        b.setAttribute("aria-pressed", String(i === state));
        b.classList.toggle("done", i < state);
      });
      demos[0].setAttribute(
        "aria-label",
        ["Dispatch delivery van", "Complete delivery", "Replay delivery"][state],
      );
    }
    renderTo(journey, paintJourney);
  }
  function paintJourney(g, t) {
    const ride = smooth((phase - 0.18) / 0.51),
      dist = ride * (72 + 23 * PI + 32);
    let x, y, theta;
    if (dist <= 72) {
      x = 60 + dist;
      y = 140;
      theta = 0;
    } else if (dist < 72 + 23 * PI) {
      theta = (dist - 72) / 46;
      x = 132 + 46 * sin(theta);
      y = 186 - 46 * cos(theta);
    } else {
      x = 178;
      y = 186 + dist - 72 - 23 * PI;
      theta = PI / 2;
    }
    trail.style.strokeDashoffset = String(0.89 - 0.88 * ride);
    const alpha =
      phase > 0.951
        ? 1 - smooth((phase - 0.951) / 0.049)
        : phase < 0.024
          ? 0.4 + 0.6 * smooth(phase / 0.024)
          : 1;
    const project = (a, b, h) => [272 + (a - b) * 0.93, 122 + (a + b) * 0.49 - h];
    function roundBox(a, b, w, h, r, c) {
      g.fillStyle = c;
      g.beginPath();
      if (g.roundRect) g.roundRect(a, b, w, h, r);
      else g.rect(a, b, w, h);
      g.fill();
    }
    function el(a, b, w, h, c) {
      g.beginPath();
      g.ellipse(a, b, w, h, 0, 0, tau);
      g.fillStyle = c;
      g.fill();
    }
    function poly(ps, c, line, w = 0.7) {
      g.beginPath();
      ps.forEach((p, j) => (j ? g.lineTo(...p) : g.moveTo(...p)));
      g.closePath();
      g.fillStyle = c;
      g.fill();
      if (line) {
        g.strokeStyle = line;
        g.lineWidth = w;
        g.stroke();
      }
    }
    function stroke(ps, c, w) {
      g.beginPath();
      ps.forEach((p, j) => (j ? g.lineTo(...p) : g.moveTo(...p)));
      g.strokeStyle = c;
      g.lineWidth = w;
      g.stroke();
    }
    function ramp(x1, y1, x2, y2, ...cs) {
      let r = g.createLinearGradient(x1, y1, x2, y2);
      cs.forEach((c, i) => r.addColorStop(i / (cs.length - 1), c));
      return r;
    }
    g.lineJoin = "round";
    g.lineCap = "round";
    const bounce = sin(t * 3.1),
      arrived = smooth((phase - 0.72) / 0.065) * (1 - smooth((phase - 0.95) / 0.05));
    const dst = project(243, 201, 23);
    g.save();
    g.translate(dst[0], dst[1]);
    for (let j = 0; j < 2; j++) {
      let pulse = (t * 0.66 + j * 0.5) % 1;
      g.globalAlpha = (1 - pulse) * 0.85;
      g.beginPath();
      g.ellipse(0, 4, 14 + 22 * pulse, 6 + 11 * pulse, 0, 0, tau);
      g.strokeStyle = "#81bfff";
      g.lineWidth = 2;
      g.stroke();
    }
    g.globalAlpha = 1;
    stroke(
      [
        [0, 0],
        [18, 0],
        [42, -17 + bounce * 3 - 5 * arrived],
      ],
      "#91bdfd",
      2,
    );
    el(0, 0, 3, 3, "#e3edff");
    g.translate(42, -17 + bounce * 3 - 5 * arrived);
    g.scale(0.87, 0.87);
    function pin(d, col, edge) {
      g.beginPath();
      g.moveTo(d, 0);
      g.bezierCurveTo(d - 8, -11, d - 29, -27, d - 29, -44);
      g.arc(d, -44, 29, PI, 2 * PI);
      g.bezierCurveTo(d + 29, -27, d + 9, -11, d, 0);
      g.fillStyle = col;
      g.fill();
      g.strokeStyle = edge;
      g.lineWidth = 1.5;
      g.stroke();
    }
    pin(5, "#153687", "#214bb1");
    pin(0, ramp(-17, -69, 12, 0, "#8bbdff", "#347afb", "#1a47c5"), "#b1d0ff");
    el(0, -44, 15, 15, "#133bab");
    el(0, -44, 12, 12, "#f3f6ff");
    if (arrived > 0) {
      g.globalAlpha = arrived;
      el(0, -44, 19, 19, "#f5f8ff");
      stroke(
        [
          [-9, -44],
          [-3, -38],
          [10, -51],
        ],
        "#1e53d7",
        4,
      );
    }
    g.restore();
    const c = cos(theta),
      s = sin(theta);
    const pt = (a, b, h) => project(x + a * c - b * s, y + a * s + b * c, h);
    const face = (pts, col, edge) =>
      poly(
        pts.map((p) => pt(...p)),
        col,
        edge,
      );
    function panel(a, b, h, da, db, draw) {
      const o = pt(a, b, h),
        u = pt(a + da, b + db, h);
      g.save();
      g.transform(u[0] - o[0], u[1] - o[1], 0, 1, o[0], o[1]);
      draw();
      g.restore();
    }
    g.save();
    g.globalAlpha = alpha;
    face(
      [
        [-39, -19, 1],
        [40, -19, 1],
        [40, 20, 1],
        [-39, 20, 1],
      ],
      "#06080f8a",
    );
    face(
      [
        [35, -13, 2],
        [35, -6, 2],
        [50, -4, 2],
        [50, -17, 2],
      ],
      "#fff4cf33",
    );
    face(
      [
        [35, 13, 2],
        [35, 6, 2],
        [50, 4, 2],
        [50, 17, 2],
      ],
      "#fff4cf33",
    );
    const q = c > s ? 1 : -1;
    function wheel(a, b) {
      panel(a, b, 8, 1, 0, () => {
        el(0, 0, 8.5, 9, "#0a0c10");
        el(0, 0, 6.2, 6.5, "#555f70");
        el(0, 0, 5, 5.2, "#e6edf9");
        el(0, 0, 2.5, 2.6, "#263144");
        g.rotate(dist / 8);
        for (let i = 0; i < 4; i++) {
          g.rotate(PI / 2);
          roundBox(3.2, -0.5, 1.5, 1, 0, "#4f5a6b");
        }
      });
    }
    wheel(-24, -q * 15);
    wheel(24, -q * 15);
    face(
      [
        [-37, q * 16, 7],
        [37, q * 16, 7],
        [37, q * 16, 17],
        [-37, q * 16, 17],
      ],
      "#192334",
    );
    face(
      [
        [37, -16, 7],
        [37, 16, 7],
        [37, 16, 19],
        [37, -16, 19],
      ],
      "#101623",
    );
    const side = (a, b, z, A, Z, color) =>
      face(
        [
          [a, b, z],
          [A, b, z],
          [A, b, Z],
          [a, b, Z],
        ],
        color,
      );
    side(-37, 17 * q, 12, 13, 47, "#2657c3");
    face(
      [
        [13, -17, 12],
        [13, 17, 12],
        [13, 17, 47],
        [13, -17, 47],
      ],
      "#12317e",
    );
    face(
      [
        [-37, -17, 47],
        [13, -17, 47],
        [13, 17, 47],
        [-37, 17, 47],
      ],
      "#78aaff",
      "#a5c6ff",
    );
    for (let k = -12; k <= 12; k += 6)
      face(
        [
          [-35, k, 47],
          [11, k, 47],
          [11, k + 0.8, 47],
          [-35, k + 0.8, 47],
        ],
        "#a4c6ff",
      );
    if (abs(c - s) > 0.025)
      panel(q > 0 ? -37 : 13, q * 17, 47, q, 0, () => {
        roundBox(0, 0, 50, 35, 1, ramp(0, 0, 22, 40, "#4b8aff", "#1c57d7", "#153991"));
        roundBox(2, 2, 46, 1, 0.5, "#a2c8ff");
        roundBox(2, 32, 46, 1, 0.5, "#78aaff");
        g.textAlign = "center";
        g.fillStyle = "#fff";
        g.font = "bold 13px Arial";
        g.fillText("Godoc", 25, 18, 45);
        g.font = "bold 7px Arial";
        g.fillText("L I M I T E D", 25, 27, 41);
      });
    face(
      [
        [14, q * 16, 12],
        [38, q * 16, 12],
        [38, q * 16, 26],
        [30, q * 16, 39],
        [14, q * 16, 39],
      ],
      "#f9faf8",
      "#aeb9ca",
    );
    face(
      [
        [14, -16, 39],
        [30, -16, 39],
        [30, 16, 39],
        [14, 16, 39],
      ],
      "#fff",
      "#b4c0d7",
    );
    face(
      [
        [30, -16, 39],
        [30, 16, 39],
        [38, 16, 26],
        [38, -16, 26],
      ],
      "#b8c4d6",
    );
    face(
      [
        [30, -14, 38],
        [30, 14, 38],
        [37, 14, 27],
        [37, -14, 27],
      ],
      "#1a2e4b",
    );
    face(
      [
        [30, -13, 37],
        [30, 13, 37],
        [33, 13, 33],
        [33, -13, 33],
      ],
      "#587496",
    );
    face(
      [
        [17, q * 16, 27],
        [34, q * 16, 27],
        [29, q * 16, 37],
        [17, q * 16, 37],
      ],
      "#284568",
    );
    side(17, q * 16, 23, 23, 24.5, "#495673");
    panel(38, -16, 26, 0, 1, () => {
      roundBox(0, 0, 32, 15, 1, "#cfd9e6");
      roundBox(7, 5, 18, 7, 1, "#202b3a");
      for (let i of [2, 25]) roundBox(i, 5, 5, 4, 0.8, "#fff4c4");
      roundBox(-0.5, 13, 33, 3, 1, "#384350");
    });
    wheel(-24, q * 17);
    wheel(24, q * 17);
    g.restore();
    function mail(a, b, k, ang) {
      g.save();
      g.translate(a, b);
      g.scale(k, k);
      g.rotate(ang);
      g.shadowColor = "#05143280";
      g.shadowBlur = 7;
      roundBox(-24, -16, 48, 32, 4, "#e6edfb");
      g.shadowBlur = 0;
      stroke(
        [
          [-22, 13],
          [-3, -2],
          [21, 13],
        ],
        "#9cabc8",
        1.5,
      );
      poly(
        [
          [-23, -14],
          [23, -14],
          [0, 4],
        ],
        "#fff",
        "#94a8c7",
        1.5,
      );
      el(0, 4, 4.3, 4.3, "#2361e5");
      g.restore();
    }
    if (phase < 0.199) {
      const k = smooth((phase - 0.059) / 0.14),
        u = pt(-10, 0, 48);
      mail(
        219 + (u[0] - 219) * k,
        129 + (u[1] - 129) * k - sin(k * PI) * 48 + bounce * 2,
        (1 - k) * 0.88,
        -0.16 + 0.55 * k,
      );
    } else if (phase > 0.664 && phase < 0.793) {
      const k = smooth((phase - 0.664) / 0.129),
        u = pt(-11, 0, 44);
      mail(
        u[0] + (dst[0] - u[0]) * k,
        u[1] + (dst[1] - u[1]) * k - sin(k * PI) * 54,
        sin(k * PI) * 0.86,
        0.32 * k,
      );
    }
  }
  function drawScene(stamp) {
    motionFrame = 0;
    if (!root.isConnected || !seen || document.hidden) return;
    // A paused demo can still repaint for user input without advancing its clock.
    const dt = halted ? 0 : oldTime ? min(0.05, (stamp - oldTime) / 1000) : 0.016;
    if (!dirty && oldTime && stamp - oldTime < 25) {
      motionFrame = frame(drawScene);
      return;
    }
    oldTime = stamp;
    dirty = false;
    time += dt;
    if (current === 0) stepJourney(dt);
    if (current === 1) {
      const a = topMode ? 1 : 0;
      homeTop += (a - homeTop) * (reduce ? 1 : 1 - Math.exp(-dt * 6));
      homeYaw = (homeAngle + (held ? 0 : 0.12 * sin(time * 0.66))) * (1 - homeTop);
      renderTo(apartment, renderHome);
    }
    if (current === 2 && printing) {
      ticketStep = reduce ? 1 : min(1, ticketStep + dt / 1.14);
      const paper = one(".raw-paper");
      if (ticketStep >= 0.27 && printing === 1) {
        printing = 2;
        serial++;
        one(".pass-num").textContent = "#" + String(serial).padStart(4, "0");
        one(".seat-num").textContent =
          String((serial % 18) + 1).padStart(2, "0") + (serial % 2 ? "B" : "A");
      }
      const y =
        ticketStep < 0.27 ? (ticketStep / 0.27) * 268 : -255 * (1 - (ticketStep - 0.27) / 0.73);
      paper.style.transform = "translateY(" + y + "px)";
      if (ticketStep >= 1) {
        demos[2].classList.add("printed");
        printing = false;
        caption(2, "Print another ticket");
      }
    }
    if (current === 4) {
      if (!held && !halted) spin += dt * 0.19;
      const inc = shift * (reduce ? 1 : 1 - Math.exp(-dt * 6));
      spin += inc;
      shift -= inc;
      renderTo(map, renderMap);
    }
    if (!halted && ([0, 1, 4].includes(current) || (current === 2 && printing)))
      motionFrame = frame(drawScene);
  }
  function revealProjects() {
    seen = true;
    oldTime = 0;
    requestPaint();
  }
  listen(area, "pointerdown", revealProjects);
  listen(area, "focusin", revealProjects);
  stepJourney(0);
  intersections((entries) => {
    seen = entries[entries.length - 1].isIntersecting;
    if (seen) revealProjects();
  }).observe(area);
  resizes(requestPaint).observe(area);
  for (const canvas of [journey, apartment, map]) {
    listen(canvas, "contextrestored", requestPaint);
  }
  listen(document, "visibilitychange", () => {
    if (document.hidden) held = null;
    else requestPaint();
  });
  listen(window, "pageshow", requestPaint);
  demos[0].onclick = () => setJourney((stageNow + 1) % 3);
  demos[1].onclick = (e) => {
    if (moved && e.detail !== 0) {
      moved = false;
      return;
    }
    topMode = !topMode;
    if (halted) homeTop = Number(topMode);
    caption(1, topMode ? "Back to 3D" : "Drag to turn · Floor plan");
    requestPaint();
  };
  demos[2].onclick = () => {
    if (printing && !halted) return;
    ticketStep = halted ? 1 : 0;
    if (printing) return requestPaint();
    printing = 1;
    demos[2].classList.remove("printed");
    caption(2, "Printing…");
    requestPaint();
  };
  demos[3].onclick = () => {
    const opened = demos[3].classList.toggle("unlocked");
    if (halted) vaultTransitions().forEach((motion) => motion.finish());
    caption(3, opened ? "Close vault" : "Open vault");
  };
  demos[4].onclick = (e) => {
    if (moved && e.detail !== 0) {
      moved = false;
      return;
    }
    route = (route + 1) % 18;
    if (halted) spin += 0.86;
    else shift += 0.86;
    requestPaint();
  };
  for (let i of [1, 4]) {
    const el = demos[i];
    el.onpointerdown = (e) => {
      if (!e.isPrimary || e.button !== 0) return;
      el.setPointerCapture(e.pointerId);
      moved = false;
      held = {
        id: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        angle: i === 1 ? homeAngle : spin,
        tilt: inclination,
      };
    };
    el.onpointermove = (e) => {
      if (!held || held.id !== e.pointerId) return;
      const dx = e.clientX - held.x,
        dy = e.clientY - held.y;
      if (!moved && e.pointerType === "touch" && abs(dy) >= abs(dx)) return;
      if (abs(dx) + abs(dy) > 5) moved = true;
      if (!moved) return;
      if (i === 1) {
        homeAngle = clamp(held.angle + dx * 0.005, 0.18, 1.29);
        topMode = false;
        if (halted) homeTop = 0;
        caption(1, "Drag to turn · Floor plan");
      } else {
        shift = 0;
        spin = held.angle + dx * 0.011;
        inclination = clamp(held.tilt - dy * 0.008, -1.22, 1.22);
      }
      requestPaint();
    };
    el.onpointerup =
      el.onpointercancel =
      el.onlostpointercapture =
        (e) => {
          if (held?.id !== e.pointerId || (e.type === "lostpointercapture" && e.target !== el)) return;
          held = null;
          requestPaint();
        };
  }

  updateMotion();
}
