export default function navigation({ root, one, all, listen, resizes, frame }) {
  const main = document.querySelector("main");
  const row = one(".nm-row");
  const menu = one(".nm-toggle");
  const close = one(".md-dismiss");
  const layer = one(".md-layer");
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
  function update(resized = false) {
    pending = false;
    const edge = root.offsetHeight + Math.min(innerHeight * 0.28, 200);
    const atEnd = document.documentElement.scrollHeight - innerHeight - scrollY < 3;
    const next = atEnd
      ? links.length - 1
      : Math.max(0, sections.findLastIndex((section) => section.getBoundingClientRect().top <= edge));
    root.classList.toggle("nm-stuck", window.scrollY > 1);
    if (!resized && next === active) return;
    active = next;
    links.forEach((link, i) => {
      if (active === i) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    underline(links[active]);
  }
  function toggle(show, restore = true) {
    if (show && layer.hidden) {
      // Establish the closed position before starting the first slide-in.
      layer.hidden = false;
      drawer.getBoundingClientRect();
    }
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
    update(true);
  }
  menu.onclick = () => toggle(true);
  close.onclick = one(".md-shade").onclick = one(".md-resume").onclick = () => toggle(false);
  links.forEach((link) => {
    link.onpointerenter = link.onfocus = () => underline(link);
  });
  // Let the browser handle fragment history and focus. Only animate this navigation.
  for (const link of all('a[href^="#"]')) {
    link.onclick = (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      if (opened) toggle(false);
      document.documentElement.classList.add("nav-scroll");
      frame(() => document.documentElement.classList.remove("nav-scroll"));
    };
  }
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

  listen(
    window,
    "scroll",
    () => {
      if (!pending) {
        pending = true;
        frame(() => update());
      }
    },
    { passive: true },
  );
  listen(window, "resize", resize);
  resizes(resize).observe(root);
  resize();
  return () => {
    document.documentElement.classList.remove("nav-scroll");
    document.documentElement.style.removeProperty("--nm-h");
    toggle(false, false);
    if (compact) row.append(nav);
  };
}
