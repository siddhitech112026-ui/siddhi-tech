import React from 'react';
import { packages } from '../catalogue';
import { requirements } from '../quotationConfig';
import { track } from '../seo/Analytics';

const singleChoiceGroups = new Set(['Project type', 'Website category', 'Approximate number of pages']);
const availabilityFields = new Set([
  'Existing domain availability', 'Existing hosting availability', 'Content availability',
  'Existing branding assets', 'Existing logo availability', 'Existing content availability',
]);

export default function ServiceRequirements({ category, initialPackage }) {
  const config = requirements[category.slug];
  if (!config) return null;
  return <fieldset className="full quote-fieldset quote-service-details">
    <legend>{category.title} requirements</legend>
    <p className="quote-help">These details are optional. Choose what you know; we can discuss the rest.</p>
    {category.slug === 'social-media-digital-design' && <p>Advertising expenditure is separate from service fees.</p>}
    <label>Optional package<select name={`${category.title} package`} defaultValue={initialPackage || ''} onChange={e => { if (e.target.value) track('quotation_package_select', { package: e.target.value }); }}><option value="">To be discussed</option>{packages.filter(p => p.service === category.slug).map(p => <option key={p.slug} value={p.name}>{p.name}</option>)}</select></label>
    {Object.entries(config.groups).map(([group, choices]) => <fieldset className="quote-subgroup" key={group}><legend>{group}</legend><div className="quote-options">{choices.map(choice => <label className="quote-option" key={choice}><input type={singleChoiceGroups.has(group) ? 'radio' : 'checkbox'} name={`${category.title} — ${group}`} value={choice} /> {choice}</label>)}</div></fieldset>)}
    {config.fields.map(field => <label key={field}>{field}{availabilityFields.has(field)
      ? <select name={`${category.title} — ${field}`} defaultValue=""><option value="">To be discussed</option><option>Yes</option><option>Partially</option><option>No</option><option>Not sure</option></select>
      : <input name={`${category.title} — ${field}`} maxLength={500} type={field === 'Required delivery date' ? 'date' : 'text'} />}</label>)}
  </fieldset>;
}
