// pages/reviews.js
import { useState } from 'react'
import Image from 'next/image'
import Layout from '../components/layout/Layout'
import StarRating from '../components/ui/StarRating'
import { reviews, reviewStats } from '../data/reviews'

export default function ReviewsPage() {
  const [filter, setFilter] = useState(0) // 0 = all, 1-5 = star filter
  const [sortBy, setSortBy] = useState('recent')

  const filtered = reviews
    .filter(r => filter === 0 || r.rating === filter)
    .sort((a, b) => {
      if (sortBy === 'recent') return new Date(b.date) - new Date(a.date)
      if (sortBy === 'helpful') return b.helpful - a.helpful
      if (sortBy === 'highest') return b.rating - a.rating
      if (sortBy === 'lowest') return a.rating - b.rating
      return 0
    })

  return (
    <Layout title="Customer Reviews" description="Read genuine customer reviews for Ilias Tech. See what 10,000+ customers say about our products and service.">
      {/* Header */}
      <div className="relative bg-dark-800 border-b border-white/5 py-20 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute top-0 left-0 w-80 h-80 bg-brand-500/10 rounded-full blur-3xl" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <p className="text-brand-400 font-medium uppercase tracking-widest text-sm mb-3">✦ Social Proof</p>
          <h1 className="text-5xl sm:text-6xl font-bold font-display text-white mb-4">
            Customer <span className="text-gradient">Reviews</span>
          </h1>
          <p className="text-slate-400 text-lg">Real reviews from real customers who love their tech.</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* Stats section */}
        <div className="grid md:grid-cols-4 gap-6 mb-14">
          {/* Overall rating */}
          <div className="md:col-span-1 card-dark p-6 text-center flex flex-col items-center justify-center">
            <p className="text-6xl font-black font-display text-white mb-2">{reviewStats.averageRating}</p>
            <StarRating rating={reviewStats.averageRating} size="lg" />
            <p className="text-slate-500 text-sm mt-2">{reviewStats.totalReviews.toLocaleString()} reviews</p>
          </div>

          {/* Distribution */}
          <div className="md:col-span-2 card-dark p-6">
            <h3 className="text-white font-semibold mb-4">Rating Breakdown</h3>
            <div className="space-y-3">
              {[5, 4, 3, 2, 1].map(star => (
                <button
                  key={star}
                  onClick={() => setFilter(filter === star ? 0 : star)}
                  className={`w-full flex items-center gap-3 group transition-all ${filter === star ? 'opacity-100' : 'opacity-80 hover:opacity-100'}`}
                >
                  <span className="text-xs text-slate-400 w-2">{star}</span>
                  <svg className="w-4 h-4 text-yellow-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <div className="flex-1 h-2.5 bg-dark-600 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${filter === star ? 'bg-yellow-400' : 'bg-yellow-400/60 group-hover:bg-yellow-400/80'}`}
                      style={{ width: `${reviewStats.distribution[star]}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-500 w-8 text-right">{reviewStats.distribution[star]}%</span>
                </button>
              ))}
            </div>
            {filter !== 0 && (
              <button onClick={() => setFilter(0)} className="text-xs text-brand-400 hover:text-brand-300 mt-3 transition-colors">
                Clear filter ×
              </button>
            )}
          </div>

          {/* Summary stats */}
          <div className="md:col-span-1 grid grid-rows-3 gap-3">
            {[
              { label: 'Recommend Us', value: '98%', color: 'text-green-400' },
              { label: 'Verified Buyers', value: '100%', color: 'text-brand-400' },
              { label: 'Repeat Customers', value: '67%', color: 'text-accent-500' },
            ].map((stat, i) => (
              <div key={i} className="card-dark p-4 text-center">
                <p className={`text-2xl font-bold font-display ${stat.color}`}>{stat.value}</p>
                <p className="text-slate-500 text-xs">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <p className="text-slate-400 text-sm">
            Showing <span className="text-white font-medium">{filtered.length}</span> reviews
            {filter !== 0 && <span> with <span className="text-yellow-400">{filter} stars</span></span>}
          </p>
          <div className="flex items-center gap-2">
            <span className="text-slate-500 text-sm">Sort:</span>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="input-dark text-sm py-2 w-auto"
            >
              <option value="recent">Most Recent</option>
              <option value="helpful">Most Helpful</option>
              <option value="highest">Highest Rating</option>
              <option value="lowest">Lowest Rating</option>
            </select>
          </div>
        </div>

        {/* Review cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {filtered.map(review => (
            <div key={review.id} className="card-dark p-6 transition-all duration-300 group hover:-translate-y-1">
              {/* Header */}
              <div className="flex items-start gap-4 mb-4">
                <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-brand-500/20 group-hover:border-brand-500/50 transition-all shrink-0">
                  <Image
                    src={review.avatar}
                    alt={review.name}
                    fill
                    className="object-cover"
                    onError={(e) => { e.target.src = `https://placehold.co/56/1e293b/0ea5e9?text=${review.name[0]}` }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-white font-semibold">{review.name}</p>
                    {review.verified && (
                      <span className="badge bg-green-500/15 text-green-400 border border-green-500/20">✓ Verified</span>
                    )}
                  </div>
                  <p className="text-slate-500 text-xs mt-0.5">
                    {new Date(review.date).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </p>
                </div>
                {/* Large star display */}
                <div className="shrink-0 text-right">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <svg key={i} className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400' : 'text-slate-700'}`} fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>

              {/* Review content */}
              <h4 className="text-white font-semibold mb-2">"{review.title}"</h4>
              <p className="text-slate-400 text-sm leading-relaxed">{review.body}</p>

              {/* Footer */}
              <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/5">
                <div>
                  <p className="text-slate-600 text-xs">Purchased:</p>
                  <p className="text-brand-400 text-xs font-medium">{review.product}</p>
                </div>
                <button className="flex items-center gap-1.5 text-slate-500 hover:text-white text-xs transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                  </svg>
                  Helpful ({review.helpful})
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Write a review CTA */}
        <div className="text-center py-12 rounded-3xl bg-dark-800 border border-white/5">
          <p className="text-4xl mb-4">✍️</p>
          <h3 className="text-3xl font-bold font-display text-white mb-3">Share Your Experience</h3>
          <p className="text-slate-400 mb-6 max-w-md mx-auto">
            Bought from Ilias Tech? We'd love to hear your feedback. Your review helps other customers make better decisions.
          </p>
          <a
            href={`https://wa.me/${'+212600000000'}?text=Hi! I'd like to leave a review for my recent purchase.`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 btn-primary"
          >
            Leave a Review via WhatsApp
          </a>
        </div>
      </div>
    </Layout>
  )
}
