import AnimatedSection from '../ui/AnimatedSection'
import Counter from '../ui/Counter'
import { statistics } from '../../data/content'

/**
 * Statistics section with animated counters from documentation.
 */
export default function Statistics() {
  return (
    <AnimatedSection
      id="statistics"
      className="py-20 md:py-28 bg-gradient-to-br from-primary-600 to-teal-700 text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12 md:mb-16 text-center mx-auto">
          <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-teal-100 bg-white/10 border border-white/10 rounded-full">
            Platform Scale
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
            Built for Scale, Ready for Go-Live
          </h2>
          <p className="mt-4 text-lg text-primary-100 leading-relaxed">
            Verified capabilities from the production HospitalOS platform.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {statistics.map((stat) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10"
            >
              <p className="text-3xl md:text-4xl font-bold mb-2">
                {stat.static ? (
                  <>
                    {stat.prefix}
                    {stat.value}
                    {stat.suffix}
                  </>
                ) : (
                  <>
                    {stat.prefix && stat.prefix}
                    <Counter
                      value={stat.value}
                      suffix={stat.suffix}
                      format={stat.format}
                    />
                  </>
                )}
              </p>
              <p className="text-sm text-primary-100">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}
