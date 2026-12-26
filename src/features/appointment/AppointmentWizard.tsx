import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check, TriangleAlert, CalendarCheck, RotateCcw, Phone, MessageCircle } from 'lucide-react'
import { services } from '@/data/services'
import { doctors } from '@/data/doctors'
import { HOSPITAL_INFO } from '@/data/facilities'
import { Button } from '@/components/ui/button'
import { Icon } from '@/components/shared/icons'
import { Portrait } from '@/components/shared/Portrait'
import { cn } from '@/utils/cn'
import { useReducedMotion } from '@/engine/motion'

const STEPS = ['Service', 'Doctor', 'Preferred Date', 'Patient Details', 'Confirmation']
const TIME_PREFS = ['Morning (To be confirmed)', 'Afternoon (To be confirmed)', 'Evening (To be confirmed)', 'First available slot']
const fmtDate = (d: Date) => d.toLocaleDateString('en-PK', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
const key = (d: Date) => d.toISOString().slice(0, 10)

export function AppointmentWizard() {
  const [p] = useSearchParams()
  const reduced = useReducedMotion()
  const pre = doctors.byId(p.get('doctor') ?? '')
  const preSvc = services.where((s) => s.slug === (p.get('service') ?? pre?.specialtyId))[0]
  const [step, setStep] = useState(pre ? 2 : preSvc ? 1 : 0)
  const [svc, setSvc] = useState<string>(preSvc?.slug ?? '')
  const [doc, setDoc] = useState<string>(pre?.id ?? '')
  const [date, setDate] = useState<string>('')
  const [timePref, setTimePref] = useState<string>(TIME_PREFS[0])
  const [form, setForm] = useState({ name: '', phone: '', notes: '', agree: false })
  const [touched, setTouched] = useState(false)
  const [refCode] = useState(() => 'SH-' + Math.random().toString(36).slice(2, 6).toUpperCase())

  const service = services.where((s) => s.slug === svc)[0]
  const docList = useMemo(() => {
    const matched = doctors.where((d) => d.specialtyId === svc)
    return matched.length ? matched : doctors.all
  }, [svc])
  const doctor = doctors.byId(doc)
  const days = useMemo(() => Array.from({ length: 14 }, (_, i) => {
    const d = new Date()
    d.setHours(12, 0, 0, 0)
    d.setDate(d.getDate() + i + 1)
    return d
  }), [])

  const errors = {
    name: form.name.trim().length < 2 ? 'Please enter the patient’s full name.' : '',
    phone: !/^[0-9+\s-]{8,16}$/.test(form.phone.trim()) ? 'Please enter a valid phone number (8–16 digits).' : '',
    agree: !form.agree ? 'Please confirm to proceed with your request.' : '',
  }
  const formOk = !errors.name && !errors.phone && !errors.agree
  const can = [!!svc, !!doc, !!date, formOk, true][step]

  const next = () => {
    if (step === 3) {
      setTouched(true)
      if (!formOk) return
    }
    setStep((s) => Math.min(4, s + 1))
  }
  const reset = () => {
    setStep(0); setSvc(''); setDoc(''); setDate(''); setTimePref(TIME_PREFS[0])
    setForm({ name: '', phone: '', notes: '', agree: false }); setTouched(false)
  }

  const waText = encodeURIComponent(
    `Hello Hospital,\n` +
    `Appointment Request (${refCode})\n` +
    `Patient: ${form.name}\n` +
    `Phone: ${form.phone}\n` +
    `Service: ${service?.name ?? '-'}\n` +
    `Doctor: ${doctor?.name ?? '-'}\n` +
    `Preferred Date: ${date ? fmtDate(new Date(date + 'T12:00:00')) : '-'}\n` +
    `Preferred Time: ${timePref}` +
    (form.notes.trim() ? `\nNotes: ${form.notes.trim()}` : '')
  )

  return (
    <div className="mx-auto max-w-4xl">
      <div role="alert" className="mb-6 flex gap-3 rounded-2xl border border-alert/20 bg-alert-soft p-4 text-sm text-[#7a1f19]">
        <TriangleAlert size={18} className="mt-0.5 shrink-0" aria-hidden />
        <p><strong>Need urgent care?</strong> Do not wait for an appointment request. Call <a href={HOSPITAL_INFO.phoneHref} className="font-bold underline">{HOSPITAL_INFO.phone}</a> or visit the hospital directly.</p>
      </div>

      <ol className="mb-8 flex items-center gap-1 overflow-x-auto pb-2" aria-label="Appointment steps">
        {STEPS.map((s, i) => (
          <li key={s} className="flex min-w-fit flex-1 items-center gap-2" aria-current={i === step ? 'step' : undefined}>
            <button disabled={i > step} onClick={() => setStep(i)} className={cn('grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-bold transition', i < step ? 'bg-teal text-white' : i === step ? 'bg-teal-deep text-white ring-4 ring-sage/60' : 'bg-mint text-teal-deep/50')} aria-label={`Step ${i + 1}: ${s}`}>{i < step ? <Check size={16} /> : i + 1}</button>
            <span className={cn('hidden text-xs font-semibold sm:block', i === step ? 'text-teal-deep' : 'text-ink/45')}>{s}</span>
            {i < STEPS.length - 1 && <span className={cn('h-px min-w-4 flex-1', i < step ? 'bg-teal' : 'bg-teal/15')} aria-hidden />}
          </li>
        ))}
      </ol>

      <div className="rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-soft)] sm:p-9">
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={reduced ? false : { opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={reduced ? undefined : { opacity: 0, x: -20 }} transition={{ duration: 0.28 }}>
            {step === 0 && <>
              <h2 className="display-md mb-1 text-teal-deep">Select a service</h2>
              <p className="mb-6 text-ink/60">Choose the department or service you need.</p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" role="radiogroup" aria-label="Service">
                {services.all.map((s) => (
                  <button key={s.id} role="radio" aria-checked={svc === s.slug} onClick={() => { setSvc(s.slug); setDoc('') }} className={cn('flex items-center gap-3 rounded-2xl border p-4 text-left transition', svc === s.slug ? 'border-teal bg-mint' : 'border-teal/10 hover:bg-mint/50')}>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-teal-deep text-sage"><Icon name={s.icon} size={20} /></span>
                    <span className="text-sm font-semibold text-teal-deep">{s.name}</span>
                  </button>
                ))}
              </div>
            </>}
            {step === 1 && <>
              <h2 className="display-md mb-1 text-teal-deep">Select a doctor</h2>
              <p className="mb-6 text-ink/60">Showing doctors for {service?.name ?? 'Hospital'}.</p>
              <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Doctor">
                {docList.map((d) => (
                  <button key={d.id} role="radio" aria-checked={doc === d.id} onClick={() => setDoc(d.id)} className={cn('flex items-center gap-4 rounded-2xl border p-3 text-left transition', doc === d.id ? 'border-teal bg-mint' : 'border-teal/10 hover:bg-mint/50')}>
                    <Portrait id={d.id} name={d.name} tone={d.tone} className="h-16 w-16 shrink-0 rounded-xl" />
                    <span><span className="block font-display font-bold text-teal-deep">{d.name}</span><span className="text-xs text-ink/60">{d.title}</span></span>
                  </button>
                ))}
              </div>
            </>}
            {step === 2 && <>
              <h2 className="display-md mb-1 text-teal-deep">Preferred date &amp; time</h2>
              <p className="mb-6 text-ink/60">Exact clinic timings for {doctor?.name} will be confirmed by reception.</p>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-7" role="radiogroup" aria-label="Date">
                {days.map((d) => {
                  const k = key(d)
                  return (
                    <button key={k} role="radio" aria-checked={date === k} onClick={() => setDate(k)} className={cn('rounded-2xl border p-3 text-center transition', date === k ? 'border-teal bg-teal-deep text-white' : 'border-teal/10 hover:bg-mint/60')}>
                      <span className="block text-[11px] font-semibold uppercase opacity-70">{d.toLocaleDateString('en-PK', { weekday: 'short' })}</span>
                      <span className="block font-display text-xl font-bold">{d.getDate()}</span>
                      <span className="block text-[11px] opacity-70">{d.toLocaleDateString('en-PK', { month: 'short' })}</span>
                    </button>
                  )
                })}
              </div>
              <div className="mt-6">
                <p className="mb-2 font-display text-sm font-semibold text-teal-deep">Preferred time window</p>
                <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Preferred time">
                  {TIME_PREFS.map((t) => (
                    <button key={t} type="button" role="radio" aria-checked={timePref === t} onClick={() => setTimePref(t)} className={cn('rounded-full border px-4 py-2 text-sm font-semibold transition', timePref === t ? 'border-teal bg-teal-deep text-white' : 'border-teal/15 text-teal-deep hover:bg-mint')}>{t}</button>
                  ))}
                </div>
              </div>
            </>}
            {step === 3 && <>
              <h2 className="display-md mb-1 text-teal-deep">Patient details</h2>
              <p className="mb-6 text-ink/60">Provide your contact details so our team can confirm your request.</p>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Patient full name" error={touched && errors.name}>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" className="input" placeholder="Enter full name" />
                </Field>
                <Field label="Phone number" error={touched && errors.phone}>
                  <input value={form.phone} inputMode="tel" onChange={(e) => setForm({ ...form, phone: e.target.value })} autoComplete="tel" className="input" placeholder="e.g. 0300 0000000" />
                </Field>
                <div className="sm:col-span-2">
                  <Field label="Brief note (optional)">
                    <input value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="input" placeholder="Any preferred timing or inquiry details" />
                  </Field>
                </div>
              </div>
              <label className="mt-6 flex items-start gap-3 text-sm">
                <input type="checkbox" checked={form.agree} onChange={(e) => setForm({ ...form, agree: e.target.checked })} className="mt-1 h-4 w-4 accent-[#087f83]" />
                <span>I understand that this is an appointment request and exact availability will be confirmed by hospital reception.{touched && errors.agree && <span role="alert" className="mt-1 block text-alert">{errors.agree}</span>}</span>
              </label>
            </>}
            {step === 4 && <>
              <div className="mb-6 flex items-center gap-4">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-teal text-white"><CalendarCheck /></span>
                <div>
                  <h2 className="display-md text-teal-deep">Request ready to send</h2>
                  <p className="text-ink/60">Reference: <strong className="font-mono text-teal-deep">{refCode}</strong></p>
                </div>
              </div>
              <dl className="divide-y divide-teal/10 rounded-2xl border border-teal/10 text-sm">
                {[
                  ['Service', service?.name],
                  ['Doctor', doctor && `${doctor.name} (${doctor.title})`],
                  ['Preferred Date', date && fmtDate(new Date(date + 'T12:00:00'))],
                  ['Preferred Time', timePref],
                  ['Patient Name', form.name],
                  ['Phone', form.phone],
                  form.notes.trim() ? ['Notes', form.notes.trim()] : null,
                ].filter(Boolean).map((r) => (
                  <div key={(r as string[])[0]} className="flex justify-between gap-4 p-3.5">
                    <dt className="text-ink/55">{(r as string[])[0]}</dt>
                    <dd className="text-right font-semibold text-teal-deep">{(r as string[])[1]}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={`https://wa.me/${HOSPITAL_INFO.whatsappNumber}?text=${waText}`} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full bg-[#25D366] px-6 font-display text-sm font-bold text-white shadow-md transition hover:brightness-95"><MessageCircle size={18} /> Send via WhatsApp</a>
                <a href={HOSPITAL_INFO.phoneHref} className="inline-flex h-12 items-center gap-2 rounded-full bg-teal-deep px-6 font-display text-sm font-bold text-white transition hover:bg-teal"><Phone size={17} /> Call {HOSPITAL_INFO.phone}</a>
              </div>
              <p className="mt-4 rounded-xl bg-mint/70 p-3 text-sm text-teal-deep">Send your request via WhatsApp for quick confirmation from our team.</p>
            </>}
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex items-center justify-between border-t border-teal/10 pt-6">
          {step === 4 ? <Button variant="ghost" onClick={reset}><RotateCcw size={16} /> New request</Button> : <Button variant="ghost" onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0}><ArrowLeft size={16} /> Back</Button>}
          {step < 4 && <Button onClick={next} disabled={!can && step !== 3}>{step === 3 ? 'Review request' : 'Continue'} <ArrowRight size={16} /></Button>}
        </div>
      </div>
      <style>{`.input{height:3rem;width:100%;border-radius:9999px;background:#f1f6f3;padding:0 1.1rem;outline:none;border:1px solid rgba(16,63,67,.1)}.input:focus{border-color:#087f83;box-shadow:0 0 0 3px rgba(8,127,131,.2)}`}</style>
    </div>
  )
}

function Field({ label, error, children }: { label: string; error?: string | false; children: React.ReactNode }) {
  return <label className="block"><span className="mb-1.5 block font-display text-sm font-semibold text-teal-deep">{label}</span>{children}{error && <span role="alert" className="mt-1 block text-xs text-alert">{error}</span>}</label>
}
