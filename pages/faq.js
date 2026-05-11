// pages/faq.js
import { useState } from 'react'
import Link from 'next/link'
import Layout from '../components/layout/Layout'
import { faqs, faqCategories } from '../data/faq'
import { storeConfig } from '../data/products'

export default function FAQPage() {
  const [openId, setOpenId] = useState(null)
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = faqs.filter(f => {
    const matchCat = activeCategory === 'All' || f.category === activeCategory
    const matchSearch = !search || f.question.toLowerCase().includes(search.toLowerCase()) || f.answer.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <Layout title="FAQ" description="Frequently asked questions about Ilias Tech — shipping, returns, payments, and products.">
      {/* Header */}
      <div className="relative bg-dark-800 border-b border-white/5 py-20 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-500/10 rounded-full blur-3xl" />
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <p className="text-brand-400 font-medium uppercase tracking-widest text-sm mb-3">✦ Help Center</p>
          <h1 className="text-5xl sm:text-6xl font-bold font-display text-white mb-4">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h1>
          <p className="text-slate-400 text-lg mb-8">
            Quick answers to everything you need to know about shopping with Ilias Tech.
          </p>
          {/* Search */}
          <div className="relative max-w-lg mx-auto">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search FAQ..."
              className="input-dark pl-12 text-base"
            />
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {['All', ...faqCategories].map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-brand-500 text-white shadow-brand'
                  : 'bg-dark-800 text-slate-400 border border-white/10 hover:text-white hover:border-white/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results count */}
        {search && (
          <p className="text-slate-500 text-sm mb-6">
            {filtered.length} result{filtered.length !== 1 ? 's' : ''} for "{search}"
          </p>
        )}

        {/* FAQ Groups */}
        {filtered.length > 0 ? (
          <div className="space-y-3">
            {filtered.map(faq => (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  openId === faq.id
                    ? 'border-brand-500/40 shadow-card'
                    : 'border-white/5 hover:border-white/10'
                }`}
              >
                <button
                  onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                  className={`w-full flex items-center justify-between px-6 py-5 text-left transition-colors ${
                    openId === faq.id ? 'bg-dark-700' : 'bg-dark-800 hover:bg-dark-700'
                  }`}
                >
                  <div className="flex items-start gap-3 pr-4">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full mt-0.5 shrink-0 ${
                      openId === faq.id ? 'bg-brand-500/20 text-brand-400' : 'bg-dark-600 text-slate-500'
                    }`}>
                      {faq.category.split(' ')[0]}
                    </span>
                    <span className={`font-semibold text-sm sm:text-base transition-colors ${
                      openId === faq.id ? 'text-brand-400' : 'text-white'
                    }`}>
                      {faq.question}
                    </span>
                  </div>
                  <span className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${
                    openId === faq.id ? 'bg-brand-500 rotate-45' : 'bg-dark-600'
                  }`}>
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
                    </svg>
                  </span>
                </button>

                {openId === faq.id && (
                  <div className="px-6 pb-6 bg-dark-700 animate-fade-in-up">
                    <div className="h-px bg-white/5 mb-4" />
                    <p className="text-slate-300 text-sm leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-5xl mb-4">🔍</p>
            <h3 className="text-xl font-bold font-display text-white mb-2">No results found</h3>
            <p className="text-slate-400 mb-6">Try a different search term or browse all categories.</p>
            <button onClick={() => { setSearch(''); setActiveCategory('All') }} className="btn-primary">
              Clear Search
            </button>
          </div>
        )}

        {/* Still need help */}
        <div className="mt-16 p-8 rounded-3xl bg-dark-800 border border-white/5 text-center">
          <p className="text-3xl mb-4">🤝</p>
          <h3 className="text-2xl font-bold font-display text-white mb-2">Still need help?</h3>
          <p className="text-slate-400 mb-6">
            Our support team is available 24/7 via WhatsApp, email, or phone.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href={`https://wa.me/${storeConfig.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 hover:bg-green-500/20 transition-all font-semibold text-sm"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp Support
            </a>
            <Link href="/contact" className="btn-primary">Contact Us</Link>
          </div>
        </div>
      </div>
    </Layout>
  )
}
