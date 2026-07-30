import Link from 'next/link'
import { ShoppingCart } from 'lucide-react'

interface ProductCardProps {
  id: string
  name: string
  price: number
  image: string
  color?: string
}

export function ProductCard({ id, name, price, image, color }: ProductCardProps) {
  return (
    <Link href={`/product/${id}`}>
      <div className="group cursor-pointer">
        <div className="relative overflow-hidden rounded-lg mb-4 bg-card aspect-square">
          <div
            className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
            style={{
              backgroundImage: `linear-gradient(135deg, rgba(101, 172, 241, 0.1) 0%, rgba(101, 172, 241, 0.05) 100%), url('${image}')`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20" />

          {/* Action overlay */}
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
            <button className="flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-accent/90 transition-colors">
              <ShoppingCart size={18} />
              <span>Quick Add</span>
            </button>
          </div>
        </div>

        {/* Product info */}
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
            {name}
          </h3>
          <div className="flex items-center justify-between">
            <p className="text-accent font-bold text-lg">Rs. {price.toLocaleString()}</p>
            {color && (
              <div
                className="w-6 h-6 rounded-full border-2 border-white/20"
                style={{
                  backgroundColor: color === 'Black' ? '#000' : color === 'Brown' ? '#8B4513' : '#C0A080',
                }}
                title={color}
              />
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}
