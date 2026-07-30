import { Star } from 'lucide-react'

export function SocialProof() {
  const testimonials = [
    {
      author: 'Ayesha Khan',
      location: 'Karachi',
      content: 'The craftsmanship is absolutely exceptional. Every detail speaks of quality and sophistication.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    },
    {
      author: 'Hassan Ahmed',
      location: 'Lahore',
      content: 'Finally found shoes that combine elegance with comfort. Worth every penny.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    },
    {
      author: 'Zara Malik',
      location: 'Islamabad',
      content: 'Customer service was outstanding. The delivery was prompt and packaging was pristine.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
    },
    {
      author: 'Ali Hassan',
      location: 'Karachi',
      content: 'I have purchased multiple times now. The quality remains consistently excellent.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
    },
    {
      author: 'Amina Siddiqui',
      location: 'Islamabad',
      content: 'These are the most comfortable formal shoes I have ever worn. Highly recommended!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1517849845537-1d51a20414de?w=150&h=150&fit=crop',
    },
    {
      author: 'Bilal Khan',
      location: 'Lahore',
      content: 'The attention to detail in the design and construction is remarkable. A luxury experience.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    },
  ]

  return (
    <section className="py-32 md:py-40 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-24">
          <div className="inline-block mb-6 px-4 py-2 glass-dark rounded-full">
            <p className="text-sm font-semibold text-accent tracking-widest uppercase">Loved by Customers</p>
          </div>
          <h2
            className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance heading-premium"
          >
            Real Stories, Real Love
          </h2>
          <p className="text-foreground/50 max-w-2xl mx-auto text-lg">
            See what our valued customers have to say about their STEPWAY experience.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="glass p-8 rounded-lg hover:border-accent/40 card-hover-lift transition-all duration-300">
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={16} className="fill-accent text-accent" />
                ))}
              </div>

              {/* Content */}
              <p className="text-foreground/80 mb-6 leading-relaxed">"{testimonial.content}"</p>

              {/* Author */}
              <div className="flex items-center gap-3 border-t border-white/10 pt-4">
                <div
                  className="w-12 h-12 rounded-full bg-cover bg-center border-2 border-accent/30"
                  style={{ backgroundImage: `url('${testimonial.image}')` }}
                />
                <div>
                  <p className="font-semibold text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-foreground/60">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
