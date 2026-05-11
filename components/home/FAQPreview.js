// components/home/FAQPreview.js
import Link from 'next/link'
import { useState } from 'react'
import { faqs } from '../../data/faq'

export default function FAQPreview() {
  const [openId, setOpenId] = useState(null)
  const preview = faqs.slice(0, 5)

  return (
    <section className="py-20 bg-dark-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-brand-400 font-medium uppercase tracking-widest text-sm mb-2">✦ Got Questions?</p>
          <h2 className="section-title text-white">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-slate-400 mt-2">Quick answers to common questions about ordering, shipping, and products.</p>
        </div>

        {/* Accordion */}
        <div className="space-y-3 mb-10">
          {preview.map((faq) => (
            <div
              key={faq.id}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                openId === faq.id
                  ? 'border-brand-500/40 bg-dark-700 shadow-card'
                  : 'border-white/5 bg-dark-800 hover:border-white/10'
              }`}
            >
              <button
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                className="w-full flex items-center justify-between px-6 py-5 text-left"
              >
                <span className={`font-semibold text-sm sm:text-base transition-colors ${openId === faq.id ? 'text-brand-400' : 'text-white'}`}>
                  {faq.question}
                </span>
                <span
                  className={`ml-4 flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 ${
                    openId === faq.id ? 'bg-brand-500 rotate-45' : 'bg-dark-600 hover:bg-dark-500'
                  }`}
                >
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
                  </svg>
                </span>
              </button>

              {openId === faq.id && (
                <div className="px-6 pb-5 animate-fade-in-up">
                  <div className="h-px bg-white/5 mb-4" />
                  <p className="text-slate-400 text-sm leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-slate-500 mb-4">Have more questions? We're here to help.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/faq" className="btn-primary">
              View All FAQs
            </Link>
            <Link href="/contact" className="btn-outline">
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
