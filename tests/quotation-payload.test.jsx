import { describe, expect, it } from 'vitest';
import { buildQuotationPayload } from '../src/quotationPayload';

describe('quotation submission fields', () => {
  it('puts contact details and multiple services in separate readable fields', () => {
    const data = new FormData();
    for (const [name, value] of [
      ['name', ' Example person '], ['business', 'Example business'],
      ['email', 'person@example.com'], ['phone', '1234567890'], ['industry', 'Retail Businesses'],
      ['location', 'Bengaluru'], ['reference URL', 'https://example.com/'],
      ['Website Development package', 'Business Website'],
      ['Website Development — Project type', 'Existing website redesign'],
      ['Website Development — Required functionalities', 'Contact and enquiry forms'],
      ['Website Development — Required functionalities', 'WhatsApp integration'],
      ['Website Development — Existing domain availability', 'Yes'],
      ['Branding & Graphic Design — Required services', 'Logo design'],
      ['Branding & Graphic Design — Target audience', 'Local customers'],
      ['SEO & Digital Visibility — Target locations', 'Stale data'],
      ['goal', 'Establish an online presence'], ['goal', 'Improve brand identity'],
      ['add-on', 'Extra reel (video editing)'], ['timeline', 'Specific date'],
      ['preferred date', '2027-05-10'], ['message', 'A full project brief'],
      ['preferred contact method', 'Email'], ['consent', 'Agreed'],
      ['Website Development — Existing hosting availability', '  '],
    ]) data.append(name, value);
    const payload = buildQuotationPayload(data, ['website-development', 'branding-graphic-design'], { accessKey:'mock', submittedAt:'2027-01-01T00:00:00Z' });
    expect(payload).toMatchObject({
      name:'Example person', business:'Example business', email:'person@example.com', phone:'1234567890',
      industry:'Retail Businesses', business_location:'Bengaluru', reference_url:'https://example.com/',
      service:'Website Development; Branding & Graphic Design',
      package:'Website Development: Business Website', website_package:'Business Website',
      website_project_type:'Existing website redesign',
      website_required_functionalities:'Contact and enquiry forms; WhatsApp integration',
      website_existing_domain_availability:'Yes', branding_required_services:'Logo design',
      branding_target_audience:'Local customers', project_goals:'Establish an online presence; Improve brand identity',
      addon:'Extra reel (video editing)', timeline:'Specific date: 2027-05-10',
      message:'A full project brief', preferred_contact_method:'Email', consent:'Agreed',
      request_type:'Quotation request', source_page:'/quotation',
    });
    expect(payload).not.toHaveProperty('seo_target_locations');
    expect(payload).not.toHaveProperty('website_existing_hosting_availability');
    expect(payload).not.toHaveProperty('summary');
  });
  it('supports consultation without requiring technical answers', () => {
    const data = new FormData();
    data.set('name', 'Example'); data.set('message', 'Need advice');
    const payload = buildQuotationPayload(data, ['consultation'], {accessKey:'mock', submittedAt:'now'});
    expect(payload.service).toBe('Not sure — need professional consultation');
    expect(payload.message).toBe('Need advice');
    expect(payload).not.toHaveProperty('email');
    expect(payload).not.toHaveProperty('website_project_type');
  });
});
