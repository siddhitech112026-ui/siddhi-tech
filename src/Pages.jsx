import React from "react";
import { Link } from "react-router-dom";
import { Timeline, Benefits, IndustryList, CTA } from "./Sections";
import { ServiceMedia as ServiceArt } from "./ServiceMedia";
import { ServicePackages } from "./ServicePackages";
import { services } from "./catalogue";
import { mission, vision, env, email, phone } from "./content";
import { ContactLinks } from "./ContactLinks";
function Intro({ label, title, children }) {
  return (
    <header className="wrap page-intro">
      <small className="eyebrow">{label}</small>
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </header>
  );
}
export function Services() {
  return (
    <>
      <Intro
        label="Studio services"
        title={
          <>
            Digital solutions. Creative thinking.
            <br />
            <em>Real business value.</em>
          </>
        }
      >
        Explore six ways to build, launch and maintain your business presence.
      </Intro>
      <section className="wrap page-body service-directory">
        <div className="service-grid">
          {services.map((s, i) => (
            <article className="service-card" key={s.slug}>
              <ServiceArt index={i} />
              <div className="service-text">
                <small>Tailored to your business</small>
                <h2 style={{ fontSize: "2.2rem", marginBlock: "10px" }}>
                  {s.title}
                </h2>
                <p>{s.description}</p>
              </div>
              <ul>
                {s.capabilities.map((v) => (
                  <li key={v}>{v}</li>
                ))}
              </ul>
              <div className="actions">
                <Link className="btn outline" to={"/services/" + s.slug}>
                  Service details
                </Link>
                <Link className="textlink" to={"/quotation?service=" + s.slug}>
                  Enquire
                </Link>
              </div>
            </article>
          ))}
        </div>
        <ServicePackages service="combination-packages" />
      </section>
      <CTA />
    </>
  );
}
export function Detail({ service: s }) {
  return (
    <>
      <div className="wrap">
        <nav className="crumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link> / <Link to="/services">Services</Link> /{" "}
          {s.short}
        </nav>
        <div className="detail-intro">
          <div>
            <small className="eyebrow">{s.title}</small>
            <h1>{s.headline}</h1>
            <p>{s.description}</p>
            <Link className="btn primary" to={"/quotation?service=" + s.slug}>
              Discuss your project
            </Link>
          </div>
          <ServiceArt index={services.indexOf(s)} />
        </div>
        <section className="section">
          <h2>
            What we can do <em>for you.</em>
          </h2>
          <ul className="capabilities">
            {s.capabilities.map((v) => (
              <li key={v}>{v}</li>
            ))}
          </ul>
        </section>
        <ServicePackages service={s.slug} />
        <section className="section" aria-labelledby="related-services">
          <h2 id="related-services">Related services</h2>
          <p>Build a consistent presence with complementary services from our Bengaluru studio.</p>
          <ul>
            {services.filter((item) => item.slug !== s.slug).slice(0, 3).map((item) => (
              <li key={item.slug}><Link to={"/services/" + item.slug}>{item.title}</Link></li>
            ))}
          </ul>
          <Link to="/quotation">Explore our quotation process</Link>
        </section>
        <ContactLinks
          message={
            "Hello Siddhi Tech Solution, I would like to discuss " +
            s.title +
            "."
          }
        />
      </div>
      <CTA />
    </>
  );
}
export function Industries() {
  return (
    <>
      <Intro
        label="Industries"
        title={
          <>
            Design shaped by
            <br />
            <em>your industry.</em>
          </>
        }
      >
        Every business has a different audience. Explore the services that fit
        the way yours works.
      </Intro>
      <section className="wrap page-body industries-body">
        <IndustryList />
      </section>
      <CTA />
    </>
  );
}
export function About() {
  return (
    <>
      <Intro
        label="About Siddhi Tech Solution"
        title={
          <>
            Building Digital Experiences.
            <br />
            <em>Creating Powerful Brands.</em>
          </>
        }
      >
        Siddhi Tech Solution, also known as Siddhi Tech, is an independent digital
        creative studio in Bengaluru. At <Link to="/">siddhitech.store</Link>,
        explore our <Link to="/services">website development, branding, social
        media, promotional design, SEO and website maintenance services</Link>.
      </Intro>
      <div className="soft">
        <section className="wrap section paired">
          {[
            ["Our mission", mission],
            ["Our vision", vision],
          ].map(([a, b]) => (
            <div key={a}>
              <h2>{a}</h2>
              <p>{b}</p>
            </div>
          ))}
        </section>
      </div>
      <section className="wrap section">
        <h2>
          What guides <em>our work.</em>
        </h2>
        <Benefits />
      </section>
      <section className="wrap section">
        <h2>How we work together.</h2>
        <p>Start with our <Link to="/quotation">personalised project proposals</Link>,
          then <Link to="/contact">discuss your brief with the studio</Link>. We agree
          on deliverables and costs before design begins.</p>
        <Timeline />
        <Link className="textlink" to="/industries">
          See the industries we serve
        </Link>
      </section>
      <CTA />
    </>
  );
}
export function Process() {
  return (
    <>
      <Intro
        label="Our process"
        title={
          <>
            From first conversation
            <br />
            to <em>final handover.</em>
          </>
        }
      >
        We agree on scope and timing together, with clear decisions at each
        stage.
      </Intro>
      <section className="wrap page-body">
        <section className="process-foundation">
          <h2>How every project starts</h2>
          <Timeline stages={["Discuss", "Plan", "Design"]} />
        </section>
        <div className="process-paths">
          <section>
            <h2>Website &amp; technology</h2>
            <Timeline stages={["Develop", "Launch"]} start={4} />
          </section>
          <section>
            <h2>Branding &amp; marketing</h2>
            <Timeline stages={["Review", "Deliver"]} start={4} />
          </section>
        </div>
        <div className="handover">
          <small className="eyebrow">Final deliverables</small>
          <h2>Your handover.</h2>
          <p>
            Depending on the agreed project, receive high-quality PNG and JPG
            files, print-ready CMYK PDFs, editable AI, SVG or PSD files, logo
            variations, colour palettes, typography assets, social media
            creatives, banners and website graphics. Your proposal defines the
            delivery formats and usage rights.
          </p>
        </div>
      </section>
      <CTA />
    </>
  );
}
export function Legal({ privacy }) {
  const entries = privacy
    ? [
        [
          "Information you share",
          "The enquiry form asks for your name, contact details, service and project requirements. On the homepage you can give a phone number or email address. You may also share your business name, phone, industry, budget and timeline. Please leave sensitive personal information out of your enquiry.",
        ],
        [
          "How we use enquiries",
          "We use enquiry details to discuss the project, prepare a proposal and follow up about the work.",
        ],
        [
          "Form delivery",
          env.VITE_WEB3FORMS_ACCESS_KEY
            ? "Web3Forms processes submitted form details to deliver your enquiry to the studio."
            : "Online enquiry delivery is currently unavailable. Form entries stay in the page until you leave or reload.",
        ],
        [
          "Analytics",
          env.VITE_GOOGLE_ANALYTICS_ID
            ? "With your permission, Google Analytics uses cookies to measure website usage. Change your choice using Privacy settings. Contact the studio for privacy questions."
            : "This website does not use tracking cookies or third-party analytics.",
        ],
        [
          "External services",
          "If you choose an external contact or booking link, that provider handles the information you share there under its own privacy policy.",
        ],
        [
          "Privacy questions",
          email || phone
            ? "Use the contact options below to ask about details you have shared."
            : "Contact options will be provided when the studio activates enquiry delivery.",
        ],
      ]
    : [
        [
          "Project scope",
          "The proposal records the agreed services, features and deliverables. Additional work requires a revised agreement.",
        ],
        [
          "Pricing and payment",
          "The project proposal confirms the agreed commercial terms, payment schedule and scope.",
        ],
        [
          "Client inputs",
          "Please provide the content, images, access and approvals needed for the work. Delays in inputs may affect delivery.",
        ],
        [
          "Revisions",
          "The selected package and proposal set revision allowances. Additional changes may require a separate quote.",
        ],
        [
          "Third-party costs",
          "Domain, hosting, subscriptions, licensed assets and external provider fees follow the proposal.",
        ],
        [
          "Delivery and support",
          "Milestones, deliverable formats, bug-fix support and ongoing maintenance depend on the selected package and agreement.",
        ],
        [
          "Rights and usage",
          "The proposal sets the rights, usage permissions and editable files included in the handover.",
        ],
        [
          "Changes and cancellation",
          "Discuss scope changes or cancellation with the studio. The accepted proposal governs the work and payments involved.",
        ],
      ];
  return (
    <>
      <Intro
        label="Draft for owner review"
        title={privacy ? "Privacy policy" : "Terms and conditions"}
      />
      <article className="wrap legal page-body">
        {entries.map(([a, b]) => (
          <section key={a}>
            <h2>{a}</h2>
            <p>{b}</p>
          </section>
        ))}
        <ContactLinks />
      </article>
    </>
  );
}
export function Missing() {
  return (
    <section className="wrap page-intro">
      <small className="eyebrow">404</small>
      <h1>
        Page <em>not found.</em>
      </h1>
      <p>
        The address may have changed. You can find all our services in the
        studio catalogue.
      </p>
      <Link className="btn primary" to="/services">
        Explore Services
      </Link>
    </section>
  );
}
