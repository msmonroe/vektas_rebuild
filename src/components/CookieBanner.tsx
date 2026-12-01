import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
const NOTICE_KEY = 'vektas-privacy-notice-v1'
export function CookieBanner() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    try { setVisible(!localStorage.getItem(NOTICE_KEY)) } catch { setVisible(true) }
  }, [])
  if (!visible) return null
  return (
    <aside aria-label="Website privacy notice" className="mx-auto my-4 max-w-3xl rounded-xl border border-slate-300 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
      <p className="text-sm">We use browser storage for preferences and Cloudflare for security. Optional server-side traffic analytics may be enabled. Read our <Link to="/privacy" className="underline">Privacy Policy</Link> for details and choices.</p>
      <button type="button" onClick={() => { try { localStorage.setItem(NOTICE_KEY, 'dismissed') } catch { /* storage unavailable */ } setVisible(false) }} className="mt-3 rounded-lg bg-blue-700 px-4 py-2 text-white">Dismiss notice</button>
    </aside>
  )
}
