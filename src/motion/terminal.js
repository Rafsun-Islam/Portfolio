import { personal, projects } from "../data";
export default function terminal({ root, one, all, reduce, listen, intersections, reveal }) {
  const shell = one(".term"),
    transcript = one(".termtext"),
    pause = one(".term-pause"),
    again = one(".term-replay"),
    prompt = one(".prompt input"),
    result = one(".term-result");
  const blocks = all(".cmdblock").map((b) => {
    const btn = b.querySelector(".command"),
      txt = btn.querySelector("span");
    return {
      block: b,
      btn,
      txt,
      name: txt.textContent,
      output: b.querySelector(".response"),
      rows: Array.from(b.querySelectorAll(".response>div")),
    };
  });
  let paused = false,
    inView = false,
    work = [],
    handle = 0,
    started = false;
  function schedule() {
    clearTimeout(handle);
    if (!work.length || paused || !inView || document.hidden) return;
    handle = setTimeout(() => {
      if (!root.isConnected) return;
      work.shift().action();
      schedule();
    }, work[0].ms);
  }
  function controls() {
    shell.classList.toggle("paused", paused);
    pause.disabled = !work.length;
    pause.setAttribute("aria-label", paused ? "Resume typing" : "Pause typing");
  }
  function reset() {
    clearTimeout(handle);
    work = [];
    paused = false;
    blocks.forEach(({ btn, txt, name, rows, output }) => {
      btn.classList.remove("pending", "typing");
      txt.textContent = name;
      output.classList.remove("pending");
      rows.forEach((el) => el.classList.remove("pending", "line-in"));
    });
    controls();
  }
  function runLines(index = -1) {
    started = true;
    reset();
    result.hidden = true;
    transcript.hidden = false;
    blocks.forEach(({ block }, i) => {
      if (index === -1 || index === i) block.hidden = false;
    });
    if (reduce) {
      if (index >= 0) {
        result.hidden = false;
        result.textContent = blocks[index].name + " · Output shown above.";
      }
      return;
    }
    const task = (ms, action) => work.push({ ms, action });
    blocks.forEach(({ btn, txt, name, output, rows }, j) => {
      if (index !== -1 && j !== index) return;
      btn.classList.add("pending");
      txt.textContent = "";
      output.classList.add("pending");
      rows.forEach((el) => el.classList.add("pending"));
      task(j && index === -1 ? 300 : 20, () => {
        btn.classList.remove("pending");
        btn.classList.add("typing");
      });
      for (let k = 1; k <= name.length; k++)
        task(44 + ((k * 13) % 35), () => (txt.textContent = name.slice(0, k)));
      task(115, () => {
        btn.classList.remove("typing");
        output.classList.remove("pending");
      });
      rows.forEach((el, i) =>
        task(i ? (j === 2 ? 265 : 116) : 10, () => {
          el.classList.remove("pending");
          el.classList.add("line-in");
        }),
      );
    });
    task(150, controls);
    controls();
    schedule();
  }
  function enter() {
    if (!started) {
      started = true;
      runLines();
    } else schedule();
  }
  const observer = intersections(
    (entries) => {
      inView = entries[entries.length - 1].isIntersecting;
      if (inView) enter();
      else schedule();
    },
    { threshold: 0 },
  );
  observer.observe(shell);
  const scholarships = one(".education details");
  listen(scholarships, "toggle", () => {
    if (scholarships.open) reveal(scholarships, "nearest");
  });
  listen(document, "visibilitychange", schedule);
  listen(window, "pageshow", schedule);
  pause.onclick = () => {
    paused = !paused;
    controls();
    schedule();
  };
  again.onclick = () => {
    started = true;
    prompt.value = "";
    runLines();
  };
  blocks.forEach(({ btn }, i) => (btn.onclick = () => runLines(i)));
  prompt.onkeydown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      e.stopPropagation();
      submit(e);
    }
  };
  one(".prompt button").onclick = submit;
  function submit(e) {
    started = true;
    e.preventDefault();
    const cmd = prompt.value.trim().toLowerCase().replace(/ +/g, " ");
    prompt.value = "";
    const i = blocks.findIndex((b) => b.name === cmd);
    if (i >= 0 || cmd === "replay") {
      runLines(i);
      if (i >= 0) reveal(blocks[i].block);
      return;
    }
    reset();
    result.replaceChildren();
    result.hidden = false;
    if (cmd === "clear") {
      transcript.hidden = true;
      blocks.forEach(({ block }) => (block.hidden = true));
      result.hidden = true;
      prompt.focus({ preventScroll: true });
      return;
    }
    if (cmd === "education") {
      result.textContent = "BRAC University · MSCCSE · Oct 2026 – Ongoing";
      result.append(
        document.createElement("br"),
        "East West University · B.Sc. in CSE · 2025 · CGPA 3.91 / 4.00",
      );
    } else if (cmd === "projects") {
      result.textContent = projects.map((p) => p.name).join(" · ");
    } else if (cmd === "contact") {
      const a = document.createElement("a");
      a.href = "#contact";
      a.textContent = personal.email;
      result.append(a);
    } else if (cmd === "help" || !cmd)
      result.textContent =
        "whoami · cat skills.json · npm run hire-ready · education · projects · contact · replay · clear";
    else result.textContent = "Unknown command. Type help to see the list.";
    reveal(one(".prompt"), "end");
  }
  if (reduce) {
    pause.hidden = true;
    again.hidden = true;
  }
  return () => {
    clearTimeout(handle);
    reset();
  };
}
