# Visitor analytics v1

Uses the existing D1 binding, with a separate table. No dashboard or public log API is exposed. Read logs from the authenticated Cloudflare D1 console. Logging is disabled until VISITOR_LOGGING=true is configured as a Worker variable. No raw client IP, query strings, cookies, request bodies or full referrer URLs are stored. IP is used transiently for a dedicated rate limiter. User agent and location/network metadata can still constitute personal data; update the privacy notice and review applicable consent requirements before enabling. No unique visitor or human identity claims are supported.

## Deployment
1. Review and apply migration 0002 to the existing database: `npx wrangler d1 migrations apply vektas-leads --remote`.
2. Confirm build and tests pass before merging. Selectively routing public pages through the Worker consumes Free-plan Worker quota even with logging disabled; monitor usage. Revert routing to /api/* if necessary.
3. Deploy and confirm scheduled trigger and VISITOR_LIMIT binding. Enable VISITOR_LOGGING=true only after reviewing privacy obligations and verifying the table exists.
4. Open the site directly and with an external referrer; inspect D1. Check contact and newsletter endpoints, redirects, crawlers, robots.txt and static assets.
5. Disable logging immediately by removing VISITOR_LOGGING or setting it false. Logging errors are caught independently of page serving. D1 limits remain shared with lead capture. Rate limiting is best effort and not a global quota.
6. Daily cleanup deletes up to 2,000 rows older than 30 days. Monitor backlog and quotas; manually purge additional rows if necessary. Disable logging if sustained volume exceeds cleanup capacity.

## Sample queries
```sql
SELECT visited_at, path, referrer_host, country, region, city, as_organization, user_agent, traffic_type
FROM visitor_logs ORDER BY visited_at DESC LIMIT 100;
```

```sql
SELECT path, traffic_type, COUNT(*) AS page_requests
FROM visitor_logs WHERE visited_at >= datetime('now','-1 day')
GROUP BY path, traffic_type ORDER BY page_requests DESC;
```

Scope: successful HTML GET requests to the main website's known page routes and blog articles only. Static assets, redirects, demo subdomains, API requests, non-200 requests, and client-side React navigation that does not make a new HTML request are not counted. Bot labels are heuristic, not verified. Existing Cloudflare HTTP logs remain useful for security and crawler analysis.
