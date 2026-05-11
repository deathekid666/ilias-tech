// components/product/ProductCard.js
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { useCart } from '../../context/CartContext'
import StarRating from '../ui/StarRating'
import toast from 'react-hot-toast'

export default function ProductCard({ product }) {
  const [imageError, setImageError] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const { addItem, isInCart } = useCart()

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addItem(product)
    toast.success(`✅ ${product.name.slice(0, 30)}... added to cart!`)
  }

  const inCart = isInCart(product.id)
  const stockLow = product.stock <= 5
  const outOfStock = product.stock === 0

  return (
    <Link href={`/product/${product.slug}`}>
      <div
        className="product-card group h-full flex flex-col"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image container */}
        <div className="relative overflow-hidden bg-dark-700 aspect-[4/3]">
          <Image
            src={imageError ? `https://placehold.co/600x400/0f172a/0ea5e9?text=${encodeURIComponent(product.name.slice(0, 20))}` : product.image}
            alt={product.name}
            fill
            className={`object-cover transition-transform duration-500 ${isHovered ? 'scale-110' : 'scale-100'}`}
            onError={() => setImageError(true)}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />

          {/* Overlay on hover */}
          <div className={`absolute inset-0 bg-gradient-to-t from-dark-900/80 via-transparent to-transparent transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1">
            {product.badge && (
              <span
                className="badge text-white shadow-lg"
                style={{ backgroundColor: product.badgeColor || '#0ea5e9' }}
              >
                {product.badge}
              </span>
            )}
            {product.discount > 0 && (
              <span className="badge bg-accent-500 text-white">
                -{product.discount}%
              </span>
            )}
            {product.new && (
              <span className="badge bg-emerald-500 text-white">
                New
              </span>
            )}
          </div>

          {/* Stock warning */}
          {stockLow && !outOfStock && (
            <div className="absolute bottom-3 left-3">
              <span className="badge bg-orange-500/90 text-white">
                Only {product.stock} left!
              </span>
            </div>
          )}

          {/* Out of stock overlay */}
          {outOfStock && (
            <div className="absolute inset-0 bg-dark-900/70 flex items-center justify-center">
              <span className="badge bg-red-500 text-white text-sm">Out of Stock</span>
            </div>
          )}

          {/* Quick add button (appears on hover) */}
          <div className={`absolute bottom-3 right-3 transition-all duration-300 ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <button
              onClick={handleAddToCart}
              disabled={outOfStock}
              className={`p-2.5 rounded-xl text-white transition-all shadow-lg ${
                inCart
                  ? 'bg-green-500 hover:bg-green-600'
                  : 'bg-brand-500 hover:bg-brand-600'
              }`}
              title={inCart ? 'Already in cart' : 'Add to cart'}
            >
              {inCart ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Product info */}
        <div className="p-4 flex flex-col flex-grow">
          {/* Category */}
          <p className="text-brand-400 text-xs font-medium uppercase tracking-wider mb-1">
            {product.category.replace(/-/g, ' ')}
          </p>

          {/* Name */}
          <h3 className="text-white font-semibold text-sm leading-snug mb-2 line-clamp-2 group-hover:text-brand-300 transition-colors font-display">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="mb-3">
            <StarRating rating={product.rating} reviews={product.reviews} showNumber />
          </div>

          {/* Price section */}
          <div className="mt-auto flex items-center justify-between">
            <div>
              <span className="text-white font-bold text-lg font-display">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-slate-500 text-sm line-through ml-2">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            {/* Compact add to cart */}
            <button
              onClick={handleAddToCart}
              disabled={outOfStock}
              className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-all ${
                outOfStock
                  ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                  : inCart
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                  : 'bg-brand-500/20 text-brand-400 border border-brand-500/30 hover:bg-brand-500 hover:text-white'
              }`}
            >
              {outOfStock ? 'Sold Out' : inCart ? '✓ In Cart' : '+ Cart'}
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}
