const hosts = new Set(['vektas.com', 'www.vektas.com'])
const pages = new Set(['/', '/about', '/services', '/solutions', '/pricing', '/blog', '/contact'])
const trim = (value, limit = 160) => typeof value === 'string' ? value.slice(0, limit) : null

function referrerHost(request) {
  try {
    const ref = new URL(request.headers.get('Referer') || '')
    return ['http:', 'https:'].includes(ref.protocol) ? trim(ref.hostname, 253) : null
  } catch { return null }
}

export function isPageRequest(request, response) {
  const url = new URL(request.url)
  const path = url.pathname.replace(/\/$/, '') || '/'
  return request.method === 'GET' && hosts.has(url.hostname) &&
    (pages.has(path) || /^\/blog\/[a-z0-9-]{1,180}$/.test(path)) &&
    response.status === 200 && (response.headers.get('Content-Type') || '').includes('text/html')
}

export async function recordVisit(request, response, env) {
  if (request.headers.get('Sec-GPC') === '1') return
  if (env.VISITOR_LOGGING !== 'true' || !env.DB || !env.VISITOR_LIMIT || !isPageRequest(request, response)) return
  const ip = request.headers.get('CF-Connecting-IP')
  if (!ip) return
  // IP is used transiently for rate limiting, never written to D1.
  const { success } = await env.VISITOR_LIMIT.limit({ key: ip })
  if (!success) return
  const url = new URL(request.url)
  const cf = request.cf || {}
  const ua = trim(request.headers.get('User-Agent'), 512)
  const traffic = /bot|crawler|spider|slurp|headless|curl|wget|python|go-http-client|scrapy|httpclient/i.test(ua || '') || !ua
    ? 'possible_bot' : 'browser_or_unknown'
  await env.DB.prepare(`INSERT INTO visitor_logs
    (id,hostname,path,status,referrer_host,user_agent,country,region,city,asn,as_organization,traffic_type)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`).bind(
      crypto.randomUUID(), url.hostname, url.pathname.replace(/\/$/, '') || '/', response.status,
      referrerHost(request), ua, trim(cf.country, 8), trim(cf.region), trim(cf.city),
      Number.isSafeInteger(cf.asn) ? cf.asn : null, trim(cf.asOrganization, 200), traffic
    ).run()
}

export async function purgeOldVisits(env) {
  if (!env.DB) return
  // Bound each delete to reduce D1 usage; daily schedule removes up to 2,000 old rows.
  await env.DB.prepare(`DELETE FROM visitor_logs WHERE id IN (
    SELECT id FROM visitor_logs WHERE visited_at < datetime('now','-30 days')
    ORDER BY visited_at LIMIT 2000
  )`).run()
}
