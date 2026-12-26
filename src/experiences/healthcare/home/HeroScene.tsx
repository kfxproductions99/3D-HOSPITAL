import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion'
import { ArrowRight, ChevronsDown } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { HeroLayers } from './art'
import { LinkButton } from '@/components/ui/button'
import { MaskReveal, Reveal, useReducedMotion } from '@/engine/motion'

function useLayer(sx: ReturnType<typeof useSpring>, sy: ReturnType<typeof useSpring>, scrollY: ReturnType<typeof useScroll>['scrollY'], kx: number, ky: number, ks: number) {
  const x = useTransform(sx, (v) => v * kx)
  const y = useTransform([sy, scrollY], ([a, b]: number[]) => a * ky + b * ks)
  return { x, y }
}

/** Scene 01 — First Impression: cinematic hero with subtle push + pointer/scroll parallax. */
export function HeroScene() {
  const reduced = useReducedMotion()
  const px = useMotionValue(0), py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 40, damping: 22 }), sy = useSpring(py, { stiffness: 40, damping: 22 })
  const { scrollY } = useScroll()
  const sky = useLayer(sx, sy, scrollY, -6, -3, 0.06)
  const hills = useLayer(sx, sy, scrollY, -12, -5, 0.12)
  const building = useLayer(sx, sy, scrollY, -20, -8, 0.2)
  const fore = useLayer(sx, sy, scrollY, -40, -14, 0.36)
  const wrap = (l: typeof sky) => (c: ReactNode) => <motion.g style={reduced ? undefined : l}>{c}</motion.g>
  const [imgFailed, setImgFailed] = useState(false)
  const photo = useLayer(sx, sy, scrollY, -14, -6, 0.14)
  const copy = useTransform(scrollY, [0, 500], [0, -60])
  const copyOpacity = useTransform(scrollY, [0, 420], [1, 0])

  return (
    <section id="hero" aria-label="Hero" className="relative isolate min-h-[640px] overflow-hidden bg-teal-deep on-dark" style={{ height: '100svh' }}
      onPointerMove={(e) => { if (reduced) return; px.set((e.clientX / window.innerWidth - 0.5) * 2); py.set((e.clientY / window.innerHeight - 0.5) * 2) }}>
      <div className="camera-push absolute inset-0">
        {imgFailed ? (
          <HeroLayers layers={{ sky: wrap(sky), hills: wrap(hills), building: wrap(building), fore: wrap(fore) }} />
        ) : (
          <picture>
            <source srcSet="/images/hero-render.webp" type="image/webp" />
            <motion.img src="/images/hero-render.png" alt="3D render of Hospital" fetchPriority="high" decoding="async" onError={() => setImgFailed(true)}
              className="absolute -inset-[2%] h-[104%] w-[104%] max-w-none object-cover object-[72%_55%] md:object-center" style={reduced ? undefined : photo} />
          </picture>
        )}
      </div>
      {/* readability gradient overlay */}
      <div aria-hidden className="absolute inset-0 bg-[#0a2d31]/45 md:bg-transparent" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#082629]/95 via-[#0a2d31]/70 to-[#0a2d31]/5 md:via-[#0a2d31]/55" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#082629]/80 to-transparent" />
      <div aria-hidden className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#0a2d31]/70 to-transparent" />

      <motion.div style={reduced ? undefined : { y: copy, opacity: copyOpacity }} className="container-x relative flex h-full flex-col justify-center pb-24 pt-28">
        <Reveal><p className="eyebrow mb-4">Quality Healthcare &amp; Diagnostics</p></Reveal>
        <h1 className="display-hero max-w-4xl text-white [text-shadow:0_2px_30px_rgba(4,24,27,.55)]">
          <MaskReveal trigger="mount" lines={['HOSPITAL']} />
        </h1>
        <Reveal delay={0.35}><p className="mt-4 max-w-2xl font-display text-xl font-semibold text-sage md:text-2xl">Quality Healthcare. Compassionate Care. A Healthier Tomorrow.</p></Reveal>
        <Reveal delay={0.5}><p className="mt-5 max-w-xl text-base text-white/90 [text-shadow:0_1px_18px_rgba(4,24,27,.6)] md:text-lg">Providing healthcare and diagnostic services with a commitment to patient care, professional expertise, and accessible medical facilities.</p></Reveal>
        <Reveal delay={0.7}>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#layanan" className="inline-flex h-13 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-7 font-display text-sm font-bold text-teal-deep shadow-[0_14px_30px_-14px_rgba(0,0,0,.45)] transition hover:-translate-y-0.5 hover:bg-mint">Explore Our Services <ArrowRight size={18} /></a>
            <LinkButton to="/doctors" size="lg" variant="glass">Meet Our Doctors</LinkButton>
          </div>
          <a href="#layanan" className="mt-5 inline-flex items-center gap-2 text-sm text-white/70 underline-offset-4 hover:text-white hover:underline">Skip to services <ChevronsDown size={14} aria-hidden /></a>
        </Reveal>
      </motion.div>

      <div aria-hidden className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/60 md:flex">
        Scroll<span className="relative h-10 w-px overflow-hidden bg-white/20"><span className="absolute inset-x-0 h-4 bg-white" style={{ animation: 'scroll-cue 2.2s ease-in-out infinite' }} /></span>
      </div>
    </section>
  )
}
