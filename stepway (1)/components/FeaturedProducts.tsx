import { ProductCard } from './ProductCard'

export function FeaturedProducts() {
  const products = [
    {
      id: '1',
      name: 'Heritage Classic',
      price: 12500,
      image: 'https://images.unsplash.com/photo-1595777707802-10d2b1aada49?w=500&h=500&fit=crop',
      color: 'Black',
    },
    {
      id: '2',
      name: 'Urban Elegance',
      price: 11800,
      image: 'https://images.unsplash.com/photo-1464207687429-7505649dae38?w=500&h=500&fit=crop',
      color: 'Brown',
    },
    {
      id: '3',
      name: 'Desert Rose',
      price: 13200,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop',
      color: 'Brown',
    },
    {
      id: '4',
      name: 'Midnight Reverie',
      price: 14500,
      image: 'https://images.unsplash.com/photo-1603812033192-082d6919d3e1?w=500&h=500&fit=crop',
      color: 'Black',
    },
  ]

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 glass-dark rounded-full">
            <p className="text-sm font-semibold text-accent tracking-widest uppercase">Featured</p>
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Curated Luxury Collection
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            Handpicked selections from our finest craftwork, representing the pinnacle of elegance and sophistication.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <button className="px-8 py-4 border border-accent text-accent font-semibold rounded-lg hover:bg-accent/10 transition-all duration-300">
            View All Products
          </button>
        </div>
      </div>
    </section>
  )
}
