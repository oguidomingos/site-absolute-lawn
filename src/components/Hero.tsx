import { Phone, Star, MapPin } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative pt-20 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-stone-900 via-stone-900 to-stone-800" />
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%2322c55e' fill-opacity='1'%3E%3Ccircle cx='30' cy='30' r='1.5'/%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-40">
        <div className="max-w-3xl mx-auto text-center">
          {/* Rating Badge */}
          <div className="inline-flex items-center gap-2 bg-stone-800 border border-stone-700 rounded-full px-4 py-2 mb-8 animate-fade-in-up">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${i < 5 ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}`}
                />
              ))}
            </div>
            <span className="text-gray-300 text-sm font-medium">4.8 stars</span>
            <span className="text-gray-500">|</span>
            <span className="text-gray-400 text-sm">288 reviews</span>
          </div>

          {/* Heading */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-gray-100 leading-tight mb-6 animate-fade-in-up delay-100">
            Houston's Premier{' '}
            <span className="text-green-500">Lawn Care</span>{' '}
            & Landscaping
          </h1>

          {/* Subtitle */}
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed animate-fade-in-up delay-200">
            Professional landscaping services that transform your outdoor spaces.
            From routine maintenance to custom designs, we bring your vision to life.
          </p>

          {/* Location */}
          <div className="flex items-center justify-center gap-2 text-gray-500 mb-10 animate-fade-in-up delay-300">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">Serving Houston, TX and surrounding areas</span>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-400">
            <a
              href="tel:+12817134600"
              className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-stone-900 font-bold px-8 py-4 rounded-xl transition-all hover:scale-105 text-lg shadow-lg shadow-green-500/25"
            >
              <Phone className="w-5 h-5" />
              (281) 713-4600
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 border border-stone-600 hover:border-green-500 text-gray-300 hover:text-green-500 font-semibold px-8 py-4 rounded-xl transition-all text-lg"
            >
              View Services
            </a>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-stone-900 to-transparent" />
    </section>
  )
}
