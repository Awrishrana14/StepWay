import { Truck, Shield, RotateCcw, Award } from 'lucide-react'

export function TrustBar() {
  const features = [
    {
      icon: Truck,
      title: 'Free Shipping',
      description: 'On orders over Rs. 5,000',
    },
    {
      icon: Shield,
      title: 'Secure Payment',
      description: 'SSL encrypted transactions',
    },
    {
      icon: RotateCcw,
      title: '30-Day Returns',
      description: 'Hassle-free returns policy',
    },
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'Crafted with excellence',
    },
  ]

  return (
    <section className="py-16 md:py-20 bg-card border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <div key={idx} className="flex flex-col items-center text-center group">
                <div className="mb-4 p-3 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors duration-300">
                  <Icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-foreground/60">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
