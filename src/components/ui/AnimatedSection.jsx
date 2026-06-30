import { motion } from 'framer-motion'

const variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
}

const childVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
}

/**
 * Scroll-triggered fade-in wrapper with optional stagger for children.
 */
export default function AnimatedSection({
  children,
  className = '',
  delay = 0,
  id,
  stagger = false,
}) {
  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      variants={stagger ? undefined : variants}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {stagger ? (
        <motion.div
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08, delayChildren: delay } },
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {Array.isArray(children)
            ? children.map((child, i) => (
                <motion.div key={i} variants={childVariants} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
                  {child}
                </motion.div>
              ))
            : children}
        </motion.div>
      ) : (
        children
      )}
    </motion.section>
  )
}
