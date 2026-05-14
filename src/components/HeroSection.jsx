import { useCallback, useRef, useState } from 'react'
import { motion, useReducedMotion, useSpring, useMotionValue } from 'framer-motion'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { hero } from '../content'

const ease = [0.16, 1, 0.3, 1]

function MagneticAnchor({ href, children, variant, download }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.25 })
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.25 })

  const handleMove = (e) => {
    if (reduce || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)
    const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)
    x.set(dx * 6)
    y.set(dy * 6)
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  const isPrimary = variant === 'primary'

  return (
    <motion.a
      ref={ref}
      href={href}
      download={download ? true : undefined}
      style={{ x: springX, y: springY }}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      onPointerDown={() => {
        if (!reduce) {
          x.set(0)
          y.set(0)
        }
      }}
      whileTap={reduce ? undefined : { scale: 0.98 }}
      className={`group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-5 py-3 text-sm font-semibold transition-shadow duration-500 ease-out-expo ${
        isPrimary
          ? 'bg-accent text-canvas shadow-[0_22px_60px_-22px_rgba(124,140,255,0.55)]'
          : 'border border-white/[0.1] bg-white/[0.03] text-ink shadow-innerline'
      }`}
    >
      <span className="relative z-[1]">{children}</span>
      <span
        className={`relative z-[1] flex h-8 w-8 items-center justify-center rounded-full ${
          isPrimary ? 'bg-canvas/15 text-canvas' : 'bg-white/[0.06] text-ink'
        } transition-transform duration-500 ease-spring group-hover:translate-x-0.5 group-hover:-translate-y-0.5`}
      >
        <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden />
      </span>
      {isPrimary ? (
        <motion.span
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent"
          initial={{ x: '-120%' }}
          animate={{ x: '120%' }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
        />
      ) : null}
    </motion.a>
  )
}

