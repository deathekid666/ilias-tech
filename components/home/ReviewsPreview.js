// components/home/ReviewsPreview.js
import Link from 'next/link'
import Image from 'next/image'
import StarRating from '../ui/StarRating'
import { reviews, reviewStats } from '../../data/reviews'

export default function ReviewsPreview() {
  const preview = reviews.slice(0, 3)

  return (
    <section className="py-20 bg-dark-800 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <p className="text-brand-400 font-medium uppercase tracking-widest text-sm mb-2">✦ Customer Reviews</p>
            <h2 className="section-title text-white">
              What Our <span className="text-gradient">Customers Say</span>
            </h2>
          </div>
          <Link href="/reviews" className="btn-outline shrink-0 text-sm">
            Read All Reviews →
          </Link>
        </div>

        {/* Stats bar */}
        <div className="flex flex-wrap items-center gap-8 mb-10 p-6 rounded-2xl bg-dark-700 border border-white/5">
          <div className="text-center">
            <p className="text-5xl font-bold font-display text-white">{reviewStats.averageRating}</p>
            <StarRating rating={reviewStats.averageRating} size="md" />
            <p className="text-slate-500 text-xs mt-1">{reviewStats.totalReviews.toLocaleString()} reviews</p>
          </div>

          <div className="flex-1 min-w-[200px] space-y-2">
            {[5, 4, 3, 2, 1].map((star) => (
              <div key={star} className="flex items-center gap-3">
                <span className="text-xs text-slate-400 w-3">{star}</span>
                <svg className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <div className="flex-1 h-2 bg-dark-600 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-yellow-400 rounded-full transition-all duration-700"
                    style={{ width: `${reviewStats.distribution[star]}%` }}
                  />
                </div>
                <span className="text-xs text-slate-500 w-8">{reviewStats.distribution[star]}%</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="p-4 rounded-xl bg-dark-600">
              <p className="text-2xl font-bold font-display text-brand-400">98%</p>
              <p className="text-xs text-slate-500">Recommend Us</p>
            </div>
            <div className="p-4 rounded-xl bg-dark-600">
              <p className="text-2xl font-bold font-display text-green-400">4.8★</p>
              <p className="text-xs text-slate-500">Average Rating</p>
            </div>
          </div>
        </div>

        {/* Review cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {preview.map((review) => (
            <div key={review.id} className="card-dark p-6 transition-all duration-300">
              {/* Top */}
              <div className="flex items-center gap-3 mb-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-brand-500/30">
                  <Image
                    src={review.avatar}
                    alt={review.name}
                    fill
                    className="object-cover"
                    onError={(e) => { e.target.src = `https://placehold.co/100/1e293b/0ea5e9?text=${review.name[0]}` }}
                  />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{review.name}</p>
                  <p className="text-slate-500 text-xs">{new Date(review.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</p>
                </div>
                {review.verified && (
                  <span className="ml-auto badge bg-green-500/15 text-green-400 border border-green-500/20">
                    ✓ Verified
                  </span>
                )}
              </div>

              {/* Stars & title */}
              <StarRating rating={review.rating} />
              <h4 className="text-white font-semibold mt-2 mb-2 text-sm">{review.title}</h4>

              {/* Body */}
              <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">{review.body}</p>

              {/* Product */}
              <div className="mt-4 pt-4 border-t border-white/5">
                <p className="text-slate-500 text-xs">Purchased: <span className="text-brand-400">{review.product}</span></p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/reviews" className="btn-primary">
            Read All {reviewStats.totalReviews.toLocaleString()} Reviews
          </Link>
        </div>
      </div>
    </section>
  )
}
