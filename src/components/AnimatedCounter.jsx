import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

export function AnimatedCounter({ value, className }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.15, margin: '0px 0px 120px 0px' })
  const [display, setDisplay] = useState(() => (reduce ? value : 0))

  useEffect(() => {
    if (reduce) {
      setDisplay(value)
      return undefined
    }
    if (!inView) return undefined

    setDisplay(0)
    const controls = animate(0, value, {
      duration: 1.35,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(latest) {
        setDisplay(Math.round(latest))
      },
      onComplete: () => {
        setDisplay(value)
      },
    })
    return () => controls.stop()
  }, [inView, reduce, value])

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  )
}
