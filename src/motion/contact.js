export default function contact({ one, all, reduce, reveal, resizes }) {
  const art = one(".post-button"),
    letterspace = one(".letterspace"),
    editor = one("#rt-letter"),
    start = one(".begin-mail"),
    close = one(".close-form"),
    copy = one(".copy-address"),
    addr = one(".my-address"),
    nameInput = one("[name=name]"),
    feedback = one(".copy-feedback"),
    status = one(".mail-status");
  let back = start,
    notifyTimer;
  function compose(open, source) {
    if (open) back = source;
    editor.hidden = !open;
    art.hidden = open;
    start.setAttribute("aria-expanded", String(open));
    art.setAttribute("aria-expanded", String(open));
    start.querySelector("span").textContent = open ? "Close form" : "Write a message";
    if (open) {
      nameInput.focus({ preventScroll: true });
      // The form scales as it opens. Its wrapper already has the final dimensions.
      reveal(letterspace);
    } else back.focus({ preventScroll: true });
  }
  start.onclick = () => compose(editor.hidden, start);
  resizes(() => {
    if (editor.hidden || !status.textContent) return;
    const form = editor.getBoundingClientRect();
    if (form.top < innerHeight && form.bottom > 0) reveal(status, "nearest");
  }).observe(status);
  art.onclick = () => compose(true, art);
  close.onclick = () => compose(false);
  editor.onkeydown = (e) => {
    if (e.key === "Escape") compose(false);
  };
  copy.onclick = async () => {
    let copied = false;
    try {
      await navigator.clipboard.writeText(addr.textContent);
      copied = true;
    } catch {
      const pick = window.getSelection(),
        range = document.createRange();
      range.selectNodeContents(addr);
      pick.removeAllRanges();
      pick.addRange(range);
      try {
        copied = document.execCommand("copy");
      } catch {}
      if (copied) pick.removeAllRanges();
    }
    clearTimeout(notifyTimer);
    feedback.textContent = copied ? "Email copied" : "Address selected · Copy with Ctrl/Cmd + C";
    notifyTimer = setTimeout(() => (feedback.textContent = ""), copied ? 1900 : 4600);
  };
  art.onpointermove = (e) => {
    if (reduce || e.pointerType === "touch") return;
    const r = art.getBoundingClientRect();
    if (!r.width || !r.height) return;
    art.style.setProperty("--tiltx", (0.5 - (e.clientY - r.top) / r.height) * 15 + "deg");
    art.style.setProperty("--tilty", ((e.clientX - r.left) / r.width - 0.5) * 22 + "deg");
  };
  art.onpointerleave = () => {
    art.style.removeProperty("--tiltx");
    art.style.removeProperty("--tilty");
  };
  function clock() {
    const t = new Date().toLocaleTimeString("en-GB", {
      timeZone: "Asia/Dhaka",
      hour: "2-digit",
      minute: "2-digit",
    });
    all("time").forEach((a) => (a.textContent = t));
  }
  clock();
  const timer = setInterval(clock, 30000);
  return () => {
    clearInterval(timer);
    clearTimeout(notifyTimer);
  };
}
