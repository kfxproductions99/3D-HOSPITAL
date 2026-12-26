import { Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { WhatsAppButton } from './WhatsAppButton'
import { PageTransition, useMotionAttribute } from '@/engine/motion'
import { ErrorBoundary } from '@/components/shared/ErrorBoundary'
import { Skeleton } from '@/components/shared/Skeleton'
import { usePrefs } from '@/stores/prefs'

export function Layout() {
  const { pathname, hash } = useLocation()
  const theme = usePrefs((s) => s.theme)
  useMotionAttribute()
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])
  useEffect(() => { if (!hash) window.scrollTo(0, 0) }, [pathname, hash])
  return (
    <>
      <a href="#main" className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-white px-5 py-3 font-display font-semibold text-teal-deep shadow-lg transition focus:translate-y-0">Skip to main content</a>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <ErrorBoundary label="Page could not be loaded.">
          <Suspense fallback={<div className="container-x space-y-4 pt-40"><Skeleton className="h-14 w-2/3" /><Skeleton className="h-64" /></div>}>
            <PageTransition key={pathname}><Outlet /></PageTransition>
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
