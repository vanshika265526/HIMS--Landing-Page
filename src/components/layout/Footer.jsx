import { Hospital } from 'lucide-react'
import { footer, contact } from '../../data/content'

/**
 * Site footer with quick links, product info, and social placeholders.
 */
export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600 to-teal-600 text-white">
                <Hospital className="w-5 h-5" />
              </div>
              <div>
                <span className="text-lg font-bold text-white">Avani HIMS</span>
                <span className="block text-xs text-slate-400">HospitalOS</span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">{footer.tagline}</p>
            <p className="text-xs text-slate-500">{footer.compliance}</p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Product</h4>
            <ul className="space-y-2">
              {footer.productLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-slate-400 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Solutions</h4>
            <ul className="space-y-2">
              {footer.solutionLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-slate-400 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <h4 className="text-sm font-semibold text-white mt-6 mb-3">Pricing Plans</h4>
            <ul className="space-y-1">
              {footer.pricingPlans.map((plan) => (
                <li key={plan} className="text-sm text-slate-500">
                  {plan}
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2 mb-6">
              {footer.companyLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-slate-400 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <h4 className="text-sm font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>{contact.email}</li>
              <li>{contact.supportEmail}</li>
              <li>{contact.phone}</li>
            </ul>
          </div>
        </div>

        {/* Social & copyright */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex gap-4">
            {footer.social.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="text-sm text-slate-500 hover:text-white transition-colors"
                aria-label={social.label}
              >
                {social.label}
              </a>
            ))}
          </div>
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Avani HIMS (HospitalOS). All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
