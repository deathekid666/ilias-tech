// components/home/FeaturedProducts.js
import Link from 'next/link'
import ProductCard from '../product/ProductCard'
import { getFeaturedProducts } from '../../data/products'

export default function FeaturedProducts() {
  const featured = getFeaturedProducts()

  return (
    <section className="py-20 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <p className="text-brand-400 font-medium uppercase tracking-widest text-sm mb-2">✦ Hand-Picked</p>
            <h2 className="section-title text-white">
              Featured <span className="text-gradient">Products</span>
            </h2>
            <p className="text-slate-400 max-w-lg mt-2">
              Our experts handpick the best performing, highest-rated products across all categories.
            </p>
          </div>
          <Link href="/shop" className="btn-outline shrink-0 text-sm">
            View All Products →
          </Link>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-slate-500 mb-4">Showing {featured.length} of 26 products</p>
          <Link href="/shop" className="btn-primary">
            Browse All Products
          </Link>
        </div>
      </div>
    </section>
  )
}
