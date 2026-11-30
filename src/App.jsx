import React, { useEffect, useRef, useState } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Home from "./Beyond";
import { Pricing } from "./Pricing";
import { services } from "./catalogue";
import { lazy, Suspense, Component } from "react";
import { ContactLinks } from "./ContactLinks";
import { env, safeUrl } from "./content";
import { navigation, metadata } from "./meta";
const pageNames = [
  "About",
  "Industries",
  "Services",
  "Detail",
  "Process",
  "Legal",
  "Missing",
];
const lazyPages = Object.fromEntries(
  pageNames.map((name) => [
    name,
    lazy(() => import("./Pages").then((module) => ({ default: module[name] }))),
  ]),
);
import ContactPage from "./Contact";
class PageBoundary extends Component {
  state = { error: false };
  static getDerivedStateFromError() {
    return { error: true };
  }
  render() {
    return this.state.error ? (
      <section className="wrap page-intro">
        <h1>Page unavailable.</h1>
        <p>Please reload this page to try again.</p>
        <button
          className="btn primary"
          onClick={() => window.location.reload()}
        >
          Reload page
        </button>
      </section>
    ) : (
      this.props.children
    );
  }
}
function Logo() {
  return (
    <Link className="logo" to="/" aria-label="Siddhi Tech Solution home">
      <img
        src="/studio-logo.webp"
        width="135"
        height="48"
        alt="Siddhi Tech Solution"
      />
    </Link>
  );
}
function ServicesMenu() {
  const disclosure = useRef(null);
  const summary = useRef(null);
  return (
    <details
      className="services-disclosure"
      ref={disclosure}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          disclosure.current.open = false;
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          disclosure.current.open = false;
          summary.current.focus();
        }
      }}
    >
      <summary ref={summary}>Services</summary>
      <div
        onClick={() => {
          disclosure.current.open = false;
        }}
      >
        <Link to="/services">All services</Link>
        {services.map((s) => (
          <Link key={s.slug} to={"/services/" + s.slug}>
            {s.title}
          </Link>
        ))}
      </div>
    </details>
  );
}
function Header() {
  const [open, setOpen] = useState(false),
    dialog = useRef(),
    button = useRef();
  const { pathname, search } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 80);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => setOpen(false), [pathname, search]);
  useEffect(() => {
    const d = dialog.current;
    if (!open) return;
    d.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      d.close();
      document.body.style.overflow = previous;
      button.current?.focus({ preventScroll: true });
    };
  }, [open]);
  return (
    <>
      <header
        className={
          "top" +
          (pathname === "/" ? " top-home" : "") +
          (pathname === "/" && !scrolled ? " top-cinema" : "")
        }
      >
        <div className="wrap top-inner">
          <Logo />
          <nav aria-label="Main navigation">
            {[
              ["/", "Home"],
              ["/about", "About"],
              ["/services", "Services"],
              ["/pricing", "Pricing"],
              ["/industries", "Industries"],
              ["/process", "Our Process"],
            ].map(([url, n]) =>
              url === "/services" ? (
                <ServicesMenu key={url} />
              ) : (
                <Link
                  aria-current={pathname === url ? "page" : undefined}
                  key={url}
                  to={url}
                >
                  {n}
                </Link>
              ),
            )}
          </nav>
          <Link className="btn primary head-cta" to="/contact">
            Let's Talk ↗
          </Link>
          <button
            ref={button}
            className="menubtn"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen(true)}
          >
            <Menu size={18} />
            Menu
          </button>
        </div>
      </header>
      <dialog
        id="site-menu"
        ref={dialog}
        aria-label="Studio navigation"
        onCancel={(e) => {
          e.preventDefault();
          setOpen(false);
        }}
        onClick={(e) => {
          if (e.target === dialog.current) setOpen(false);
        }}
      >
        <div className="menu-content">
          <div
            className="menu-head"
            onClick={(e) => {
              if (e.target.closest("a")) setOpen(false);
            }}
          >
            <Logo />
            <button
              autoFocus
              className="menubtn"
              onClick={() => setOpen(false)}
            >
              <X size={18} />
              Close
            </button>
          </div>
          <div
            className="menu-cols"
            onClick={(e) => {
              if (e.target.closest("a")) setOpen(false);
            }}
          >
            <nav aria-label="Studio pages">
              {navigation.map(([u, n]) => (
                <Link key={u} to={u}>
                  {n}
                </Link>
              ))}
            </nav>
            <div>
              <small className="eyebrow">Services</small>
              {services.map((s) => (
                <Link key={s.slug} to={"/services/" + s.slug}>
                  {s.title}
                </Link>
              ))}
              <ContactLinks />
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
function Analytics() {
  const [choice, setChoice] = useState(""),
    { pathname } = useLocation();
  const id = env.VITE_GOOGLE_ANALYTICS_ID;
  useEffect(() => {
    try {
      setChoice(localStorage.getItem("studio-analytics") || "");
    } catch {}
  }, []);
  useEffect(() => {
    if (!/^G-[A-Z0-9]+$/.test(id || "")) return;
    window["ga-disable-" + id] = choice !== "yes";
    if (choice !== "yes") return;
    if (!document.getElementById("studio-analytics")) {
      const s = document.createElement("script");
      s.id = "studio-analytics";
      s.async = true;
      s.src =
        "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
      document.head.append(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
      window.gtag("js", new Date());
      window.gtag("config", id, { send_page_view: false });
    }
    window.gtag("event", "page_view", {
      page_location: location.origin + pathname,
      page_title: metadata(pathname).title,
      page_referrer: "",
    });
  }, [choice, id, pathname]);
  function choose(v) {
    setChoice(v);
    try {
      localStorage.setItem("studio-analytics", v);
    } catch {}
  }
  if (!/^G-[A-Z0-9]+$/.test(id || "")) return null;
  return (
    <div className="analytics">
      {choice ? (
        <button onClick={() => choose("")}>Analytics preferences</button>
      ) : (
        <>
          Allow optional page-view analytics?{" "}
          <button onClick={() => choose("yes")}>Allow</button>{" "}
          <button onClick={() => choose("no")}>Decline</button>
        </>
      )}
    </div>
  );
}
function Footer() {
  return (
    <footer className="wrap">
      <div className="foot-grid">
        <div>
          <Logo />
          <p>
            Technology × Design × Branding
            <br />
            Bengaluru, Karnataka, India
          </p>
          <ContactLinks />
        </div>
        <div>
          <small className="eyebrow">Studio</small>
          {navigation.slice(1).map(([u, n]) => (
            <Link to={u} key={u}>
              {n}
            </Link>
          ))}
        </div>
        <div>
          <small className="eyebrow">Services</small>
          {services.map((s) => (
            <Link key={s.slug} to={"/services/" + s.slug}>
              {s.title}
            </Link>
          ))}
        </div>
      </div>
      <div className="foot-bottom">
        <span>© Siddhi Tech Solution</span>
        <Link to="/privacy-policy">Privacy policy</Link>
        <Link to="/terms-and-conditions">Terms &amp; conditions</Link>
        {safeUrl(env.VITE_SOCIAL_URL) && (
          <a href={safeUrl(env.VITE_SOCIAL_URL)}>Social profile</a>
        )}
        {safeUrl(env.VITE_APPROVED_BROCHURE_URL) && (
          <a href={safeUrl(env.VITE_APPROVED_BROCHURE_URL)}>Studio brochure</a>
        )}
      </div>
      <Analytics />
    </footer>
  );
}
function Effects() {
  const { pathname } = useLocation(),
    previous = useRef(pathname);
  useEffect(() => {
    const m = metadata(pathname);
    document.title = m.title;
    for (const [selector, value] of Object.entries({
      'meta[name="description"]': m.desc,
      'meta[property="og:title"]': m.title,
      'meta[property="og:description"]': m.desc,
      'meta[property="og:url"]': m.url,
      'meta[name="twitter:title"]': m.title,
      'meta[name="twitter:description"]': m.desc,
      'meta[name="robots"]': m.missing ? "noindex,follow" : "index,follow",
    }))
      document.querySelector(selector)?.setAttribute("content", value);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (m.url && canonical) canonical.href = m.url;
    const schema = document.querySelector("#business-schema");
    if (schema) schema.textContent = JSON.stringify(m.schema);
    if (previous.current !== pathname) {
      window.scrollTo({ top: 0, behavior: "instant" });
      document.getElementById("main")?.focus({ preventScroll: true });
      previous.current = pathname;
    }
    let cleanup,
      disposed = false;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const enableScroll = () => {
      if (media.matches || disposed) return;
      Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("lenis"),
      ]).then(([{ gsap }, { ScrollTrigger }, { default: Lenis }]) => {
        if (disposed || media.matches) return;
        gsap.registerPlugin(ScrollTrigger);
        const lenis = new Lenis({
          autoRaf: true,
          smoothWheel: true,
          prevent: (node) => node.closest?.("dialog,select,textarea"),
        });
        lenis.on("scroll", ScrollTrigger.update);
        const ctx = gsap.context(() => {
          document.querySelectorAll(".timeline li").forEach((el) =>
            gsap.from(el, {
              y: 16,
              duration: 0.5,
              scrollTrigger: { trigger: el, start: "top 95%", once: true },
            }),
          );
        });
        cleanup = () => {
          ctx.revert();
          lenis.destroy();
        };
      });
    };
    // Touch devices retain native scrolling and avoid the wheel-animation bundles.
    if (matchMedia("(pointer: fine)").matches) {
      if (document.readyState === "complete") enableScroll();
      else window.addEventListener("load", enableScroll, { once: true });
    }
    const reduce = () => {
      if (media.matches) {
        disposed = true;
        cleanup?.();
        cleanup = null;
      }
    };
    media.addEventListener("change", reduce);
    return () => {
      disposed = true;
      cleanup?.();
      media.removeEventListener("change", reduce);
      window.removeEventListener("load", enableScroll);
    };
  }, [pathname]);
  return null;
}
export default function App({ pages = lazyPages, Contact = ContactPage }) {
  const { pathname, search } = useLocation();
  const { About, Industries, Services, Detail, Process, Legal, Missing } =
    pages;
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <Effects />
      <main id="main" tabIndex="-1">
        <PageBoundary key={pathname}>
          <Suspense
            fallback={
              <div role="status" className="wrap section">
                Loading page…
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              {services.map((s) => (
                <Route
                  key={s.slug}
                  path={"/services/" + s.slug}
                  element={<Detail service={s} />}
                />
              ))}
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/industries" element={<Industries />} />
              <Route path="/process" element={<Process />} />
              <Route path="/contact" element={<Contact key={search} />} />
              <Route path="/privacy-policy" element={<Legal privacy />} />
              <Route path="/terms-and-conditions" element={<Legal />} />
              <Route path="*" element={<Missing />} />
            </Routes>
          </Suspense>
        </PageBoundary>
      </main>
      <Footer />
    </>
  );
}
