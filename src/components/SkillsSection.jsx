import { motion, useReducedMotion } from 'framer-motion'
import { Code2, Database, Hammer, Layers3, MonitorDot, ShieldCheck, Terminal } from 'lucide-react'
import { skillGroups } from '../content'
import { fadeUp } from './motionPresets'

const icons = [Terminal, Layers3, Database, Code2, Hammer, MonitorDot, ShieldCheck]

const spanForIndex = (i) => {
  const map = ['lg:col-span-5', 'lg:col-span-7', 'lg:col-span-4', 'lg:col-span-4', 'lg:col-span-4', 'lg:col-span-6', 'lg:col-span-6']
  return map[i] ?? 'lg:col-span-6'
}

export function SkillsSection() {
  const reduce = useReducedMotion()

  return (
    <section id="skills" className="scroll-mt-28 px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-[1320px]">
        <motion.header className="max-w-2xl" {...fadeUp(reduce)}>
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-accent">Compétences</p>
          <h2 className="mt-3 font-display text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold tracking-[-0.03em] text-ink">
            Une grille lisible, des profondeurs variées
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ink-soft">
            Langages, frameworks, données et outils — organisés pour refléter votre besoin opérationnel, pas une simple liste.
          </p>
        </motion.header>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {skillGroups.map((group, i) => {
            const Icon = icons[i % icons.length]
            return (
              <motion.article
                key={group.title}
                {...fadeUp(reduce, 0.04 + i * 0.04)}
                whileHover={reduce ? undefined : { y: -4 }}
                transition={{ type: 'spring', stiffness: 140, damping: 18 }}
                className={`group relative overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-gradient-to-br from-white/[0.05] to-transparent p-[1px] shadow-card ${spanForIndex(i)}`}
              >
                <div className="flex h-full flex-col rounded-[calc(1.75rem-1px)] bg-canvas-card/90 p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-lg text-ink">{group.title}</h3>
                      <p className="mt-2 text-sm text-ink-faint">Maîtrise progressive, documentation systématique.</p>
                    </div>
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.03] text-accent transition-transform duration-500 ease-spring group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                      <Icon size={20} strokeWidth={1.5} aria-hidden />
                    </span>
                  </div>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item}>
                        <span className="inline-flex items-center rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-[12px] font-medium text-ink-soft transition-colors duration-300 ease-out-expo group-hover:border-accent/35 group-hover:text-ink">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <motion.span
                    aria-hidden
                    className="pointer-events-none absolute -right-6 bottom-0 h-32 w-32 rounded-full bg-accent/15 blur-[60px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
