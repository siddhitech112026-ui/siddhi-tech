# Conversion tracking

With analytics consent and a valid measurement ID, the site sends page_view, service_view, pricing_view, pricing_category_select, package_select, offer_enquiry, add_on_enquiry, form_start, phone_click, email_click, whatsapp_click and brochure_download. Selection values are public catalogue identifiers. generate_lead fires only after Web3Forms confirms success. It does not include form input or contact details.

Clicks indicate intent. Only generate_lead represents a confirmed form submission. In GA4 DebugView verify a successful test submission and a failed submission, then mark generate_lead as a key event after owner approval. Test mail, telephone and brochure links separately. Do not send query strings, names, email addresses, telephone numbers or message content as event parameters. No advertising tags are installed.
