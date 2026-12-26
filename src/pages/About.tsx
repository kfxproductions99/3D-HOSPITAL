import { PageHero } from '@/components/shared/Section'
import { LinkButton } from '@/components/ui/button'
import { Reveal } from '@/engine/motion'
import { usePageMeta } from '@/hooks/usePageMeta'

const values = [
  { t: 'Quality Care', d: 'Focused on attentive medical consultations and patient-centered care.' },
  { t: 'Diagnostics', d: 'Reliable laboratory, ultrasound, and X-ray services supporting accurate evaluation.' },
  { t: 'Accessibility', d: 'Conveniently located on Old GT Road, Jada, Jhelum for patients and families.' },
]

export default function About() {
  usePageMeta('About Us', 'About Sahara Hospital & Diagnostic Centre, Old GT Road, Jada, Jhelum, Punjab, Pakistan.')
  return (
    <>
      <PageHero eyebrow="About Us" title={['Quality healthcare,', 'compassionate care.']} lead="SAHARA HOSPITAL & DIAGNOSTIC CENTRE provides healthcare and diagnostic services with a commitment to patient care, professional expertise, and accessible medical facilities in Jhelum." />
      <div className="container-x space-y-16 py-14 md:py-20">
        <ul className="grid gap-5 md:grid-cols-3">{values.map((v, i) => <li key={v.t}><Reveal delay={i * 0.1} className="h-full"><div className="h-full rounded-[var(--radius-card)] bg-white p-8 shadow-[var(--shadow-soft)]"><p className="font-display text-5xl font-extrabold text-sage">0{i + 1}</p><h2 className="display-md mt-4 text-teal-deep">{v.t}</h2><p className="mt-3 text-ink/70">{v.d}</p></div></Reveal></li>)}</ul>
        <Reveal><section className="rounded-[var(--radius-card)] bg-teal-deep p-8 text-white on-dark md:p-14"><p className="eyebrow">Our Commitment</p><h2 className="display-md mt-3 max-w-2xl">Clear, calm, and respectful care for every patient.</h2><p className="mt-4 max-w-2xl text-white/75">Located on Old GT Road, Jada, Jhelum, Punjab, Pakistan, Sahara Hospital &amp; Diagnostic Centre serves patients with outpatient consultations, diagnostics, laboratory testing, and specialist care.</p><div className="mt-7 flex flex-wrap gap-3"><LinkButton to="/services" variant="light">Our Services</LinkButton><LinkButton to="/contact" variant="glass">Contact Hospital</LinkButton></div></section></Reveal>
        <p className="max-w-3xl text-sm text-ink/60">Information on this website is general and does not replace professional medical advice, diagnosis, or treatment.</p>
      </div>
    </>
  )
}
