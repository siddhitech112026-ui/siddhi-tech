import { useEffect, useLayoutEffect, useRef } from "react";
import { readMode, watchMode } from "./preferences";
import { flushSync } from "react-dom";
import { useLocation, useNavigate, useNavigationType } from "react-router-dom";

const positions = new Map();
let lastEntry;
let scroller;
let transition;
let commitShared;
const mode = () => document.documentElement.dataset.motion;

export function scrollToTop() {
  const immediate = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (scroller) scroller.scrollTo(0, { immediate });
  else window.scrollTo({ top: 0, behavior: immediate ? "instant" : "smooth" });
}

export function MotionController() {
  const navigate = useNavigate();
  useLayoutEffect(() => {
    const root = document.documentElement;
    const restoration = history.scrollRestoration;
    history.scrollRestoration = "manual";
    let generation = 0;
    function visibility() {
      root.toggleAttribute("data-motion-paused", document.hidden);
      if (document.hidden || document.querySelector("dialog[open]"))
        scroller?.stop();
      else scroller?.start();
    }
    function configure() {
      const version = ++generation;
      scroller?.destroy();
      scroller = undefined;
      root.dataset.motion = readMode();
      if (mode() !== "full") transition?.skipTransition();
      if (mode() === "full")
        import("lenis")
          .then(({ default: Lenis }) => {
            if (version !== generation) return;
            scroller = new Lenis({
              autoRaf: true,
              prevent: (node) => node.closest?.("dialog,select,textarea"),
            });
            visibility();
          })
          .catch(() => {});
    }
    configure();
    const dialog = document.querySelector("dialog");
    const observer = new MutationObserver(visibility);
    if (dialog)
      observer.observe(dialog, { attributes: true, attributeFilter: ["open"] });
    visibility();
    const unwatch = watchMode(configure);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      ++generation;
      scroller?.destroy();
      scroller = undefined;
      observer.disconnect();
      history.scrollRestoration = restoration;
      unwatch();
      document.removeEventListener("visibilitychange", visibility);
      delete root.dataset.motion;
    };
  }, []);
  useEffect(() => {
    function cancelShared() {
      transition?.skipTransition();
      commitShared?.resolve();
      transition = undefined;
      commitShared = undefined;
      document.documentElement.classList.remove("sharing-service", "gallery-transition");
      document.documentElement.style.removeProperty("--shared-image");
    }
    function shared(event) {
      if (
        event.button ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.shiftKey ||
        event.defaultPrevented
      )
        return;
      if (!event.target.closest?.("a[href]")) return;
      cancelShared();
      if (lastEntry) positions.set(lastEntry.key, window.scrollY);
      const link = event.target.closest?.("a[href]");
      if (!link || link.origin !== window.location.origin ||
          link.pathname === window.location.pathname || link.target && link.target !== "_self" ||
          link.hasAttribute("download") || link.hasAttribute("data-no-transition") ||
          mode() === "reduced" || !document.startViewTransition) return;
      const card = link.closest(".service-card");
      const image = mode() === "full" && link.pathname.startsWith("/services/")
        ? card?.querySelector(".service-media") : null;
      const name = image ? "service-" + link.pathname.split("/").pop() : null;
      event.preventDefault();
      if (image) {
        image.style.viewTransitionName = name;
        document.documentElement.style.setProperty("--shared-image", name);
        document.documentElement.classList.add("sharing-service");
      } else {
        document.documentElement.classList.add("gallery-transition");
      }
      const current = document.startViewTransition(async () => {
        if (transition !== current) return;
        let timer;
        const committed = new Promise((resolve) => {
          commitShared = { path: link.pathname, resolve };
          timer = setTimeout(resolve, 450);
        });
        flushSync(() => navigate(link.pathname + link.search + link.hash));
        await committed;
        clearTimeout(timer);
      });
      transition = current;
      current.finished.finally(() => {
        if (image && image.style.viewTransitionName === name)
          image.style.viewTransitionName = "";
        if (transition === current) {
          commitShared = undefined;
          document.documentElement.style.removeProperty("--shared-image");
          transition = undefined;
          document.documentElement.classList.remove("sharing-service", "gallery-transition");
        }
      });
    }
    document.addEventListener("click", shared, true);
    window.addEventListener("popstate", cancelShared);
    return () => {
      document.removeEventListener("click", shared, true);
      window.removeEventListener("popstate", cancelShared);
    };
  }, [navigate]);
  return null;
}

// Lives inside Suspense so measurement, focus and hash targets use the committed page.
export function RouteMotion() {
  const location = useLocation();
  const action = useNavigationType();
  const animation = useRef();
  useLayoutEffect(() => {
    const main = document.getElementById("main");
    const changed = lastEntry && lastEntry.pathname !== location.pathname;
    const saved = positions.get(location.key);
    const anchor =
      location.hash && document.getElementById(location.hash.slice(1));
    function jump(y) {
      if (scroller) {
        scroller.resize();
        scroller.scrollTo(y, { immediate: true, force: true });
      } else window.scrollTo({ top: y, behavior: "instant" });
    }
    if (action === "POP" && saved !== undefined) jump(saved);
    else if (anchor) anchor.scrollIntoView({ behavior: "instant" });
    else if (changed) jump(0);
    if (changed) {
      main.focus({ preventScroll: true });
      if (mode() !== "reduced" && !transition && main.animate) {
        const tokens = getComputedStyle(main);
        animation.current = main.animate(
          [
            { opacity: 0.55, translate: mode() === "full" ? "0 10px" : "none" },
            { opacity: 1, translate: "none" },
          ],
          {
            duration: parseFloat(
              tokens.getPropertyValue(
                mode() === "full" ? "--motion-medium" : "--motion-normal",
              ),
            ),
            easing: tokens.getPropertyValue("--ease-enter").trim(),
          },
        );
      }
    }
    if (commitShared?.path === location.pathname) commitShared.resolve();
    lastEntry = location;
    const remember = () => {
      positions.set(location.key, window.scrollY);
      if (positions.size > 120) positions.delete(positions.keys().next().value);
    };
    remember();
    window.addEventListener("scroll", remember, { passive: true });
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const cancel = () => animation.current?.cancel();
    reduce.addEventListener("change", cancel);
    return () => {
      window.removeEventListener("scroll", remember);
      reduce.removeEventListener("change", cancel);
      cancel();
    };
  }, [location, action]);
  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (target.matches(".belt"))
            target.toggleAttribute("data-offscreen", !isIntersecting);
          else if (isIntersecting) {
            target.classList.add("motion-enter");
            observer.unobserve(target);
          }
        }
      },
      { threshold: 0.06 },
    );
    document
      .querySelectorAll(
        "main h2, .service-card, .pc-card, .timeline li, .belt, footer .foot-bottom",
      )
      .forEach((el) => {
        if (
          el.matches(".belt") ||
          (!el.parentElement.closest(".service-card,.pc-card") &&
            el.getBoundingClientRect().top >= innerHeight)
        )
          observer.observe(el);
      });
    return () => observer.disconnect();
  }, [location.pathname, location.search]);
  return null;
}
