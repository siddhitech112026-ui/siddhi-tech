import { test, expect } from '@playwright/test';
import { categories } from '../../src/catalogue.js';

const quoteChoices = [...categories, {slug:'consultation', title:'Not sure — need professional consultation'}];
const expectedServiceFields = {
  'website-development': ['radio', 'New website', 'website_project_type'],
  'branding-graphic-design': ['checkbox', 'New brand identity', 'branding_required_services'],
  'social-media-digital-design': ['checkbox', 'Instagram', 'social_media_preferred_platforms'],
  'marketing-promotional-design': ['checkbox', 'Flyers', 'promotional_design_required_materials'],
  'seo-digital-visibility': ['checkbox', 'Website SEO audit', 'seo_required_services'],
  'website-maintenance': ['checkbox', 'Content updates', 'maintenance_required_support'],
  'combination-packages': ['checkbox', 'Website and branding', 'combination_combination_interests'],
};
for (const {slug, title} of quoteChoices) {
  test(`quotation submission: ${title}`, async ({page}) => {
    let payload;
    await page.route('https://api.web3forms.com/submit', async route => {
      payload = route.request().postDataJSON();
      await route.fulfill({status:200, contentType:'application/json', body:JSON.stringify({success:true})});
    });
    const query = slug === 'consultation' ? '' : `?service=${slug}`;
    await page.goto('/quotation' + query);
    if (slug === 'consultation') await page.getByRole('checkbox',{name:title,exact:true}).check();
    else {
      await expect(page.getByRole('checkbox',{name:title,exact:true})).toBeChecked();
      const [role, choice] = expectedServiceFields[slug];
      await page.getByRole('group',{name:title + ' requirements'}).getByRole(role,{name:choice,exact:true}).check();
    }
    await page.getByLabel('Full name *').fill('Test visitor');
    await page.getByLabel('Email address *').fill('test@example.com');
    await page.getByLabel('Detailed project requirements *').fill('Automated test request, please disregard.');
    await page.getByRole('checkbox',{name:/I agree to the/}).check();
    await page.getByRole('button',{name:'Request My Quotation'}).click();
    await expect(page.getByRole('heading',{name:'Your quotation request has been received.'})).toBeVisible();
    expect(payload.service).toContain(title);
    expect(payload.name).toBe('Test visitor');
    expect(payload.email).toBe('test@example.com');
    expect(payload.message).toContain('Automated test request');
    expect(payload.subject).toBe('New Quotation Request — Siddhi Tech Solution');
    if (slug !== 'consultation') {
      const [,choice,key] = expectedServiceFields[slug];
      expect(payload[key]).toBe(choice);
    }
    expect(payload).not.toHaveProperty('summary');
  });
}
for (const [label, route] of [['contact page','/contact'],['homepage','/']]) {
  test(`general enquiry submission: ${label}`, async ({page}) => {
    let payload;
    await page.route('https://api.web3forms.com/submit', async intercepted => {
      payload = intercepted.request().postDataJSON();
      await intercepted.fulfill({status:200,contentType:'application/json',body:JSON.stringify({success:true})});
    });
    await page.goto(route);
    const form = page.locator('.contact-page form');
    await form.locator('[name="name"]').fill('Test visitor');
    await form.locator('[name="email"]').fill('test@example.com');
    await form.locator('[name="service"]').selectOption('website-development');
    await form.locator('[name="message"]').fill('Automated test enquiry, please disregard.');
    await form.locator('[name="consent"]').check();
    await form.getByRole('button',{name:'Send enquiry'}).click();
    await expect(page.getByRole('heading',{name:'Enquiry received.'})).toBeVisible();
    expect(payload.name).toBe('Test visitor');
    expect(payload.request_type).toBe('General enquiry');
    expect(payload.source_page).toBe(route);
    expect(payload.service).toBe('Website Development');
    expect(payload.message).toContain('Automated test enquiry');
  });
}

test('sends multiple service answers as separate dashboard fields', async ({page}) => {
  let payload;
  await page.route('https://api.web3forms.com/submit', async route => {
    payload = route.request().postDataJSON();
    await route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({success:true})});
  });
  await page.goto('/quotation?service=website-development&package=business-website&addon=extra-reel');
  await page.getByRole('checkbox',{name:'Branding & Graphic Design',exact:true}).check();
  const website = page.getByRole('group',{name:'Website Development requirements'});
  await website.getByRole('radio',{name:'Existing website redesign'}).check();
  await website.getByRole('radio',{name:'2–5 pages'}).check();
  await website.getByRole('checkbox',{name:'Contact and enquiry forms'}).check();
  await website.getByRole('checkbox',{name:'WhatsApp integration'}).check();
  await website.getByLabel('Existing domain availability').selectOption('Yes');
  const branding = page.getByRole('group',{name:'Branding & Graphic Design requirements'});
  await branding.getByRole('checkbox',{name:'Logo design',exact:true}).check();
  await branding.getByRole('checkbox',{name:'Business card design',exact:true}).check();
  await branding.getByLabel('Target audience').fill('Local customers');
  await page.getByLabel('Full name *').fill('Test visitor');
  await page.getByLabel('Email address *').fill('test@example.com');
  await page.getByLabel('Business or organisation name').fill('Example Studio');
  await page.getByRole('checkbox',{name:'Improve brand identity'}).check();
  await page.getByLabel('Expected project timeline').selectOption({label:'Specific date'});
  await page.getByLabel('Preferred date').fill('2027-05-10');
  await page.getByLabel('Detailed project requirements *').fill('Redesign the website and logo.');
  await page.getByRole('checkbox',{name:/I agree to the/}).check();
  await page.getByRole('button',{name:'Request My Quotation'}).click();
  await expect(page.getByRole('heading',{name:'Your quotation request has been received.'})).toBeVisible();
  expect(payload).toMatchObject({
    name:'Test visitor', business:'Example Studio', email:'test@example.com',
    service:'Website Development; Branding & Graphic Design',
    website_package:'Business Website', website_project_type:'Existing website redesign',
    website_approximate_number_of_pages:'2–5 pages', website_required_functionalities:'Contact and enquiry forms; WhatsApp integration',
    website_existing_domain_availability:'Yes', branding_required_services:'Logo design; Business card design',
    branding_target_audience:'Local customers', addon:'Extra reel (video editing)',
    project_goals:'Improve brand identity', timeline:'Specific date: 2027-05-10',
    message:'Redesign the website and logo.',
  });
  expect(payload).not.toHaveProperty('summary');
  expect(payload).not.toHaveProperty('seo_target_locations');
});
