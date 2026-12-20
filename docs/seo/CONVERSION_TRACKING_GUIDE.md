# Conversion tracking

With analytics consent and a valid measurement ID, quotation interactions send quotation_view, quotation_start, quotation_service_select, quotation_package_select, quotation_submit_attempt, quotation_submit_success and quotation_submit_error. Only non-personal identifiers are sent. generate_lead fires once after Web3Forms confirms success. General contact submissions also use generate_lead after confirmation. No form contents or query strings are sent to analytics.

Verify events in GA4 DebugView with an approved test submission before marking generate_lead as a key event. Delivery and analytics require production configuration.
