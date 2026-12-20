# Web3Forms submissions

The quotation, contact and homepage enquiry forms use the same `VITE_WEB3FORMS_ACCESS_KEY` and the existing Web3Forms account. Quotation requests keep a single submission even when a customer selects several services. Each selected service opens its own optional questions; the shared contact details are entered once.

New quotation submissions send standard fields such as `name`, `email`, `phone`, `business`, `industry`, `service`, `package`, `addon`, `timeline`, `message`, `consent`, `request_type`, and `source_page` separately. Additional fields use prefixes such as `website_`, `branding_`, `social_media_`, `promotional_design_`, `seo_`, `maintenance_`, and `combination_`. Multiple choices are joined with semicolons, and unanswered optional questions are omitted. Web3Forms can use the separately submitted `email` field as the reply-to address.

General enquiries use `request_type` and `source_page` to distinguish the homepage and contact page. Existing entries are not changed: older quotation entries keep their answers in `Summary`, and their individual columns will still be blank.

## Owner checklist

1. After deploying the updated site, sign into the existing Web3Forms account and open the form that already receives Siddhi Tech submissions. Keep the existing access key; these changes do not require a second form or paid integration.
2. Verify the form's receiving email address and notification settings. If you use a custom email template or a spreadsheet/webhook mapping, review it for the new field names so it includes the answers you need. The default reply-to uses the submitted `email` field when present.
3. Submit one clearly labelled test on the deployed site, selecting a service and completing several of its questions. Open the new submission and check the separate contact, service and service-specific fields. Export a fresh CSV to inspect the columns; older entries remain in `Summary`.
4. Test the general enquiry form and check its `request_type` and `source_page`. Allow time between tests; Web3Forms may temporarily limit rapid submissions. Check the inbox and spam folder separately from the dashboard.

References: [Web3Forms API fields](https://docs.web3forms.com/getting-started/api-reference), [custom reply-to](https://docs.web3forms.com/getting-started/customizations/custom-reply-to), [troubleshooting](https://docs.web3forms.com/getting-started/troubleshooting), and [email templates](https://web3forms.userjot.com/updates/new-email-templates).
