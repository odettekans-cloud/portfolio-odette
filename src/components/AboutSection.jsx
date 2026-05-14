import { motion, useReducedMotion } from 'framer-motion'
import { about } from '../content'
import { fadeUp } from './motionPresets'
import { AnimatedCounter } from './AnimatedCounter'

export function AboutSection() {
  const reduce = useReducedMotion()

  return (
    <section id="about" className="scroll-mt-28 px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-[1320px]">
        <motion.div className="max-w-2xl" {...fadeUp(reduce)}>
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-accent">{about.eyebrow}</p>
          <h2 className="mt-3 font-display text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold tracking-[-0.03em] text-ink">
            {about.title}
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ink-soft">{about.description}</p>
        </motion.div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-12">
          <motion.article
            {...fadeUp(reduce, 0.06)}
            className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-gradient-to-br from-white/[0.05] to-transparent p-[1px] shadow-card"
          >
            <div className="rounded-[calc(2rem-1px)] bg-canvas-card/90 p-8 sm:p-10">
              <div className="space-y-5 text-base leading-relaxed text-ink-soft">
                {about.paragraphs.map((p) => (
                  <p key={p.slice(0, 48)}>{p}</p>
                ))}
              </div>
              <dl className="mt-10 grid gap-4 sm:grid-cols-3">
                {about.meta.map((m) => (
                  <div key={m.label} className="rounded-2xl border border-white/[0.06] bg-white/[0.02] px-4 py-3">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-faint">{m.label}</dt>
                    <dd className="mt-2 text-sm font-medium text-ink">{m.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.article>

          <div className="flex flex-col gap-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {about.stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  {...fadeUp(reduce, 0.08 + i * 0.05)}
                  className="rounded-[1.75rem] border border-white/[0.08] bg-white/[0.03] p-5 shadow-innerline"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-faint">{s.label}</p>
                  <p className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink">
                    <AnimatedCounter value={s.value} />
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="grid gap-4">
              {about.cards.map((card, i) => (
                <motion.article
                  key={card.title}
                  {...fadeUp(reduce, 0.12 + i * 0.06)}
                  className="rounded-[1.75rem] border border-white/[0.08] bg-canvas-raised/80 p-6 shadow-innerline"
                >
                  <h3 className="font-display text-lg text-ink">{card.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{card.text}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
