const { abs, max, min, sin, cos, PI, round } = Math;
const tau = Math.PI * 2;
export default function orbit({ one, all, reduce, frame, listen, intersections, resizes, clamp }) {
  const paint = [
    "#dadbec4b",
    "#155cff09",
    "#598aff94",
    "#a5b3dc45",
    "#7da7fd",
    "#a8c0d577",
    "#356dff21",
    "#bcdfff",
    "#658dffc9",
    "#ffffff",
    "#9cbfff",
    "#356dff36",
    "#00000080",
    "#092467",
    "#164ab2",
    "#0c2678",
    "#5dbaff",
    "#1445c0",
    "#102467",
    "#262726",
    "#626261",
    "#2c2d2d",
    "#4b4c4b",
    "#1b1c1b",
    "#3c8aff",
    "#81899a",
    "#86baff",
    "#275bfb",
    "#0a39c5",
    "#464646",
    "#272827",
    "#161717",
    "#d6f4ff",
    "#9ba4b9",
    "#98cdff",
    "#6d7583",
    "#ffffff",
    "#c0e4ff",
    "#e4e9f2",
    "#1254c8",
    "#1c1e24fa",
    "#72b8ff",
    "#979baa6c",
    "#e3e3e0",
  ];
  function scene(id, yaw, pitch, range, build) {
    const box = one("." + id + " .model"),
      canvas = box.querySelector("canvas"),
      g = canvas.getContext("2d");
    const st = {
      time: 0,
      spin: 0,
      yaw,
      pitch,
      a: yaw,
      b: pitch,
      hits: [],
      tap: null,
    };
    let d = 1,
      w = 500,
      h,
      pending = 0,
      start,
      hover = 0,
      tilt = 0,
      drag = false;
    const grad = (x, y, X, Y, ...colors) => {
      const q = g.createLinearGradient(x, y, X, Y);
      colors.forEach((c, i) =>
        Array.isArray(c) ? q.addColorStop(c[0], c[1]) : q.addColorStop(i / (colors.length - 1), c),
      );
      return q;
    };
    const fill = (path, color, stroke, width = 1) => {
      if (color) {
        g.fillStyle = color;
        g.fill(path);
      }
      if (stroke) {
        g.strokeStyle = stroke;
        g.lineWidth = width;
        g.stroke(path);
      }
    };
    const line = (pts, color, width = 1) => {
      const p = new Path2D();
      pts.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y)));
      fill(p, null, color, width);
    };
    const ellipse = (x, y, rx, ry, color) => {
      const p = new Path2D();
      p.ellipse(x, y, rx, ry, 0, 0, tau);
      fill(p, color);
    };
    const glow = (x, y, a, b, col) => {
      g.save();
      g.translate(x, y);
      g.scale(a, b);
      const gr = g.createRadialGradient(0, 0, 0, 0, 0, 1);
      gr.addColorStop(0, col);
      gr.addColorStop(1, col.slice(0, 7) + "00");
      ellipse(0, 0, 1, 1, gr);
      g.restore();
    };
    function roundedPath(x, y, W, H, r) {
      const p = new Path2D();
      if (p.roundRect) p.roundRect(x, y, W, H, r);
      else p.rect(x, y, W, H);
      return p;
    }
    function rr(x, y, W, H, r, c, s, l = 1) {
      const p = roundedPath(x, y, W, H, r);
      fill(p, c, s, l);
      return p;
    }
    function update() {
      pending = 0;
      if (!canvas.clientWidth || !canvas.clientHeight || !g || g.isContextLost?.()) return;
      const da = st.a + hover - st.yaw,
        db = st.b + tilt - st.pitch;
      const easing = reduce ? 1 : 0.225;
      st.yaw += da * easing;
      st.pitch += db * easing;
      h = (w * canvas.clientHeight) / canvas.clientWidth;
      const rw = round(canvas.clientWidth * min(2.3, max(1.6, devicePixelRatio))),
        rh = round((rw * h) / w);
      if (canvas.width !== rw || canvas.height !== rh) {
        canvas.width = rw;
        canvas.height = rh;
      }
      d = rw / w;
      g.setTransform(d, 0, 0, d, 0, 0);
      g.clearRect(0, 0, w, h);
      st.hits = [];
      g.lineCap = "round";
      g.lineJoin = "round";
      build({ g, st, fill, grad, line, glow, ellipse, rr, roundedPath, h });
      if (!canvas.hasAttribute("data-painted")) canvas.setAttribute("data-painted", "");
      if (!reduce && abs(da) + abs(db) > 0.001) refresh();
    }
    function refresh() {
      if (!pending) pending = frame(update);
    }
    st.refresh = refresh;
    st.canvas = canvas;
    const locate = (e) => {
      const b = canvas.getBoundingClientRect();
      if (!h || !b.width || !b.height) return null;
      return [((e.clientX - b.left) / b.width) * w, ((e.clientY - b.top) / b.height) * h];
    };
    canvas.onpointerdown = (e) => {
      if (!e.isPrimary || e.button !== 0) return;
      const point = locate(e);
      if (!point) return;
      st.held = true;
      canvas.setPointerCapture(e.pointerId);
      start = [...point, st.yaw, st.pitch];
      drag = false;
      hover = tilt = 0;
    };
    canvas.onpointermove = (e) => {
      if (!e.isPrimary) return;
      const point = locate(e);
      if (!point) return;
      const [x, y] = point;
      if (!start) {
        if (!reduce && e.pointerType === "mouse") {
          hover = (x - 250) * 0.00048;
          tilt = (y - h / 2) * 0.00031;
          refresh();
        }
        return;
      }
      const dx = x - start[0],
        dy = y - start[1];
      if (!drag && e.pointerType === "touch" && abs(dy) >= abs(dx)) return;
      if (abs(dx) + abs(dy) > 4) drag = true;
      if (drag) {
        st.a = clamp(start[2] + dx * 0.006, range[0], range[1]);
        st.b = clamp(start[3] + dy * 0.003, range[2], range[3]);
        refresh();
      }
    };
    canvas.onpointerleave = () => {
      hover = tilt = 0;
      refresh();
    };
    canvas.onpointercancel = canvas.onlostpointercapture = () => {
      st.held = false;
      start = null;
    };
    canvas.onpointerup = (e) => {
      st.held = false;
      if (!start) return;
      start = null;
      const point = locate(e);
      if (!drag && point) {
        const [x, y] = point;
        const hit = st.hits
          .slice()
          .reverse()
          .find(([p]) => g.isPointInPath(p, x * d, y * d));
        if (st.tap) st.tap(hit?.[1], x, y);
      }
      refresh();
    };
    listen(canvas, "contextlost", () => canvas.removeAttribute("data-painted"));
    listen(canvas, "contextrestored", refresh);
    resizes(refresh).observe(canvas);
    refresh();
    return st;
  }
  const files = [
    ["App", "View experience"],
    ["Experience", "Roles & dates"],
    ["Research", "Paper & thesis"],
    ["Skills", "Explore my toolkit"],
    ["Projects", "Selected work"],
    ["About", "Background & education"],
    ["Contact", "Get in touch"],
  ];
  const marks = [
    "",
    "M-15 -8H15V12H-15ZM-6 -8V-13H6V-8M-15 0H15M0 -2V3",
    "M0 12Q-7 7 -16 9V-11Q-7 -13 0 -8Q7 -13 16 -11V9Q7 7 0 12V-8",
    "M-16 12V4M-5 12V-5M6 12V-12M17 12V-1",
    "M-16 11V-12H-3L2 -7H16V11Z",
    "M-15 13Q-15 2 0 2Q15 2 15 13M-6 -7A6 6 0 1 1 6 -7A6 6 0 1 1 -6 -7",
    "M-17 -11H17V11H-17ZM-17 -11L0 2L17 -11",
  ].map((m) => new Path2D(m));
  let selected = 0;
  const model = scene(
    "orbit",
    -0.24,
    0.54,
    [-32, 32, 0.35, 1.06],
    ({ g, st, fill, grad, line, glow, ellipse, rr, roundedPath, h }) => {
      const tiny = st.canvas.clientWidth < 560,
        T = st.time,
        cx = 250,
        cy = h * 0.5,
        Rx = tiny ? 174 : 183,
        Ry = h * (0.3 + clamp(st.pitch - 0.54, -0.15, 0.26) * 0.115);
      const size = tiny ? 1.45 : 1,
        angle = st.yaw + st.spin;
      const nodes = files.map(([name], i) => {
        const a = angle + ((i - 1) * PI) / 3,
          j = i ? sin(a) : 0;
        return {
          i,
          name,
          x: i ? cx + Rx * cos(a) : cx,
          y: (i ? cy + Ry * j : cy) - 3.8 * sin(1.7 * T + i),
          scale: (1 + 0.135 * j) * size,
          z: j,
          a,
        };
      });
      for (let j = 1; j < 135; j++) {
        const x = (j * 238.73) % 495,
          y = (j * j * 13.785) % h;
        const r = 0.28 + 0.2 * cos(j * 3 + T);
        ellipse(x, y, r, r, paint[0]);
      }
      glow(cx, cy, 98, 65, paint[1]);
      const rings = [0.56, 0.83, 1, 1.14];
      for (let j = 0; j < rings.length; j++) {
        const u = rings[j];
        g.setLineDash(j === 2 ? [] : [1, 3]);
        g.beginPath();
        g.ellipse(cx, cy, Rx * u, Ry * u, 0, 0, tau);
        g.lineWidth = j === 2 ? 0.74 : 0.56;
        g.strokeStyle = j === 2 ? paint[2] : paint[3];
        g.stroke();
      }
      g.setLineDash([]);
      for (let j = 0; j < 108; j++) {
        const a = (j * PI) / 54 + angle * 0.2,
          s = j % 9 === 0 ? 1.18 : 0.53;
        ellipse(
          cx + Rx * 1.14 * cos(a),
          cy + Ry * 1.14 * sin(a),
          s,
          s,
          j % 9 === 0 ? paint[4] : paint[5],
        );
      }
      for (let i = 1; i < 7; i++) {
        const n = nodes[i],
          lit = i === selected,
          ax = n.x - cx,
          ay = n.y - cy,
          mid = nodes[0];
        const point = (p) => [
          mid.x + ax * p - 15 * sin(p * PI) * sin(n.a),
          mid.y + (n.y - mid.y) * p + 9 * sin(p * PI) * cos(n.a),
        ];
        const ps = Array.from({ length: 31 }, (_, k) => point(k / 30));
        line(ps, paint[6], 2.3);
        line(ps, lit ? paint[7] : paint[8], lit ? 1.5 : 0.84);
        for (let k = 0; k < 2; k++) {
          const t = (T * (0.35 + i * 0.009) + 0.137 * i + k * 0.5) % 1;
          const [x, y] = point(t);
          const c = lit ? paint[9] : paint[10];
          glow(x, y, 6, 6, c + "87");
          ellipse(x, y, lit ? 2.8 : 1.75, lit ? 2.8 : 1.75, c);
        }
      }
      const labels = [];
      for (const n of nodes.sort((a, b) => a.z - b.z)) {
        const { i, x, y, scale, name } = n,
          center = i === 0,
          deep = center || i === selected;
        const w = (center ? 68 : 39) * scale,
          d = (center ? 12 : 7) * scale;
        const spin = center
          ? 0.68 + 0.16 * sin(T * 0.76) + st.yaw * 0.42
          : 0.65 + 0.16 * sin(0.75 * T + n.a);
        const slope = center ? 0.59 : 0.68;
        const box = (yy, color, edge, inset = 0) => {
          const p = new Path2D();
          const r = roundedPath(-w * 0.5 + inset, -w * 0.5 + inset, w - 2 * inset, w - 2 * inset, w * 0.18);
          p.addPath(
            r,
            new DOMMatrix([cos(spin), sin(spin) * slope, -sin(spin), cos(spin) * slope, x, yy]),
          );
          fill(p, color, edge, 0.82);
          return p;
        };
        const sy = y - d * 0.52;
        glow(x, y + d + 7 * scale, w * 0.94, w * 0.32, deep ? paint[11] : paint[12]);
        const side = deep
          ? grad(
              x - w * 0.7,
              0,
              x + w * 0.7,
              0,
              paint[13],
              paint[14],
              paint[15],
              paint[16],
              paint[17],
              paint[18],
            )
          : grad(
              x - w * 0.7,
              0,
              x + w * 0.7,
              0,
              paint[19],
              paint[20],
              paint[21],
              paint[22],
              paint[23],
            );
        box(sy + d, side, deep ? paint[24] : paint[25]);
        for (let j = 1; j < d; j += 0.95) box(sy + j, side);
        const skin = deep
          ? grad(
              x - w * 0.3,
              sy - w * 0.5,
              x + w * 0.4,
              sy + w * 0.4,
              paint[26],
              paint[27],
              paint[28],
            )
          : grad(
              x - w * 0.2,
              sy - w * 0.5,
              x + w * 0.31,
              sy + w * 0.5,
              paint[29],
              paint[30],
              paint[31],
            );
        const face = box(sy, skin, deep ? paint[32] : paint[33]);
        box(sy, null, deep ? paint[34] : paint[35], 2.6 * scale);
        st.hits.push([face, i]);
        g.save();
        g.translate(x, sy);
        g.scale(scale, scale * 0.78);
        if (center) {
          g.rotate(T * 0.32);
          g.strokeStyle = paint[36];
          g.shadowColor = paint[37];
          g.shadowBlur = 1;
          g.lineWidth = 1.7;
          for (let j = 0; j < 3; j++) {
            g.beginPath();
            g.ellipse(0, 0, 26, 9.6, (PI * j) / 3, 0, tau);
            g.stroke();
          }
          ellipse(0, 0, 3.7, 3.7, paint[36]);
        } else {
          g.scale(0.77, 0.77);
          fill(marks[i], null, deep ? paint[36] : paint[38], 2.65);
        }
        g.restore();
        const target = new Path2D();
        target.ellipse(x, y, w * 0.65, w * 0.52, 0, 0, tau);
        st.hits.push([target, i]);
        if (i) {
          const font = min(18, max(8.5, (12 * 500) / st.canvas.clientWidth)),
            turn = clamp((n.z + 0.55) / 0.74, 0, 1) * PI;
          const Y =
            y - (tiny ? (n.z < 0 ? 1 : -1) : cos(turn)) * (w * 0.45 + d * 0.55 + font * 0.94);
          labels.push({
            i,
            x: tiny ? x : x - sin(turn) * Math.sign(x - cx) * (w * 0.68 + font * 3.05),
            y: Y,
            font,
            name,
            deep,
          });
        }
      }
      for (const { i, x, y, font, name, deep } of labels) {
        g.font = "600 " + font + "px Arial";
        const width = g.measureText(name).width + 1.4 * font;
        const X = clamp(x, width * 0.5 + 3, 497 - width * 0.5),
          Y = clamp(y, font + 1, h - font - 1);
        const p = rr(
          X - width / 2,
          Y - font * 0.83,
          width,
          font * 1.76,
          font * 0.55,
          deep ? paint[39] : paint[40],
          deep ? paint[41] : paint[42],
          0.55,
        );
        st.hits.push([p, i]);
        g.fillStyle = deep ? paint[36] : paint[43];
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillText(name, X, Y + 0.4);
      }
    },
  );
  function pick(i) {
    selected = (i + 7) % 7;
    one(".file strong").textContent = files[selected][0] + ".jsx";
    one(".module-description").textContent = files[selected][1];
    one(".file").href = "#" + files[selected || 1][0].toLowerCase();
    model.refresh();
  }
  model.tap = (i) => {
    if (i !== undefined) pick(i);
  };
  all(".info button").forEach((b, i) => (b.onclick = () => pick(selected + (i ? 1 : -1))));
  pick(0);
  const button = one(".motion");
  let visible = false,
    paused = reduce,
    last = 0,
    running = false;
  function tick(now) {
    running = false;
    if (!visible || paused || document.hidden) {
      last = 0;
      return;
    }
    if (!model.held && now - last >= 27) {
      const dt = last ? min(0.07, (now - last) / 1000) : 0;
      model.time += dt;
      model.spin += dt * 0.169;
      model.refresh();
      last = now;
    }
    if (model.held) last = 0;
    running = true;
    frame(tick);
  }
  function sync() {
    button.classList.toggle("off", paused);
    button.setAttribute("aria-label", paused ? "Play animation" : "Pause animation");
    if (!running && visible && !paused && !document.hidden) {
      running = true;
      frame(tick);
    }
  }
  button.onclick = () => {
    paused = !paused;
    sync();
  };
  function resume() {
    if (!document.hidden) model.refresh();
    sync();
  }
  listen(document, "visibilitychange", resume);
  listen(window, "pageshow", resume);
  intersections((entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    sync();
  }).observe(model.canvas);
  sync();
}
