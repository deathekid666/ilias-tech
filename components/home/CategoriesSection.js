// components/home/CategoriesSection.js
import Link from 'next/link'
import { categories } from '../../data/products'

export default function CategoriesSection() {
  return (
    <section className="py-20 bg-dark-800 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 grid-bg opacity-50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-brand-400 font-medium uppercase tracking-widest text-sm mb-2">✦ Shop by Category</p>
          <h2 className="section-title text-white">
            Explore Our <span className="text-gradient">Categories</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto mt-2">
            From high-performance laptops to tiny microcontrollers — find exactly what you need.
          </p>
        </div>

        {/* Categories grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/shop?category=${cat.id}`}
              className="group flex flex-col items-center gap-3 p-5 rounded-2xl bg-dark-700 border border-white/5 hover:border-white/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              style={{ '--cat-color': cat.color }}
            >
              {/* Icon */}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg"
                style={{
                  background: `${cat.color}15`,
                  border: `1px solid ${cat.color}30`,
                  boxShadow: `0 0 0 0 ${cat.color}`,
                }}
              >
                {cat.icon}
              </div>

              {/* Name */}
              <span
                className="text-sm font-semibold text-slate-300 group-hover:text-white text-center transition-colors leading-tight"
              >
                {cat.name}
              </span>

              {/* Arrow indicator */}
              <span
                className="text-xs opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-1 group-hover:translate-y-0 font-medium"
                style={{ color: cat.color }}
              >
                Shop →
              </span>
            </Link>
          ))}
        </div>

        {/* All categories CTA */}
        <div className="text-center mt-10">
          <Link href="/categories" className="btn-outline">
            View All Categories
          </Link>
        </div>
      </div>
    </section>
  )
}
