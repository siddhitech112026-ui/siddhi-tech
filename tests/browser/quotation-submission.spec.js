import { test, expect } from '@playwright/test';
import { categories } from '../../src/catalogue.js';

const quoteChoices = [...categories, {slug:'consultation', title:'Not sure — need professional consultation'}];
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
    else await expect(page.getByRole('checkbox',{name:title,exact:true})).toBeChecked();
    await page.getByLabel('Full name *').fill('Test visitor');
    await page.getByLabel('Email address *').fill('test@example.com');
    await page.getByLabel('Detailed project requirements *').fill('Automated test request, please disregard.');
    await page.getByRole('checkbox',{name:/I agree to the/}).check();
    await page.getByRole('button',{name:'Request My Quotation'}).click();
    await expect(page.getByRole('heading',{name:'Your quotation request has been received.'})).toBeVisible();
    expect(payload.summary).toContain(title);
    expect(payload.summary).toContain('Automated test request');
    expect(payload.subject).toBe('New Quotation Request — Siddhi Tech Solution');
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
    expect(payload.service).toBe('Website Development');
    expect(payload.message).toContain('Automated test enquiry');
  });
}
