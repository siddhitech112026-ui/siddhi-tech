import { describe, it, expect } from "vitest";
import { packages, offers, addons } from "../src/catalogue";
describe("approved catalogue", () => {
  it("uses approved amounts and billing", () => {
    const expected = {
      "landing-page": [8999, "one-time"],
      "business-website": [19999, "one-time"],
      "professional-website": [29999, "one-time"],
      "premium-website": [39999, "one-time"],
      "basic-maintenance": [999, "monthly"],
      "standard-maintenance": [1999, "monthly"],
      "premium-maintenance": [2999, "monthly"],
      "starter-boost": [9999, "monthly"],
      "growth-pro": [17999, "monthly"],
      "brand-authority": [29999, "monthly"],
    };
    for (const [slug, values] of Object.entries(expected)) {
      const item = packages.find((p) => p.slug === slug);
      expect([item.amount, item.billingType]).toEqual(values);
    }
    expect(packages.find((p) => p.slug === "premium-website").price).toBe(
      "₹39,999",
    );
    expect(packages.find((p) => p.slug === "growth-pro").tier).toBe(
      "Most Popular",
    );
    for (const slug of [
      "social-media-basic",
      "social-media-business",
      "social-media-growth",
      "social-media-handling",
    ]) {
      expect(packages.some((p) => p.slug === slug)).toBe(false);
    }
    expect(offers).toHaveLength(5);
    expect(addons.map((a) => a.price)).toEqual([
      "₹999 each",
      "₹4,999",
      "₹1,999",
      "₹1,499/month",
    ]);
  });
});
