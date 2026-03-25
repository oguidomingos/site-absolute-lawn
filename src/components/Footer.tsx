import { Leaf, Phone, Mail, MapPin } from 'lucide-react'

const quickLinks = [
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About Us' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#faq', label: 'FAQ' },
]

const services = [
  'Lawn Maintenance',
  'Landscape Design',
  'Tree & Shrub Care',
  'Irrigation Systems',
  'Hardscaping',
  'Seasonal Cleanup',
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-stone-800 border-t border-stone-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                <Leaf className="w-6 h-6 text-stone-900" />
              </div>
              <div>
                <span className="font-display text-xl text-gray-100 leading-tight block">Absolute</span>
                <span className="text-xs text-gray-400 tracking-wider uppercase">Lawn Care & Landscaping</span>
              </div>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mt-4">
              Houston's trusted landscaping professionals. Transforming outdoor
              spaces since day one with quality, care, and dedication.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gray-100 font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-gray-400 hover:text-green-500 transition-colors text-sm">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-gray-100 font-semibold mb-4 text-sm uppercase tracking-wider">Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-gray-400 text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-gray-100 font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a href="tel:+12817134600" className="flex items-center gap-2 text-gray-400 hover:text-green-500 transition-colors text-sm">
                  <Phone className="w-4 h-4 shrink-0" />
                  (281) 713-4600
                </a>
              </li>
              <li>
                <a href="mailto:info@absolute-landscape.com" className="flex items-center gap-2 text-gray-400 hover:text-green-500 transition-colors text-sm">
                  <Mail className="w-4 h-4 shrink-0" />
                  info@absolute-landscape.com
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2 text-gray-400 text-sm">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                  Houston, TX
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-stone-700 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {year} Absolute Lawn Care and Landscaping. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm">
            Proudly serving Houston, TX and surrounding areas
          </p>
        </div>
      </div>
    </footer>
  )
}
