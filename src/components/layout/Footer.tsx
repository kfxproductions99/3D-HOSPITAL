import { Link } from 'react-router-dom'
import { Gauge } from 'lucide-react'
import { Logo } from './Logo'
import { navItems } from '@/data/navigation'
import { HOSPITAL_INFO } from '@/data/facilities'
import { usePrefs } from '@/stores/prefs'
import { useReducedMotion } from '@/engine/motion'

export function Footer() {
  const reduced = useReducedMotion()
  const setMotion = usePrefs((s) => s.setMotion)
  return (
    <footer className="bg-ink pb-20 pt-16 text-white/75 on-dark md:pb-12">
      <div className="container-x grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
            Dedicated to compassionate medical care, reliable diagnostic services, and specialist consultations.
          </p>
        </div>
        <nav aria-label="Footer navigation">
          <h2 className="eyebrow mb-4">Navigation</h2>
          <ul className="space-y-2 text-sm">
            {navItems.map((n) => <li key={n.to}><Link className="hover:text-white" to={n.to}>{n.label}</Link></li>)}
          </ul>
        </nav>
        <nav aria-label="Patient links">
          <h2 className="eyebrow mb-4">Patient Care</h2>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-white" to="/doctors">Find a Doctor</Link></li>
            <li><Link className="hover:text-white" to="/appointment">Request Appointment</Link></li>
            <li><Link className="hover:text-white" to="/services">Services &amp; Diagnostics</Link></li>
            <li><button type="button" className="inline-flex items-center gap-2 hover:text-white" onClick={() => setMotion(reduced ? 'full' : 'reduced')}><Gauge size={14} aria-hidden /> {reduced ? 'Enable full animations' : 'Reduce motion'}</button></li>
          </ul>
        </nav>
      </div>
      <div className="container-x mt-12 border-t border-white/10 pt-6 text-xs">
        <p>© {new Date().getFullYear()} {HOSPITAL_INFO.name}. All rights reserved. Information on this website is general and does not replace consultation with a qualified doctor.</p>
      </div>
    </footer>
  )
}
