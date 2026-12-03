# Analytics setup

Create a GA4 web stream in the business account and add its real G- measurement ID to VITE_GOOGLE_ANALYTICS_ID before building. Without a valid ID, the site loads no analytics script and shows no analytics control. With an ID, the visitor can allow or decline analytics using Privacy settings. The Google tag loads only after permission, and the choice can be changed in the footer.

Manual page_view events use the pathname without query parameters. Disable GA4 enhanced-measurement history-based page views to avoid duplication. Review GA4 settings for advertising features, URL and user-provided-data collection, retention and consent requirements before deployment. Confirm events with Tag Assistant and GA4 DebugView using synthetic data. Browser revocation stops future site events and removes the script element, sets the Google tag disable flag and sends a denied-consent update. Already sent data remains with Google under its retention policy.
