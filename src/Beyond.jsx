import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Pause, Play, ArrowUpRight } from "lucide-react";
import { services } from "./catalogue";
import { IndustryList, ServiceCards, Timeline, FAQ } from "./Sections";
import { PricePreview } from "./Pricing";
import Contact from "./Contact";
import { ServiceMedia } from "./ServiceMedia";
function Cinema() {
  const video = useRef(),
    [intent, setIntent] = useState("auto"),
    [playing, setPlaying] = useState(false),
    [started, setStarted] = useState(false),
    [available, setAvailable] = useState(true);
  useEffect(() => {
    const el = video.current,
      reduce = matchMedia("(prefers-reduced-motion: reduce)"),
      small = matchMedia("(max-width:700px)");
    let visible = false;
    const sync = () => {
      if (
        visible &&
        !document.hidden &&
        (intent === "play" ||
          (intent === "auto" &&
            !small.matches &&
            !reduce.matches &&
            !navigator.connection?.saveData))
      )
        el.play().catch(() => {});
      else el.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(el);
    document.addEventListener("visibilitychange", sync);
    reduce.addEventListener("change", sync);
    small.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduce.removeEventListener("change", sync);
      small.removeEventListener("change", sync);
    };
  }, [intent]);
  return (
    <section className="cinema">
      <picture className="cinema-poster">
        <source
          media="(max-width:700px)"
          srcSet="/beyond/hero-poster-640.webp"
        />
        <img
          src="/beyond/hero-poster.webp"
          alt=""
          fetchPriority="high"
          width="1920"
          height="1080"
        />
      </picture>
      <video
        ref={video}
        muted
        playsInline
        loop
        preload="none"
        className={started && available ? "ready" : ""}
        onPlaying={() => {
          setPlaying(true);
          setStarted(true);
        }}
        onPause={() => setPlaying(false)}
        onError={() => setAvailable(false)}
      >
        <source
          src="/beyond/hero-showreel-mobile.webm"
          media="(max-width:700px)"
          type="video/webm"
        />
        <source
          src="/beyond/hero-showreel-mobile.mp4"
          media="(max-width:700px)"
          type="video/mp4"
        />
        <source src="/beyond/hero-showreel.webm" type="video/webm" />
        <source
          src="/beyond/hero-showreel.mp4"
          type="video/mp4"
          onError={() => setAvailable(false)}
        />
      </video>
      <div className="cinema-shade" />
      <div className="wrap cinema-copy">
        <span className="eyebrow">Bengaluru-based digital creative studio</span>
        <h1>
          We make businesses
          <br />
          <em>impossible to ignore.</em>
        </h1>
        <p>
          From powerful websites and memorable branding to creative marketing
          and digital visibility, we help businesses establish a presence that
          deserves attention.
        </p>
        <div className="actions">
          <Link className="btn primary" to="/contact">
            Start Your Project <ArrowUpRight size={18} />
          </Link>
          <a className="btn outline" href="#services">
            Explore Our Services
          </a>
        </div>
      </div>
      <div className="wrap cinema-bottom">
        <span>Technology × Design × Branding</span>
        <span>Bengaluru based · Direct and personalized support</span>
        {available && (
          <button
            aria-label={playing ? "Pause showreel" : "Play showreel"}
            onClick={() => {
              if (playing) video.current.pause();
              else video.current.play().catch(() => {});
              setIntent(playing ? "pause" : "play");
            }}
          >
            {playing ? <Pause size={18} /> : <Play size={18} />}
          </button>
        )}
      </div>
    </section>
  );
}
function Showroom() {
  const [selected, select] = useState(0),
    refs = useRef([]);
  const [horizontal, setHorizontal] = useState(false);
  useEffect(() => {
    const query = matchMedia("(max-width:700px)");
    const sync = () => setHorizontal(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  const service = services[selected];
  return (
    <section className="showroom wrap section">
      <span className="eyebrow">The digital luxury showroom</span>
      <h2>
        One vision.
        <br />
        <em>Every detail.</em>
      </h2>
      <div className="showroom-layout">
        <div
          role="tablist"
          aria-label="Explore studio services"
          aria-orientation={horizontal ? "horizontal" : "vertical"}
        >
          {services.map((s, i) => (
            <button
              key={s.slug}
              role="tab"
              id={"room-tab-" + i}
              aria-controls="room-panel"
              aria-selected={i === selected}
              tabIndex={i === selected ? 0 : -1}
              ref={(el) => (refs.current[i] = el)}
              onClick={() => select(i)}
              onKeyDown={(event) => {
                const next = {
                  ArrowRight: (i + 1) % services.length,
                  ArrowLeft: (i + services.length - 1) % services.length,
                  ArrowDown: (i + 1) % services.length,
                  ArrowUp: (i + 5) % 6,
                  Home: 0,
                  End: 5,
                }[event.key];
                if (next !== undefined) {
                  event.preventDefault();
                  select(next);
                  refs.current[next].focus();
                }
              }}
            >
              <span>0{i + 1}</span>
              {s.short}
              <ArrowUpRight size={18} />
            </button>
          ))}
        </div>
        <div
          id="room-panel"
          role="tabpanel"
          aria-labelledby={"room-tab-" + selected}
          tabIndex={0}
        >
          <div className="room-image media-stack">
            {services.map((entry, i) => (
              <div
                key={entry.slug}
                className={i === selected ? "active" : ""}
                aria-hidden={i !== selected}
              >
                <ServiceMedia index={i} />
              </div>
            ))}
          </div>
          <div className="room-caption">
            <div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
            <Link className="textlink" to={"/services/" + service.slug}>
              Explore service <ArrowUpRight size={18} />
            </Link>
          </div>
          <small>{service.startingPrice} · Illustrative service concept</small>
        </div>
      </div>
    </section>
  );
}
const story = [
  [
    "The beginning",
    "Every business begins with an idea.",
    "A clear identity establishes the foundation for how customers recognize and understand your business.",
  ],
  [
    "Identity",
    "Become recognizable.",
    "Consistent branding helps your business communicate professionally across physical and digital touchpoints.",
  ],
  [
    "Experience",
    "Give your business a digital home.",
    "A professional website makes it easier for customers to understand your services and get in touch.",
  ],
  [
    "Connection",
    "Stay visible. Stay consistent.",
    "Creative content helps maintain a recognizable brand presence across the channels your customers use.",
  ],
  [
    "Growth & support",
    "Build for the long term.",
    "SEO and ongoing maintenance help support your digital presence as your business evolves.",
  ],
  [
    "Complete brand",
    "One business. One identity. Every touchpoint.",
    "Bring your website, brand identity and creative materials together.",
  ],
];
function Transformation() {
  const root = useRef(),
    [active, setActive] = useState(0);
  useEffect(() => {
    const desktop = matchMedia(
      "(min-width:701px) and (prefers-reduced-motion:no-preference)",
    );
    let observer;
    const sync = () => {
      observer?.disconnect();
      if (!desktop.matches) return;
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting)
              setActive(Number(entry.target.dataset.chapter));
          }
        },
        { rootMargin: "-49% 0px -49% 0px" },
      );
      root.current
        .querySelectorAll(".story-chapter")
        .forEach((el) => observer.observe(el));
    };
    sync();
    desktop.addEventListener("change", sync);
    return () => {
      observer?.disconnect();
      desktop.removeEventListener("change", sync);
    };
  }, []);
  return (
    <section className="brand-story" ref={root}>
      <div className="wrap section">
        <span className="eyebrow">
          Illustrative brand transformation · forma.
        </span>
        <h2>
          From a business
          <br />
          to <em>a brand.</em>
        </h2>
        <p className="story-intro">
          A strong digital presence is a consistent experience that helps
          customers discover, understand and recognize your business.
        </p>
        <div className="story-layout">
          <div className="story-stage">
            <div className="media-stack">
              {story.map(([label, title], i) => (
                <div
                  key={label}
                  className={active === i ? "active" : ""}
                  aria-hidden={active !== i}
                >
                  <img
                    src={"/beyond/stage-" + (i + 1) + ".webp"}
                    alt={title}
                    width="1536"
                    height="1024"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
            <span>
              0{active + 1} / 06 — {story[active][0]}
            </span>
          </div>
          <div>
            {story.map(([label, title, copy], i) => (
              <article className="story-chapter" key={label} data-chapter={i}>
                <span className="eyebrow">
                  0{i + 1} / {label}
                </span>
                <img
                  className="story-mobile"
                  src={"/beyond/stage-" + (i + 1) + "-640.webp"}
                  alt={"Illustrative forma. " + label.toLowerCase()}
                  width="640"
                  height="427"
                  loading="lazy"
                />
                <h3>{title}</h3>
                <p>{copy}</p>
                {i === 5 && (
                  <Link className="btn primary" to="/contact">
                    Let's Build Your Brand <ArrowUpRight size={18} />
                  </Link>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
export default function Beyond() {
  const [creative, setCreative] = useState(false);
  return (
    <>
      <Cinema />
      <IndustryList marquee />
      <section className="wrap section beyond-about">
        <img
          src="/beyond/about-creative-studio.webp"
          srcSet="/beyond/about-creative-studio-640.webp 640w, /beyond/about-creative-studio.webp 1536w"
          sizes="(max-width:700px) 90vw, 42vw"
          width="1536"
          height="1024"
          loading="lazy"
          alt="Concept study of an architecture studio’s workspace and identity materials"
        />
        <div>
          <span className="eyebrow">About Siddhi Tech</span>
          <h2>
            More than an agency.
            <br />
            <em>Your digital creative partner.</em>
          </h2>
          <p>
            We’re a Bengaluru-based technology and creative design studio. We
            bring technology and creativity together to help businesses
            communicate clearly, look professional and connect with their
            customers.
          </p>
          <Link className="textlink" to="/about">
            Discover Our Approach <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <section className="wrap section" id="services">
        <span className="eyebrow">Our expertise</span>
        <h2>
          Everything your brand
          <br />
          needs to <em>stand out.</em>
        </h2>
        <ServiceCards />
      </section>
      <Showroom />
      <Transformation />
      <section className="wrap section">
        <span className="eyebrow">Designed for your business</span>
        <h2>
          Be discovered.
          <br />
          Be understood. <em>Be trusted.</em>
        </h2>
        <div className="benefits">
          {[
            [
              "Be found",
              "A structured website gives people searching for your services a clear path to your business.",
            ],
            [
              "Be trusted",
              "Clear service descriptions and a professional identity help customers decide whether you’re the right fit.",
            ],
            [
              "Be remembered",
              "A recognizable mark connects a printed brochure with the website a customer visits later.",
            ],
            [
              "Be accessible",
              "Mobile-friendly pages and clear enquiry options make it easier to start a conversation.",
            ],
            [
              "Be consistent",
              "Shared colours, type and imagery keep your identity familiar across channels.",
            ],
            [
              "Be ready to grow",
              "An organized website gives new services and future campaigns a place to land.",
            ],
          ].map(([title, body], i) => (
            <div key={title}>
              <small>0{i + 1}</small>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="soft">
        <div className="wrap section">
          <span className="eyebrow">A clear path forward</span>
          <h2>
            Your ambition.
            <br />
            <em>Our creative process.</em>
          </h2>
          <div
            className="process-options"
            role="group"
            aria-label="Choose a workflow"
          >
            <button aria-pressed={!creative} onClick={() => setCreative(false)}>
              Website development
            </button>
            <button aria-pressed={creative} onClick={() => setCreative(true)}>
              Branding &amp; marketing
            </button>
          </div>
          <Timeline
            stages={
              creative
                ? ["Discuss", "Plan", "Design", "Review", "Deliver"]
                : undefined
            }
          />
          <Link className="textlink" to="/process">
            Explore our process <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <PricePreview />
      <section className="wrap section trust">
        <h2>
          Clear scope.
          <br />
          <em>Confident decisions.</em>
        </h2>
        <div>
          <p>
            Published prices give you a starting point. Your proposal confirms
            deliverables, revisions, third-party costs and the support included.
          </p>
          <p>
            You’ll have direct communication throughout the project, with
            approvals at the agreed milestones.
          </p>
          <Link to="/pricing" className="textlink">
            Explore packages
          </Link>
        </div>
      </section>
      <FAQ />
      <div className="beyond-contact">
        <Contact compact />
      </div>
    </>
  );
}
