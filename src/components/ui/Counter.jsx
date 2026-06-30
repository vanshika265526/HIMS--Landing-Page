import { useEffect, useRef, useState } from 'react'
import { useInView, motion } from 'framer-motion'

/**
 * Animated counter that counts up when scrolled into view.
 */
export default function Counter({ value, suffix = '', prefix = '', format }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!isInView) return

    const duration = 2000
    const startTime = performance.now()

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.floor(eased * value))

      if (progress < 1) requestAnimationFrame(animate)
    }

    requestAnimationFrame(animate)
  }, [isInView, value])

  const formatted =
    format === 'compact' && display >= 1000
      ? `${Math.floor(display / 1000)}K`
      : display.toLocaleString('en-IN')

  return (
    <motion.span ref={ref} className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </motion.span>
  )
}
