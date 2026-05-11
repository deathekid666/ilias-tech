// pages/index.js
import Layout from '../components/layout/Layout'
import HeroSection from '../components/home/HeroSection'
import CategoriesSection from '../components/home/CategoriesSection'
import FeaturedProducts from '../components/home/FeaturedProducts'
import PromoBanners from '../components/home/PromoBanners'
import ReviewsPreview from '../components/home/ReviewsPreview'
import FAQPreview from '../components/home/FAQPreview'
import Link from 'next/link'
import { useState } from 'react'
import toast from 'react-hot-toast'

export default function HomePage() {
  const [email, setEmail] = useState('')

  const handleNewsletter = (e) => {
    e.preventDefault()
    if (email) {
      toast.success('🎉 You\'re subscribed! Welcome to Ilias Tech.')
      setEmail('')
    }
  }

  return (
    <Layout
      title="Premium Electronics & Tech Store"
      description="Shop computers, gaming PCs, GPUs, Arduino, Raspberry Pi, and tech gadgets at Ilias Tech. Free shipping over $100. Cash on Delivery available."
    >
      {/* Hero */}
      <HeroSection />

      {/* Categories */}
      <CategoriesSection />

      {/* Featured Products */}
      <FeaturedProducts />

      {/* Promo Banners */}
      <PromoBanners />

      {/* New Arrivals strip */}
      <section className="py-16 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-8 rounded-3xl bg-gradient-to-r from-brand-900/50 via-dark-700 to-accent-600/20 border border-brand-800/30">
            <div>
              <h3 className="text-3xl font-bold font-display text-white mb-2">
                🆕 New Arrivals Every Week
              </h3>
              <p className="text-slate-400">
                Pi 5, RTX 4000 Series, DDR5 kits, and the latest gaming peripherals — always in stock.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link href="/shop?filter=new" className="btn-primary">
                Shop New Arrivals
              </Link>
              <Link href="/shop" className="btn-outline">
                All Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <ReviewsPreview />

      {/* FAQ Preview */}
      <FAQPreview />

      {/* Newsletter */}
      <section className="py-20 bg-dark-800 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/30 to-transparent" />
          <div className="absolute inset-0 grid-bg opacity-30" />
        </div>

        <div className="relative max-w-2xl mx-auto px-4 text-center">
          <div className="w-16 h-16 rounded-2xl bg-brand-500/20 border border-brand-500/30 flex items-center justify-center mx-auto mb-6 text-3xl">
            📬
          </div>
          <h2 className="text-4xl font-bold font-display text-white mb-3">
            Get <span className="text-gradient">Exclusive Deals</span>
          </h2>
          <p className="text-slate-400 mb-8">
            Subscribe to our newsletter and be the first to know about flash sales, new products, and tech tips. No spam — ever.
          </p>
          <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="input-dark flex-1"
              required
            />
            <button type="submit" className="btn-primary whitespace-nowrap">
              Subscribe 🚀
            </button>
          </form>
          <p className="text-slate-600 text-xs mt-3">
            By subscribing you agree to receive marketing emails. Unsubscribe anytime.
          </p>
        </div>
      </section>
    </Layout>
  )
}
