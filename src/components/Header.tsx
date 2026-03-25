import { useState } from 'react'
import { Phone, Menu, X, Leaf } from 'lucide-react'

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#faq', label: 'FAQ' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-stone-900/95 backdrop-blur-md border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center group-hover:bg-green-600 transition-colors">
              <Leaf className="w-6 h-6 text-stone-900" />
            </div>
            <div className="hidden sm:block">
              <span className="font-display text-xl text-gray-100 leading-tight block">Absolute</span>
              <span className="text-xs text-gray-400 tracking-wider uppercase">Lawn Care & Landscaping</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray-400 hover:text-green-500 transition-colors text-sm font-medium tracking-wide uppercase"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <a
              href="tel:+12817134600"
              className="hidden sm:inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-stone-900 font-semibold px-5 py-2.5 rounded-lg transition-colors text-sm"
            >
              <Phone className="w-4 h-4" />
              (281) 713-4600
            </a>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden text-gray-400 hover:text-green-500 transition-colors p-2"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-stone-800 border-t border-stone-700 animate-fade-in">
          <nav className="max-w-7xl mx-auto px-4 py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-gray-300 hover:text-green-500 transition-colors text-base font-medium py-2"
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:+12817134600"
              className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-stone-900 font-semibold px-5 py-3 rounded-lg transition-colors mt-2"
            >
              <Phone className="w-4 h-4" />
              (281) 713-4600
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
