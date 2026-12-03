import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const measurementId = import.meta.env.VITE_GOOGLE_ANALYTICS_ID || "";
const storageKey = "siddhi-analytics-consent";
const validId = /^G-[A-Z0-9]+$/.test(measurementId);
let active = false;

export function track(name, properties = {}) {
  if (active && window.gtag) window.gtag("event", name, properties);
}

export default function Analytics() {
  const location = useLocation();
  const [consent, setConsent] = useState(null);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try { setConsent(localStorage.getItem(storageKey)); } catch {}
    setLoaded(true);
  }, []);
  const [settings, setSettings] = useState(false);
  useEffect(() => {
    if (!validId || consent !== "granted") return;
    active = true;
    window["ga-disable-" + measurementId] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    window.gtag("js", new Date());
    window.gtag("config", measurementId, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: window.location.origin + window.location.pathname,
      page_referrer: document.referrer ? new URL(document.referrer).origin : "",
    });
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(measurementId);
    document.head.appendChild(script);
    return () => {
      active = false;
      window["ga-disable-" + measurementId] = true;
      window.gtag("consent", "update", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
      script.remove();
    };
  }, [consent]);
  useEffect(() => {
    if (!active) return;
    track("page_view", { page_path: location.pathname, page_location: window.location.origin + location.pathname, page_title: document.title });
    if (location.pathname === "/pricing") track("pricing_view");
    if (location.pathname.startsWith("/services/")) track("service_view", { service: location.pathname.split("/").pop() });
  }, [location.pathname, consent]);
  useEffect(() => {
    if (!active) return;
    function click(event) {
      const anchor = event.target.closest?.("a[href]");
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      const name = href.startsWith("tel:") ? "phone_click" : href.startsWith("mailto:") ? "email_click" : /wa\.me|api\.whatsapp\.com/.test(href) ? "whatsapp_click" : href.includes("brochure.pdf") ? "brochure_download" : null;
      if (name) track(name, { page_path: location.pathname });
      if (href.startsWith("/pricing?category=")) track("pricing_category_select", { category: new URL(href, window.location.origin).searchParams.get("category") });
      if (href.startsWith("/contact?")) {
        const params = new URL(href, window.location.origin).searchParams;
        for (const [key, eventName] of [["package", "package_select"], ["offer", "offer_enquiry"], ["addon", "add_on_enquiry"]]) {
          if (params.has(key)) track(eventName, { selection: params.get(key) });
        }
      }
    }
    let started = false;
    function focus(event) {
      if (!started && event.target.closest?.(".contact-page form")) {
        started = true;
        track("form_start", { page_path: location.pathname });
      }
    }
    document.addEventListener("click", click);
    document.addEventListener("focusin", focus);
    return () => { document.removeEventListener("click", click); document.removeEventListener("focusin", focus); };
  }, [location.pathname, consent]);
  if (!validId || !loaded) return null;
  function choose(value) {
    try { localStorage.setItem(storageKey, value); } catch {}
    setConsent(value);
    setSettings(false);
  }
  return (
    <div className="analytics-settings">
      <button type="button" onClick={() => setSettings(!settings)} aria-expanded={settings}>Privacy settings</button>
      {(settings || consent === null) && (
        <div className="analytics-choice" role="region" aria-label="Analytics preferences">
          <p>Allow analytics cookies to help us understand site usage?</p>
          <button type="button" onClick={() => choose("granted")}>Allow analytics</button>{" "}
          <button type="button" onClick={() => choose("denied")}>Decline</button>
        </div>
      )}
    </div>
  );
}
