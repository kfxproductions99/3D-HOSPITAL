import { cn } from '@/utils/cn'
import { Stethoscope } from 'lucide-react'

/** Studio-styled medical portrait medallion with architectural depth. */
export function Portrait({ name, tone, className }: { name: string; tone: string; className?: string; id?: string }) {
  const cleanName = name.replace(/^Dr\.\s*/i, '').trim()
  const initials = cleanName.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase()
  return (
    <div
      className={cn('relative grid place-items-center overflow-hidden select-none', className)}
      style={{
        background: `radial-gradient(circle at 28% 22%, ${tone}ee 0%, ${tone} 38%, #0a2427 100%)`,
      }}
      role="img"
      aria-label={`Specialist portrait card for ${name}`}
    >
      {/* Subtle architectural concentric geometry */}
      <svg aria-hidden className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 opacity-[0.18]" viewBox="0 0 200 200">
        <g fill="none" stroke="#b8d5c5" strokeWidth="1.2">
          {[28, 52, 76, 100].map((r) => <circle key={r} cx="100" cy="100" r={r} />)}
        </g>
      </svg>
      <svg aria-hidden className="pointer-events-none absolute -bottom-16 -left-16 h-52 w-52 opacity-[0.12]" viewBox="0 0 200 200">
        <polygon points="100,12 178,56 178,144 100,188 22,144 22,56" fill="none" stroke="#e8f3ef" strokeWidth="1.2" />
      </svg>
      {/* Soft top light vignette */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/35" />

      <div className="relative flex flex-col items-center gap-3.5 text-white">
        <div className="relative grid h-24 w-24 place-items-center rounded-full border border-sage/40 bg-white/10 shadow-[0_18px_36px_-14px_rgba(0,0,0,0.55)] backdrop-blur-md">
          <div aria-hidden className="absolute inset-1.5 rounded-full border border-white/15" />
          <span className="font-display text-2xl font-extrabold tracking-[0.1em] text-white">
            {initials}
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-sage/25 bg-black/20 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-sage backdrop-blur-sm">
          <Stethoscope size={12} aria-hidden /> Medical Specialist
        </span>
      </div>
    </div>
  )
}
