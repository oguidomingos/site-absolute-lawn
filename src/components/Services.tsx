import { Scissors, Palette, TreePine, Droplets, Cuboid as Cube, Leaf } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface Service {
  icon: LucideIcon
  title: string
  description: string
  features: string[]
}

const services: Service[] = [
  {
    icon: Scissors,
    title: 'Lawn Maintenance',
    description: 'Keep your lawn pristine year-round with our professional mowing, edging, and fertilization programs.',
    features: ['Weekly Mowing', 'Precision Edging', 'Fertilization Plans'],
  },
  {
    icon: Palette,
    title: 'Landscape Design',
    description: 'Custom landscape plans that elevate your property with beautiful garden beds, pathways, and plantings.',
    features: ['Custom Plans', 'Garden Beds', 'Pathway Design'],
  },
  {
    icon: TreePine,
    title: 'Tree & Shrub Care',
    description: 'Expert trimming, pruning, and removal services to keep your trees healthy and your property safe.',
    features: ['Trimming', 'Pruning', 'Safe Removal'],
  },
  {
    icon: Droplets,
    title: 'Irrigation Systems',
    description: 'Professional sprinkler installation and repair to ensure optimal water coverage for your landscape.',
    features: ['Installation', 'Repair Service', 'Smart Sprinklers'],
  },
  {
    icon: Cube,
    title: 'Hardscaping',
    description: 'Durable and beautiful patios, retaining walls, and walkways that add lasting value to your property.',
    features: ['Patios', 'Retaining Walls', 'Walkways'],
  },
  {
    icon: Leaf,
    title: 'Seasonal Cleanup',
    description: 'Thorough leaf removal, mulching, and spring prep services to keep your landscape in top condition.',
    features: ['Leaf Removal', 'Mulching', 'Spring Prep'],
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-green-500 text-sm font-semibold uppercase tracking-widest">What We Do</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-gray-100 mt-3 mb-4">
            Our Services
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            From routine lawn care to complete landscape transformations,
            we deliver exceptional results for every project.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className="group bg-stone-800 border border-stone-700 rounded-2xl p-8 hover:border-green-500/50 transition-all duration-300 hover:-translate-y-1 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-green-500/20 transition-colors">
                  <Icon className="w-6 h-6 text-green-500" />
                </div>
                <h3 className="font-display text-xl text-gray-100 mb-3">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-5">{service.description}</p>
                <ul className="flex flex-wrap gap-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="text-xs text-green-400 bg-green-500/10 px-3 py-1 rounded-full"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
