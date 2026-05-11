// pages/cart.js
import Link from 'next/link'
import Image from 'next/image'
import Layout from '../components/layout/Layout'
import { useCart } from '../context/CartContext'
import { storeConfig } from '../data/products'
import toast from 'react-hot-toast'

export default function CartPage() {
  const { items, itemCount, subtotal, shipping, total, removeItem, updateQuantity, clearCart } = useCart()

  const handleRemove = (item) => {
    removeItem(item.id)
    toast.success(`Removed ${item.name.slice(0, 25)}... from cart`)
  }

  if (items.length === 0) {
    return (
      <Layout title="Cart" description="Your shopping cart">
        <div className="max-w-4xl mx-auto px-4 py-24 text-center">
          <div className="text-8xl mb-6">🛒</div>
          <h1 className="text-4xl font-bold font-display text-white mb-4">Your Cart is Empty</h1>
          <p className="text-slate-400 mb-8">Looks like you haven't added anything yet. Start shopping!</p>
          <Link href="/shop" className="btn-primary text-lg px-8 py-4">
            Browse Products
          </Link>
        </div>
      </Layout>
    )
  }

  return (
    <Layout title={`Cart (${itemCount} items)`} description="Your shopping cart at Ilias Tech">
      <div className="bg-dark-800 border-b border-white/5 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold font-display text-white">
            Shopping <span className="text-gradient">Cart</span>
            <span className="text-slate-500 text-2xl ml-3">({itemCount} items)</span>
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-3 gap-8">

          {/* Cart items */}
          <div className="lg:col-span-2 space-y-4">
            {/* Clear cart */}
            <div className="flex justify-end">
              <button
                onClick={() => { clearCart(); toast.success('Cart cleared') }}
                className="text-sm text-slate-500 hover:text-red-400 transition-colors"
              >
                Clear Cart
              </button>
            </div>

            {items.map((item) => (
              <div key={item.id} className="card-dark p-5 flex gap-5 group transition-all duration-300">
                {/* Image */}
                <Link href={`/product/${item.slug}`} className="shrink-0">
                  <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden bg-dark-600">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => { e.target.src = `https://placehold.co/128/1e293b/0ea5e9?text=P` }}
                    />
                  </div>
                </Link>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-brand-400 text-xs uppercase tracking-wider mb-1">
                        {item.category.replace(/-/g, ' ')}
                      </p>
                      <Link href={`/product/${item.slug}`}>
                        <h3 className="text-white font-semibold font-display hover:text-brand-400 transition-colors line-clamp-2">
                          {item.name}
                        </h3>
                      </Link>
                    </div>
                    <button
                      onClick={() => handleRemove(item)}
                      className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-all shrink-0"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between mt-4 gap-3">
                    {/* Quantity */}
                    <div className="flex items-center border border-white/10 rounded-xl overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 transition-all text-lg"
                      >
                        −
                      </button>
                      <span className="w-10 text-center text-white font-semibold text-sm">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 transition-all text-lg"
                      >
                        +
                      </button>
                    </div>

                    {/* Price */}
                    <div className="text-right">
                      <p className="text-white font-bold font-display text-lg">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                      {item.quantity > 1 && (
                        <p className="text-slate-500 text-xs">${item.price.toFixed(2)} each</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Continue shopping */}
            <div className="pt-2">
              <Link href="/shop" className="inline-flex items-center gap-2 text-brand-400 hover:text-brand-300 transition-colors text-sm font-medium">
                ← Continue Shopping
              </Link>
            </div>
          </div>

          {/* Order summary */}
          <div className="lg:col-span-1">
            <div className="card-dark p-6 sticky top-24">
              <h2 className="text-xl font-bold font-display text-white mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Subtotal ({itemCount} items)</span>
                  <span className="text-white font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Shipping</span>
                  <span className={shipping === 0 ? 'text-green-400 font-medium' : 'text-white font-medium'}>
                    {shipping === 0 ? 'FREE 🎉' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-slate-500">
                    Add ${(storeConfig.freeShippingThreshold - subtotal).toFixed(2)} more for free shipping
                  </p>
                )}
                <div className="h-px bg-white/10 my-2" />
                <div className="flex justify-between">
                  <span className="text-white font-semibold">Total</span>
                  <span className="text-2xl font-bold font-display text-white">${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Payment badges */}
              <div className="flex flex-wrap gap-2 mb-6">
                {['💵 COD', '💳 Visa', '💳 Mastercard', '📱 PayPal'].map(m => (
                  <span key={m} className="text-xs px-2 py-1 rounded-lg bg-dark-600 text-slate-400 border border-white/5">
                    {m}
                  </span>
                ))}
              </div>

              <Link href="/checkout" className="block w-full text-center btn-primary text-base py-4 mb-3">
                Proceed to Checkout →
              </Link>

              <a
                href={`https://wa.me/${storeConfig.whatsapp}?text=Hi! I'd like to place an order for ${items.map(i => i.name).join(', ')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 hover:bg-green-500/20 transition-all text-sm font-medium"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Order via WhatsApp
              </a>

              <div className="mt-4 flex items-center gap-2 justify-center text-xs text-slate-600">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                256-bit SSL encrypted checkout
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
