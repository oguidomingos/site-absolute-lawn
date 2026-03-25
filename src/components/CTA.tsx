import { Phone, ArrowRight } from 'lucide-react'

export default function CTA() {
  return (
    <section className="py-20 md:py-28 bg-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gradient-to-br from-green-600 to-green-700 rounded-3xl p-10 md:p-16 text-center overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/20 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-green-500/20 rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="relative">
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-white mb-4">
              Ready to Transform Your Yard?
            </h2>
            <p className="text-green-100 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              Get a free estimate today. Our team is ready to bring your landscape
              vision to life with professional service you can trust.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="tel:+12817134600"
                className="inline-flex items-center gap-2 bg-white hover:bg-gray-100 text-green-700 font-bold px-8 py-4 rounded-xl transition-all hover:scale-105 text-lg shadow-lg"
              >
                <Phone className="w-5 h-5" />
                (281) 713-4600
              </a>
              <a
                href="https://absolute-landscape.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-2 border-white/30 hover:border-white/60 text-white font-semibold px-8 py-4 rounded-xl transition-all text-lg"
              >
                Visit Our Website
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
