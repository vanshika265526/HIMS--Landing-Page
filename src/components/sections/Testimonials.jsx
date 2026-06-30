import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import AnimatedSection from '../ui/AnimatedSection'
import SectionHeader from '../ui/SectionHeader'
import { testimonials } from '../../data/content'

/**
 * Testimonials section with placeholder content as specified.
 */
export default function Testimonials() {
  return (
    <AnimatedSection
      id="testimonials"
      className="py-20 md:py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Testimonials"
          title="Trusted by Healthcare Teams"
          subtitle="[Placeholder testimonials — replace with verified customer quotes]"
        />

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="p-6 bg-slate-50 rounded-2xl border border-slate-100"
            >
              <Quote className="w-8 h-8 text-primary-200 mb-4" />
              <p className="text-sm text-slate-600 leading-relaxed mb-6 italic">
                {item.quote}
              </p>
              <div>
                <p className="text-sm font-semibold text-slate-900">{item.name}</p>
                <p className="text-xs text-slate-500">{item.role}</p>
                <p className="text-xs text-teal-600">{item.organization}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}
