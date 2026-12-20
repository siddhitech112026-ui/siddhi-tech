import React, { useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Monitor,
  Smartphone,
  Palette,
  CalendarDays,
  ChartNoAxesCombined,
  Check,
  Globe,
  Layers3,
  ShieldCheck,
  HardDrive,
  Activity,
  MapPin,
  PanelsTopLeft,
} from "lucide-react";
import "./visuals.css";

const colors = ["#171338", "#6D28D9", "#A78BFA", "#EDE9FE", "#F4C66C"];
const views = [
  { label: "Website Experience", icon: PanelsTopLeft },
  { label: "Brand Identity", icon: Palette },
  { label: "Social Media Studio", icon: CalendarDays },
  { label: "Digital Visibility", icon: ChartNoAxesCombined },
];

export function HeroArt() {
  return (
    <figure className="st-poster">
      <img
        src="/violet-form.webp"
        srcSet="/violet-form-640.webp 640w, /violet-form.webp 1200w"
        sizes="(max-width:700px) 90vw, 45vw"
        width="1200"
        height="1060"
        alt="A continuous royal violet ribbon, folded into an interlocking sculptural knot."
        fetchPriority="high"
      />
      <i className="st-cross st-tl" aria-hidden="true" />
      <i className="st-cross st-tr" aria-hidden="true" />
      <div className="st-imprint">
        <span>
          SIDDHI TECH <b>FORM STUDY</b>
        </span>
        <span className="st-chips" aria-hidden="true">
          {colors.slice(0, 4).map((color) => (
            <i key={color} style={{ background: color }} />
          ))}
        </span>
      </div>
    </figure>
  );
}

function Website({ mobile = false }) {
  return (
    <div className={"st-browser" + (mobile ? " st-phone" : "")}>
      <div className="st-browser-bar">
        <span className="st-lights">
          <i />
          <i />
          <i />
        </span>
        <span>
          <Globe size={10} /> Studio preview
        </span>
        <span>⌘</span>
      </div>
      <div className="st-site-head">
        <img src="/studio-logo.webp" alt="Siddhi Tech" />
        <small>Studio　 /　 Services</small>
      </div>
      <div className="st-site-body">
        <div>
          <small>CREATIVE TECHNOLOGY</small>
          <strong>
            Ideas into
            <br />
            <em>identity.</em>
          </strong>
          <span className="st-demo-rule" />
        </div>
        <img
          src="/violet-form-640.webp"
          loading="lazy"
          alt=""
          width="1200"
          height="1060"
        />
      </div>
      <div className="st-site-foot">
        <span>01　 Websites</span>
        <span>02　 Identity</span>
        <span>03　 Design</span>
      </div>
    </div>
  );
}

