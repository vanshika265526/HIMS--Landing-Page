/**
 * Responsive Avani Enterprises logo — adapts size by context and viewport.
 */
export default function Logo({
  variant = 'navbar',
  className = '',
  showText = true,
}) {
  const sizes = {
    navbar: 'h-9 w-9 sm:h-10 sm:w-10',
    footer: 'h-12 w-12',
    hero: 'h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24',
    sidebar: 'h-7 w-7',
    compact: 'h-8 w-8',
  }

  const hideTextOnMobile = variant === 'navbar' || variant === 'compact'

  return (
    <div className={`flex items-center gap-2.5 shrink-0 ${className}`}>
      <div
        className={`relative overflow-hidden rounded-full ring-2 ring-orange-200/60 shadow-md shadow-slate-900/10 ${sizes[variant] || sizes.navbar}`}
      >
        <img
          src="/avani-logo.png"
          alt="Avani Enterprises"
          className="h-full w-full object-cover object-center scale-110"
          loading={variant === 'hero' ? 'eager' : 'lazy'}
        />
      </div>
      {showText && variant !== 'sidebar' && variant !== 'compact' && (
        <div className={hideTextOnMobile ? 'hidden sm:block' : ''}>
          <span
            className={`block font-bold tracking-tight text-[#1a2340] ${
              variant === 'hero' ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'
            }`}
          >
            Avani HIMS
          </span>
          <span
            className={`block text-orange-600 font-medium tracking-wide ${
              variant === 'hero' ? 'text-xs sm:text-sm' : 'text-[10px] sm:text-xs'
            }`}
          >
            Avani Enterprises
          </span>
        </div>
      )}
      {showText && variant === 'sidebar' && (
        <div>
          <p className="text-xs font-bold text-slate-800 leading-none">Avani HIMS</p>
          <p className="text-[9px] text-bronze-600 mt-0.5 tracking-wide">ADMIN PANEL</p>
        </div>
      )}
    </div>
  )
}
