// pages/checkout.js
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import Layout from '../components/layout/Layout'
import { useCart } from '../context/CartContext'
import toast from 'react-hot-toast'

const PAYMENT_METHODS = [
  { id: 'cod',        label: 'Cash on Delivery',  icon: '💵', desc: 'Pay when your order arrives. $2.99 COD fee applies.' },
  { id: 'card',       label: 'Credit / Debit Card', icon: '💳', desc: 'Visa, Mastercard, American Express accepted.' },
  { id: 'paypal',     label: 'PayPal',             icon: '🅿️', desc: 'Pay securely with your PayPal account.' },
  { id: 'applepay',   label: 'Apple Pay',          icon: '🍎', desc: 'One-tap checkout with Apple Pay.' },
]

export default function CheckoutPage() {
  const { items, subtotal, shipping, total, clearCart } = useCart()
  const router = useRouter()
  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [step, setStep] = useState(1) // 1=shipping, 2=payment, 3=review
  const [loading, setLoading] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [orderId] = useState(`ILT-${Date.now().toString().slice(-6)}`)

  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', state: '', zip: '', country: 'United States',
    notes: '',
  })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (step < 3) { setStep(step + 1); return }

    setLoading(true)
    // Simulate order placement
    await new Promise(r => setTimeout(r, 2000))
    setLoading(false)
    setOrderPlaced(true)
    clearCart()
  }

  const codTotal = paymentMethod === 'cod' ? total + 2.99 : total

  if (items.length === 0 && !orderPlaced) {
    return (
      <Layout title="Checkout">
        <div className="max-w-2xl mx-auto px-4 py-24 text-center">
          <p className="text-6xl mb-4">🛒</p>
          <h1 className="text-3xl font-bold font-display text-white mb-4">Your cart is empty</h1>
          <Link href="/shop" className="btn-primary">Start Shopping</Link>
        </div>
      </Layout>
    )
  }

  if (orderPlaced) {
    return (
      <Layout title="Order Confirmed!">
        <div className="max-w-2xl mx-auto px-4 py-20 text-center">
          <div className="w-24 h-24 rounded-full bg-green-500/20 border-2 border-green-500 flex items-center justify-center mx-auto mb-6 text-5xl">
            ✅
          </div>
          <h1 className="text-4xl font-bold font-display text-white mb-3">Order Placed!</h1>
          <p className="text-slate-400 mb-2">Thank you, <span className="text-white font-semibold">{form.firstName}</span>!</p>
          <p className="text-slate-400 mb-6">
            Your order <span className="text-brand-400 font-mono font-bold">#{orderId}</span> has been confirmed.
          </p>
          <div className="card-dark p-6 text-left mb-8 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Order ID</span>
              <span className="text-white font-mono font-bold">#{orderId}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Payment</span>
              <span className="text-white">{PAYMENT_METHODS.find(m => m.id === paymentMethod)?.label}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Shipping to</span>
              <span className="text-white">{form.address}, {form.city}, {form.state}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Estimated Delivery</span>
              <span className="text-green-400 font-semibold">3-5 Business Days</span>
            </div>
          </div>
          <p className="text-slate-500 text-sm mb-8">
            A confirmation email has been sent to <span className="text-white">{form.email}</span>
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/" className="btn-primary">Back to Home</Link>
            <Link href="/shop" className="btn-outline">Continue Shopping</Link>
          </div>
        </div>
      </Layout>
    )
  }

  const stepLabels = ['Shipping', 'Payment', 'Review']

  return (
    <Layout title="Checkout" description="Complete your order at Ilias Tech">
      <div className="bg-dark-800 border-b border-white/5 py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-3xl font-bold font-display text-white">Checkout</h1>
            <Link href="/cart" className="text-brand-400 text-sm hover:text-brand-300 transition-colors">
              ← Back to Cart
            </Link>
          </div>
          {/* Step indicator */}
          <div className="flex items-center gap-2 mt-4">
            {stepLabels.map((label, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className={`flex items-center gap-2 text-sm font-medium ${step > i + 1 ? 'text-green-400' : step === i + 1 ? 'text-brand-400' : 'text-slate-600'}`}>
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 ${
                    step > i + 1 ? 'bg-green-500 border-green-500 text-white' :
                    step === i + 1 ? 'border-brand-500 text-brand-400' :
                    'border-slate-700 text-slate-600'
                  }`}>
                    {step > i + 1 ? '✓' : i + 1}
                  </span>
                  {label}
                </div>
                {i < stepLabels.length - 1 && (
                  <div className={`h-px w-8 sm:w-16 ${step > i + 1 ? 'bg-green-500' : 'bg-dark-600'}`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left - Form */}
            <div className="lg:col-span-2 space-y-6">

              {/* Step 1: Shipping */}
              {step >= 1 && (
                <div className={`card-dark p-6 ${step !== 1 ? 'opacity-70' : ''}`}>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold font-display text-white flex items-center gap-2">
                      <span className="w-7 h-7 rounded-full bg-brand-500 text-white text-sm flex items-center justify-center font-bold">1</span>
                      Shipping Information
                    </h2>
                    {step > 1 && (
                      <button type="button" onClick={() => setStep(1)} className="text-brand-400 text-sm hover:text-brand-300">
                        Edit
                      </button>
                    )}
                  </div>

                  {step === 1 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        { name: 'firstName', label: 'First Name', placeholder: 'John', required: true },
                        { name: 'lastName',  label: 'Last Name',  placeholder: 'Doe',  required: true },
                        { name: 'email',     label: 'Email',      placeholder: 'john@example.com', type: 'email', required: true, full: true },
                        { name: 'phone',     label: 'Phone',      placeholder: '+1 555 000 0000', type: 'tel', required: true },
                        { name: 'address',   label: 'Address',    placeholder: '123 Main Street', required: true, full: true },
                        { name: 'city',      label: 'City',       placeholder: 'New York', required: true },
                        { name: 'state',     label: 'State',      placeholder: 'NY', required: true },
                        { name: 'zip',       label: 'ZIP Code',   placeholder: '10001', required: true },
                      ].map(field => (
                        <div key={field.name} className={field.full ? 'sm:col-span-2' : ''}>
                          <label className="block text-slate-400 text-sm mb-1">{field.label} {field.required && <span className="text-red-400">*</span>}</label>
                          <input
                            type={field.type || 'text'}
                            name={field.name}
                            value={form[field.name]}
                            onChange={handleChange}
                            placeholder={field.placeholder}
                            required={field.required}
                            className="input-dark"
                          />
                        </div>
                      ))}
                      <div className="sm:col-span-2">
                        <label className="block text-slate-400 text-sm mb-1">Order Notes (Optional)</label>
                        <textarea
                          name="notes"
                          value={form.notes}
                          onChange={handleChange}
                          placeholder="Special instructions for delivery..."
                          rows={3}
                          className="input-dark resize-none"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <button type="button" onClick={() => {
                          if (!form.firstName || !form.lastName || !form.email || !form.address || !form.city || !form.zip) {
                            toast.error('Please fill in all required fields')
                            return
                          }
                          setStep(2)
                        }} className="btn-primary w-full py-4">
                          Continue to Payment →
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-sm text-slate-400">
                      <p className="text-white font-medium">{form.firstName} {form.lastName}</p>
                      <p>{form.email} · {form.phone}</p>
                      <p>{form.address}, {form.city}, {form.state} {form.zip}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Step 2: Payment */}
              {step >= 2 && (
                <div className={`card-dark p-6 ${step !== 2 ? 'opacity-70' : ''}`}>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold font-display text-white flex items-center gap-2">
                      <span className="w-7 h-7 rounded-full bg-brand-500 text-white text-sm flex items-center justify-center font-bold">2</span>
                      Payment Method
                    </h2>
                    {step > 2 && (
                      <button type="button" onClick={() => setStep(2)} className="text-brand-400 text-sm">Edit</button>
                    )}
                  </div>

                  {step === 2 ? (
                    <div className="space-y-3">
                      {PAYMENT_METHODS.map(method => (
                        <label
                          key={method.id}
                          className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
                            paymentMethod === method.id
                              ? 'border-brand-500/60 bg-brand-500/10'
                              : 'border-white/10 hover:border-white/20 bg-dark-700'
                          }`}
                        >
                          <input
                            type="radio"
                            name="payment"
                            value={method.id}
                            checked={paymentMethod === method.id}
                            onChange={() => setPaymentMethod(method.id)}
                            className="accent-brand-500"
                          />
                          <span className="text-2xl">{method.icon}</span>
                          <div className="flex-1">
                            <p className={`font-semibold text-sm ${paymentMethod === method.id ? 'text-brand-400' : 'text-white'}`}>
                              {method.label}
                            </p>
                            <p className="text-slate-500 text-xs">{method.desc}</p>
                          </div>
                          {method.id === 'cod' && (
                            <span className="badge bg-green-500/20 text-green-400 border border-green-500/30 text-xs">Recommended</span>
                          )}
                        </label>
                      ))}

                      {/* Card fields */}
                      {paymentMethod === 'card' && (
                        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-dark-700 border border-white/10">
                          <div className="sm:col-span-2">
                            <label className="block text-slate-400 text-sm mb-1">Card Number</label>
                            <input type="text" placeholder="1234 5678 9012 3456" className="input-dark" maxLength={19} />
                          </div>
                          <div>
                            <label className="block text-slate-400 text-sm mb-1">Expiry Date</label>
                            <input type="text" placeholder="MM/YY" className="input-dark" maxLength={5} />
                          </div>
                          <div>
                            <label className="block text-slate-400 text-sm mb-1">CVV</label>
                            <input type="text" placeholder="123" className="input-dark" maxLength={3} />
                          </div>
                          <div className="sm:col-span-2">
                            <label className="block text-slate-400 text-sm mb-1">Cardholder Name</label>
                            <input type="text" placeholder="John Doe" className="input-dark" />
                          </div>
                        </div>
                      )}

                      <button type="button" onClick={() => setStep(3)} className="btn-primary w-full py-4 mt-2">
                        Review Order →
                      </button>
                    </div>
                  ) : (
                    <p className="text-slate-400 text-sm">
                      {PAYMENT_METHODS.find(m => m.id === paymentMethod)?.icon}{' '}
                      {PAYMENT_METHODS.find(m => m.id === paymentMethod)?.label}
                    </p>
                  )}
                </div>
              )}

              {/* Step 3: Review */}
              {step === 3 && (
                <div className="card-dark p-6">
                  <h2 className="text-xl font-bold font-display text-white flex items-center gap-2 mb-6">
                    <span className="w-7 h-7 rounded-full bg-brand-500 text-white text-sm flex items-center justify-center font-bold">3</span>
                    Review Order
                  </h2>

                  <div className="space-y-4 mb-6">
                    {items.map(item => (
                      <div key={item.id} className="flex gap-4 py-3 border-b border-white/5 last:border-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 rounded-xl object-cover"
                          onError={(e) => { e.target.src = 'https://placehold.co/64/1e293b/0ea5e9?text=P' }}
                        />
                        <div className="flex-1">
                          <p className="text-white text-sm font-medium line-clamp-1">{item.name}</p>
                          <p className="text-slate-500 text-xs">Qty: {item.quantity}</p>
                        </div>
                        <p className="text-white font-semibold text-sm">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    ))}
                  </div>

                  {paymentMethod === 'cod' && (
                    <div className="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20 mb-6">
                      <p className="text-yellow-400 text-sm font-medium">💵 Cash on Delivery</p>
                      <p className="text-slate-400 text-xs mt-1">
                        Please have <span className="text-white font-bold">${codTotal.toFixed(2)}</span> ready in cash when your order arrives. Includes $2.99 COD fee.
                      </p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className={`w-full py-4 rounded-xl font-bold text-white text-base transition-all ${
                      loading ? 'bg-brand-700 cursor-wait' : 'btn-primary'
                    }`}
                  >
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Placing Order...
                      </span>
                    ) : `Place Order — $${codTotal.toFixed(2)}`}
                  </button>
                  <p className="text-center text-xs text-slate-600 mt-3">
                    By placing this order, you agree to our Terms of Service and Privacy Policy.
                  </p>
                </div>
              )}
            </div>

            {/* Right - Order summary */}
            <div className="lg:col-span-1">
              <div className="card-dark p-6 sticky top-24">
                <h3 className="text-lg font-bold font-display text-white mb-4">Order Summary</h3>
                <div className="space-y-3 mb-4 max-h-56 overflow-y-auto pr-1">
                  {items.map(item => (
                    <div key={item.id} className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-10 h-10 rounded-lg object-cover shrink-0"
                        onError={(e) => { e.target.src = 'https://placehold.co/40/1e293b/0ea5e9?text=P' }}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-xs truncate">{item.name}</p>
                        <p className="text-slate-500 text-xs">×{item.quantity}</p>
                      </div>
                      <p className="text-white text-xs font-semibold shrink-0">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
                <div className="h-px bg-white/10 my-4" />
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Subtotal</span>
                    <span className="text-white">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Shipping</span>
                    <span className={shipping === 0 ? 'text-green-400' : 'text-white'}>
                      {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  {paymentMethod === 'cod' && (
                    <div className="flex justify-between">
                      <span className="text-slate-400">COD Fee</span>
                      <span className="text-white">$2.99</span>
                    </div>
                  )}
                  <div className="h-px bg-white/10" />
                  <div className="flex justify-between font-bold text-base pt-1">
                    <span className="text-white">Total</span>
                    <span className="text-white font-display text-xl">${codTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </Layout>
  )
}
