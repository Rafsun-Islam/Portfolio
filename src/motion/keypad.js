import { projects } from "../data";
const { abs } = Math;
export default function keypad({ root, one, all, reduce, listen, reveal, intersections }) {
  const pad = one(".instrument"),
    stage = one(".pad-stage"),
    unit = one(".device"),
    keys = all(".keys-tray .switch"),
    heads = all(".sk-row"),
    names = all(".tool-line span"),
    dial = one(".sk-dial"),
    play = one(".sk-play"),
    displayKey = one(".sk-display strong"),
    proof = one(".desk .proof"),
    use = one(".use-label");
  const bank = [
      ["React", "Property listings", 1],
      ["JavaScript", "Bus ticketing", 2],
      ["Vite", "Frontend build", 1],
      ["Tailwind CSS", "Responsive layouts", null],
      ["C#", "Document tracking", 0],
      [".NET", "Pickup booking", 0],
      ["Node.js", "APIs with Express", null],
      ["PHP", "Passenger booking", 2],
      ["Flutter", "Mobile UI & API integration", null],
      ["Dart", "App state management", null],
      ["Java", "Account management", 3],
      ["OOP", "Object-oriented design", 3],
      ["Python", "Radiology report generation", 5],
      ["MySQL", "Ticket database", 2],
      ["SQL Server", "Delivery records", 0],
      ["Networking", "Routing, DHCP & DNS", 4],
    ],
    sequence = [0, 4, 8, 12, 1, 7, 10, 14, 2, 6, 9, 13, 3, 5, 11, 15];
  let current = 0,
    playing = !reduce,
    visible = false,
    waiting = false,
    tick = 0,
    angle = -42;
  function watch() {
    clearTimeout(tick);
    if (visible && playing && !waiting && !document.hidden)
      tick = setTimeout(() => {
        if (!root.isConnected) return;
        selectKey(sequence[(sequence.indexOf(current) + 1) % 16]);
      }, 4250);
  }
  function selectKey(i, animate = true, step = 1) {
    current = i;
    const [name, role, project] = bank[i],
      category = Math.floor(i / 4);
    keys.forEach((k, j) => {
      k.setAttribute("aria-pressed", String(j === i));
      names[j].classList.toggle("lit", j === i);
    });
    heads.forEach((b, j) => b.setAttribute("aria-pressed", String(category === j)));
    if (animate && !reduce) {
      keys[i].firstElementChild.animate?.(
        [
          { transform: "translateY(-.7cqw)" },
          { transform: "translateY(1.22cqw)", offset: 0.36 },
          { transform: "translateY(-.38cqw)", offset: 0.77 },
          { transform: "translateY(0)" },
        ],
        { duration: 380, easing: "ease-out" },
      );
      angle += step * 22.5;
      dial.style.setProperty("--dial", angle + "deg");
      displayKey.animate?.(
        [
          { opacity: 0.1, transform: "translateY(12%)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 270 },
      );
    }
    displayKey.textContent = name;
    displayKey.style.fontSize =
      (name.length > 8 ? "3.75" : name.length > 6 ? "4.12" : "4.8") + "cqw";
    one("#sk-example").setAttribute("aria-live", playing ? "off" : "polite");
    proof.hidden = project === null;
    proof.firstElementChild.textContent =
      project === null ? "" : project === 5 ? "Radiology thesis" : projects[project].name;
    use.textContent = project === null ? name + " · " + role : name + " in";
    proof.setAttribute("aria-label", "View " + proof.firstElementChild.textContent);
    proof.dataset.work = String(project);
    play.setAttribute(
      "aria-label",
      playing ? "Pause automatic key presses" : "Play automatic key presses",
    );
    pad.classList.toggle("hold", !playing);
    watch();
  }
  function press(i, step = 1) {
    playing = false;
    selectKey((i + 16) % 16, true, step);
  }
  selectKey(0, false);
  const more = one(".sk-more");
  listen(more, "toggle", () => {
    if (more.open) reveal(more, "nearest");
  });
  keys.forEach((k, i) => {
    k.onclick = () => press(i);
    k.onkeydown = (e) => {
      const d = { ArrowUp: -4, ArrowDown: 4, ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (d) {
        e.preventDefault();
        press(i + d);
        keys[current].focus({ preventScroll: true });
      }
    };
  });
  heads.forEach(
    (b, j) =>
      (b.onclick = (e) => {
        const spot = names.indexOf(e.target);
        press(spot !== -1 ? spot : j * 4 + (Math.floor(current / 4) === j ? (current + 1) % 4 : 0));
        if (innerHeight <= 500) reveal(unit);
        else if (one(".desk").clientWidth <= 700) reveal(pad);
      }),
  );
  play.onclick = () => {
    playing = !playing;
    selectKey(playing ? sequence[(sequence.indexOf(current) + 1) % 16] : current, playing);
  };
  let drag = null,
    moved = false;
  dial.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
    moved = false;
    dial.setPointerCapture(e.pointerId);
  };
  dial.onpointermove = (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    const dx = e.clientX - drag.x;
    if (!moved && e.pointerType === "touch" && abs(e.clientY - drag.y) >= abs(dx)) return;
    if (abs(dx) >= 13) {
      moved = true;
      const step = Math.sign(dx);
      press(current + step, step);
      drag.x = e.clientX;
    }
  };
  dial.onpointercancel =
    dial.onpointerup =
    dial.onlostpointercapture =
      (e) => {
        if (drag?.id !== e.pointerId || (e.type === "lostpointercapture" && e.target !== dial)) return;
        drag = null;
      };
  dial.onclick = (e) => {
    if (!moved || !e.detail) press(current + 1);
    moved = false;
  };
  proof.onclick = () => {
    const n = Number(proof.dataset.work);
    if (!Number.isInteger(n)) return;
    const research = n === 5;
    if (research) {
      const thesis = document.querySelectorAll(".pick-paper")[1];
      if (thesis.getAttribute("aria-expanded") !== "true") thesis.click();
    } else document.querySelectorAll(".select-work")[n].click();
    document
      .querySelector(research ? "#research" : "#projects")
      .scrollIntoView({ block: "start" });
  };
  const line = one("#sk-example");
  line.onpointerenter = line.onfocusin = () => {
    waiting = true;
    watch();
  };
  line.onpointerleave = line.onfocusout = () => {
    waiting = false;
    watch();
  };
  if (!reduce) {
    stage.onpointermove = (e) => {
      if (e.pointerType !== "mouse") return;
      const r = stage.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const x = (e.clientX - r.left) / r.width - 0.5,
        y = (e.clientY - r.top) / r.height - 0.5;
      unit.style.setProperty("--swivel", -4 + x * 9 + "deg");
      unit.style.setProperty("--lean", 22 - y * 8 + "deg");
    };
    stage.onpointerleave = () => {
      unit.style.removeProperty("--lean");
      unit.style.removeProperty("--swivel");
    };
  }
  intersections(
    (entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      watch();
    },
    { threshold: 0.15 },
  ).observe(pad);
  listen(document, "visibilitychange", () => {
    if (document.hidden) drag = null;
    watch();
  });
  listen(window, "pageshow", watch);
  return () => clearTimeout(tick);
}
