import React, { useRef, useState } from "react";
import { track } from "./seo/Analytics";
import { Link, useSearchParams } from "react-router-dom";
import { categories, packages, offers, addons } from "./catalogue";
import { industries, env } from "./content";
import { ContactLinks } from "./ContactLinks";
export default function Contact({ compact = false }) {
  const [phone, setPhone] = useState("");
  const Heading = compact ? "h2" : "h1";
  const [params] = useSearchParams();

  const first =
    categories.find((s) => s.slug === params.get("service"))?.slug || "";
  const [service, setService] = useState(first),
    [pack, setPack] = useState(
      packages.find(
        (p) => p.service === first && p.slug === params.get("package"),
      )?.slug || "",
    );
  const [status, setStatus] = useState("idle"),
    lock = useRef(false);
  const pkg = packages.find((p) => p.service === service && p.slug === pack);
  const offer = offers.find((item) => item.slug === params.get("offer"));
  const addon = addons.find((item) => item.slug === params.get("addon"));
  const key = env.VITE_WEB3FORMS_ACCESS_KEY;
  async function submit(event) {
    event.preventDefault();
    if (!key || lock.current) return;
    const data = Object.fromEntries(new FormData(event.currentTarget));
    if (data.botcheck) return;
    lock.current = true;
    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...data,
          service: categories.find((s) => s.slug === service)?.title,
          package: pkg?.name || "",
          package_price: pkg?.price || "",
          billing_frequency: pkg?.billingType || "",
          offer: offer?.name || "",
          addon: addon ? addon.name + " — " + addon.price : "",
          access_key: key,
          subject: "New Siddhi Tech project enquiry",
        }),
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw Error();
      setStatus("success");
      track("generate_lead", { service: service || "unspecified" });
    } catch {
      setStatus("error");
    } finally {
      lock.current = false;
    }
  }
  return (
    <section
      className={
        "wrap split contact-page" + (compact ? " contact-compact" : "")
      }
    >
      <aside>
        <small className="eyebrow">Contact the studio</small>
        <Heading>
          {compact ? "Your ambition." : "Tell us about"}
          <br />
          <em>{compact ? "Our creativity." : "your project."}</em>
        </Heading>
        <p>
          Share what you have in mind. We’ll use your brief to discuss the right
          scope, deliverables and next steps.
        </p>
        {!compact && (
          <div className="contact-art">
            <img
              src="/beyond/contact-studio.webp"
              srcSet="/beyond/contact-studio-640.webp 640w, /beyond/contact-studio.webp 1536w"
              sizes="(max-width:700px) 90vw, 42vw"
              width="1536"
              height="1024"
              alt="Illustrative studio worktable with creative project materials"
            />
          </div>
        )}
        <p>Bengaluru, Karnataka, India</p>
        <ContactLinks
          message={
            offer
              ? "Hello Siddhi Tech Solution, I would like to enquire about your " +
                offer.name +
                " offer. Please share the eligible packages and terms."
              : addon
                ? "Hello Siddhi Tech Solution, I would like to enquire about " +
                  addon.name +
                  " (" +
                  addon.price +
                  ")."
                : pkg
                  ? "Hello Siddhi Tech Solution, I am interested in " +
                    pkg.name +
                    " (" +
                    pkg.price +
                    "). Please share scope and timeline details."
                  : service
                    ? "Hello Siddhi Tech Solution, I would like to discuss " +
                      categories.find((s) => s.slug === service)?.title +
                      "."
                    : undefined
          }
        />
      </aside>
      <div className="form-box">
        <h2>Project enquiry</h2>
        {status === "success" ? (
          <div role="status">
            <h3>Enquiry received.</h3>
            <p>Thank you for sharing your project details.</p>
            <Link to="/">Back to the studio</Link>
          </div>
        ) : (
          <form onSubmit={submit}>
            {(offer || addon) && (
              <p className="full notice">
                Selected {offer ? "offer" : "add-on"}:{" "}
                {offer?.name || addon?.name}
                {addon ? " — " + addon.price : ""}. Scope and eligibility are
                confirmed in the proposal.
              </p>
            )}
            {!key && (
              <p className="notice" role="status">
                Online enquiries are currently unavailable.
              </p>
            )}
            <label>
              Full name *
              <input
                name="name"
                autoComplete="name"
                required
                maxLength="120"
                pattern=".*\S.*"
              />
            </label>
            {!compact && (
              <label>
                Business or company name
                <input
                  name="business"
                  autoComplete="organization"
                  maxLength="160"
                />
              </label>
            )}
            <label>
              {compact ? "Email address (or phone below)" : "Email address *"}
              <input
                type="email"
                name="email"
                autoComplete="email"
                required={!compact || !phone.trim()}
              />
            </label>
            <label>
              Phone number
              <input
                type="tel"
                name="phone"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </label>
            {!compact && (
              <label>
                Industry
                <select name="industry">
                  <option value="">Select industry</option>
                  {industries.map(([name]) => (
                    <option key={name}>{name}</option>
                  ))}
                </select>
              </label>
            )}
            <label>
              Service required *
              <select
                required
                name="service"
                value={service}
                onChange={(e) => {
                  setService(e.target.value);
                  setPack("");
                }}
              >
                <option value="">Select service</option>
                {categories.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.title}
                  </option>
                ))}
              </select>
            </label>
            {!compact && (
              <label>
                Selected package
                <select
                  name="package"
                  value={pack}
                  onChange={(e) => setPack(e.target.value)}
                >
                  <option value="">To be discussed</option>
                  {packages
                    .filter((p) => p.service === service)
                    .map((p) => (
                      <option key={p.slug} value={p.slug}>
                        {p.name} — {p.price}
                      </option>
                    ))}
                </select>
              </label>
            )}
            {!compact && (
              <label>
                Estimated budget
                <select name="budget">
                  <option value="">Select budget</option>
                  {[
                    "Below ₹5,000",
                    "₹5,000–₹10,000",
                    "₹10,000–₹25,000",
                    "₹25,000–₹50,000",
                    "Above ₹50,000",
                    "Not decided yet",
                  ].map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </label>
            )}
            {!compact && (
              <label className="full">
                Expected timeline
                <input
                  name="timeline"
                  maxLength="160"
                  placeholder="When would you like to launch?"
                />
              </label>
            )}
            <label className="full">
              Project requirements *
              <textarea
                name="message"
                required
                rows="5"
                maxLength="6000"
                placeholder="What would you like to create?"
                onChange={(e) =>
                  e.target.setCustomValidity(
                    e.target.value.trim()
                      ? ""
                      : "Please enter your project requirements.",
                  )
                }
              />
            </label>
            <input
              type="checkbox"
              name="botcheck"
              hidden
              tabIndex="-1"
              aria-hidden="true"
            />
            <label className="check full">
              <input required type="checkbox" name="consent" />{" "}
              <span>
                I agree to the{" "}
                <Link to="/privacy-policy" target="_blank">
                  privacy policy
                </Link>{" "}
                and to being contacted about this project.
              </span>
            </label>
            {status === "error" && (
              <p className="full notice" role="alert">
                Your enquiry could not be sent. Your details are still here.
                Please try again.
              </p>
            )}
            <button
              className="btn primary full"
              aria-busy={status === "sending"}
              disabled={!key || status === "sending"}
            >
              {status === "sending"
                ? "Sending…"
                : status === "error"
                  ? "Retry enquiry"
                  : "Send enquiry"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