export function HeroSection() {
  const reduce = useReducedMotion()
  const sectionRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const onMove = useCallback(
    (e) => {
      if (reduce || !sectionRef.current) return
      const rect = sectionRef.current.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 26
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 26
      setTilt({ x, y })
    },
    [reduce],
  )

  const resetTilt = useCallback(() => {
    setTilt({ x: 0, y: 0 })
  }, [])

  const meshAtX = 50 + tilt.x * 0.35
  const meshAtY = 42 + tilt.y * 0.35

  return (
    <section
      id="hero"
      ref={sectionRef}
      onPointerMove={onMove}
      onPointerLeave={resetTilt}
      className="relative isolate min-h-[100dvh] scroll-mt-28 overflow-hidden px-4 pb-20 pt-10 sm:px-6 lg:px-10"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0 opacity-90"
          style={{
            background: `radial-gradient(ellipse 70% 55% at ${meshAtX}% ${meshAtY}%, rgba(124, 140, 255, 0.18), transparent 58%), radial-gradient(ellipse 60% 45% at 12% 18%, rgba(56, 189, 248, 0.12), transparent 52%), radial-gradient(ellipse 50% 40% at 82% 12%, rgba(139, 155, 255, 0.12), transparent 50%), #05060a`,
          }}
        />
        <motion.div
          aria-hidden
          className="absolute -left-32 top-24 h-72 w-72 rounded-full bg-accent/15 blur-[120px]"
          animate={reduce ? undefined : { x: [0, 18, 0], y: [0, -22, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          style={{ translateX: tilt.x * 1.2, translateY: tilt.y * 1.2 }}
        />
        <motion.div
          aria-hidden
          className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-sky-400/10 blur-[130px]"
          animate={reduce ? undefined : { x: [0, -16, 0], y: [0, 18, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          style={{ translateX: -tilt.x, translateY: -tilt.y }}
        />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.08) 1px, transparent 0)',
            backgroundSize: '42px 42px',
          }}
        />
      </div>

      <div className="mx-auto grid max-w-[1320px] items-center gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.85fr)] lg:gap-10 lg:py-10">
        <div className="max-w-2xl lg:max-w-none">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-soft shadow-innerline"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {hero.badge}
          </motion.div>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.05, ease }}
            className="text-sm font-medium text-accent sm:text-[15px]"
          >
            {hero.role}
          </motion.p>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease }}
            className="mt-2 max-w-xl text-sm text-ink-faint sm:text-[15px]"
          >
            {hero.studyLine}
          </motion.p>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease }}
            className="mt-6 font-display text-[clamp(2.1rem,5vw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-balance-pretty text-ink"
          >
            {hero.title}
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.18, ease }}
            className="mt-6 max-w-[62ch] text-base leading-relaxed text-ink-soft sm:text-lg"
          >
            {hero.lead}
          </motion.p>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24, ease }}
            className="mt-4 text-sm font-medium text-ink sm:text-[15px]"
          >
            {hero.tagline}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
            className="mt-10 flex flex-wrap gap-3"
          >
            {hero.actions.map((a) => (
              <MagneticAnchor key={a.label} href={a.href} variant={a.variant} download={a.download}>
                {a.label}
              </MagneticAnchor>
            ))}
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.36, ease }}
            className="mt-12 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-3"
          >
            {hero.stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 shadow-innerline"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-faint">{s.label}</p>
                <p className="mt-2 font-mono text-sm text-ink">{s.value}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.96, rotateX: 6 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0 }}
          transition={{ duration: 0.95, delay: 0.15, ease }}
          style={{ perspective: 1200 }}
          className="relative"
        >
          <div className="gradient-border-wrap rounded-[2rem]">
            <div className="rounded-[calc(2rem-1px)] bg-canvas-card/90 p-2 shadow-lift">
              <div className="relative overflow-hidden rounded-[calc(2rem-10px)] border border-white/[0.06] bg-gradient-to-br from-white/[0.05] to-transparent p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-faint">Profil</p>
                    <p className="mt-2 font-display text-lg leading-tight text-ink sm:text-xl">Y. Odette Kanssouguiba</p>
                  </div>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.04] text-accent">
                    <Sparkles size={20} strokeWidth={1.5} aria-hidden />
                  </div>
                </div>

                <figure className="relative mt-5 overflow-hidden rounded-[1.35rem] border border-white/[0.08] bg-canvas shadow-innerline">
                  <div className="relative aspect-[3/4] w-full sm:aspect-[4/5]">
                    <img
                      src={hero.photo}
                      alt={hero.photoAlt}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover object-[center_22%] transition-transform duration-700 ease-out-expo will-change-transform"
                      style={{
                        transform: `translate3d(${tilt.x * 0.3}px, ${tilt.y * 0.3}px, 0) scale(1.14)`,
                      }}
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas via-canvas/25 to-transparent"
                      aria-hidden
                    />
                    <div
                      className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/[0.06]"
                      aria-hidden
                    />
                  </div>
                </figure>

                <div className="mt-5 space-y-3 rounded-2xl border border-white/[0.06] bg-canvas/60 p-4 font-mono text-[12px] text-ink-soft shadow-innerline">
                  <div className="flex items-center justify-between text-ink-faint">
                    <span>stack.ts</span>
                    <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-300">
                      stable
                    </span>
                  </div>
                  <pre className="overflow-x-auto whitespace-pre text-[11px] leading-relaxed sm:text-[12px]">
                    <code>{`const focus = {
  web: ['Laravel', 'WordPress'],
  mobile: ['Flutter', 'Dart'],
  data: ['PostgreSQL', 'MySQL'],
};`}</code>
                  </pre>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-ink-faint">Mode</p>
                    <p className="mt-2 text-sm font-semibold text-ink">Itération rapide</p>
                  </div>
                  <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-ink-faint">Priorité</p>
                    <p className="mt-2 text-sm font-semibold text-ink">Clarté UI</p>
                  </div>
                </div>

                <motion.div
                  aria-hidden
                  className="pointer-events-none absolute -right-10 top-10 h-40 w-40 rounded-full bg-accent/20 blur-[70px]"
                  animate={reduce ? undefined : { opacity: [0.35, 0.75, 0.35] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                />
              </div>
            </div>
          </div>

          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-8 left-10 right-10 h-16 rounded-full bg-black/40 blur-3xl"
          />
        </motion.div>
      </div>
    </section>
  )
}
