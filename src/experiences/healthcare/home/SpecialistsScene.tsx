import { useState, type MouseEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { doctors } from '@/data/doctors'
import { Portrait } from '@/components/shared/Portrait'
import { SectionHeading } from '@/components/shared/Section'
import { LinkButton } from '@/components/ui/button'
import { useReducedMotion } from '@/engine/motion'
import { cn } from '@/utils/cn'

const featured = doctors.all

export function SpecialistsScene() {
  const [i, setI] = useState(0)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })
  const d = featured[i]
  const reduced = useReducedMotion()

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduced) return
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    setTilt({ rx: (0.5 - py) * 7, ry: (px - 0.5) * 7 })
  }

  return (
    <section id="dokter" aria-labelledby="sp-h" className="bg-ivory py-24 md:py-36">
      <div className="container-x">
        <div id="sp-h" className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Meet Our Specialists"
            title={['Doctors at', 'Hospital.']}
            lead="Experienced physicians dedicated to attentive, patient-centered care."
          />
        </div>
        <div className="mt-14 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <div className="doctor-tilt-wrap">
            <AnimatePresence mode="wait">
              <motion.div
                key={d.id}
                onMouseMove={handleMove}
                onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
                initial={reduced ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -16 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                style={reduced ? undefined : { transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
                className="doctor-tilt-card grid gap-7 rounded-[var(--radius-card)] border border-teal/10 bg-white p-6 shadow-[var(--shadow-soft)] sm:grid-cols-[minmax(0,250px)_1fr] sm:p-7"
              >
                <Portrait
                  id={d.id}
                  name={d.name}
                  tone={d.tone}
                  className="aspect-square w-full rounded-2xl shadow-[var(--shadow-float)]"
                />
                <div className="flex flex-col">
                  <p className="eyebrow">{d.specialty}</p>
                  <h3 className="display-md mt-2 text-teal-deep">{d.name}</h3>
                  <p className="mt-1 font-display font-semibold text-teal">{d.title}</p>
                  <p className="mt-4 text-sm leading-relaxed text-ink/70">{d.bio}</p>
                  {d.services.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {d.services.map((s) => (
                        <li key={s} className="rounded-full bg-mint px-3 py-1 text-[11px] font-semibold text-teal-deep/85">
                          {s}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-auto flex flex-wrap gap-2 pt-6">
                    <LinkButton to={`/appointment?doctor=${d.id}`}>Request Appointment</LinkButton>
                    <LinkButton to={`/doctors/${d.id}`} variant="ghost">View Profile</LinkButton>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          <div>
            <ul role="tablist" aria-label="Select doctor" className="divide-y divide-teal/10 border-y border-teal/10">
              {featured.map((f, k) => (
                <li key={f.id}>
                  <button
                    role="tab"
                    aria-selected={k === i}
                    onClick={() => setI(k)}
                    onMouseEnter={() => setI(k)}
                    className="group flex w-full items-center gap-5 py-4 text-left"
                  >
                    <span className={cn('font-display text-sm font-bold transition-colors', k === i ? 'text-teal' : 'text-ink/30')}>
                      0{k + 1}
                    </span>
                    <span className="flex-1">
                      <span className={cn('block font-display text-xl font-bold transition-all duration-300 md:text-2xl', k === i ? 'translate-x-2 text-teal-deep' : 'text-ink/45 group-hover:text-teal-deep')}>
                        {f.name}
                      </span>
                      <span className="text-sm text-ink/55">{f.specialty}</span>
                    </span>
                    <ArrowUpRight size={20} className={cn('transition-all', k === i ? 'text-teal opacity-100' : 'opacity-0')} aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
            <LinkButton to="/doctors" variant="dark" className="mt-7">View All Doctors</LinkButton>
          </div>
        </div>
      </div>
    </section>
  )
}
