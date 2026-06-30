import { motion } from 'framer-motion'
import * as LucideIcons from 'lucide-react'

/**
 * Reusable CTA button with hover micro-interaction.
 */
export default function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  className = '',
  type = 'button',
  pill = false,
}) {
  const radius = pill ? 'rounded-full' : 'rounded-xl'
  const baseStyles = `inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold ${radius} transition-all duration-200`

  const variants = {
    primary:
      'bg-gradient-to-r from-orange-500 to-emerald-600 text-white shadow-lg shadow-orange-500/20 hover:shadow-xl hover:from-orange-600 hover:to-emerald-700',
    secondary:
      'bg-white text-slate-700 border border-slate-200 hover:border-orange-200 hover:text-orange-600 shadow-sm',
    ghost: 'text-slate-600 hover:text-orange-600 hover:bg-orange-50',
    outline: 'border-2 border-orange-500 text-orange-600 hover:bg-orange-50',
    dark: 'bg-slate-900 text-white hover:bg-slate-800 shadow-md',
    'hero-secondary':
      'bg-white text-slate-800 border border-slate-200 hover:border-slate-300 shadow-sm',
  }

  const combined = `${baseStyles} ${variants[variant]} ${className}`

  const motionProps = {
    whileHover: { scale: 1.02, y: -1 },
    whileTap: { scale: 0.98 },
    transition: { type: 'spring', stiffness: 400, damping: 17 },
  }

  if (href) {
    return (
      <motion.a href={href} className={combined} {...motionProps}>
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button type={type} onClick={onClick} className={combined} {...motionProps}>
      {children}
    </motion.button>
  )
}

/**
 * Feature card with icon, title, and description.
 */
export function FeatureCard({ icon, title, description, index = 0 }) {
  const IconComponent = LucideIcons[icon] || LucideIcons.Circle

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg hover:border-orange-100 hover:shadow-orange-500/5 transition-all duration-300"
    >
      <div className="flex items-center justify-center w-12 h-12 mb-4 rounded-xl bg-gradient-to-br from-orange-50 to-emerald-50 text-orange-600 group-hover:from-orange-100 group-hover:to-emerald-100 transition-colors duration-300">
        <IconComponent className="w-6 h-6" />
      </div>
      <h3 className="text-lg font-semibold text-slate-900 mb-2">{title}</h3>
      <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
    </motion.div>
  )
}
