import { motion, useReducedMotion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { formation } from '../content'
import { fadeUp } from './motionPresets'

export function FormationSection() {
  const reduce = useReducedMotion()

  return (
    <section id="formation" className="scroll-mt-28 px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-[900px]">
        <motion.header className="max-w-2xl" {...fadeUp(reduce)}>
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-accent">Formation</p>
          <h2 className="mt-3 font-display text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold tracking-[-0.03em] text-ink">
            Parcours académique
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ink-soft">
            Une ligne claire entre le baccalauréat scientifique et la licence professionnelle en cours.
          </p>
        </motion.header>

        <div className="relative mt-16">
          <div
            aria-hidden
            className="absolute left-[19px] top-3 bottom-3 w-px bg-gradient-to-b from-accent/60 via-white/10 to-transparent sm:left-[21px]"
          />
          <ol className="relative space-y-10">
            {formation.map((item, i) => (
              <motion.li
                key={item.title}
                {...fadeUp(reduce, 0.06 + i * 0.08)}
                className="relative pl-12 sm:pl-14"
              >
                <span className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-2xl border border-white/[0.1] bg-canvas-raised text-accent shadow-innerline">
                  <GraduationCap size={20} strokeWidth={1.5} aria-hidden />
                </span>
                <div className="rounded-[1.5rem] border border-white/[0.08] bg-canvas-card/90 p-6 shadow-card sm:p-7">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-ink-faint">{item.period}</p>
                  <h3 className="mt-2 font-display text-xl text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm text-ink-soft">{item.place}</p>
                  {item.current ? (
                    <span className="mt-4 inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-200">
                      En cours
                    </span>
                  ) : null}
                  <p className="mt-4 border-t border-white/[0.06] pt-4 text-sm leading-relaxed text-ink-faint">
                    {item.current
                      ? 'Focus LP : conception, intégration et qualité logicielle.'
                      : 'Socle scientifique solide pour aborder la programmation.'}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
