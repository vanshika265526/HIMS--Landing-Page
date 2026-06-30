import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'
import { hero } from '../../data/content'
import AdminDashboardMockup from '../ui/AdminDashboardMockup'

/**
 * Carepoint-inspired centered hero with Axten-style admin dashboard mockup.
 */
export default function Hero() {
  return (
    <section id="home" className="relative hero-grid-bg pt-28 md:pt-36 pb-8 md:pb-12 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered hero text */}
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[3.5rem] font-bold text-slate-900 leading-[1.15] tracking-tight"
          >
            {hero.headlineBefore}
            <span className="text-teal-500">{hero.headlineHighlight}</span>
            {hero.headlineAfter}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 md:mt-6 text-base md:text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto"
          >
            {hero.subtitle}
          </motion.p>

          {/* Pill CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 px-6 py-3 text-sm font-semibold text-white bg-slate-900 rounded-full hover:bg-slate-800 shadow-lg shadow-slate-900/20 transition-colors"
            >
              {hero.primaryCta}
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-white/15">
                <ArrowRight className="w-4 h-4" />
              </span>
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-slate-800 bg-white border border-slate-200 rounded-full hover:border-slate-300 shadow-sm transition-colors"
            >
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-slate-100">
                <Play className="w-3.5 h-3.5 text-slate-700 ml-0.5" />
              </span>
              {hero.secondaryCta}
            </motion.a>
          </motion.div>
        </div>

        {/* Floating Axten-style dashboard mockup */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-6xl mx-auto mt-14 md:mt-16"
        >
          <div className="absolute -inset-4 bg-gradient-to-b from-indigo-100/30 via-blue-50/20 to-transparent rounded-3xl blur-2xl pointer-events-none" />
          <div className="relative rounded-2xl md:rounded-3xl shadow-[0_24px_64px_-16px_rgba(0,0,0,0.14)] border border-slate-200/80 overflow-hidden">
            <AdminDashboardMockup showBrowserChrome />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
