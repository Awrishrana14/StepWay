'use client'

export function Hero() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden" style={{ backgroundColor: '#0E0E10' }}>
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0E0E10] via-[#1a1a1d] to-[#0E0E10]" />

      {/* Decorative vignette blur elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-[#D4AF37]/8 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl" />
      </div>

      {/* Main content container with strict vertical spacing */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-20 md:py-24">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Left column - Text stack */}
          <div className="flex-1 flex flex-col items-start lg:items-start text-left lg:text-left">
            {/* Luxury badge */}
            <div className="mb-8 inline-block px-4 py-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/5">
              <p className="text-xs font-semibold text-[#D4AF37] tracking-widest uppercase">Luxury Crafted</p>
            </div>

            {/* Main headline */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-8 leading-tight tracking-tight" style={{ letterSpacing: '-0.05em', color: '#E4E2DC' }}>
              Steps of<br />
              <span style={{ background: 'linear-gradient(135deg, #D4AF37 0%, #F5E6D3 50%, #D4AF37 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Elegance
              </span>
            </h1>

            {/* Description with breathing room */}
            <p className="text-lg sm:text-xl leading-relaxed mb-12 max-w-lg" style={{ color: '#E4E2DC' }}>
              Every step tells a story of timeless design, meticulous craftsmanship, and uncompromising luxury.
            </p>

            {/* CTA buttons - perfectly horizontally aligned */}
            <div className="flex flex-col sm:flex-row gap-8 w-full sm:w-auto">
              <button 
                className="px-8 py-4 font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg text-black uppercase tracking-wide text-sm"
                style={{ backgroundColor: '#D4AF37' }}
              >
                Explore Collection
              </button>
              <button 
                className="px-8 py-4 font-semibold rounded-lg transition-all duration-300 uppercase tracking-wide text-sm"
                style={{ 
                  border: '2px solid #D4AF37',
                  color: '#D4AF37'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#D4AF37/10';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                View New Arrivals
              </button>
            </div>
          </div>

          {/* Right column - floating product image placeholder */}
          <div className="flex-1 flex items-center justify-center lg:justify-end">
            <div className="w-full max-w-sm h-96 sm:h-[500px] relative">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#D4AF37]/10 to-[#D4AF37]/5 border border-[#D4AF37]/20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <p style={{ color: '#D4AF37' }} className="text-sm">Premium Shoe Image</p>
              </div>
            </div>
          </div>
        </div>
      </div>


    </section>
  )
}
