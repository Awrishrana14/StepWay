'use client'

import Link from 'next/link'

export function CategoriesBento() {
  const categories = [
    {
      name: 'Daily Sneakers',
      description: 'Comfortable everyday wear',
      image: '/category-sneakers.png',
    },
    {
      name: 'Leather & Casuals',
      description: 'Timeless classics',
      image: '/category-leather.png',
    },
    {
      name: 'Slides & Slippers',
      description: 'Relaxed elegance',
      image: '/category-slides.png',
    },
    {
      name: 'Modern Sandals',
      description: 'Contemporary style',
      image: '/category-sandals.png',
    },
  ]

  return (
    <section className="py-32 md:py-40 bg-background border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-balance heading-premium" style={{ color: '#E4E2DC' }}>
            The Four Pillars
          </h2>
          <p className="text-lg" style={{ color: '#E4E2DC' }}>
            Explore our core collection across four essential categories
          </p>
        </div>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {categories.map((category, idx) => (
            <Link
              key={idx}
              href={`/collection/${category.name.toLowerCase().replace(/\s+/g, '-')}`}
              className="group relative overflow-hidden rounded-lg transition-all duration-300 h-80"
              style={{
                backgroundImage: `url('${category.image}')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(212, 175, 55, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Dark gradient overlay - always visible */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/60 to-black/70 transition-opacity duration-300 group-hover:opacity-75" />

              {/* Content */}
              <div className="relative h-full flex flex-col items-center justify-center p-8 text-center z-10">
                {/* Category Name */}
                <h3 className="text-3xl md:text-4xl font-bold mb-4 transition-colors duration-300" style={{ color: '#E4E2DC' }}>
                  {category.name}
                </h3>

                {/* Description */}
                <p className="text-base md:text-lg transition-colors duration-300" style={{ color: '#D4AF37' }}>
                  {category.description}
                </p>

                {/* Arrow indicator on hover */}
                <div className="mt-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ color: '#D4AF37' }}>
                  <span className="text-sm font-semibold tracking-widest">EXPLORE</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
