import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

const easeOutExpo = [0.16, 1, 0.3, 1]

export function PageLoader({ visible }) {
  const reduce = useReducedMotion()
  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-canvas"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.15 : 0.55, ease: easeOutExpo }}
          aria-live="polite"
          aria-busy="true"
        >
          <div className="flex w-[min(420px,86vw)] flex-col gap-4">
            <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.28em] text-ink-faint">
              <span>Chargement</span>
              <span className="font-mono text-ink-soft">Portfolio</span>
            </div>
            <div className="relative h-[3px] overflow-hidden rounded-full bg-white/[0.06]">
              <motion.div
                className="absolute inset-y-0 left-0 w-1/3 rounded-full bg-gradient-to-r from-accent/20 via-accent to-accent-muted"
                initial={{ x: '-120%' }}
                animate={reduce ? { x: '0%' } : { x: ['-120%', '120%'] }}
                transition={
                  reduce
                    ? { duration: 0.2 }
                    : { duration: 1.05, repeat: Infinity, ease: [0.32, 0.72, 0, 1] }
                }
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
