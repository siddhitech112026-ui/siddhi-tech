import { categories } from './catalogue';
import { requirements } from './quotationConfig';

// Use stable, distinct keys so Web3Forms can show answers in separate columns.
const prefixes = {
  'website-development': 'website',
  'branding-graphic-design': 'branding',
  'social-media-digital-design': 'social_media',
  'marketing-promotional-design': 'promotional_design',
  'seo-digital-visibility': 'seo',
  'website-maintenance': 'maintenance',
  'combination-packages': 'combination',
};
const fieldKey = label => label.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
const values = (data, name) => data.getAll(name).map(value => String(value).trim()).filter(Boolean);
const value = (data, name) => values(data, name)[0] || '';

export function buildQuotationPayload(data, selected, { accessKey, submittedAt }) {
  const payload = {
    access_key: accessKey,
    subject: 'New Quotation Request — Siddhi Tech Solution',
    request_type: 'Quotation request',
    source_page: '/quotation',
    submitted_at: submittedAt,
  };
  const set = (name, text) => { if (text) payload[name] = text; };
  for (const [output, input] of [
    ['name', 'name'], ['business', 'business'], ['email', 'email'],
    ['phone', 'phone'], ['industry', 'industry'], ['business_location', 'location'],
    ['reference_url', 'reference URL'], ['message', 'message'],
    ['preferred_contact_method', 'preferred contact method'], ['consent', 'consent'],
  ]) set(output, value(data, input));
  const serviceNames = [];
  const packageNames = [];
  for (const slug of selected) {
    if (slug === 'consultation') {
      serviceNames.push('Not sure — need professional consultation');
      continue;
    }
    const category = categories.find(item => item.slug === slug);
    const config = requirements[slug];
    if (!category || !config || !prefixes[slug]) continue;
    serviceNames.push(category.title);
    const prefix = prefixes[slug];
    const packageName = value(data, `${category.title} package`);
    if (packageName) {
      packageNames.push(`${category.title}: ${packageName}`);
      set(`${prefix}_package`, packageName);
    }
    for (const label of [...Object.keys(config.groups), ...config.fields]) {
      const answers = values(data, `${category.title} — ${label}`);
      if (answers.length) set(`${prefix}_${fieldKey(label)}`, answers.join('; '));
    }
  }
  set('service', serviceNames.join('; '));
  set('package', packageNames.join('; '));
  set('addon', values(data, 'add-on').join('; '));
  set('project_goals', values(data, 'goal').join('; '));
  const timeline = value(data, 'timeline');
  const date = value(data, 'preferred date');
  set('timeline', timeline === 'Specific date' && date ? `${timeline}: ${date}` : timeline);
  return payload;
}
