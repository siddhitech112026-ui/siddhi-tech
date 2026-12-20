import React, { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { categories, packages, addons } from '../catalogue';
import { env, industries } from '../content';
import { track } from '../seo/Analytics';
import { requirements, goals } from '../quotationConfig';

export default function QuotationForm() {
  const [params] = useSearchParams();
  const initial = categories.find(c => c.slug === params.get('service'))?.slug;
  const initialPackage = packages.find(p => p.service === initial && p.slug === params.get('package'))?.name || '';
  const initialAddon = addons.find(a => a.slug === params.get('addon'))?.slug || '';
  const [selected, setSelected] = useState(initial ? [initial] : []);
  const [method, setMethod] = useState('Email');
  const [timeline, setTimeline] = useState('');
  const [status, setStatus] = useState('idle');
  const [serviceError, setServiceError] = useState(false);
  const lock = useRef(false), started = useRef(false), successRef = useRef(null);
  useEffect(() => { if (status === 'success') successRef.current?.focus(); }, [status]);
  const key = env.VITE_WEB3FORMS_ACCESS_KEY;
  function toggle(slug) {
    setServiceError(false);
    setSelected(current => current.includes(slug) ? current.filter(s => s !== slug) : [...current, slug]);
    track('quotation_service_select', { service: slug });
  }
  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!selected.length) { setServiceError(true); form.querySelector('#services-error').focus(); return; }
    const data = new FormData(form);
    if (!data.get('name').trim() || !data.get('message').trim()) { form.querySelector(!data.get('name').trim() ? '[name="name"]' : '[name="message"]').setCustomValidity('Please enter a value.'); form.reportValidity(); return; }
    if (!key || lock.current || data.get('botcheck')) return;
    lock.current = true; setStatus('sending'); track('quotation_submit_attempt');
    const details = [];
    for (const [name, value] of data.entries()) {
      if (name === 'botcheck') continue;
      details.push(`${name}: ${value}`);
    }
    try {
      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ access_key: key, subject: 'New Quotation Request — Siddhi Tech Solution', request_type: 'Quotation request', summary: details.join('\n'), submitted_at: new Date().toISOString(), source_page: '/quotation' }), signal: AbortSignal.timeout(20000) });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error('Provider error');
      setStatus('success'); track('quotation_submit_success'); track('generate_lead', { source: 'quotation' });
    } catch { setStatus('error'); track('quotation_submit_error'); } finally { lock.current = false; }
  }
  if (status === 'success') return <div className="form-box" role="status" tabIndex="-1" ref={successRef}><h2>Your quotation request has been received.</h2><p>Thank you for sharing your project requirements with Siddhi Tech Solution. Our team will review the information and contact you through your preferred communication method to discuss your project and quotation.</p><p><Link to="/services">Explore Our Services</Link> · <Link to="/">Back to Homepage</Link></p><button type="button" className="btn primary" onClick={() => { setSelected([]); setStatus('idle'); }}>Submit Another Request</button></div>;
  return <div className="form-box" id="quotation-form"><form onSubmit={submit} onFocus={() => { if (!started.current) { started.current = true; track('quotation_start'); } }}>
    <h2 className="full">1. Personal and business details</h2>
    <label>Full name *<input name="name" required maxLength={120} autoComplete="name" onInput={e => e.currentTarget.setCustomValidity('')} /></label>
    <label>Business or organisation name<input name="business" maxLength={160} autoComplete="organization" /></label>
    <label>Email address {method === 'Email' && '*'}<input name="email" type="email" required={method === 'Email'} maxLength={254} autoComplete="email" /></label>
    <label>Phone or WhatsApp number {method !== 'Email' && '*'}<input name="phone" type="tel" required={method !== 'Email'} pattern="[+0-9() .-]{7,25}" maxLength={25} autoComplete="tel" /></label>
    <label>Industry<select name="industry"><option value="">Select industry</option>{industries.map(([name]) => <option key={name}>{name}</option>)}<option>Other</option></select></label>
    <label>Business location<input name="location" maxLength={160} autoComplete="address-level2" /></label>
    <label className="full">Existing website or social media URL<input name="reference URL" type="url" maxLength={1000} /></label>
    <fieldset className={"full quote-fieldset" + (serviceError ? " quote-fieldset-error" : "")} aria-describedby="services-error"><legend>2. Select services *</legend><p id="services-error" tabIndex="-1" role={serviceError ? "alert" : undefined}>{serviceError ? "Please select at least one service." : "Select one or more services."}</p><div className="quote-options quote-services">{[...categories, {slug:'consultation', title:'Not sure — need professional consultation'}].map(c => <label className={"quote-option quote-service-option" + (selected.includes(c.slug) ? " is-selected" : "")} key={c.slug}><input type="checkbox" name="service" value={c.title} checked={selected.includes(c.slug)} onChange={() => toggle(c.slug)} /> {c.title}</label>)}</div></fieldset>
    {selected.map(slug => { const config = requirements[slug], category = categories.find(c => c.slug === slug); if (!config) return null; return <fieldset className="full quote-fieldset" key={slug}><legend>{category.title} requirements</legend>
      {slug === 'social-media-digital-design' && <p>Advertising expenditure is separate from service fees.</p>}
      <label>Optional package<select name={`${category.title} package`} defaultValue={slug === initial ? initialPackage : ''} onChange={e => { if (e.target.value) track('quotation_package_select', { package: e.target.value }); }}><option value="">To be discussed</option>{packages.filter(p => p.service === slug).map(p => <option key={p.slug} value={p.name}>{p.name}</option>)}</select></label>
      {Object.entries(config.groups).map(([group, choices]) => <fieldset className="quote-subgroup" key={group}><legend>{group}</legend><div className="quote-options">{choices.map(choice => <label className="quote-option" key={choice}><input type="checkbox" name={`${category.title} — ${group}`} value={choice} /> {choice}</label>)}</div></fieldset>)}
      {config.fields.map(field => <label key={field}>{field}<input name={`${category.title} — ${field}`} maxLength={500} /></label>)}
    </fieldset>; })}
    <fieldset className="full quote-fieldset"><legend>Optional add-ons</legend><div className="quote-options">{addons.map(a => <label className="quote-option" key={a.slug}><input name="add-on" type="checkbox" value={a.name} defaultChecked={a.slug === initialAddon} /> {a.name}</label>)}</div></fieldset>
    <h2 className="full">3. Project details</h2>
    <label>Expected project timeline<select name="timeline" value={timeline} onChange={e => setTimeline(e.target.value)}><option value="">Select timeline</option>{['As soon as possible', 'Within 2–4 weeks', 'Within 1–2 months', 'Flexible', 'Specific date'].map(x => <option key={x}>{x}</option>)}</select></label>
    {timeline === 'Specific date' && <label>Preferred date<input type="date" name="preferred date" required /></label>}
    <fieldset className="full quote-fieldset"><legend>Project goals</legend><div className="quote-options">{goals.map(goal => <label className="quote-option" key={goal}><input type="checkbox" name="goal" value={goal} /> {goal}</label>)}</div></fieldset>
    <label className="full">Detailed project requirements *<textarea name="message" required rows={5} maxLength={6000} placeholder="Tell us about your business, project objectives, required features, preferred design direction and any additional expectations." onInput={e => e.currentTarget.setCustomValidity('')} /></label>
    <label>Preferred contact method *<select name="preferred contact method" value={method} onChange={e => setMethod(e.target.value)}><option>Email</option><option>Phone</option><option>WhatsApp</option></select></label>
    <input type="checkbox" name="botcheck" hidden tabIndex="-1" aria-hidden="true" />
    <label className="check full"><input required type="checkbox" name="consent" value="Agreed" /> <span>I agree to the <Link to="/privacy-policy" target="_blank">privacy policy</Link> and to being contacted about this project.</span></label>
    {!key && <p className="full notice" role="status">Online enquiries are currently unavailable. Please use the email or WhatsApp contact options.</p>}
    {status === 'error' && <p className="full notice" role="alert">Your request could not be sent. Your details are still here; please try again.</p>}
    <button className="btn primary full" disabled={!key || status === 'sending'} aria-busy={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Request My Quotation'}</button><p className="full">Your quotation will be prepared after reviewing your project requirements.</p>
  </form></div>;
}
