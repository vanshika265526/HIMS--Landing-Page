import { motion } from 'framer-motion'
import AnimatedSection from '../ui/AnimatedSection'
import SectionHeader from '../ui/SectionHeader'
import AdminDashboardMockup from '../ui/AdminDashboardMockup'

/**
 * Full-width dashboard preview — Axten-style admin panel mockup.
 */
export default function DashboardPreview() {
  return (
    <AnimatedSection
      id="dashboard"
      className="py-20 md:py-28 bg-[#f4f6f9] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Admin Console"
          title="Real-Time Visibility Across Your Hospital"
          subtitle="Module health dashboard, finance KPIs, bed occupancy, lab queue, and pharmacy inventory alerts — all in one admin view."
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-gradient-to-r from-indigo-100/40 to-blue-50/30 rounded-3xl blur-2xl pointer-events-none" />
          <div className="relative rounded-2xl shadow-[0_24px_64px_-16px_rgba(0,0,0,0.12)] border border-slate-200/80 overflow-hidden">
            <AdminDashboardMockup />
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  )
}
