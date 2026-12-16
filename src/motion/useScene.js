import { useLayoutEffect, useRef } from "react";

// Keep high-frequency canvas and pointer updates outside React's render loop.
// Every scene owns its observers, animation frames and global listeners.
export default function useScene(setup) {
  const section = useRef(null);
  useLayoutEffect(() => {
    const root = section.current;
    const frames = new Set();
    const observers = [];
    const controller = new AbortController();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const track = (observer) => {
      observers.push(observer);
      return observer;
    };
    const dispose = setup({
      root,
      one: (selector) => root.querySelector(selector),
      all: (selector) => Array.from(root.querySelectorAll(selector)),
      reduce,
      reveal(element, block) {
        const { top, bottom } = element.getBoundingClientRect();
        const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) +
          parseFloat(getComputedStyle(element).scrollMarginTop);
        block ??= element.offsetHeight + offset > innerHeight ? "start" : "center";
        if (top < offset || bottom > innerHeight)
          element.scrollIntoView({ block, behavior: reduce ? "instant" : "smooth" });
      },
      clamp: (n, min, max) => Math.min(max, Math.max(min, n)),
      intersections: (...args) => track(new IntersectionObserver(...args)),
      resizes: (callback) => track(new ResizeObserver(callback)),
      listen(target, event, callback, options) {
        target.addEventListener(event, callback, { ...options, signal: controller.signal });
      },
      frame(callback) {
        if (controller.signal.aborted) return 0;
        const id = requestAnimationFrame((time) => {
          frames.delete(id);
          callback(time);
        });
        frames.add(id);
        return id;
      },
    });
    return () => {
      controller.abort();
      observers.forEach((observer) => observer.disconnect());
      frames.forEach((id) => cancelAnimationFrame(id));
      dispose?.();
    };
  }, [setup]);
  return section;
}
