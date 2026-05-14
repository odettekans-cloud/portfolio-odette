export const easeOutExpo = [0.16, 1, 0.3, 1]

export const springSoft = { type: 'spring', stiffness: 110, damping: 22, mass: 0.45 }

export const fadeUp = (reduce, delay = 0) =>
  reduce
    ? {}
    : {
        initial: { opacity: 0, y: 28 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-80px' },
        transition: { duration: 0.75, ease: easeOutExpo, delay },
      }

export const fadeBlur = (reduce, delay = 0) =>
  reduce
    ? {}
    : {
        initial: { opacity: 0, y: 24, filter: 'blur(10px)' },
        whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
        viewport: { once: true, margin: '-70px' },
        transition: { duration: 0.85, ease: easeOutExpo, delay },
      }
