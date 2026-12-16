export default function navigation({ root, one, all, listen, resizes, frame }) {
  const main = document.querySelector("main");
  const row = one(".nm-row");
  const menu = one(".nm-toggle");
  const close = one(".md-dismiss");
  const drawer = one(".md-drawer");
  const tail = one(".md-tail");
  const nav = one("nav");
  const links = all("nav a");
  const sections = links.map((link) => document.getElementById(link.hash.slice(1)));
  let compact,
    opened = false,
    active = 0,
    pending = false,
    gesture;
  function underline(link) {
    if (compact) return;
    nav.style.setProperty("--nm-width", link.offsetWidth + "px");
    nav.style.setProperty("--nm-left", link.offsetLeft + "px");
  }
  function update() {
    pending = false;
    root.classList.toggle("nm-stuck", window.scrollY > 1);
    const edge = root.offsetHeight + Math.min(innerHeight * 0.28, 200);
    active = sections.findLastIndex((section) => section.getBoundingClientRect().top <= edge);
    if (active < 0) active = 0;
    if (document.documentElement.scrollHeight - innerHeight - scrollY < 3)
      active = links.length - 1;
    links.forEach((link, i) => {
      if (active === i) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    underline(links[active]);
  }
  function toggle(show, restore = true) {
    opened = show;
    root.classList.toggle("nm-open", opened);
    document.documentElement.classList.toggle("menu-open", opened);
    menu.setAttribute("aria-expanded", String(opened));
    main.inert = row.inert = opened;
    drawer.inert = !opened;
    if (!opened) gesture = null;
    if (opened) close.focus({ preventScroll: true });
    else if (restore && compact) menu.focus({ preventScroll: true });
  }
  function resize() {
    const small = getComputedStyle(menu).display !== "none";
    if (small !== compact) {
      compact = small;
      toggle(false, false);
      if (compact) tail.before(nav);
      else one(".nm-cv").before(nav);
    }
    drawer.classList.toggle("md-short", innerHeight < 570);
    drawer.classList.toggle("md-flat", innerHeight < 472);
    document.documentElement.style.setProperty("--nm-h", root.offsetHeight + "px");
    update();
  }
  menu.onclick = () => toggle(true);
  close.onclick = one(".md-shade").onclick = one(".md-resume").onclick = () => toggle(false);
  links.forEach((link) => {
    link.onpointerenter = link.onfocus = () => underline(link);
    link.onclick = () => {
      if (opened) toggle(false);
    };
  });
  nav.onpointerleave = nav.onfocusout = () => underline(links[active]);
  listen(document, "keydown", (event) => {
    if (!opened) return;
    if (event.key === "Escape") toggle(false);
    if (event.key !== "Tab") return;
    const last = one(".md-resume");
    if (document.activeElement === (event.shiftKey ? close : last)) {
      event.preventDefault();
      (event.shiftKey ? last : close).focus();
    }
  });
  listen(drawer, "pointerdown", (e) => {
    if (e.isPrimary && e.button === 0)
      gesture = { id: e.pointerId, x: e.clientX, y: e.clientY, time: e.timeStamp };
  });
  listen(drawer, "pointermove", (e) => {
    if (e.pointerId !== gesture?.id) return;
    const dx = e.clientX - gesture.x;
    if (!gesture.drag) {
      if (Math.abs(e.clientY - gesture.y) > 12) {
        gesture = null;
        return;
      }
      if (dx < 9) return;
      gesture.drag = true;
      drawer.setPointerCapture(e.pointerId);
      drawer.classList.add("md-moving");
    }
    drawer.style.setProperty("--slide", Math.max(0, dx) + "px");
  });
  function release(e) {
    if (e.pointerId !== gesture?.id) return;
    // A touched link loses its implicit capture when the drawer takes over.
    if (e.type === "lostpointercapture" && e.target !== drawer) return;
    const dx = e.clientX - gesture.x;
    if (
      e.type === "pointerup" &&
      gesture.drag &&
      (dx > drawer.offsetWidth * 0.26 || (dx > 35 && e.timeStamp - gesture.time < 240))
    )
      toggle(false);
    gesture = null;
    drawer.classList.remove("md-moving");
    drawer.style.removeProperty("--slide");
  }
  for (const event of ["pointerup", "pointercancel", "lostpointercapture"])
    listen(drawer, event, release);

  // Short gestures can fall back to the current CSS snap point. Only advance
  // from an edge so expanded sections still scroll through all their content.
  function adjacent(direction) {
    const rect = sections[active].getBoundingClientRect();
    const edge = direction > 0 ? rect.bottom - innerHeight : rect.top - root.offsetHeight;
    return Math.abs(edge) <= 2 ? sections[active + direction] : null;
  }
  function advance(target, direction) {
    target.scrollIntoView({ block: direction > 0 ? "start" : "end" });
  }
  function nativeScroll(e) {
    return (
      opened || e.defaultPrevented || window.visualViewport?.scale > 1 ||
      e.target.closest?.("textarea, .sk-dial")
    );
  }

  const threshold = 32;
  let distance = 0, lastWheel = 0, snapStarted = -Infinity;
  function onWheel(e) {
    if (
      nativeScroll(e) || e.ctrlKey || e.metaKey || e.shiftKey ||
      Math.abs(e.deltaX) >= Math.abs(e.deltaY) || !e.cancelable
    ) return;
    const direction = Math.sign(e.deltaY);
    const delta = e.deltaMode === 0 ? e.deltaY : direction * threshold;
    const gap = e.timeStamp - lastWheel;
    lastWheel = e.timeStamp;
    const elapsed = e.timeStamp - snapStarted;
    if (gap > 250 || direction !== Math.sign(distance)) distance = 0;
    // Ignore the fading tail of a trackpad swipe, but let sustained wheel input continue.
    if (elapsed < 480 || (Math.abs(distance) >= threshold && Math.abs(delta) < threshold)) {
      e.preventDefault();
      return;
    }
    const target = adjacent(direction);
    if (!target) return;
    e.preventDefault();
    distance += delta;
    if (Math.abs(distance) < threshold) return;
    snapStarted = e.timeStamp;
    advance(target, direction);
  }
  listen(window, "wheel", onWheel, { passive: false });

  let swipe;
  listen(window, "touchstart", (e) => {
    swipe = null;
    if (nativeScroll(e) || e.touches.length !== 1) return;
    const { clientX: x, clientY: y } = e.touches[0];
    swipe = { x, y, next: adjacent(1), previous: adjacent(-1) };
  }, { passive: true });
  listen(window, "touchend", (e) => {
    if (!swipe || e.touches.length || nativeScroll(e)) return;
    const { clientX, clientY } = e.changedTouches[0];
    const dy = swipe.y - clientY;
    const target = dy > 0 ? swipe.next : swipe.previous;
    if (target && Math.abs(dy) > Math.max(48, Math.abs(swipe.x - clientX)))
      advance(target, Math.sign(dy));
  }, { passive: true });
  listen(
    window,
    "scroll",
    () => {
      if (!pending) {
        pending = true;
        frame(update);
      }
    },
    { passive: true },
  );
  listen(window, "resize", resize);
  resizes(resize).observe(root);
  resize();
  return () => {
    document.documentElement.style.removeProperty("--nm-h");
    toggle(false, false);
    if (compact) row.append(nav);
  };
}
