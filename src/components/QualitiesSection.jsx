import { motion, useReducedMotion } from 'framer-motion'
import { Brain, Compass, Layers3, Puzzle, RefreshCw, UsersRound } from 'lucide-react'
import { qualities } from '../content'
import { fadeUp } from './motionPresets'

const iconMap = {
  analysis: Brain,
  problem: Puzzle,
  org: Layers3,
  team: UsersRound,
  solo: Compass,
  adapt: RefreshCw,
}

export function QualitiesSection() {
  const reduce = useReducedMotion()

  return (
    <section id="qualities" className="scroll-mt-28 px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-[1320px]">
        <motion.header className="max-w-2xl" {...fadeUp(reduce)}>
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-accent">Qualités</p>
          <h2 className="mt-3 font-display text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold tracking-[-0.03em] text-ink">
            Manières de travailler, pas seulement des mots
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ink-soft">
            Des attitudes concrètes pour collaborer, livrer et améliorer en continu.
          </p>
        </motion.header>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {qualities.map((q, i) => {
            const Icon = iconMap[q.key] ?? Brain
            return (
              <motion.article
                key={q.key}
                {...fadeUp(reduce, 0.05 + i * 0.04)}
                whileHover={reduce ? undefined : { y: -3 }}
                transition={{ type: 'spring', stiffness: 140, damping: 18 }}
                className="group relative overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-canvas-card/90 p-6 shadow-card"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.03] text-accent transition-transform duration-500 ease-spring group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    <Icon size={22} strokeWidth={1.5} aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-display text-lg text-ink">{q.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-soft">{q.text}</p>
                  </div>
                </div>
                <div className="pointer-events-none absolute inset-x-6 bottom-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
