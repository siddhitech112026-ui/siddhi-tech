import { describe, it, expect } from 'vitest';
import { packages, categories, addons, enquiryUrl } from '../src/catalogue';
describe('scope catalogue', () => {
  it('preserves package details without publishing commercial amounts', () => {
    expect(categories).toHaveLength(7);
    expect(packages.find(p => p.slug === 'business-website').features).toContain('Up to 5 pages');
    expect(packages.find(p => p.slug === 'growth-pro').tier).toBe('Most Popular');
    expect(packages.find(p => p.slug === 'growth-pro').billingType).toBe('monthly');
    expect(packages.find(p => p.slug === 'price-lists').name).toBe('Price Lists');
    for (const item of [...packages, ...addons]) for (const key of ['amount', 'price', 'priceType', 'currency']) expect(item).not.toHaveProperty(key);
    expect(enquiryUrl(packages.find(p => p.slug === 'business-website'))).toBe('/quotation?service=website-development&package=business-website');
  });
});
