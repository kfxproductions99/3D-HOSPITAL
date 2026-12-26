import { Phone, MapPin, MessageCircle, Siren } from 'lucide-react'
import { PageHero, Disclaimer } from '@/components/shared/Section'
import { EMERGENCY, HOSPITAL_INFO } from '@/data/facilities'
import { usePageMeta } from '@/hooks/usePageMeta'

export default function Contact() {
  usePageMeta('Contact Us', `Contact ${HOSPITAL_INFO.name} — ${HOSPITAL_INFO.address}. Phone: ${HOSPITAL_INFO.phone}.`)
  const waHref = `https://wa.me/${HOSPITAL_INFO.whatsappNumber}?text=${encodeURIComponent(HOSPITAL_INFO.whatsappMessage)}`
  return (
    <>
      <PageHero eyebrow="Contact Us" title={['We are here', 'to help you.']} lead="Reach Sahara Hospital & Diagnostic Centre for consultations, diagnostic tests, and hospital information." />
      <div className="container-x grid gap-6 py-14 md:grid-cols-2 md:py-20">
        <section className="rounded-[var(--radius-card)] bg-alert-soft p-8" aria-labelledby="igd">
          <Siren className="text-alert" aria-hidden />
          <h2 id="igd" className="display-md mt-3 text-[#7a1f19]">Hospital Helpline</h2>
          <a href={HOSPITAL_INFO.phoneHref} className="mt-3 inline-block font-display text-4xl font-extrabold text-alert hover:underline sm:text-5xl">{HOSPITAL_INFO.phone}</a>
          <p className="mt-4 text-sm text-[#7a1f19]/85">{EMERGENCY.note}</p>
        </section>
        <section className="rounded-[var(--radius-card)] bg-white p-8 shadow-[var(--shadow-soft)]">
          <h2 className="display-md text-teal-deep">Contact Details</h2>
          <ul className="mt-5 space-y-4 text-ink/75">
            <li className="flex gap-3">
              <Phone className="mt-0.5 shrink-0 text-teal" size={18} aria-hidden />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-ink/50">Primary Landline</p>
                <a href={HOSPITAL_INFO.phoneHref} className="font-semibold text-teal-deep hover:underline">{HOSPITAL_INFO.phone}</a>
              </div>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 shrink-0 text-teal" size={18} aria-hidden />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-ink/50">Additional Contact</p>
                <a href={HOSPITAL_INFO.additionalPhoneHref} className="font-semibold text-teal-deep hover:underline">{HOSPITAL_INFO.additionalPhone}</a>
              </div>
            </li>
            <li className="flex gap-3">
              <MessageCircle className="mt-0.5 shrink-0 text-[#25D366]" size={18} aria-hidden />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-ink/50">WhatsApp</p>
                <a href={waHref} target="_blank" rel="noopener noreferrer" className="font-semibold text-teal-deep hover:underline">Message on WhatsApp</a>
              </div>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 shrink-0 text-teal" size={18} aria-hidden />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-ink/50">Address</p>
                <p className="font-medium text-teal-deep">{HOSPITAL_INFO.address}</p>
              </div>
            </li>
          </ul>
        </section>
        <div className="md:col-span-2"><Disclaimer>For doctor availability, appointment requests, or diagnostic test inquiries, please call {HOSPITAL_INFO.phone} before visiting.</Disclaimer></div>
      </div>
    </>
  )
}
