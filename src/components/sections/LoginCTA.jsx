import { motion } from 'framer-motion'
import { Eye, EyeOff, Shield } from 'lucide-react'
import { useState } from 'react'
import AnimatedSection from '../ui/AnimatedSection'
import Logo from '../ui/Logo'

const roles = ['Admin', 'Doctor', 'Receptionist', 'Lab Tech']

/**
 * Login section styled like the staff portal reference.
 */
export default function LoginCTA() {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <AnimatedSection id="login" className="py-16 md:py-24 login-grid-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left — hero copy */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Logo variant="navbar" className="mb-8" />
            <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 text-xs font-semibold rounded-full bg-orange-50 border border-orange-100">
              <span className="text-orange-600">SECURE</span>
              <span className="text-slate-500 font-normal">Authorized Personnel Only</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1a2340] leading-tight mb-4">
              Welcome to the Hospital Staff Portal
            </h2>
            <p className="text-slate-500 leading-relaxed max-w-md">
              Access your personalized dashboard to manage patient records, appointments, billing,
              and clinical operations efficiently and securely.
            </p>
            <div className="mt-8 flex flex-wrap gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-emerald-500" /> AES-256 Encryption
              </span>
              <span className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-emerald-500" /> MFA Available
              </span>
              <span className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-emerald-500" /> HTTPS / TLS 1.3
              </span>
            </div>
          </motion.div>

          {/* Right — login card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="bg-white rounded-2xl border border-slate-100 shadow-xl shadow-slate-900/8 p-6 sm:p-8"
          >
            <h3 className="text-xl font-bold text-[#1a2340] mb-1">Sign in to Avani HIMS</h3>
            <p className="text-sm text-slate-500 mb-6">Enter your details to access your workspace.</p>

            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 tracking-wider mb-1.5">USERNAME</label>
                <input
                  type="text"
                  placeholder="Enter username"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder:text-slate-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 tracking-wider mb-1.5">PASSWORD</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    defaultValue="••••••••"
                    className="w-full px-4 py-3 pr-11 rounded-xl border border-slate-200 text-sm text-slate-800 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="w-full py-3.5 text-sm font-bold text-white bg-orange-500 hover:bg-orange-600 rounded-xl shadow-md shadow-orange-500/25 transition-colors"
              >
                Sign In
              </motion.button>
            </form>

            <div className="mt-6">
              <p className="text-[10px] font-bold text-slate-400 tracking-wider mb-2">AUTHORIZED ROLES</p>
              <div className="flex flex-wrap gap-2">
                {roles.map((role) => (
                  <span
                    key={role}
                    className="px-3 py-1 text-[11px] font-medium text-slate-600 bg-slate-50 border border-slate-200 rounded-full"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>

            <p className="mt-6 text-center text-xs text-slate-400">
              Or{' '}
              <a href="#dashboard" className="text-orange-500 font-semibold hover:text-orange-600 transition-colors">
                explore the mock dashboard
              </a>{' '}
              without signing in
            </p>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  )
}
