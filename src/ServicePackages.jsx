import React from "react";
import { Link } from "react-router-dom";
import { Check, ChevronDown } from "lucide-react";
import {
  categories,
  enquiryUrl,
  packages,
  addons,
  quotationUrl,
} from "./catalogue.js";

const web = "website-development";
const combined = "combination-packages";
const terms =
  "Final scope, payment terms and third-party charges follow your project proposal.";

function actionText() { return "Request a Quote"; }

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

function IndividualServices({ items }) {
  return (
    <div className="pc-table-area">
      <table className="pc-rate-table">
        <caption>Individual services</caption>
        <thead>
          <tr>
            <th scope="col">Service</th>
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

export function ServicePackages({ service }) {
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
      aria-label={category.title + " packages"}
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
      {singles.length > 0 && <IndividualServices items={singles} />}
      {slug === "social-media-digital-design" && <div className="pc-table-area"><h3>Optional add-ons</h3><ul>{addons.map(addon => <li key={addon.slug}>{addon.name} — <Link to={quotationUrl({ addon: addon.slug })}>Request a Quote</Link></li>)}</ul></div>}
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

export function QuotationPreview() {
  return <section className="pc-preview"><div className="pc-preview-head"><h2>Your business is unique.<br/><em>Your solution should be too.</em></h2></div><p>From websites and branding to digital marketing, we tailor every project to your business goals, requirements and desired outcomes. Your personalised proposal defines the project scope and deliverables.</p><div className="actions"><Link className="btn outline" to="/services">Explore Our Services</Link> <Link className="btn primary" to="/quotation">Request a Quote</Link></div></section>;
}
