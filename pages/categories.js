// pages/categories.js
import Link from 'next/link'
import Layout from '../components/layout/Layout'
import ProductCard from '../components/product/ProductCard'
import { categories, products } from '../data/products'

export default function CategoriesPage() {
  return (
    <Layout title="Categories" description="Browse all product categories at Ilias Tech — Laptops, Gaming PCs, GPUs, Arduino, Raspberry Pi, Sensors and more.">
      {/* Header */}
      <div className="bg-dark-800 border-b border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-brand-400 font-medium uppercase tracking-widest text-sm mb-2">✦ Browse</p>
          <h1 className="text-5xl font-bold font-display text-white mb-3">
            All <span className="text-gradient">Categories</span>
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            From high-performance workstations to maker microcontrollers — find your perfect tech.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Category cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {categories.map((cat) => {
            const catProducts = products.filter(p => p.category === cat.id)
            const previewProducts = catProducts.slice(0, 3)
            const avgPrice = catProducts.length
              ? (catProducts.reduce((s, p) => s + p.price, 0) / catProducts.length).toFixed(0)
              : 0

            return (
              <div key={cat.id} className="group rounded-3xl bg-dark-800 border border-white/5 hover:border-white/15 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
                {/* Header */}
                <div
                  className="p-6 relative overflow-hidden"
                  style={{ background: `linear-gradient(135deg, ${cat.color}15, ${cat.color}05)` }}
                >
                  <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-10" style={{ background: cat.color }} />
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-4xl mb-3 block">{cat.icon}</span>
                      <h2 className="text-2xl font-bold font-display text-white">{cat.name}</h2>
                      <p className="text-slate-400 text-sm mt-1">{cat.description}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-2xl font-bold font-display" style={{ color: cat.color }}>
                        {catProducts.length}
                      </p>
                      <p className="text-slate-500 text-xs">products</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 mt-4">
                    <div>
                      <p className="text-xs text-slate-500">Avg. Price</p>
                      <p className="text-sm font-semibold text-white">${avgPrice}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">In Stock</p>
                      <p className="text-sm font-semibold text-green-400">
                        {catProducts.filter(p => p.stock > 0).length}/{catProducts.length}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Product previews */}
                <div className="p-4 space-y-2 border-t border-white/5">
                  {previewProducts.map(p => (
                    <Link
                      key={p.id}
                      href={`/product/${p.slug}`}
                      className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-all"
                    >
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-12 h-12 rounded-lg object-cover"
                        onError={(e) => { e.target.src = `https://placehold.co/48/1e293b/0ea5e9?text=P` }}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-xs font-medium truncate">{p.name}</p>
                        <p className="text-brand-400 text-xs font-semibold">${p.price.toFixed(2)}</p>
                      </div>
                      {p.badge && (
                        <span className="text-xs px-2 py-0.5 rounded-full text-white flex-shrink-0" style={{ backgroundColor: p.badgeColor }}>
                          {p.badge}
                        </span>
                      )}
                    </Link>
                  ))}
                  {catProducts.length > 3 && (
                    <p className="text-xs text-slate-500 text-center py-1">
                      +{catProducts.length - 3} more products
                    </p>
                  )}
                </div>

                {/* CTA */}
                <div className="px-4 pb-5">
                  <Link
                    href={`/shop?category=${cat.id}`}
                    className="block w-full text-center py-3 rounded-xl font-semibold text-sm transition-all"
                    style={{
                      background: `${cat.color}20`,
                      color: cat.color,
                      border: `1px solid ${cat.color}30`,
                    }}
                  >
                    View All {cat.name} →
                  </Link>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center py-12 rounded-3xl bg-dark-800 border border-white/5">
          <h2 className="text-3xl font-bold font-display text-white mb-3">
            Can't find what you're looking for?
          </h2>
          <p className="text-slate-400 mb-6">
            Contact us on WhatsApp and our team will source it for you.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/shop" className="btn-primary">Browse All Products</Link>
            <Link href="/contact" className="btn-outline">Contact Us</Link>
          </div>
        </div>
      </div>
    </Layout>
  )
}
