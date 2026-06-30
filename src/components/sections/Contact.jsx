import { useState } from 'react'
import { Mail, Phone, MapPin, Send, LayoutDashboard, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import AnimatedSection from '../ui/AnimatedSection'
import SectionHeader from '../ui/SectionHeader'
import Button from '../ui/Button'
import { contact } from '../../data/content'

/**
 * Contact section with form and placeholder contact details.
 */
export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    message: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Placeholder — no backend connected
    alert('Thank you for your interest in Avani HIMS. Our team will contact you shortly.')
    setFormData({ name: '', email: '', organization: '', message: '' })
  }

  return (
    <AnimatedSection
      id="contact"
      className="py-20 md:py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Contact Us"
          title="Get in Touch"
          subtitle="Reach out for pricing, implementation timelines, or a personalized walkthrough of Avani HIMS."
        />

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                  placeholder="you@hospital.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="organization" className="block text-sm font-medium text-slate-700 mb-1.5">
                Hospital / Organization
              </label>
              <input
                id="organization"
                type="text"
                value={formData.organization}
                onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                placeholder="Your hospital name"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1.5">
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all resize-none"
                placeholder="Tell us about your requirements..."
              />
            </div>

            <Button type="submit" variant="primary" className="w-full sm:w-auto">
              <Send className="w-4 h-4" />
              Send Message
            </Button>
          </form>

          {/* Contact info */}
          <div className="space-y-6">
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Contact Information</h3>
              <div className="space-y-4">
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-3 text-slate-600 hover:text-primary-600 transition-colors"
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary-50 text-primary-600">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Sales Enquiry</p>
                    <p className="text-sm font-medium">{contact.email}</p>
                  </div>
                </a>

                <a
                  href={`mailto:${contact.supportEmail}`}
                  className="flex items-center gap-3 text-slate-600 hover:text-primary-600 transition-colors"
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-teal-50 text-teal-600">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Support</p>
                    <p className="text-sm font-medium">{contact.supportEmail}</p>
                  </div>
                </a>

                <div className="flex items-center gap-3 text-slate-600">
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-100 text-slate-500">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Phone</p>
                    <p className="text-sm font-medium">{contact.phone}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-slate-600">
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-100 text-slate-500">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Address</p>
                    <p className="text-sm font-medium">{contact.address}</p>
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
              className="p-6 bg-gradient-to-br from-orange-50 to-emerald-50 rounded-2xl border border-orange-100"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#1a2340] text-white">
                  <LayoutDashboard className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">Explore the Dashboard</h3>
              </div>
              <p className="text-sm text-slate-600 mb-4">
                Preview the admin console with module health, KPIs, bed occupancy, and inventory alerts — right on this page.
              </p>
              <Button href="#dashboard" variant="primary">
                View Mock Dashboard
                <ArrowRight className="w-4 h-4" />
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}
