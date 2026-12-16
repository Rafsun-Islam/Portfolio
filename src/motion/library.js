export default function library({ one, all, reduce, reveal, listen }) {
  const library = one(".research"),
    book = one(".volume"),
    tabs = all(".pick-paper"),
    editions = all(".edition"),
    caption = one(".open-caption span"),
    pauseBook = one(".pause-library");
  let selected = 0,
    opened = false,
    resting = reduce,
    copyTimer;
  function resetTilt() {
    book.style.removeProperty("--yaw");
    book.style.removeProperty("--pitch");
  }
  function openBook(value) {
    opened = value;
    resetTilt();
    book.classList.toggle("is-open", opened);
    book.setAttribute("aria-expanded", String(value));
    one(".thesis-open").firstChild.textContent =
      value && selected ? "Close thesis notes " : "Open thesis notes ";
    if (value) book.setAttribute("aria-describedby", "res-text-" + selected);
    else book.removeAttribute("aria-describedby");
    caption.textContent = value ? "Close book" : "Open summary";
    book.setAttribute(
      "aria-label",
      (value ? "Close " : "Open ") + (selected ? "thesis" : "review") + " summary",
    );
  }
  function choose(i, expanded = true) {
    selected = i;
    tabs.forEach((b, j) => {
      b.setAttribute("aria-expanded", String(expanded && i === j));
      one("#" + b.getAttribute("aria-controls")).hidden = !expanded || i !== j;
      editions[j].hidden = i !== j;
    });
    openBook(false);
  }
  function pauseArt() {
    library.classList.toggle("rest", resting);
    pauseBook.classList.toggle("idle", resting);
    pauseBook.setAttribute("aria-label", resting ? "Play book animation" : "Pause book animation");
  }
  function seeBook() {
    if (library.clientWidth <= 715 || innerHeight <= 500) reveal(book);
  }
  book.onclick = one(".open-caption").onclick = () => openBook(!opened);
  one(".library-cycle").onclick = () => choose(1 - selected);
  one(".thesis-open").onclick = () => {
    openBook(!opened);
    seeBook();
  };
  tabs.forEach(
    (b, i) =>
      (b.onclick = () => {
        const panel = one("#" + b.getAttribute("aria-controls"));
        if (i === selected) {
          panel.hidden = !panel.hidden;
          b.setAttribute("aria-expanded", String(!panel.hidden));
        } else {
          choose(i);
        }
        if (!panel.hidden) reveal(panel, "nearest");
      }),
  );
  pauseBook.onclick = () => {
    resting = !resting;
    pauseArt();
  };
  book.onpointermove = (e) => {
    if (reduce || opened || resting || e.pointerType !== "mouse") return;
    const r = book.getBoundingClientRect();
    if (!r.width || !r.height) return;
    book.style.setProperty("--yaw", ((e.clientX - r.left) / r.width - 0.5) * 42 + "deg");
    book.style.setProperty("--pitch", (0.5 - (e.clientY - r.top) / r.height) * 24 + "deg");
  };
  book.onpointerleave = resetTilt;
  library.onkeydown = (e) => {
    if (e.key === "Escape" && opened) openBook(false);
  };
  one(".doi-copy").onclick = async () => {
    const doi = "10.3390/biomedinformatics5030046",
      msg = one(".doi-status");
    let done = false;
    try {
      await navigator.clipboard.writeText(doi);
      done = true;
    } catch {
      msg.textContent = doi;
      const r = document.createRange();
      r.selectNodeContents(msg);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(r);
      try {
        done = document.execCommand("copy");
      } catch {}
      if (done) selection.removeAllRanges();
    }
    clearTimeout(copyTimer);
    if (done) {
      msg.textContent = "DOI copied";
      copyTimer = setTimeout(() => (msg.textContent = ""), 2200);
    }
  };
  const compact = matchMedia("(max-width: 715px) and (max-height: 850px), (max-height: 520px)");
  choose(0, !compact.matches);
  listen(compact, "change", () => {
    if (!opened) choose(selected, !compact.matches);
  });
  pauseArt();
  return () => clearTimeout(copyTimer);
}
