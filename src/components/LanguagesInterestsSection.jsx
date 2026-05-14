import { motion, useReducedMotion } from 'framer-motion'
import { Globe2, Sparkles } from 'lucide-react'
import { interests, languages } from '../content'
import { fadeUp } from './motionPresets'

export function LanguagesInterestsSection() {
  const reduce = useReducedMotion()

  return (
    <section id="languages" className="scroll-mt-28 px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-[1320px]">
        <motion.header className="max-w-2xl" {...fadeUp(reduce)}>
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-accent">Langues & centres d’intérêt</p>
          <h2 className="mt-3 font-display text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold tracking-[-0.03em] text-ink">
            Ouverture culturelle et énergie personnelle
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ink-soft">
            Des langues pour collaborer à l’international, des passions pour garder équilibre et créativité.
          </p>
        </motion.header>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <motion.article
            {...fadeUp(reduce, 0.06)}
            className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-gradient-to-br from-white/[0.05] to-transparent p-[1px] shadow-card"
          >
            <div className="rounded-[calc(2rem-1px)] bg-canvas-card/90 p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.03] text-accent">
                  <Globe2 size={20} strokeWidth={1.5} aria-hidden />
                </span>
                <h3 className="font-display text-xl text-ink">Langues</h3>
              </div>
              <ul className="mt-8 space-y-4">
                {languages.map((l) => (
                  <li
                    key={l.name}
                    className="flex items-center justify-between rounded-2xl border border-white/[0.06] bg-white/[0.02] px-4 py-3"
                  >
                    <span className="text-sm font-semibold text-ink">{l.name}</span>
                    <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-ink-faint">{l.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>

          <motion.article
            {...fadeUp(reduce, 0.1)}
            className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-gradient-to-br from-white/[0.05] to-transparent p-[1px] shadow-card"
          >
            <div className="rounded-[calc(2rem-1px)] bg-canvas-card/90 p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.03] text-accent">
                  <Sparkles size={20} strokeWidth={1.5} aria-hidden />
                </span>
                <h3 className="font-display text-xl text-ink">Centres d’intérêt</h3>
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                {interests.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-2 text-[13px] font-medium text-ink-soft"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  )
}
