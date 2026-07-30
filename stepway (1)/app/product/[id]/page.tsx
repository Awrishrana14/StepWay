'use client'

import { use, useState } from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { useCartStore } from '@/lib/store'
import { Heart, Share2, Check, Minus, Plus } from 'lucide-react'

export default function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [quantity, setQuantity] = useState(1)
  const [selectedColor, setSelectedColor] = useState('Black')
  const [selectedSize, setSelectedSize] = useState('42')
  const [isAdded, setIsAdded] = useState(false)
  const addItem = useCartStore((state) => state.addItem)

  const product = {
    id: id,
    name: 'Heritage Classic',
    price: 12500,
    images: [
      'https://images.unsplash.com/photo-1595777707802-10d2b1aada49?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1603812033192-082d6919d3e1?w=800&h=800&fit=crop',
    ],
    colors: ['Black', 'Brown', 'Beige'],
    sizes: ['38', '39', '40', '41', '42', '43', '44', '45'],
    description:
      'A timeless classic that embodies sophistication and elegance. Handcrafted with premium leather, featuring refined stitching and a comfortable fit that transitions seamlessly from boardroom to evening occasions.',
    features: [
      'Premium genuine leather upper',
      'Cushioned insole with memory foam',
      'Rubber sole for durability',
      'Hand-stitched details',
      'Breathable lining',
      'Available in multiple colors',
    ],
    inStock: true,
  }

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity,
      size: selectedSize,
      color: selectedColor,
      image: product.images[0],
    })
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 3000)
  }

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      {/* Product Section */}
      <div className="flex-1 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="aspect-square rounded-lg overflow-hidden glass p-4">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover rounded"
                />
              </div>
              <div className="grid grid-cols-3 gap-4">
                {product.images.map((img, idx) => (
                  <div key={idx} className="aspect-square rounded-lg glass p-2 cursor-pointer hover:border-accent/50 transition-all">
                    <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover rounded" />
                  </div>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-8">
              <div>
                <Link href="/" className="text-accent hover:text-accent/80 text-sm mb-4 inline-block">
                  ← Back to Shop
                </Link>
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                  {product.name}
                </h1>
                <p className="text-3xl font-bold text-accent mb-4">Rs. {product.price.toLocaleString()}</p>
                <div className="flex gap-4">
                  <button className="p-3 glass rounded-lg hover:bg-white/20 transition-colors">
                    <Heart size={20} className="text-accent" />
                  </button>
                  <button className="p-3 glass rounded-lg hover:bg-white/20 transition-colors">
                    <Share2 size={20} className="text-accent" />
                  </button>
                </div>
              </div>

              <p className="text-foreground/70 leading-relaxed">{product.description}</p>

              {/* Options */}
              <div className="space-y-6">
                {/* Color */}
                <div>
                  <label className="block text-sm font-semibold mb-3">Color</label>
                  <div className="flex gap-3">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-4 py-2 rounded-lg border-2 transition-all ${
                          selectedColor === color
                            ? 'border-accent bg-accent/10'
                            : 'border-white/20 hover:border-accent/50'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Size */}
                <div>
                  <label className="block text-sm font-semibold mb-3">Size</label>
                  <div className="grid grid-cols-4 gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`py-2 rounded-lg border-2 font-semibold transition-all ${
                          selectedSize === size
                            ? 'border-accent bg-accent/10'
                            : 'border-white/20 hover:border-accent/50'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity */}
                <div>
                  <label className="block text-sm font-semibold mb-3">Quantity</label>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2 glass rounded-lg hover:bg-white/20 transition-colors"
                    >
                      <Minus size={20} />
                    </button>
                    <span className="text-2xl font-bold w-12 text-center">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-2 glass rounded-lg hover:bg-white/20 transition-colors"
                    >
                      <Plus size={20} />
                    </button>
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="space-y-3 pt-6 border-t border-white/10">
                <button
                  onClick={handleAddToCart}
                  className={`w-full py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                    isAdded
                      ? 'bg-accent/20 text-accent'
                      : 'bg-accent text-accent-foreground hover:bg-accent/90'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check size={20} />
                      Added to Cart
                    </>
                  ) : (
                    'Add to Cart'
                  )}
                </button>
                <button className="w-full py-4 border-2 border-accent text-accent rounded-lg font-semibold hover:bg-accent/10 transition-colors">
                  Buy Now
                </button>
              </div>

              {/* Features */}
              <div className="space-y-3 border-t border-white/10 pt-6">
                <h3 className="font-semibold text-foreground">Key Features</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex gap-3 text-foreground/70">
                      <span className="text-accent">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
