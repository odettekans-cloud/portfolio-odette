import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { navLinks, site } from '../content'

const linkStagger = 0.06

export function HeaderNav() {
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return undefined
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 px-4 pt-5 sm:px-6 lg:px-10">
      <nav
        className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 rounded-full border border-white/[0.08] bg-canvas-raised/80 px-4 py-2.5 shadow-card backdrop-blur-xl supports-[backdrop-filter]:bg-canvas-raised/55"
        aria-label="Principale"
      >
        <a href="#hero" className="group inline-flex items-center gap-2.5 font-display text-sm font-semibold tracking-tight text-ink">
          <span
            className="relative flex h-2.5 w-2.5 items-center justify-center"
            aria-hidden
          >
            <span className="absolute h-3 w-3 rounded-full bg-accent/25 blur-[6px]" />
            <span className="relative block h-2 w-2 rounded-full bg-gradient-to-br from-accent to-accent-muted shadow-[0_0_0_6px_rgba(139,155,255,0.12)]" />
          </span>
          <span className="max-w-[11rem] truncate sm:max-w-none">{site.shortName}</span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-2 text-[13px] font-medium text-ink-soft transition-colors duration-300 ease-out-expo hover:text-ink"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="ml-1 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-4 py-2 text-[13px] font-semibold text-ink shadow-innerline transition-transform duration-300 ease-spring hover:-translate-y-0.5 active:scale-[0.98]"
          >
            Contact
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-surface text-accent">
              <span className="text-xs">↗</span>
            </span>
          </a>
        </div>

        <button
          type="button"
          className="relative inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.03] lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <span className="flex h-3.5 w-5 flex-col justify-center gap-[5px]">
            <motion.span
              className="block h-[2px] w-full rounded-full bg-ink"
              animate={
                open
                  ? { rotate: 45, y: 7, transition: { duration: 0.35, ease: [0.32, 0.72, 0, 1] } }
                  : { rotate: 0, y: 0, transition: { duration: 0.35, ease: [0.32, 0.72, 0, 1] } }
              }
            />
            <motion.span
              className="block h-[2px] w-full rounded-full bg-ink"
              animate={
                open
                  ? { opacity: 0, transition: { duration: 0.2 } }
                  : { opacity: 1, transition: { duration: 0.2 } }
              }
            />
            <motion.span
              className="block h-[2px] w-full rounded-full bg-ink"
              animate={
                open
                  ? { rotate: -45, y: -7, transition: { duration: 0.35, ease: [0.32, 0.72, 0, 1] } }
                  : { rotate: 0, y: 0, transition: { duration: 0.35, ease: [0.32, 0.72, 0, 1] } }
              }
            />
          </span>
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <>
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-2xl"
              aria-label="Fermer le menu"
              onClick={() => setOpen(false)}
            />
            <motion.aside
              id="mobile-nav"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation mobile"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 18 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-x-4 top-24 z-50 rounded-[1.75rem] border border-white/[0.08] bg-canvas-card/95 p-6 shadow-lift"
            >
              <div className="flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    initial={reduce ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: reduce ? 0 : 0.05 + i * linkStagger, ease: [0.16, 1, 0.3, 1] }}
                    className="rounded-2xl px-3 py-3 text-[15px] font-medium text-ink transition-colors hover:bg-white/[0.04]"
                  >
                    {link.label}
                  </motion.a>
                ))}
                <motion.a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: reduce ? 0 : 0.05 + navLinks.length * linkStagger,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="mt-3 inline-flex items-center justify-center rounded-full bg-accent px-4 py-3 text-sm font-semibold text-canvas shadow-[0_18px_50px_-18px_rgba(139,155,255,0.55)] transition-transform active:scale-[0.98]"
                >
                  Me contacter
                </motion.a>
              </div>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
