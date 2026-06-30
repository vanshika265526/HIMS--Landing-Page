import { Target } from 'lucide-react'
import AnimatedSection from '../ui/AnimatedSection'
import SectionHeader from '../ui/SectionHeader'
import { about } from '../../data/content'

/**
 * About section explaining Avani HIMS / HospitalOS from documentation.
 */
export default function About() {
  return (
    <AnimatedSection
      id="about"
      className="py-20 md:py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge={about.subtitle}
          title={about.title}
          subtitle={about.shortDescription}
        />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <p className="text-lg text-slate-600 leading-relaxed">{about.description}</p>
            <p className="text-slate-600 leading-relaxed">{about.extended}</p>
          </div>

          <div className="relative">
            <div className="p-8 bg-gradient-to-br from-primary-50 to-teal-50 rounded-2xl border border-primary-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-white shadow-sm">
                  <Target className="w-5 h-5 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">Our Mission</h3>
              </div>
              <p className="text-slate-600 leading-relaxed italic">&ldquo;{about.mission}&rdquo;</p>
            </div>

            {/* Problem/Solution highlights from documentation */}
            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              {[
                { label: 'Disconnected Tools', solution: 'Single unified platform' },
                { label: 'GST Reconciliation', solution: 'One-click Tally export' },
                { label: 'Patient Data Silos', solution: 'Unified UHID record' },
                { label: 'Manual Token Queues', solution: 'Live digital queue display' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm"
                >
                  <p className="text-xs font-medium text-slate-400 uppercase tracking-wide">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-teal-700">{item.solution}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}
