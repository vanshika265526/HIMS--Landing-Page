import AnimatedSection from '../ui/AnimatedSection'
import SectionHeader from '../ui/SectionHeader'
import { FeatureCard } from '../ui/Button'
import { modules } from '../../data/content'

/**
 * Features section — one card per documented module (17 modules).
 */
export default function Features() {
  return (
    <AnimatedSection
      id="features"
      className="py-20 md:py-28 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="18+ Functional Modules"
          title="Every Department, One Platform"
          subtitle="Purpose-built modules covering every clinical and financial workflow — from reception to finance, all on a single cloud-native platform."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module, index) => (
            <FeatureCard
              key={module.title}
              icon={module.icon}
              title={module.title}
              description={module.description}
              index={index}
            />
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}
