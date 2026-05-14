import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { site } from '../content'

export function Footer() {
  const reduce = useReducedMotion()
  const year = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <footer className="border-t border-white/[0.06] px-4 py-12 sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <p className="max-w-xl text-sm leading-relaxed text-ink-soft">
          Conçu & développé par {site.name} — {year}
        </p>
        <motion.button
          type="button"
          onClick={scrollToTop}
          whileTap={reduce ? undefined : { scale: 0.96 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-4 py-2 text-[13px] font-semibold text-ink transition-transform duration-300 ease-spring hover:-translate-y-0.5"
        >
          Retour en haut
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-surface text-accent">
            <ArrowUpRight size={16} strokeWidth={1.5} className="-rotate-45" aria-hidden />
          </span>
        </motion.button>
      </div>
    </footer>
  )
}
