import Logo from '../ui/Logo'
import { footer, contact } from '../../data/content'

/**
 * Site footer with Avani Enterprises branding.
 */
export default function Footer() {
  return (
    <footer className="bg-[#1a2340] text-slate-300">
      <div className="section-divider opacity-60" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <div className="mb-4">
              <Logo
                variant="footer"
                className="[&_span]:text-white [&_span:last-child]:text-slate-400"
              />
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">{footer.tagline}</p>
            <p className="text-xs text-slate-500">{footer.compliance}</p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Product</h4>
            <ul className="space-y-2">
              {footer.productLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Solutions</h4>
            <ul className="space-y-2">
              {footer.solutionLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors duration-300"
                  >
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

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2 mb-6">
              {footer.companyLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors duration-300"
                  >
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

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap justify-center gap-4">
            {footer.social.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="text-sm text-slate-500 hover:text-white transition-colors duration-300"
                aria-label={social.label}
              >
                {social.label}
              </a>
            ))}
          </div>
          <p className="text-xs text-slate-500 text-center sm:text-right">
            &copy; {new Date().getFullYear()} Avani Enterprises — Avani HIMS (HospitalOS). All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
