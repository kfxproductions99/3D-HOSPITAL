import { Link, useParams } from 'react-router-dom'
import { Languages, Award, ArrowLeft, ArrowRight, LayoutGrid, MessageCircle } from 'lucide-react'
import { doctors } from '@/data/doctors'
import { HOSPITAL_INFO } from '@/data/facilities'
import { Portrait } from '@/components/shared/Portrait'
import { LinkButton } from '@/components/ui/button'
import { Disclaimer } from '@/components/shared/Section'
import { Badge } from '@/components/ui/badge'
import { usePageMeta } from '@/hooks/usePageMeta'
import NotFound from './NotFound'

export default function DoctorDetail() {
  const { id } = useParams()
  const d = doctors.byId(id ?? '')
  usePageMeta(d ? `${d.name} — ${d.specialty}` : 'Doctor', d?.bio)
  if (!d) return <NotFound />
  const list = doctors.all
  const idx = list.findIndex((x) => x.id === d.id)
  const prev = list[(idx - 1 + list.length) % list.length]
  const next = list[(idx + 1) % list.length]
  const waHref = `https://wa.me/${HOSPITAL_INFO.whatsappNumber}?text=${encodeURIComponent(`Hello, I would like to inquire about an appointment with ${d.name} (${d.specialty}).`)}`
  return (
    <>
      <header className="bg-teal-deep pb-14 pt-28 text-white on-dark md:pt-32">
        <nav aria-label="Doctor profile navigation" className="container-x mb-8 flex items-center justify-between gap-3">
          <Link to="/doctors" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white/85 transition hover:bg-white/10"><LayoutGrid size={15} aria-hidden /> All Doctors</Link>
          <div className="flex items-center gap-2">
            <span className="hidden text-sm text-white/55 sm:inline">{idx + 1} / {list.length}</span>
            <Link to={`/doctors/${prev.id}`} aria-label={`Previous doctor: ${prev.name}`} title={prev.name} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white transition hover:bg-white/10"><ArrowLeft size={17} aria-hidden /></Link>
            <Link to={`/doctors/${next.id}`} aria-label={`Next doctor: ${next.name}`} title={next.name} className="grid h-10 w-10 place-items-center rounded-full bg-white text-teal-deep transition hover:bg-sage"><ArrowRight size={17} aria-hidden /></Link>
          </div>
        </nav>
        <div className="container-x grid items-end gap-10 md:grid-cols-[360px_1fr]">
          <Portrait id={d.id} name={d.name} tone={d.tone} className="aspect-square w-full max-w-[360px] rounded-[var(--radius-card)] border border-white/10" />
          <div>
            <p className="eyebrow">{d.specialty}</p>
            <h1 className="display-lg mt-2">{d.name}</h1>
            <p className="mt-2 font-display text-lg font-semibold text-sage">{d.title}</p>
            <p className="mt-5 max-w-xl text-lg text-white/75">{d.bio}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <LinkButton to={`/appointment?doctor=${d.id}`} variant="light" size="lg">Request Appointment</LinkButton>
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex h-13 items-center gap-2 rounded-full bg-[#25D366] px-6 font-display text-sm font-bold text-white shadow-md transition hover:brightness-95"><MessageCircle size={18} aria-hidden /> WhatsApp</a>
            </div>
          </div>
        </div>
      </header>
      <div className="container-x grid gap-8 py-14 md:grid-cols-2 md:py-20">
        <section className="rounded-[var(--radius-card)] bg-white p-7 shadow-[var(--shadow-soft)]">
          <h2 className="display-md mb-5 text-teal-deep">Specialist Focus</h2>
          <ul className="flex flex-wrap gap-2">{d.services.map((s) => <li key={s}><Badge>{s}</Badge></li>)}</ul>
        </section>
        <section className="space-y-4 rounded-[var(--radius-card)] bg-white p-7 shadow-[var(--shadow-soft)]">
          <h2 className="display-md text-teal-deep">Details</h2>
          <ul className="space-y-3 text-ink/75">
            {d.experience > 0 && <li className="flex gap-3"><Award size={18} className="mt-0.5 shrink-0 text-teal" aria-hidden />Over {d.experience} years of experience</li>}
            {d.languages.length > 0 && <li className="flex gap-3"><Languages size={18} className="mt-0.5 shrink-0 text-teal" aria-hidden />{d.languages.join(', ')}</li>}
          </ul>
        </section>
        <div className="md:col-span-2"><Disclaimer>Consultation timings are confirmed directly upon appointment request.</Disclaimer></div>
      </div>
    </>
  )
}
