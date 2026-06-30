import { motion } from 'framer-motion'
import { ArrowRight, LayoutDashboard, Sparkles } from 'lucide-react'
import { hero } from '../../data/content'
import AdminDashboardMockup from '../ui/AdminDashboardMockup'
import Logo from '../ui/Logo'

const ease = [0.22, 1, 0.36, 1]

export default function Hero() {
  const scrollToDashboard = (e) => {
    e.preventDefault()
    document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="home" className="relative hero-grid-bg pt-28 md:pt-36 pb-8 md:pb-16 overflow-hidden">
      <div className="absolute top-20 left-1/4 w-64 h-64 bg-orange-100/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-40 right-1/4 w-48 h-48 bg-emerald-100/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease }}
            className="flex flex-col items-center mb-6 md:mb-8"
          >
            <div className="logo-glow rounded-full mb-4">
              <Logo variant="hero" showText={false} />
            </div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15, ease }}
              className="inline-flex items-center gap-2 px-4 py-1.5 text-xs sm:text-sm font-semibold text-orange-700 bg-orange-50 border border-orange-100 rounded-full"
            >
              <Sparkles className="w-3.5 h-3.5 text-orange-500" />
              {hero.badge}
            </motion.span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#1a2340] leading-[1.12] tracking-tight"
          >
            {hero.headlineBefore}
            <span className="text-orange-500">{hero.headlineHighlight}</span>
            {hero.headlineAfter}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease }}
            className="mt-5 md:mt-6 text-base md:text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto px-2"
          >
            {hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease }}
            className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 px-2"
          >
            <motion.a
              href="#dashboard"
              onClick={scrollToDashboard}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-3 px-6 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-orange-500 to-emerald-600 rounded-full hover:from-orange-600 hover:to-emerald-700 shadow-lg shadow-orange-500/25 transition-all"
            >
              <LayoutDashboard className="w-4 h-4" />
              {hero.primaryCta}
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-white/15">
                <ArrowRight className="w-4 h-4" />
              </span>
            </motion.a>

            <motion.a
              href="#features"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#1a2340] bg-white border border-slate-200 rounded-full hover:border-orange-200 hover:bg-orange-50/50 shadow-sm transition-all"
            >
              {hero.secondaryCta}
            </motion.a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="mt-3 text-xs text-slate-400"
          >
            {hero.primaryCtaNote}
          </motion.p>
        </div>

        <motion.div
          id="dashboard"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease }}
          className="relative w-full max-w-6xl mx-auto mt-12 md:mt-16 scroll-mt-24 md:scroll-mt-28"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-4 md:mb-6"
          >
            <span className="inline-block px-3 py-1 text-[10px] sm:text-xs font-bold tracking-widest text-orange-600 uppercase">
              Interactive Preview
            </span>
            <p className="mt-1 text-sm text-slate-500">
              Switch between Reception, Finance &amp; Nurse dashboards — just like the real app
            </p>
          </motion.div>

          <div className="float-gentle">
            <div className="absolute -inset-4 bg-gradient-to-b from-orange-100/30 via-slate-50/20 to-transparent rounded-3xl blur-2xl pointer-events-none" />
            <motion.div
              whileHover={{ scale: 1.003 }}
              transition={{ duration: 0.3 }}
              className="relative rounded-xl sm:rounded-2xl md:rounded-3xl shadow-[0_32px_64px_-16px_rgba(26,35,64,0.2)] border border-slate-200/80 overflow-hidden"
            >
              <AdminDashboardMockup showBrowserChrome />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
