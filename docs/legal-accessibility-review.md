# Pre-publication review
- Confirm legal operator name, jurisdiction, effective date, actual providers (including email and scheduling), storage and retention settings, any analytics/cookie configuration, sales/sharing practices, and applicable privacy obligations with the owner and counsel. Do not treat the drafts as legal certification.
- Confirm actual newsletter confirmation, suppression and unsubscribe processes before sending marketing messages.
- Verify GPC suppression in custom analytics; essential provider logs are not affected. Review whether optional analytics requires prior consent in relevant jurisdictions before enabling.
- Run npm ci, npm run lint, npm run build, node --test worker/visitor-analytics.test.js and verify all three prerendered routes and sitemap.
- Run axe/Lighthouse on every main route in light and dark modes, including mobile; manually test contrast, 200%/400% zoom, keyboard focus, skip link, route transitions, mobile menu, screen readers, forms, Turnstile and demo pages. Record failures and remediate before claiming WCAG conformance.
- Verify production URLs and Cloudflare settings after approved deployment. No accessibility overlay required.
