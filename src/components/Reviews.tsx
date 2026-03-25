import { Star, Quote } from 'lucide-react'

interface Review {
  name: string
  rating: number
  text: string
  date: string
}

const reviews: Review[] = [
  {
    name: 'Marcus T.',
    rating: 5,
    text: 'Absolute Lawn Care completely transformed our backyard. The landscape design exceeded our expectations, and the team was professional from start to finish.',
    date: '2 weeks ago',
  },
  {
    name: 'Jennifer L.',
    rating: 5,
    text: 'We have been using their lawn maintenance service for over a year now. Our yard has never looked better. Highly recommend their fertilization program!',
    date: '1 month ago',
  },
  {
    name: 'Robert & Susan K.',
    rating: 5,
    text: 'The hardscaping work they did on our patio and walkway is stunning. Quality craftsmanship and they finished on time. Worth every penny.',
    date: '1 month ago',
  },
  {
    name: 'David M.',
    rating: 4,
    text: 'Great tree trimming service. They handled a large oak that was hanging over our roof. Crew was careful and cleaned up everything perfectly.',
    date: '2 months ago',
  },
  {
    name: 'Angela P.',
    rating: 5,
    text: 'Our new irrigation system has been a game-changer. No more dry spots, and our water bill actually went down. Excellent installation job.',
    date: '2 months ago',
  },
  {
    name: 'Carlos R.',
    rating: 5,
    text: 'Best landscaping company in Houston hands down. They designed a beautiful garden for our front yard. The neighbors keep complimenting us!',
    date: '3 months ago',
  },
]

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 md:py-28 bg-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-green-500 text-sm font-semibold uppercase tracking-widest">Testimonials</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-gray-100 mt-3 mb-4">
            What Our Clients Say
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <span className="text-gray-300 font-semibold">4.8</span>
            <span className="text-gray-500">|</span>
            <span className="text-gray-400">288 reviews</span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div
              key={review.name}
              className="bg-stone-800 border border-stone-700 rounded-2xl p-8 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <Quote className="w-8 h-8 text-green-500/30 mb-4" />
              <p className="text-gray-300 leading-relaxed mb-6 text-sm">{review.text}</p>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-gray-100 font-semibold text-sm">{review.name}</div>
                  <div className="text-gray-500 text-xs">{review.date}</div>
                </div>
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < review.rating
                          ? 'text-yellow-400 fill-yellow-400'
                          : 'text-gray-600'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
