import { motion } from 'framer-motion'
import AnimatedSection from '../ui/AnimatedSection'
import SectionHeader from '../ui/SectionHeader'
import { workflowSteps } from '../../data/content'

/**
 * End-to-end patient workflow timeline from documentation.
 */
export default function Workflow() {
  return (
    <AnimatedSection
      id="workflow"
      className="py-20 md:py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="End-to-End Workflow"
          title="How HospitalOS Works"
          subtitle="From the moment a patient walks through the front door to the final settled bill at discharge — every step orchestrated on one platform."
        />

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-200 via-teal-200 to-primary-200 -translate-x-1/2" />

          <div className="space-y-8 lg:space-y-0">
            {workflowSteps.map((step, index) => {
              const isEven = index % 2 === 0
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative lg:flex lg:items-center lg:gap-8 ${
                    isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  } ${index > 0 ? 'lg:mt-12' : ''}`}
                >
                  {/* Content card */}
                  <div className={`lg:w-[calc(50%-2rem)] ${isEven ? 'lg:text-right' : 'lg:text-left'}`}>
                    <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                      <span className="inline-block px-3 py-1 text-xs font-bold text-primary-600 bg-primary-50 rounded-full mb-3">
                        Step {step.step}
                      </span>
                      <h3 className="text-xl font-semibold text-slate-900 mb-2">{step.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
                    </div>
                  </div>

                  {/* Timeline node */}
                  <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-primary-600 to-teal-600 text-white font-bold text-sm shadow-lg shadow-primary-500/30 z-10">
                    {step.step}
                  </div>

                  {/* Spacer for opposite side */}
                  <div className="hidden lg:block lg:w-[calc(50%-2rem)]" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}
