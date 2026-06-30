import { motion } from 'framer-motion'
import * as LucideIcons from 'lucide-react'
import AnimatedSection from '../ui/AnimatedSection'
import SectionHeader from '../ui/SectionHeader'
import { solutions, userRoles } from '../../data/content'

/**
 * Solutions section for industries and user roles from documentation.
 */
export default function Solutions() {
  return (
    <AnimatedSection
      id="solutions"
      className="py-20 md:py-28 bg-gradient-to-b from-slate-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Industries Served"
          title="Built for Every Healthcare Organization"
          subtitle="From 20-bed nursing homes to 500-bed multi-specialty groups — configured to your size, specialty, and budget."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
          {solutions.map((solution, index) => {
            const Icon = LucideIcons[solution.icon] || LucideIcons.Building
            return (
              <motion.div
                key={solution.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -4 }}
                className="p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg hover:border-teal-100 transition-all"
              >
                <div className="flex items-center justify-center w-11 h-11 mb-4 rounded-xl bg-teal-50 text-teal-600">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-slate-900 mb-2">{solution.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{solution.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Target user roles */}
        <div className="p-8 bg-white rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-xl font-semibold text-slate-900 mb-6 text-center">
            Purpose-Built for Every Role
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {userRoles.map((role) => (
              <span
                key={role}
                className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-50 border border-slate-100 rounded-full hover:bg-primary-50 hover:border-primary-100 hover:text-primary-700 transition-colors"
              >
                {role}
              </span>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}
