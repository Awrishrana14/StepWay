# STEPWAY - Premium Luxury E-Commerce Platform

A sophisticated luxury footwear e-commerce platform showcasing premium Pakistani craftsmanship. Built with Next.js 16, React 19, Tailwind CSS, and Zustand for state management.

## Design System

### Color Palette
- **Primary Background**: Obsidian (`oklch(0.12 0 0)`) - Deep dark tone for sophisticated elegance
- **Primary Accent**: Gold/Amber (`oklch(0.65 0.22 70.08)`) - Warm gold for luxury branding
- **Card Background**: Dark Slate (`oklch(0.14 0 0)`) - Slightly lighter cards for hierarchy
- **Foreground**: Near White (`oklch(0.96 0 0)`) - Crystal clear text

### Typography
- **Headings**: Playfair Display - Elegant serif font for luxury impact
- **Body Text**: Inter - Clean, readable sans-serif
- **Radius**: 0.5rem - Subtle rounded corners for modern feel

### Visual Elements
- **Glassmorphism**: Semi-transparent overlays with backdrop blur for depth
- **Animations**: Smooth transitions and hover effects for refined interactions
- **Spacing**: Consistent Tailwind spacing scale for harmonious layout
- **Gradients**: Subtle accent gradients for visual interest

## Pages & Features

### Homepage (/)
- **Hero Section**: Full-screen banner with compelling headline and CTA buttons
- **Trust Bar**: 4-column trust indicators (Free Shipping, Secure Payment, 30-Day Returns, Premium Quality)
- **Featured Products**: 4-column product grid with hover effects and quick add buttons
- **Category Bento Grid**: Asymmetrical grid showcasing different product collections
- **Social Proof**: 6-card testimonial section with star ratings and customer avatars
- **Newsletter**: Email subscription with validation and success feedback
- **Responsive**: Mobile-first design with tablet and desktop optimizations

### Product Detail Page (/product/[id])
- **Image Gallery**: Main product image + 3 thumbnail previews
- **Product Info**: Name, price, description, and key features
- **Color Selection**: Interactive color picker
- **Size Selection**: 8-size selector (38-45)
- **Quantity Controls**: Plus/minus buttons with visual feedback
- **Add to Cart**: With success state animation
- **Features List**: 6 key product features with checkmarks
- **Responsive**: Stack layout on mobile, side-by-side on desktop

### Components

#### Navigation (Navbar)
- Sticky positioning with glassmorphism effect
- Logo with tracking-widest styling
- Desktop navigation links
- Mobile hamburger menu with collapse animation
- Cart icon with dynamic item count badge

#### Footer
- 4-column layout (Brand, Shop, Company, Connect)
- Social links and email contact
- Privacy/Terms/Shipping links
- Copyright information
- Fully responsive

#### Hero
- Full viewport height section
- Gradient overlay backgrounds with blur effects
- Centered content with text-balance
- CTA buttons (Explore Collection, View New Arrivals)
- Scroll indicator with bounce animation

#### Product Card
- Image with overlay hover effect
- Quick Add button on hover
- Product name and price
- Color indicator dot
- Responsive grid (1-4 columns based on screen size)

#### Trust Bar
- 4 feature cards with icons
- Hover animations
- Icon backgrounds with gradient

#### Featured Products
- Header with "Featured" badge
- 4-column grid layout
- Section CTA button
- Product showcase with descriptions

#### Categories Bento
- Asymmetrical grid layout
- Image backgrounds with overlays
- Hover scale effects
- Collection links
- Responsive stacking on mobile

#### Social Proof
- 6 testimonial cards in 3-column grid
- Star ratings (5 stars)
- Customer avatars
- Location tags
- Glassmorphism styling

#### Newsletter
- Email input with Mail icon
- Subscribe button
- Success message with transition
- Privacy notice

## State Management

### Zustand Store (`lib/store.ts`)
- **Cart Items**: Array of product selections
- **Currency**: Multi-currency support (PKR, USD, GBP, AED)
- **Actions**: Add, remove, update, clear cart
- **Persistence**: LocalStorage integration via Zustand middleware
- **Computed**: Total price calculation

```typescript
interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  size: string
  color: string
  image: string
}
```

## Technologies Used

- **Framework**: Next.js 16 (App Router)
- **React**: Version 19.2 with server/client components
- **Styling**: Tailwind CSS v4 with custom design tokens
- **State**: Zustand with persistence middleware
- **Icons**: Lucide React (20+ icons)
- **Fonts**: Google Fonts (Playfair Display, Inter)
- **Bundler**: Turbopack (default in Next.js 16)

## File Structure

```
/vercel/share/v0-project/
├── app/
│   ├── layout.tsx              # Root layout with fonts & metadata
│   ├── page.tsx                # Homepage
│   ├── globals.css             # Design tokens & utilities
│   └── product/[id]/page.tsx   # Product detail page
├── components/
│   ├── Navbar.tsx              # Navigation bar
│   ├── Footer.tsx              # Footer section
│   ├── Hero.tsx                # Hero banner
│   ├── TrustBar.tsx            # Trust indicators
│   ├── FeaturedProducts.tsx    # Featured section
│   ├── ProductCard.tsx         # Product card
│   ├── CategoriesBento.tsx     # Category grid
│   ├── SocialProof.tsx         # Testimonials
│   └── Newsletter.tsx          # Email signup
├── lib/
│   └── store.ts                # Zustand cart store
└── package.json
```

## Features Implemented

- ✅ Luxury design with dark theme and gold accents
- ✅ Responsive mobile-first design
- ✅ Smooth animations and transitions
- ✅ Product catalog with image gallery
- ✅ Color and size selection
- ✅ Add to cart functionality with Zustand
- ✅ Cart item counter badge
- ✅ Glassmorphism effects
- ✅ Customer testimonials
- ✅ Newsletter subscription
- ✅ Multi-currency support (ready)
- ✅ SEO metadata
- ✅ Accessibility considerations

## Getting Started

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

Visit `http://localhost:3000` to see the application.

## Future Enhancements

- Cart drawer/modal component
- Checkout flow with payment integration
- User authentication system
- Order history and tracking
- Product search and filtering
- Advanced filtering by size, color, price
- Wishlist functionality
- Product reviews system
- Admin dashboard for inventory
- Analytics integration
- Multi-currency checkout
- Shipping calculator

## Design Inspiration

The design draws from luxury minimalism principles:
- Abundant whitespace (dark background)
- Elegant typography hierarchy
- Sophisticated color restraint
- Smooth micro-interactions
- Premium material imagery
- Refined customer journey

## License

Premium commercial design - STEPWAY Brand 2024
