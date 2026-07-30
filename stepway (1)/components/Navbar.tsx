'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ShoppingCart, Menu, X } from 'lucide-react'
import { useCartStore } from '@/lib/store'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const items = useCartStore((state) => state.items)
  const cartCount = items.reduce((total, item) => total + item.quantity, 0)

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-lg bg-black/40 border-b border-[#D4AF37]/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Desktop layout */}
        <div className="hidden md:flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="text-xl font-bold tracking-widest" style={{ color: '#D4AF37' }}>
            STEPWAY
          </Link>

          {/* Desktop Navigation - centered */}
          <div className="flex items-center gap-16">
            <NavLink href="#">Shop</NavLink>
            <NavLink href="#">Collections</NavLink>
            <NavLink href="#">About</NavLink>
            <NavLink href="#">Contact</NavLink>
          </div>

          {/* Cart Icon */}
          <div className="flex items-center">
            <button className="relative p-2" style={{ color: '#E4E2DC' }}>
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center text-black" style={{ backgroundColor: '#D4AF37' }}>
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile layout */}
        <div className="md:hidden flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="text-lg font-bold tracking-widest" style={{ color: '#D4AF37' }}>
            STEPWAY
          </Link>

          {/* Cart & Menu */}
          <div className="flex items-center gap-3">
            <button className="relative p-2" style={{ color: '#E4E2DC' }}>
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center text-black" style={{ backgroundColor: '#D4AF37' }}>
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              style={{ color: '#E4E2DC' }}
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t border-[#D4AF37]/10 pb-4 pt-4 flex flex-col gap-1">
            <MobileNavLink href="#">Shop</MobileNavLink>
            <MobileNavLink href="#">Collections</MobileNavLink>
            <MobileNavLink href="#">About</MobileNavLink>
            <MobileNavLink href="#">Contact</MobileNavLink>
          </div>
        )}
      </div>
    </nav>
  )
}

function NavLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="text-sm font-medium tracking-widest uppercase transition-colors duration-300 relative group"
      style={{ color: '#E4E2DC' }}
    >
      {children}
      <span
        className="absolute bottom-0 left-0 w-full h-0.5 transition-opacity duration-300 opacity-0 group-hover:opacity-100"
        style={{ backgroundColor: '#D4AF37' }}
      />
    </Link>
  )
}

function MobileNavLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="px-4 py-3 text-sm font-medium tracking-widest uppercase transition-colors duration-300 hover:text-[#D4AF37]"
      style={{ color: '#E4E2DC' }}
    >
      {children}
    </Link>
  )
}
