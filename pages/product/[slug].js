// pages/product/[slug].js
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/router'
import Layout from '../../components/layout/Layout'
import StarRating from '../../components/ui/StarRating'
import ProductCard from '../../components/product/ProductCard'
import { products, getProductBySlug, storeConfig } from '../../data/products'
import { useCart } from '../../context/CartContext'
import toast from 'react-hot-toast'

export async function getStaticPaths() {
  return {
    paths: products.map(p => ({ params: { slug: p.slug } })),
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  const product = getProductBySlug(params.slug)
  const related = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4)
  return { props: { product, related } }
}

export default function ProductDetailPage({ product, related }) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('description')
  const [imageError, setImageError] = useState(false)
  const { addItem, isInCart } = useCart()
  const router = useRouter()

  const inCart = isInCart(product.id)

  const handleAddToCart = () => {
    addItem(product, quantity)
    toast.success(`✅ ${quantity}x ${product.name.slice(0, 25)}... added to cart!`)
  }

  const handleBuyNow = () => {
    addItem(product, quantity)
    router.push('/cart')
  }

  const tabs = ['description', 'specifications', 'shipping']

  return (
    <Layout title={product.name} description={product.description}>
      {/* Breadcrumb */}
      <div className="bg-dark-800 border-b border-white/5 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-slate-500">
            <Link href="/" className="hover:text-brand-400 transition-colors">Home</Link>
            <span>/</span>
            <Link href="/shop" className="hover:text-brand-400 transition-colors">Shop</Link>
            <span>/</span>
            <Link href={`/shop?category=${product.category}`} className="hover:text-brand-400 transition-colors capitalize">
              {product.category.replace(/-/g, ' ')}
            </Link>
            <span>/</span>
            <span className="text-slate-400 truncate max-w-xs">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-2 gap-12 mb-16">

          {/* Images */}
          <div>
            {/* Main image */}
            <div className="relative rounded-3xl overflow-hidden bg-dark-800 aspect-[4/3] mb-4 border border-white/10">
              <Image
                src={imageError ? `https://placehold.co/800x600/0f172a/0ea5e9?text=${encodeURIComponent(product.name.slice(0, 20))}` : (product.images[selectedImage] || product.image)}
                alt={product.name}
                fill
                className="object-cover"
                onError={() => setImageError(true)}
                priority
              />
              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.badge && (
                  <span className="badge text-white" style={{ backgroundColor: product.badgeColor }}>
                    {product.badge}
                  </span>
                )}
                {product.discount > 0 && (
                  <span className="badge bg-accent-500 text-white">-{product.discount}% OFF</span>
                )}
              </div>
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                      selectedImage === i ? 'border-brand-500 shadow-brand' : 'border-white/10 hover:border-white/30'
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} view ${i + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product info */}
          <div>
            {/* Category */}
            <Link href={`/shop?category=${product.category}`} className="text-brand-400 text-sm font-medium uppercase tracking-wider hover:text-brand-300 transition-colors">
              {product.category.replace(/-/g, ' ')}
            </Link>

            <h1 className="text-3xl sm:text-4xl font-bold font-display text-white mt-2 mb-4 leading-tight">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-4 mb-6">
              <StarRating rating={product.rating} size="md" showNumber reviews={product.reviews} />
              <span className="text-slate-500 text-sm">·</span>
              <span className={`text-sm font-medium ${product.stock > 0 ? 'text-green-400' : 'text-red-400'}`}>
                {product.stock > 0 ? (product.stock <= 5 ? `⚠️ Only ${product.stock} left!` : '✓ In Stock') : '✗ Out of Stock'}
              </span>
            </div>

            {/* Price */}
            <div className="flex items-end gap-3 mb-6">
              <span className="text-4xl font-bold font-display text-white">${product.price.toFixed(2)}</span>
              {product.originalPrice > product.price && (
                <>
                  <span className="text-xl text-slate-500 line-through">${product.originalPrice.toFixed(2)}</span>
                  <span className="badge bg-accent-500 text-white ml-2">Save ${(product.originalPrice - product.price).toFixed(2)}</span>
                </>
              )}
            </div>

            {/* Short description */}
            <p className="text-slate-400 leading-relaxed mb-8">{product.description}</p>

            {/* Quantity selector */}
            <div className="flex items-center gap-4 mb-6">
              <label className="text-slate-400 text-sm font-medium">Quantity:</label>
              <div className="flex items-center border border-white/10 rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 transition-all"
                >
                  −
                </button>
                <span className="w-12 text-center text-white font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 transition-all"
                >
                  +
                </button>
              </div>
              <span className="text-slate-500 text-sm">{product.stock} available</span>
            </div>

            {/* Add to cart & Buy Now */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className={`flex-1 py-4 px-6 rounded-xl font-semibold transition-all text-base ${
                  product.stock === 0
                    ? 'bg-dark-600 text-slate-500 cursor-not-allowed'
                    : inCart
                    ? 'bg-green-500 text-white hover:bg-green-600'
                    : 'btn-primary'
                }`}
              >
                {product.stock === 0 ? 'Out of Stock' : inCart ? '✓ Added to Cart' : '🛒 Add to Cart'}
              </button>
              <button
                onClick={handleBuyNow}
                disabled={product.stock === 0}
                className="flex-1 btn-accent py-4 px-6 text-base"
              >
                ⚡ Buy Now
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: '🚚', text: 'Free shipping over $100' },
                { icon: '💵', text: 'Cash on Delivery available' },
                { icon: '🔄', text: '30-day easy returns' },
                { icon: '🔒', text: 'Secure checkout' },
              ].map((b, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-slate-400">
                  <span>{b.icon}</span>
                  <span>{b.text}</span>
                </div>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <div className="mt-6 p-4 rounded-xl bg-green-500/10 border border-green-500/20">
              <p className="text-sm text-slate-400 mb-2">Questions about this product?</p>
              <a
                href={`https://wa.me/${storeConfig.whatsapp}?text=Hi! I'm interested in: ${encodeURIComponent(product.name)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-green-400 font-medium text-sm hover:text-green-300 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Ask via WhatsApp →
              </a>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-16">
          <div className="flex gap-1 border-b border-white/10 mb-8">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 text-sm font-medium capitalize transition-all border-b-2 -mb-px ${
                  activeTab === tab
                    ? 'border-brand-500 text-brand-400'
                    : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div>
            {activeTab === 'description' && (
              <div className="prose prose-invert max-w-none">
                <p className="text-slate-300 leading-relaxed text-base">{product.description}</p>
                <div className="mt-6 grid sm:grid-cols-2 gap-4">
                  {[
                    'Premium build quality and reliability',
                    'Full manufacturer warranty included',
                    'Expert pre-purchase consultation available',
                    'Compatible with major brands and platforms',
                  ].map((point, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="text-brand-400 mt-0.5">✓</span>
                      <span className="text-slate-400 text-sm">{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'specifications' && (
              <div className="rounded-2xl overflow-hidden border border-white/10">
                <table className="w-full text-sm">
                  <tbody>
                    {Object.entries(product.specs).map(([key, value], i) => (
                      <tr key={key} className={i % 2 === 0 ? 'bg-dark-800' : 'bg-dark-700'}>
                        <td className="px-6 py-3 font-medium text-slate-400 w-1/3">{key}</td>
                        <td className="px-6 py-3 text-white font-mono text-xs sm:text-sm">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'shipping' && (
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { icon: '🚚', title: 'Standard Shipping', desc: '3-5 business days — FREE on orders over $100, otherwise $9.99' },
                  { icon: '⚡', title: 'Express Shipping', desc: '1-2 business days — calculated at checkout based on location' },
                  { icon: '💵', title: 'Cash on Delivery', desc: 'Available for most US locations. $2.99 COD handling fee applies.' },
                  { icon: '📦', title: 'Secure Packaging', desc: 'All items are professionally packaged to prevent damage in transit.' },
                  { icon: '🔄', title: '30-Day Returns', desc: 'Not satisfied? Return within 30 days for a full refund. No questions asked.' },
                  { icon: '🌍', title: 'International Shipping', desc: 'We ship to 50+ countries. Rates and times vary by destination.' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 p-5 rounded-2xl bg-dark-800 border border-white/5">
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <p className="text-white font-semibold text-sm mb-1">{item.title}</p>
                      <p className="text-slate-400 text-xs">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div>
            <h2 className="text-3xl font-bold font-display text-white mb-8">
              Related <span className="text-gradient">Products</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}
