import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Gauge, Sun, Moon } from 'lucide-react'
import { Logo } from './Logo'
import { LinkButton } from '@/components/ui/button'
import { navItems } from '@/data/navigation'
import { cn } from '@/utils/cn'
import { usePrefs } from '@/stores/prefs'
import { useReducedMotion } from '@/engine/motion'

export function Navbar() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const reduced = useReducedMotion()
  const setMotion = usePrefs((s) => s.setMotion)
  const theme = usePrefs((s) => s.theme)
  const toggleTheme = usePrefs((s) => s.toggleTheme)
  const overHero = !scrolled
  const isLightLogo = overHero || theme === 'dark'

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => { window.removeEventListener('keydown', esc); document.body.style.overflow = '' }
  }, [open])

  const linkCls = ({ isActive }: { isActive: boolean }) =>
    cn(
      'relative whitespace-nowrap rounded-full px-3.5 py-2 font-display text-[0.84rem] font-semibold transition-colors',
      isLightLogo ? 'text-white/85 hover:text-white' : 'text-teal-deep/75 hover:text-teal-deep',
      isActive && (isLightLogo ? 'bg-white/15 text-white' : 'text-teal-deep bg-mint'),
    )

  return (
    <>
      <header className={cn('fixed inset-x-0 top-0 z-50 transition-all duration-500', scrolled ? 'py-2' : 'py-4')}>
        <div className="container-x">
          <div className={cn('flex items-center justify-between gap-3 rounded-full px-4 py-2 transition-all duration-500 lg:px-5', scrolled ? 'glass-nav shadow-[0_12px_32px_-14px_rgba(16,63,67,0.35)]' : 'border border-transparent', isLightLogo && 'on-dark')}>
            <Logo light={isLightLogo} />
            <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
              {navItems.map((n) => <NavLink key={n.to} to={n.to} end={n.to === '/'} className={linkCls}>{n.label}</NavLink>)}
            </nav>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
                className={cn(
                  'grid h-10 w-10 place-items-center rounded-full border transition-colors',
                  isLightLogo
                    ? 'border-white/20 bg-white/10 text-white hover:bg-white/20'
                    : 'border-teal-deep/15 bg-white/70 text-teal-deep hover:bg-mint',
                )}
              >
                {theme === 'dark' ? <Sun size={18} aria-hidden /> : <Moon size={18} aria-hidden />}
              </button>
              <LinkButton to="/appointment" size="sm" variant={isLightLogo ? 'light' : 'primary'} className="hidden sm:inline-flex">Appointment</LinkButton>
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                aria-expanded={open}
                className={cn('grid h-10 w-10 place-items-center rounded-full lg:hidden', isLightLogo ? 'text-white hover:bg-white/15' : 'text-teal-deep hover:bg-mint')}
              >
                <Menu />
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div role="dialog" aria-modal="true" aria-label="Navigation menu" className="fixed inset-0 z-[60] overflow-y-auto bg-teal-deep on-dark lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.25 }}>
            <div className="container-x flex items-center justify-between py-5"><Logo light /><button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-full text-white hover:bg-white/10"><X /></button></div>
            <nav aria-label="Mobile navigation" className="container-x flex flex-col py-4">
              {navItems.map((n, i) => (
                <motion.div key={n.to} initial={reduced ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i }}>
                  <NavLink to={n.to} end={n.to === '/'} className={({ isActive }) => cn('block border-b border-white/10 py-3.5 font-display text-2xl font-semibold', isActive ? 'text-sage' : 'text-white')}>{n.label}</NavLink>
                </motion.div>
              ))}
              <div className="mt-8 flex flex-col gap-3">
                <LinkButton to="/appointment" size="lg" variant="light">Request Appointment</LinkButton>
                <button type="button" onClick={toggleTheme} className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 font-display text-sm font-semibold text-white transition hover:bg-white/20">
                  {theme === 'dark' ? <><Sun size={16} aria-hidden /> Switch to Light Mode</> : <><Moon size={16} aria-hidden /> Switch to Dark Mode</>}
                </button>
                <button type="button" onClick={() => setMotion(reduced ? 'full' : 'reduced')} className="mt-2 inline-flex items-center justify-center gap-2 text-sm text-white/70 underline-offset-4 hover:underline"><Gauge size={14} /> {reduced ? 'Enable full animations' : 'Reduce motion'}</button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
