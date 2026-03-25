import { Award, Users, Clock, ThumbsUp } from 'lucide-react'

const stats = [
  { icon: Award, value: '15+', label: 'Years Experience' },
  { icon: Users, value: '2,000+', label: 'Happy Clients' },
  { icon: Clock, value: '24hr', label: 'Response Time' },
  { icon: ThumbsUp, value: '4.8', label: 'Star Rating' },
]

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <span className="text-green-500 text-sm font-semibold uppercase tracking-widest">About Us</span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-gray-100 mt-3 mb-6">
              Houston's Trusted Landscaping{' '}
              <span className="text-green-500">Professionals</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              At Absolute Lawn Care and Landscaping, we take pride in transforming
              outdoor spaces across the Houston metro area. Our experienced team
              brings passion, precision, and professionalism to every project.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Whether you need routine lawn maintenance or a complete landscape
              redesign, we deliver results that exceed expectations. We treat every
              property as if it were our own.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-gray-300 text-sm">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
                Licensed & Insured
              </div>
              <div className="flex items-center gap-2 text-gray-300 text-sm">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
                Free Estimates
              </div>
              <div className="flex items-center gap-2 text-gray-300 text-sm">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
                Satisfaction Guaranteed
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.label}
                  className="bg-stone-900 border border-stone-700 rounded-2xl p-8 text-center animate-scale-in"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-green-500" />
                  </div>
                  <div className="font-display text-3xl md:text-4xl text-gray-100 mb-1">{stat.value}</div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
