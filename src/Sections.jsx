import { useAnimate } from "motion/react-mini";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Store,
  Building2,
  Camera,
  HeartPulse,
  GraduationCap,
  Coffee,
  BriefcaseBusiness,
  Factory,
  ShoppingBag,
  Rocket,
  ArrowUpRight,
  Plus,
} from "lucide-react";
import { industries, steps, benefits, faq } from "./content";
import { services, packages, addons } from "./catalogue";
import { ServiceMedia } from "./ServiceMedia";
const icons = [
  Store,
  Building2,
  Camera,
  HeartPulse,
  GraduationCap,
  Coffee,
  BriefcaseBusiness,
  Factory,
  ShoppingBag,
  Rocket,
];
export function IndustryList({ marquee = false }) {
  const [paused, setPaused] = useState(false);
  const items = industries.map(([name, description], i) => {
    const Icon = icons[i];
    return marquee ? (
      <span key={name}>
        <Icon />
        {name}
      </span>
    ) : (
      <article className="industry" key={name}>
        <Icon />
        <div>
          <h3>{name}</h3>
          <p>{description}</p>
        </div>
      </article>
    );
  });
  return marquee ? (
    <section className="marquee" aria-label="Industries served">
      <div className="marquee-caption">
        Creative solutions for ambitious businesses.
        <button
          className="marquee-toggle"
          onClick={() => setPaused(!paused)}
          aria-label={
            paused ? "Play industries marquee" : "Pause industries marquee"
          }
        >
          {paused ? "Play" : "Pause"}
        </button>
      </div>
      <div
        className="belt"
        tabIndex="0"
        style={paused ? { animationPlayState: "paused" } : undefined}
      >
        <div>{items}</div>
        <div aria-hidden="true">{items}</div>
      </div>
    </section>
  ) : (
    <div className="industry-grid">{items}</div>
  );
}
export function ServiceCards() {
  return (
    <div className="service-grid">
      {services.map((s, i) => (
        <Link to={"/services/" + s.slug} className="service-card" key={s.slug}>
          <ServiceMedia index={i} />
          <div className="service-text">
            <small>{s.startingPrice}</small>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
            <span>
              Explore service <ArrowUpRight size={16} />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
export function Timeline({
  stages = ["Discuss", "Plan", "Design", "Develop", "Launch"],
  start = 1,
}) {
  return (
    <ol className="timeline" start={start}>
      {stages.map((name, i) => (
        <li key={name}>
          <small>0{i + start}</small>
          <h3>{name}</h3>
          <p>{steps[name]}</p>
        </li>
      ))}
    </ol>
  );
}
export function Benefits() {
  return (
    <div className="benefits">
      {benefits.map(([a, b]) => (
        <div key={a}>
          <h3>{a}</h3>
          <p>{b}</p>
        </div>
      ))}
    </div>
  );
}
export function FAQ() {
  const [open, setOpen] = useState(-1);
  const [scope, animate] = useAnimate();
  function toggle(index) {
    const next = open === index ? -1 : index;
    const duration = matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0
      : 0.18;
    if (open >= 0)
      animate(
        '[data-indicator="' + open + '"]',
        { transform: "rotate(0deg)" },
        { duration },
      );
    if (next >= 0)
      animate(
        '[data-indicator="' + next + '"]',
        { transform: "rotate(45deg)" },
        { duration },
      );
    setOpen(next);
  }
  return (
    <section ref={scope} className="wrap section faq">
      <div>
        <small className="eyebrow">Frequently asked questions</small>
        <h2>
          Questions,
          <br />
          <em>answered.</em>
        </h2>
      </div>
      <div>
        {faq.map(([q, a], i) => (
          <div className="faq-item" key={q}>
            <h3>
              <button
                aria-expanded={i === open}
                aria-controls={"answer-" + i}
                onClick={() => toggle(i)}
              >
                {q}
                <span data-indicator={i}>
                  <Plus size={19} />
                </span>
              </button>
            </h3>
            <div
              id={"answer-" + i}
              className={"faq-answer" + (open === i ? " expanded" : "")}
              inert={open !== i}
              aria-hidden={open !== i}
            >
              <div>
                <p>
                  {q === "How much does a website cost?"
                    ? "Landing pages start at " +
                      packages.find((p) => p.slug === "landing-page")?.price +
                      ". "
                    : ""}
                  {a}
                  {q === "Do you provide website maintenance?" &&
                    " Plans start at " +
                      packages.find((p) => p.slug === "basic-maintenance")
                        .price +
                      "."}
                  {q === "Do you provide reels?" &&
                    " Extra reel editing costs " +
                      addons.find((a) => a.slug === "extra-reel").price +
                      "."}
                  {q ===
                    "What is the difference between landing page design and development?" &&
                    " Design costs " +
                      addons.find((a) => a.slug === "landing-page-design")
                        .price +
                      " and development costs " +
                      packages.find((p) => p.slug === "landing-page").price +
                      "."}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
export function CTA() {
  return (
    <section className="closing">
      <div className="wrap">
        <h2>
          Let’s build something
          <br />
          <em>your business deserves.</em>
        </h2>
        <div>
          <p>
            From your first website to a complete brand identity, we help bring
            your ideas to life.
          </p>
          <Link className="btn light" to="/contact">
            Start a Project
          </Link>{" "}
          <Link className="textlink" to="/pricing">
            Explore Packages
          </Link>
        </div>
      </div>
    </section>
  );
}