function Brand() {
  return (
    <div className="st-identity">
      <div className="st-letterhead">
        <img src="/studio-logo.webp" alt="Siddhi Tech" />
        <span>Brand stationery</span>
        <i />
        <i />
        <i />
      </div>
      <div className="st-biz-card">
        <small>SIDDHI TECH SOLUTION</small>
        <strong>
          Aa<span>.</span>
        </strong>
        <div className="st-palette">
          {colors.map((c) => (
            <i key={c} style={{ background: c }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function Social() {
  return (
    <div className="st-social">
      <div className="st-calendar">
        <strong>Content calendar</strong>
        <small>CAMPAIGN PLANNER</small>
        <div>
          {["M", "T", "W", "T", "F"].map((s, i) => (
            <b key={i}>{s}</b>
          ))}
          {Array.from({ length: 15 }, (_, i) => (
            <span className={i % 4 === 1 ? "st-planned" : ""} key={i}>
              {i + 1}
            </span>
          ))}
        </div>
      </div>
      <div className="st-story">
        <small>STUDIO / STORIES</small>
        <b>
          In good
          <br />
          <em>form.</em>
        </b>
        <img src="/violet-form-640.webp" alt="" loading="lazy" />
      </div>
    </div>
  );
}

function Seo() {
  const id = useId();
  return (
    <div className="st-panel">
      <div className="st-panel-head">
        <ChartNoAxesCombined size={17} />
        <strong>Search visibility</strong>
      </div>
      <small>ILLUSTRATIVE TREND</small>
      <svg viewBox="0 0 260 62" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
            <stop stopColor="#B295F2" />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
        </defs>
        <path
          d="M0 52 Q15 47 29 49 T57 41 T87 43 T113 33 T146 29 T177 19 T205 21 T233 10 T260 5 V62 H0Z"
          fill={"url(#" + id + ")"}
        />
        <path
          d="M0 52 Q15 47 29 49 T57 41 T87 43 T113 33 T146 29 T177 19 T205 21 T233 10 T260 5"
          fill="none"
          stroke="#6d28d9"
          strokeWidth="2.5"
        />
      </svg>
      <div className="st-data-row">
        <MapPin />
        <span>Local business profile</span>
        <Check />
      </div>
      <div className="st-data-row">
        <Layers3 />
        <span>Keyword mapping</span>
        <Check />
      </div>
    </div>
  );
}

function PrintDesign() {
  return (
    <div className="st-printed">
      <div className="st-flyer">
        <small>TYPE / EXPLORATIONS</small>
        <strong>Aa</strong>
        <i />
        <i />
      </div>
      <div className="st-brochure">
        <small>PRINT COLLECTION</small>
        <b>
          Made
          <br />
          visible.
        </b>
        <div className="st-print-bands" />
      </div>
    </div>
  );
}

function Support() {
  return (
    <div className="st-panel">
      <div className="st-panel-head">
        <Activity size={17} />
        <strong>Site health</strong>
      </div>
      <small>MONITORING PREVIEW</small>
      <div className="st-health-bars">
        {Array.from({ length: 26 }, (_, i) => (
          <i key={i} style={{ height: 21 + ((i * 17) % 15) + "px" }} />
        ))}
      </div>
      {[
        [HardDrive, "Backup check"],
        [ShieldCheck, "Security review"],
      ].map(([Icon, label]) => (
        <div className="st-data-row" key={label}>
          <Icon />
          <span>{label}</span>
          <Check />
        </div>
      ))}
    </div>
  );
}

export function ServiceArt({ index = 0 }) {
  const Demo =
    [Website, Brand, Social, PrintDesign, Seo, Support][index] || Website;
  return (
    <div className={"st-service-art st-art-" + index} aria-hidden="true">
      <div className="st-miniature">
        <Demo />
      </div>
    </div>
  );
}

export function Showcase() {
  const [view, setView] = useState(0),
    [mobile, setMobile] = useState(false);
  const tabs = useRef([]),
    id = useId();
  function navigate(event, index) {
    const dest = {
      ArrowRight: (index + 1) % 4,
      ArrowLeft: (index + 3) % 4,
      Home: 0,
      End: 3,
    }[event.key];
    if (dest === undefined) return;
    event.preventDefault();
    setView(dest);
    tabs.current[dest].focus();
  }
  const Demo = [Website, Brand, Social, Seo][view];
  return (
    <section className="st-showcase" aria-labelledby={id + "-heading"}>
      <h2 id={id + "-heading"}>
        Everything your business needs to <em>grow digitally.</em>
      </h2>
      <div
        className="st-showcase-tabs"
        role="tablist"
        aria-label="Studio capabilities"
      >
        {views.map(({ label, icon: Icon }, i) => (
          <button
            type="button"
            ref={(el) => {
              tabs.current[i] = el;
            }}
            role="tab"
            id={id + "-tab" + i}
            aria-controls={id + "-view"}
            aria-selected={view === i}
            tabIndex={view === i ? 0 : -1}
            onKeyDown={(e) => navigate(e, i)}
            onClick={() => setView(i)}
            key={label}
          >
            <Icon size={16} />
            {label}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        tabIndex={0}
        aria-labelledby={id + "-tab" + view}
        id={id + "-view"}
        className={"st-stage st-stage-" + view}
      >
        <div className="st-stage-top">
          <span>ILLUSTRATIVE STUDIO PREVIEW</span>
          {view === 0 && (
            <div className="st-device" role="group" aria-label="Preview size">
              {[
                [false, Monitor, "Desktop"],
                [true, Smartphone, "Mobile"],
              ].map(([value, Icon, name]) => (
                <button
                  key={name}
                  type="button"
                  aria-label={name + " preview"}
                  title={name + " preview"}
                  aria-pressed={mobile === value}
                  onClick={() => setMobile(value)}
                >
                  <Icon size={15} />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="st-demo-frame" key={view}>
          <Demo mobile={mobile} />
        </div>
      </div>
      <div className="st-showcase-links">
        <Link to="/services">Explore Our Services</Link>
        <Link to="/quotation">Request a Quote</Link>
      </div>
    </section>
  );
}
