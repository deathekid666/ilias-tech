// pages/contact.js
import { useState } from 'react'
import Layout from '../components/layout/Layout'
import { storeConfig } from '../data/products'
import toast from 'react-hot-toast'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sending, setSending] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async e => {
    e.preventDefault()
    setSending(true)
    await new Promise(r => setTimeout(r, 1500))
    setSending(false)
    toast.success('✅ Message sent! We\'ll get back to you within 24 hours.')
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  const contactMethods = [
    {
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      ),
      title: 'WhatsApp',
      subtitle: 'Fastest response — usually within minutes',
      action: `https://wa.me/${storeConfig.whatsapp}`,
      label: 'Chat Now',
      color: '#25D366',
      external: true,
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: 'Email',
      subtitle: 'Response within 24 hours',
      action: `mailto:${storeConfig.email}`,
      label: storeConfig.email,
      color: '#0ea5e9',
      external: false,
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      title: 'Phone',
      subtitle: 'Mon–Fri, 9AM–6PM EST',
      action: `tel:${storeConfig.phone}`,
      label: storeConfig.phone,
      color: '#f97316',
      external: false,
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      ),
      title: 'Facebook',
      subtitle: 'Follow us for deals & updates',
      action: storeConfig.facebook,
      label: '@iliastech',
      color: '#1877F2',
      external: true,
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
        </svg>
      ),
      title: 'Instagram',
      subtitle: 'Daily tech content & drops',
      action: storeConfig.instagram,
      label: '@iliastech',
      color: '#E4405F',
      external: true,
    },
  ]

  return (
    <Layout title="Contact Us" description="Contact Ilias Tech via WhatsApp, email, Facebook, or Instagram. We're here to help 24/7.">
      {/* Header */}
      <div className="relative bg-dark-800 border-b border-white/5 py-20 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl" />
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <p className="text-brand-400 font-medium uppercase tracking-widest text-sm mb-3">✦ We're Here</p>
          <h1 className="text-5xl sm:text-6xl font-bold font-display text-white mb-4">
            Get in <span className="text-gradient">Touch</span>
          </h1>
          <p className="text-slate-400 text-lg">
            Have a question, need help choosing a product, or want a custom build? We're happy to help!
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12">

          {/* Contact methods */}
          <div>
            <h2 className="text-2xl font-bold font-display text-white mb-8">Ways to Reach Us</h2>

            <div className="space-y-4 mb-10">
              {contactMethods.map((method, i) => (
                <a
                  key={i}
                  href={method.action}
                  target={method.external ? '_blank' : undefined}
                  rel={method.external ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-5 p-5 rounded-2xl bg-dark-800 border border-white/5 hover:border-white/15 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl group"
                >
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 transition-all group-hover:scale-110"
                    style={{ background: `${method.color}20`, color: method.color, border: `1px solid ${method.color}30` }}
                  >
                    {method.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-semibold">{method.title}</p>
                    <p className="text-slate-500 text-sm">{method.subtitle}</p>
                    <p className="text-xs mt-0.5 font-medium truncate" style={{ color: method.color }}>
                      {method.label}
                    </p>
                  </div>
                  <svg className="w-5 h-5 text-slate-600 group-hover:text-slate-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              ))}
            </div>

            {/* Store address */}
            <div className="card-dark p-6 mb-6">
              <h3 className="text-white font-semibold font-display text-lg mb-3">🏪 Store Location</h3>
              <p className="text-slate-400 text-sm mb-1">{storeConfig.address}</p>
              <p className="text-slate-500 text-xs">Mon–Fri: 9AM–6PM EST &nbsp;|&nbsp; Sat: 10AM–4PM EST</p>
            </div>

            {/* Google Maps placeholder */}
            <div className="rounded-2xl overflow-hidden border border-white/10 h-52 bg-dark-700 flex items-center justify-center relative">
              <div className="text-center">
                <p className="text-4xl mb-2">📍</p>
                <p className="text-slate-400 text-sm">Google Maps</p>
                <p className="text-slate-600 text-xs">— Replace with embedded Google Maps iframe —</p>
                {/* 
                  PLACEHOLDER: Replace this div with an actual Google Maps embed:
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=..." 
                    width="100%" height="208" allowFullScreen loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    className="border-0 w-full h-full"
                  />
                */}
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-brand-900/20 to-accent-600/10 pointer-events-none" />
            </div>
          </div>

          {/* Contact form */}
          <div>
            <h2 className="text-2xl font-bold font-display text-white mb-8">Send Us a Message</h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 text-sm mb-1">Your Name <span className="text-red-400">*</span></label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className="input-dark"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-sm mb-1">Email Address <span className="text-red-400">*</span></label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                    className="input-dark"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 text-sm mb-1">Subject <span className="text-red-400">*</span></label>
                <select
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  className="input-dark"
                >
                  <option value="">Select a topic...</option>
                  <option value="order">Order & Shipping</option>
                  <option value="product">Product Question</option>
                  <option value="return">Returns & Refunds</option>
                  <option value="custom">Custom PC Build</option>
                  <option value="technical">Technical Support</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 text-sm mb-1">Message <span className="text-red-400">*</span></label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help you..."
                  required
                  rows={6}
                  className="input-dark resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className={`w-full py-4 rounded-xl font-bold text-white text-base transition-all ${
                  sending ? 'bg-brand-700 cursor-wait' : 'btn-primary'
                }`}
              >
                {sending ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Sending...
                  </span>
                ) : 'Send Message 📨'}
              </button>

              <p className="text-slate-600 text-xs text-center">
                We respect your privacy. Your information will never be shared.
              </p>
            </form>

            {/* Quick WhatsApp */}
            <div className="mt-6 p-5 rounded-2xl bg-green-500/10 border border-green-500/20 text-center">
              <p className="text-slate-400 text-sm mb-3">Need a faster response?</p>
              <a
                href={`https://wa.me/${storeConfig.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold text-green-400 hover:text-green-300 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp us now — instant reply!
              </a>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
