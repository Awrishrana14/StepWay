import Link from 'next/link'
import { Mail, ExternalLink, Share2 } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-card">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-accent mb-6 tracking-widest">STEPWAY</h3>
            <p className="text-foreground/50 text-sm leading-relaxed">
              Premium luxury footwear crafted with timeless elegance and sophisticated design.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-semibold text-foreground mb-6 uppercase tracking-wide">Shop</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="#" className="text-foreground/50 hover:text-accent gold-hover transition-colors duration-300">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="#" className="text-foreground/50 hover:text-accent gold-hover transition-colors duration-300">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link href="#" className="text-foreground/50 hover:text-accent gold-hover transition-colors duration-300">
                  Collections
                </Link>
              </li>
              <li>
                <Link href="#" className="text-foreground/50 hover:text-accent gold-hover transition-colors duration-300">
                  Sale
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-foreground mb-6 uppercase tracking-wide">Company</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="#" className="text-foreground/50 hover:text-accent gold-hover transition-colors duration-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#" className="text-foreground/50 hover:text-accent gold-hover transition-colors duration-300">
                  Craftsmanship
                </Link>
              </li>
              <li>
                <Link href="#" className="text-foreground/50 hover:text-accent gold-hover transition-colors duration-300">
                  Sustainability
                </Link>
              </li>
              <li>
                <Link href="#" className="text-foreground/50 hover:text-accent gold-hover transition-colors duration-300">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Connect</h4>
            <div className="flex gap-3 mb-4">
              <a
                href="#"
                className="text-foreground/60 hover:text-accent transition-colors"
                aria-label="Follow"
              >
                <Share2 size={20} />
              </a>
              <a
                href="#"
                className="text-foreground/60 hover:text-accent transition-colors"
                aria-label="Visit"
              >
                <ExternalLink size={20} />
              </a>
              <a
                href="mailto:hello@stepway.com"
                className="text-foreground/60 hover:text-accent transition-colors"
                aria-label="Email us"
              >
                <Mail size={20} />
              </a>
            </div>
            <a href="mailto:hello@stepway.com" className="text-foreground/60 hover:text-accent transition-colors flex items-center gap-2">
              <Mail size={16} />
              <span className="text-sm">hello@stepway.com</span>
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-foreground/50">
          <p>&copy; 2024 STEPWAY. All rights reserved.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-accent gold-hover transition-colors duration-300">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-accent gold-hover transition-colors duration-300">
              Terms of Service
            </Link>
            <Link href="#" className="hover:text-accent gold-hover transition-colors duration-300">
              Shipping Info
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
