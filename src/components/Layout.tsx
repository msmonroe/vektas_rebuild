import type { PropsWithChildren } from 'react'
import { CookieBanner } from './CookieBanner'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

type LayoutProps = PropsWithChildren<{
  theme: 'light' | 'dark'
  onToggleTheme: () => void
}>

export function Layout({ children, theme, onToggleTheme }: LayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-700 transition dark:bg-[#07111F] dark:text-slate-200">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-2 focus:z-[100] focus:rounded focus:bg-white focus:p-3 focus:text-slate-900">Skip to main content</a>
      <Navbar theme={theme} onToggleTheme={onToggleTheme} />
      <main id="main-content" tabIndex={-1}>{children}</main>
      <Footer />
      <CookieBanner />
    </div>
  )
}
