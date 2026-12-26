import { useState, type MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { Doctor } from '@/types'
import { Portrait } from '@/components/shared/Portrait'
import { LinkButton } from '@/components/ui/button'

export function DoctorCard({ d }: { d: Doctor; today?: string }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 })

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    setTilt({
      rx: (0.5 - py) * 8,
      ry: (px - 0.5) * 8,
      mx: px * 100,
      my: py * 100,
    })
  }

  const resetTilt = () => setTilt({ rx: 0, ry: 0, mx: 50, my: 50 })

  return (
    <div className="doctor-tilt-wrap h-full">
      <article
        onMouseMove={handleMove}
        onMouseLeave={resetTilt}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
        className="doctor-tilt-card group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-teal/10 bg-white shadow-[var(--shadow-soft)]"
      >
        <Link to={`/doctors/${d.id}`} aria-label={`View profile for ${d.name}`} className="relative block aspect-[5/4] overflow-hidden">
          <Portrait id={d.id} name={d.name} tone={d.tone} className="h-full w-full transition-transform duration-700 group-hover:scale-105" />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: `radial-gradient(280px circle at ${tilt.mx}% ${tilt.my}%, rgba(255,255,255,0.18), transparent 60%)` }}
          />
        </Link>
        <div className="flex flex-1 flex-col p-6">
          <p className="eyebrow">{d.specialty}</p>
          <h3 className="mt-2 font-display text-xl font-bold leading-snug text-teal-deep">
            <Link to={`/doctors/${d.id}`} className="transition hover:text-teal">{d.name}</Link>
          </h3>
          <p className="mt-1 text-sm font-medium text-ink/60">{d.title}</p>
          {d.services.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {d.services.slice(0, 2).map((s) => (
                <li key={s} className="rounded-full bg-mint px-2.5 py-1 text-[11px] font-semibold text-teal-deep/80">
                  {s}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-auto flex items-center gap-2 pt-6">
            <LinkButton to={`/appointment?doctor=${d.id}`} size="sm" className="flex-1">Request Appointment</LinkButton>
            <Link
              to={`/doctors/${d.id}`}
              aria-label={`Profile for ${d.name}`}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-teal/15 text-teal-deep transition hover:bg-mint"
            >
              <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
      </article>
    </div>
  )
}
