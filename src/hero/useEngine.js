import { useEffect, useRef } from "react";
import { duration, phaseAt, phases } from "./phases";
export function useEngine(root, compact, setPhase, setPlaying) {
  const api = useRef(null),
    memory = useRef({ time: null, paused: false });
  useEffect(() => {
    const el = root.current,
      media = matchMedia("(prefers-reduced-motion: reduce)"),
      fine = matchMedia("(hover:hover) and (pointer:fine)");
    let disposed = false,
      visible = false,
      tl,
      ctx,
      frame = 0,
      active = -1;
    const state = memory.current,
      bars = [...el.querySelectorAll(".bt-track i")];
    const update = () => {
      if (!tl) return;
      const t = tl.time(),
        idx = Math.max(0, phaseAt(t));
      state.time = t;
      if (idx !== active) {
        active = idx;
        setPhase(idx);
      }
      for (let i = 0; i < bars.length; i++) {
        const start = phases[i].start,
          end = phases[i + 1]?.start ?? duration;
        bars[i].style.transform =
          "scaleX(" +
          Math.max(0, Math.min(1, (t - start) / (end - start))) +
          ")";
      }
    };
    const sync = () => {
      if (!tl) return;
      const play = visible && !document.hidden && !state.paused;
      tl.paused(!play);
      setPlaying(play);
      el.dataset.playback = play ? "playing" : "paused";
    };
    const select = (i) => {
      state.paused = true;
      tl?.time(phases[i].inspect);
      update();
      sync();
    };
    const resetDepth = () => {
      cancelAnimationFrame(frame);
      for (const key of ["rx", "ry", "dx", "dy"])
        el.style.removeProperty("--bt-" + key);
    };
    const changeMotion = () => {
      if (media.matches) {
        state.paused = true;
        tl?.time(phases[5].inspect);
        resetDepth();
        update();
      }
      sync();
    };
    const pointer = (e) => {
      if (
        media.matches ||
        !fine.matches ||
        !visible ||
        e.pointerType === "touch"
      )
        return;
      const r = el.getBoundingClientRect(),
        x = (e.clientX - r.left) / r.width - 0.5,
        y = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty("--bt-rx", x * 4 + "deg");
        el.style.setProperty("--bt-ry", -y * 4 + "deg");
        el.style.setProperty("--bt-dx", x * 5 + "px");
        el.style.setProperty("--bt-dy", y * 5 + "px");
      });
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.22;
        if (!visible) resetDepth();
        sync();
      },
      { threshold: [0, 0.22] },
    );
    observer.observe(el);
    document.addEventListener("visibilitychange", sync);
    media.addEventListener("change", changeMotion);
    const stage = el.querySelector(".bt-stage");
    stage.addEventListener("pointermove", pointer);
    stage.addEventListener("pointerleave", resetDepth);
    Promise.all([import("gsap"), import("./transformationTimeline")]).then(
      ([{ gsap }, { buildTimeline }]) => {
        if (disposed) return;
        ctx = gsap.context(() => {
          tl = buildTimeline(gsap, el, compact);
        }, el);
        const initial = state.time ?? (media.matches ? phases[5].inspect : 0);
        if (media.matches && state.time === null) state.paused = true;
        tl.time(initial);
        tl.eventCallback("onUpdate", update);
        update();
        api.current = {
          select,
          toggle() {
            state.paused = !state.paused;
            sync();
          },
          restart() {
            state.paused = media.matches;
            tl.time(media.matches ? phases[0].inspect : 0);
            update();
            sync();
          },
        };
        el.dataset.ready = "true";
        sync();
      },
    );
    return () => {
      disposed = true;
      api.current = null;
      delete el.dataset.ready;
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      media.removeEventListener("change", changeMotion);
      stage.removeEventListener("pointermove", pointer);
      stage.removeEventListener("pointerleave", resetDepth);
      resetDepth();
      if (tl) tl.eventCallback("onUpdate", null);
      ctx?.revert();
    };
  }, [root, compact, setPhase, setPlaying]);
  return api;
}
