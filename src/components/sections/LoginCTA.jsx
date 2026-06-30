import { LogIn, Shield, Lock } from 'lucide-react'
import AnimatedSection from '../ui/AnimatedSection'
import Button from '../ui/Button'

/**
 * Login CTA section — directs users to the existing HospitalOS application.
 */
export default function LoginCTA() {
  return (
    <AnimatedSection
      id="login"
      className="py-16 bg-gradient-to-r from-primary-50 to-teal-50"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 mb-6 rounded-2xl bg-white shadow-lg text-primary-600">
          <LogIn className="w-7 h-7" />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
          Access Your Hospital Dashboard
        </h2>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Log in to your existing Avani HIMS (HospitalOS) account to manage patients, billing,
          lab orders, and more — secured with encrypted JWT sessions and MFA support.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
          <Button href="#" variant="primary">
            <LogIn className="w-4 h-4" />
            Login to Application
          </Button>
          <Button href="#contact" variant="secondary">
            Request Access
          </Button>
        </div>
        <div className="flex flex-wrap justify-center gap-6 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5" /> AES-256 Encryption
          </span>
          <span className="flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5" /> MFA Available
          </span>
          <span className="flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5" /> HTTPS / TLS 1.3
          </span>
        </div>
      </div>
    </AnimatedSection>
  )
}
