import { useParams } from 'react-router-dom'
import { Check, Phone } from 'lucide-react'
import { facilities, EMERGENCY } from '@/data/facilities'
import { PageHero, Disclaimer } from '@/components/shared/Section'
import { LinkButton } from '@/components/ui/button'
import { RoomShowcase } from '@/experiences/healthcare/room-showcase/RoomShowcase'
import { FacilityImage } from '@/components/shared/FacilityImage'
import { usePageMeta } from '@/hooks/usePageMeta'
import NotFound from './NotFound'

export default function FacilityDetail() {
  const { slug } = useParams()
  const f = facilities.all.find((x) => x.slug === slug)
  usePageMeta(f?.name, f?.description)
  if (!f) return <NotFound />
  if (f.slug === 'rawat-inap') return (<><PageHero eyebrow="Facilities" title={[f.name]} lead={f.description} /><div className="container-x py-10"><RoomShowcase /></div></>)
  return (
    <>
      <PageHero eyebrow={`Facility · ${f.kind}`} title={[f.name]} lead={f.description}>{f.slug === 'igd' && <a href={EMERGENCY.href} className="inline-flex h-12 items-center gap-2 rounded-full bg-alert px-7 font-display font-bold text-white"><Phone size={16} aria-hidden /> Call {EMERGENCY.number}</a>}</PageHero>
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 md:py-20">
        <FacilityImage slug={f.slug} label={f.name} priority className="aspect-[4/3] rounded-[var(--radius-card)] shadow-[var(--shadow-soft)]" />
        <div><h2 className="display-md text-teal-deep">Key Highlights</h2><ul className="mt-5 space-y-3">{f.features.map((x) => <li key={x} className="flex gap-3 text-lg"><Check className="mt-1 text-teal" size={20} aria-hidden />{x}</li>)}</ul>
          <div className="mt-8 flex flex-wrap gap-3"><LinkButton to="/contact" variant="dark">Contact Hospital</LinkButton><LinkButton to="/facilities" variant="ghost">All Facilities</LinkButton></div>
          {f.slug === 'igd' && <p className="mt-6 rounded-2xl bg-alert-soft p-4 text-sm text-[#7a1f19]">{EMERGENCY.note}</p>}
          <Disclaimer className="mt-6">Call {EMERGENCY.number} for current facility details and timings.</Disclaimer></div>
      </div>
    </>
  )
}
