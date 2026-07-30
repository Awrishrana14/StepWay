'use client'

import { Mail } from 'lucide-react'
import { FormEvent, useState } from 'react'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setEmail('')
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section className="py-32 md:py-40 bg-card border-y border-white/5">
      <div className="max-w-3xl mx-auto px-6 md:px-8 lg:px-12">
        {/* Content */}
        <div className="text-center mb-16">
          <h2
            className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance heading-premium"
          >
            Stay in the Loop
          </h2>
          <p className="text-foreground/50 text-lg">
            Subscribe to our newsletter for exclusive releases, special offers, and insider stories from STEPWAY.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="glass p-2 rounded-lg flex items-center gap-4 focus-within:border-accent/60 transition-colors duration-300">
            <Mail className="text-accent ml-3 flex-shrink-0" size={20} />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 bg-transparent outline-none text-foreground placeholder-foreground/40 py-4 text-lg"
            />
            <button
              type="submit"
              className="px-8 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-all duration-300 flex-shrink-0 uppercase tracking-wide text-sm"
            >
              Subscribe
            </button>
          </div>

          {/* Success Message */}
          {submitted && (
            <div className="glass p-6 rounded-lg border-l-4 border-accent">
              <p className="text-accent font-semibold">Thank you for subscribing!</p>
              <p className="text-foreground/60 text-sm">Check your inbox for exclusive offers.</p>
            </div>
          )}
        </form>

        {/* Privacy Note */}
        <p className="text-center text-foreground/50 text-sm mt-8">
          We respect your privacy. Unsubscribe at any time. No spam, just curated luxury.
        </p>
      </div>
    </section>
  )
}
