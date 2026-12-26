import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { SectionHeading } from '@/components/shared/Section'
import { LazyMount } from '@/engine/scene'
import { LazyEquipmentViewer } from '@/experiences/healthcare/medical-procedure/LazyEquipmentViewer'
import type { EquipmentKind } from '@/experiences/healthcare/medical-procedure/EquipmentViewer'
import { ViewportSkeleton } from '@/components/shared/Skeleton'
import { ArtPlaceholder } from '@/components/shared/ArtPlaceholder'
import { LinkButton } from '@/components/ui/button'
import { useReducedMotion } from '@/engine/motion'
import { supportsWebGL } from '@/utils/webgl'
import { cn } from '@/utils/cn'

const items: { id: EquipmentKind; name: string; line: string; text: string; to?: string }[] = [
  { id: 'lab', name: 'Laboratory Services', line: 'Clinical pathology & blood tests', text: 'On-site diagnostic laboratory supporting accurate testing and doctor consultations.', to: '/medical-procedures/laboratorium' },
  { id: 'usg', name: 'Ultrasound', line: 'Real-time diagnostic imaging', text: 'Sound waves create live images to help doctors evaluate internal organs and pregnancy care.', to: '/medical-procedures/usg' },
  { id: 'xray', name: 'X-Ray Services', line: 'Fast diagnostic imaging', text: 'Prompt X-ray imaging to support medical evaluation. Please confirm current availability at reception.', to: '/medical-procedures/digital-x-ray' },
  { id: 'mri', name: 'MRI Overview', line: 'Educational 3D guide', text: 'Interactive 3D reference showing how magnetic resonance imaging works. Contact hospital to confirm service availability.', to: '/medical-procedures/mri' },
  { id: 'ct', name: 'CT Scan Overview', line: 'Educational 3D guide', text: 'Interactive 3D reference explaining cross-sectional imaging. Contact hospital to confirm service availability.', to: '/medical-procedures/ct-scan' },
]
export function TechScene() {
  const [id, setId] = useState<EquipmentKind>('lab')
  const reduced = useReducedMotion()
  const [webgl] = useState(() => supportsWebGL())
  const cur = items.find((i) => i.id === id)!
  return (
    <section id="teknologi" aria-labelledby="tech-h" className="relative overflow-hidden bg-teal-deep py-24 text-white on-dark md:py-36">
      <div aria-hidden className="pointer-events-none absolute -left-32 top-10 h-[40rem] w-[40rem] rounded-full border border-sage/10" />
      <div className="container-x relative">
        <div id="tech-h"><SectionHeading dark eyebrow="Diagnostic Overview" title={['Understanding', 'diagnostic care.']} lead="Rotate the 3D models to explore how common diagnostic examinations work." /></div>
        <div className="mt-12 grid gap-6 lg:grid-cols-[360px_1fr]">
          <div className="flex flex-col gap-2" role="tablist" aria-label="Diagnostic equipment">
            {items.map((it) => (
              <button key={it.id} role="tab" aria-selected={it.id === id} onClick={() => setId(it.id)} className={cn('rounded-2xl border px-5 py-4 text-left transition-all duration-300', it.id === id ? 'border-sage bg-white text-teal-deep' : 'border-white/10 bg-white/5 text-white hover:bg-white/10')}>
                <span className="block font-display font-bold">{it.name}</span><span className={cn('text-sm', it.id === id ? 'text-ink/65' : 'text-white/60')}>{it.line}</span>
              </button>
            ))}
          </div>
          <div className="relative min-h-[460px] overflow-hidden rounded-[var(--radius-card)] bg-gradient-to-b from-[#1a5558] to-[#0f3a3e] lg:min-h-[520px]">
            {webgl ? (
              <LazyMount rootMargin="400px" className="absolute inset-0" fallback={<ViewportSkeleton label="Loading 3D model…" />}><LazyEquipmentViewer kind={id} reduced={reduced} /></LazyMount>
            ) : <ArtPlaceholder kind="scanner" file="mri-room.jpg" className="absolute inset-0" label="Diagnostic equipment illustration" />}
            <div className="pointer-events-none absolute left-4 top-4 max-w-xs rounded-2xl glass-dark p-4"><p className="font-display font-bold">{cur.name}</p><p className="mt-1 text-sm text-white/75">{cur.text}</p></div>
            {cur.to && <div className="absolute right-4 top-4"><LinkButton to={cur.to} variant="light" size="sm">Learn more <ArrowRight size={14} /></LinkButton></div>}
          </div>
        </div>
      </div>
    </section>
  )
}
