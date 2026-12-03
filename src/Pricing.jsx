import React from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Check, ChevronDown, Layers3, Sparkles } from "lucide-react";
import {
  categories,
  enquiryUrl,
  packages,
  offers,
  addons,
} from "./catalogue.js";

const web = "website-development";
const combined = "combination-packages";
const terms =
  "Final scope, payment terms and third-party charges follow your project proposal.";

function actionText(item) {
  if (item.service === combined) return "Request package details";
  if (item.priceType === "quote") return "Request a quote";
  if (item.priceType === "pending") return "Request pricing";
  return "Enquire now";
}

function Enquire({ item }) {
  return (
    <Link
      className="pc-enquire"
      to={enquiryUrl(item)}
      aria-label={actionText(item) + " for " + item.name}
    >
      {actionText(item)}
    </Link>
  );
}

function PackageCard({ item, preview = false }) {
  const featured = item.slug === "business-website" || item.featured;
  const frequency =
    item.billingType === "monthly"
      ? "Monthly plan"
      : item.service === web
        ? "One-time development"
        : "Project package";
  return (
    <article className={"pc-card" + (featured ? " pc-featured" : "")}>
      <span className="pc-card-meta">
        {item.tier || categories.find((c) => c.slug === item.service)?.short}
      </span>
      <h3>{item.name}</h3>
      <div
        className={"pc-price" + (item.amount === null ? " pc-text-price" : "")}
      >
        {item.price}
      </div>
      <div className="pc-frequency">{frequency}</div>
      {item.idealFor && <p className="pc-fit">{item.idealFor}</p>}
      {!preview && item.features.length > 0 && (
        <ul>
          {item.features.map((feature) => (
            <li key={feature}>
              <Check aria-hidden="true" size={15} />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      )}
      {item.service === combined && (
        <p className="pc-fit">
          Contact the studio for the agreed website and branding inclusions.
        </p>
      )}
      <Enquire item={item} />
    </article>
  );
}

function IndividualPrices({ items }) {
  return (
    <div className="pc-table-area">
      <table className="pc-rate-table">
        <caption>Individual services</caption>
        <thead>
          <tr>
            <th scope="col">Service</th>
            <th scope="col">Price</th>
            <th scope="col">
              <span className="pc-sr">Enquiry</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.slug}>
              <th scope="row">{item.name}</th>
              <td>
                {item.priceType === "quote" ? "By quotation" : item.price}
              </td>
              <td>
                <Enquire item={item} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function WebsiteComparison({ items }) {
  const aspects = [
    ["Pages", (item) => item.features[0]],
    [
      "Enquiries",
      (item) => item.features.find((f) => /form|enquiry workflows/i.test(f)),
    ],
    ["Search visibility", (item) => item.features.find((f) => /SEO/.test(f))],
    [
      "Bug-fix support",
      (item) =>
        item.features.find((f) => f.includes("bug-fix")) ||
        "Confirm in proposal",
    ],
    ["Development price", (item) => item.price],
  ];
  return (
    <details className="pc-compare">
      <summary>
        Compare website packages <ChevronDown size={20} aria-hidden="true" />
      </summary>
      <div
        className="pc-scroll"
        tabIndex={0}
        role="region"
        aria-label="Website package comparison"
      >
        <table>
          <caption className="pc-sr">Website package comparison</caption>
          <thead>
            <tr>
              <th scope="col">Included scope</th>
              {items.map((item) => (
                <th scope="col" key={item.slug}>
                  {item.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {aspects.map(([label, read]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                {items.map((item) => (
                  <td key={item.slug}>{read(item)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

export function Prices({ service }) {
  const slug = typeof service === "string" ? service : service.slug;
  const category = categories.find((c) => c.slug === slug);
  if (!category) return null;
  const entries = packages.filter((p) => p.service === slug);
  const plans = entries.filter((p) => p.kind !== "individual");
  const singles = entries.filter((p) => p.kind === "individual");
  return (
    <section
      className="pc-section"
      key={slug}
      aria-label={category.title + " pricing"}
    >
      <div className="pc-section-head">
        <h2>{category.title}</h2>
        <p>{category.description}</p>
      </div>
      {plans.length > 0 && (
        <div className={"pc-grid pc-count-" + plans.length}>
          {plans.map((item) => (
            <PackageCard key={item.slug} item={item} />
          ))}
        </div>
      )}
      {slug === web && <WebsiteComparison items={plans} />}
      {singles.length > 0 && <IndividualPrices items={singles} />}
      {slug === "website-maintenance" && (
        <p className="pc-note">
          Website packages include the bug-fix period listed for each build.
          Ongoing updates and monitoring are available through these separate
          maintenance plans.
        </p>
      )}
      <p className="pc-note">{terms}</p>
    </section>
  );
}

export function Pricing() {
  const [params] = useSearchParams();
  const current =
    categories.find((c) => c.slug === params.get("category")) || categories[0];
  return (
    <div className="pc-page">
      <header className="pc-page-intro">
        <p className="pc-eyebrow">
          <Layers3 size={15} aria-hidden="true" /> Pricing
        </p>
        <h1>
          Professional services.
          <br />
          <em>Honest pricing.</em>
        </h1>
        <p>
          Choose the solution that fits your business today, with room to grow
          tomorrow.
        </p>
      </header>
      <nav className="pc-nav" aria-label="Pricing categories">
        {categories.map((c) => (
          <Link
            key={c.slug}
            to={"/pricing?category=" + c.slug}
            preventScrollReset
            aria-current={current.slug === c.slug ? "page" : undefined}
          >
            {c.slug === web ? "Website Development" : c.short}
          </Link>
        ))}
      </nav>
      <Prices service={current} />
      <section className="pc-section" id="offers">
        <div className="pc-section-head">
          <h2>Deals &amp; Offers</h2>
          <p>
            Offer eligibility, combination terms and final scope are confirmed
            in the project proposal. Ad budgets are extra.
          </p>
        </div>
        <div className="pc-grid pc-count-3">
          {offers.map((offer) => (
            <article className="pc-card" key={offer.slug}>
              <span className="pc-card-meta">
                <Sparkles size={16} aria-hidden="true" /> {offer.name}
              </span>
              <h3>{offer.headline}</h3>
              <p>{offer.description}</p>
              <Link className="pc-enquire" to={"/contact?offer=" + offer.slug}>
                Enquire About Offer
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section className="pc-section" id="add-ons">
        <div className="pc-section-head">
          <h2>Optional Add-Ons</h2>
        </div>
        <div className="pc-grid pc-count-4">
          {addons.map((addon) => (
            <article className="pc-card" key={addon.slug}>
              <h3>{addon.name}</h3>
              <div className="pc-price">{addon.price}</div>
              <Link className="pc-enquire" to={"/contact?addon=" + addon.slug}>
                Enquire about add-on
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export function PricePreview() {
  const selected = [
    "landing-page",
    "branding-packages",
    "basic-seo",
    "business-starter-kit",
  ];
  return (
    <section className="pc-preview" aria-labelledby="pricing-preview-title">
      <div className="pc-preview-head">
        <h2 id="pricing-preview-title">
          Premium creativity.
          <br />
          <em>Transparent pricing.</em>
        </h2>
        <Link to="/pricing" className="pc-all">
          View all packages
        </Link>
      </div>
      <div className="pc-grid pc-count-4">
        {selected.map((slug) => (
          <PackageCard
            preview
            key={slug}
            item={packages.find((p) => p.slug === slug)}
          />
        ))}
      </div>
    </section>
  );
}

export default Pricing;
