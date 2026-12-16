const { abs, max, min, sin } = Math;
export default function badge({ root, one, all, reduce, frame, listen, reveal, intersections, clamp }) {
  const handle = one(".pass-handle"),
    glint = one(".ex-glint"),
    positions = all(".position"),
    symbols = all(".badge-symbol"),
    motion = one(".ex-motion"),
    stage = one(".ex-stage");
  let index = 0,
    awake = false,
    paused = reduce,
    angle = reduce ? 0 : -5,
    speed = 0,
    phase = 0,
    grab = null,
    skew = 0,
    raf = 0,
    stamp = 0,
    dragged = false;
  function reach() {
    return clamp(
      ((stage.clientWidth - handle.offsetWidth - 18) * 28) / handle.offsetHeight,
      3,
      9.5,
    );
  }
  function drawBadge() {
    const lean = paused || reduce ? 0 : sin(phase * 0.93) * 3.8;
    handle.style.transform = "rotateZ(" + angle + "deg) rotateY(" + (lean + skew) + "deg)";
    glint.setAttribute("transform", "translate(" + (angle * 8 + skew * 4 + 135) + " 0)");
  }
  function tick(t) {
    raf = 0;
    if (!awake || !root.isConnected || document.hidden || grab) return;
    const delta = stamp ? min(0.04, (t - stamp) / 1000) : 0.016;
    stamp = t;
    if (!paused) phase += delta;
    const rest = paused ? 0 : 3.55 * sin(phase * 1.24 - 0.78) + 0.87 * sin(phase * 2.09 - 1.1);
    speed += (-29 * (angle - rest) - 3.65 * speed) * delta;
    angle = clamp(angle + speed * delta, -reach(), reach());
    skew *= Math.exp(-6 * delta);
    if (paused && abs(speed) + abs(angle) + abs(skew) < 0.05) {
      angle = 0;
      skew = 0;
      speed = 0;
      drawBadge();
      return;
    }
    drawBadge();
    raf = frame(tick);
  }
  function wake() {
    stamp = 0;
    if (!raf && awake && !grab) raf = frame(tick);
  }
  intersections((entries) => {
    awake = entries[entries.length - 1].isIntersecting;
    if (awake) wake();
  }).observe(stage);
  listen(document, "visibilitychange", () => {
    if (document.hidden) grab = null;
    else wake();
  });
  listen(window, "pageshow", wake);
  function updatePause() {
    motion.classList.toggle("paused", paused);
    motion.setAttribute("aria-label", paused ? "Play badge animation" : "Pause badge animation");
  }
  motion.onclick = () => {
    paused = !paused;
    updatePause();
    wake();
  };
  updatePause();
  function changeRole(i) {
    const b = positions[i];
    positions.forEach((p, j) => p.setAttribute("aria-pressed", String(i === j)));
    symbols.forEach((p, j) => (p.style.display = i === j ? "" : "none"));
    const role = b.querySelector(".role-name").textContent,
      org = b.querySelector(".employer").textContent;
    one(".ex-role").textContent = role;
    one(".ex-org").textContent = org;
    one(".ex-count").textContent = "0" + (i + 1) + " / 03";
    one(".ex-year").textContent = b.dataset.year;
    handle.setAttribute(
      "aria-label",
      role + " at " + org + ". Drag left or activate for the next role. Drag right for the previous role.",
    );
    if (!reduce && !paused && i !== index) {
      speed = i > index ? 28 : -28;
      skew = i > index ? -32 : 32;
      wake();
    }
    index = i;
  }
  positions.forEach((b, i) => {
    b.onclick = () => {
      changeRole(i);
      if (innerHeight <= 500) reveal(handle, "end");
      else if (root.clientWidth <= 650) reveal(stage);
    };
  });
  handle.onpointerdown = (e) => {
    if (e.button !== 0 || grab) return;
    handle.setPointerCapture(e.pointerId);
    dragged = false;
    grab = { px: e.clientX, py: e.clientY, base: angle, at: e.timeStamp, id: e.pointerId };
    speed = 0;
  };
  handle.onpointermove = (e) => {
    if (!grab || e.pointerId !== grab.id || !handle.offsetHeight) return;
    const dx = e.clientX - grab.px;
    if (!dragged && e.pointerType === "touch" && abs(e.clientY - grab.py) >= abs(dx)) return;
    if (max(abs(dx), abs(e.clientY - grab.py)) > 6) dragged = true;
    if (!dragged) return;
    const next = clamp(grab.base - dx / (handle.offsetHeight * 0.014), -reach(), reach());
    speed = clamp(((next - angle) * 1000) / max(15, e.timeStamp - grab.at), -45, 45);
    angle = next;
    skew = clamp(dx * 0.12, -10, 10);
    grab.at = e.timeStamp;
    drawBadge();
  };
  function step(direction) {
    changeRole((index + direction + positions.length) % positions.length);
  }
  function release(e) {
    if (e.type === "lostpointercapture" && e.target !== handle) return;
    if (!grab || e.pointerId !== grab.id) return;
    const dx = e.clientX - grab.px;
    const dy = e.clientY - grab.py;
    const threshold = clamp(handle.offsetWidth * 0.12, 18, 40);
    if (e.timeStamp - grab.at > 70) speed = 0;
    grab = null;
    // Commit once on release. A cancelled touch may be a vertical page swipe.
    if (e.type === "pointerup" && abs(dx) >= threshold && abs(dx) > abs(dy)) {
      dragged = true;
      step(dx < 0 ? 1 : -1);
    }
    if (reduce && paused) {
      angle = 0;
      skew = 0;
      speed = 0;
      drawBadge();
    }
    wake();
  }
  handle.onpointerup = handle.onpointercancel = handle.onlostpointercapture = release;
  handle.onclick = (e) => {
    if (!dragged || e.detail === 0) step(1);
    dragged = false;
  };
  drawBadge();
  changeRole(0);
}
