// components/home/HeroSection.js
import Link from 'next/link'
import { useState, useEffect } from 'react'

const slides = [
  {
    tag: '🔥 New Arrivals',
    title: 'Power Your',
    titleHighlight: 'World',
    subtitle: 'with Premium Tech',
    description: 'Shop the latest laptops, gaming PCs, GPUs, Arduino kits, Raspberry Pi boards, and cutting-edge electronics — all in one place.',
    cta: 'Shop Now',
    ctaLink: '/shop',
    secondCta: 'Build Your PC',
    secondCtaLink: '/shop?category=gaming-pcs',
    badge: 'Free Shipping Over $100',
    accent: '#0ea5e9',
    stats: [
      { value: '500+', label: 'Products' },
      { value: '4.8★', label: 'Rating' },
      { value: '10K+', label: 'Customers' },
    ],
  },
  {
    tag: '⚡ Limited Deals',
    title: 'Game Without',
    titleHighlight: 'Limits',
    subtitle: 'Premium Gaming Gear',
    description: 'RTX 4090, ultra-fast keyboards, pro gaming mice, and custom-built rigs. Level up your setup today.',
    cta: 'Shop Gaming',
    ctaLink: '/shop?category=gaming-pcs',
    secondCta: 'View GPUs',
    secondCtaLink: '/shop?category=gpus',
    badge: 'Cash on Delivery Available',
    accent: '#f97316',
    stats: [
      { value: 'RTX 4090', label: 'In Stock' },
      { value: '240Hz', label: 'Monitors' },
      { value: 'COD', label: 'Available' },
    ],
  },
  {
    tag: '🔌 Maker Corner',
    title: 'Build, Create,',
    titleHighlight: 'Innovate',
    subtitle: 'Electronics & Maker Kits',
    description: 'Arduino, Raspberry Pi, sensors, components — everything you need to bring your maker projects to life.',
    cta: 'Explore Maker Kits',
    ctaLink: '/shop?category=arduino',
    secondCta: 'Raspberry Pi',
    secondCtaLink: '/shop?category=raspberry-pi',
    badge: '24/7 WhatsApp Support',
    accent: '#22c55e',
    stats: [
      { value: 'Pi 5', label: 'In Stock!' },
      { value: '100+', label: 'Kits' },
      { value: 'Expert', label: 'Support' },
    ],
  },
]

export default function HeroSection() {
  const [current, setCurrent] = useState(0)
  const [animating, setAnimating] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setAnimating(true)
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % slides.length)
        setAnimating(false)
      }, 300)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const slide = slides[current]

  const goTo = (index) => {
    setAnimating(true)
    setTimeout(() => {
      setCurrent(index)
      setAnimating(false)
    }, 300)
  }

  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-dark-900 grid-bg">
      {/* Background gradient */}
      <div className="absolute inset-0">
        <div
          className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-10 blur-3xl transition-all duration-1000"
          style={{ background: `radial-gradient(circle, ${slide.accent}, transparent)` }}
        />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-brand-900/20 blur-3xl" />
      </div>

      {/* Animated grid lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-brand-500/20 to-transparent w-full"
            style={{ top: `${20 * (i + 1)}%`, animationDelay: `${i * 0.5}s` }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left content */}
          <div className={`transition-all duration-300 ${animating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
            {/* Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dark-700 border border-white/10 text-sm text-slate-300 mb-6">
              <span>{slide.tag}</span>
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: slide.accent }} />
            </div>

            {/* Heading */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold font-display text-white mb-4 leading-tight">
              {slide.title}{' '}
              <span
                className="block"
                style={{ color: slide.accent, textShadow: `0 0 40px ${slide.accent}60` }}
              >
                {slide.titleHighlight}
              </span>
              <span className="text-3xl sm:text-4xl text-slate-300 font-medium">{slide.subtitle}</span>
            </h1>

            {/* Description */}
            <p className="text-slate-400 text-lg mb-8 max-w-xl leading-relaxed">
              {slide.description}
            </p>

            {/* Badge */}
            <div className="flex items-center gap-2 mb-8">
              <div
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: slide.accent }}
              />
              <span className="text-sm font-medium text-slate-300">{slide.badge}</span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-10">
              <Link
                href={slide.ctaLink}
                className="btn-primary text-base px-8 py-4"
                style={{
                  background: `linear-gradient(135deg, ${slide.accent}, ${slide.accent}cc)`,
                  boxShadow: `0 4px 20px ${slide.accent}40`,
                }}
              >
                {slide.cta} →
              </Link>
              <Link href={slide.secondCtaLink} className="btn-outline text-base px-8 py-4">
                {slide.secondCta}
              </Link>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8">
              {slide.stats.map((stat, i) => (
                <div key={i} className="text-center">
                  <p className="text-2xl font-bold font-display" style={{ color: slide.accent }}>
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate-500 uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right visual */}
          <div className={`hidden lg:flex justify-center items-center transition-all duration-300 ${animating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
            <div className="relative">
              {/* Main product showcase card */}
              <div className="relative w-[420px] h-[420px] cyber-border">
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-dark-700 to-dark-800 border border-white/10 overflow-hidden">
                  <img
                    src={`https://picsum.photos/seed/hero${current}/600/600`}
                    alt="Featured product"
                    className="w-full h-full object-cover opacity-80 hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 to-transparent" />

                  {/* Product label */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="glass rounded-xl p-4">
                      <p className="text-xs text-slate-400 mb-1">Featured Product</p>
                      <p className="text-white font-semibold font-display">
                        {current === 0 ? 'ASUS ROG Zephyrus G16' : current === 1 ? 'RTX 4090 Founders Edition' : 'Raspberry Pi 5 — 8GB'}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <span
                          className="text-xl font-bold font-display"
                          style={{ color: slide.accent }}
                        >
                          {current === 0 ? '$1,899.99' : current === 1 ? '$1,599.99' : '$89.99'}
                        </span>
                        <span className="badge bg-green-500/20 text-green-400 border border-green-500/30">In Stock</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating badges */}
                <div className="absolute -top-4 -right-4 w-16 h-16 rounded-2xl bg-accent-500 flex flex-col items-center justify-center shadow-accent animate-float">
                  <span className="text-white font-bold text-xs">UP TO</span>
                  <span className="text-white font-black text-lg font-display">21%</span>
                  <span className="text-white/80 text-xs">OFF</span>
                </div>

                <div className="absolute -bottom-4 -left-4 glass rounded-2xl px-4 py-3 border border-white/10">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-green-400 text-xs font-medium">10,000+ Happy Customers</span>
                  </div>
                </div>
              </div>

              {/* Decorative elements */}
              <div
                className="absolute -z-10 inset-0 rounded-3xl blur-3xl opacity-20 scale-110"
                style={{ background: slide.accent }}
              />
            </div>
          </div>
        </div>

        {/* Slide indicators */}
        <div className="flex items-center gap-3 mt-12">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`transition-all duration-300 rounded-full ${
                i === current
                  ? 'w-8 h-2'
                  : 'w-2 h-2 bg-slate-600 hover:bg-slate-400'
              }`}
              style={i === current ? { backgroundColor: slide.accent, boxShadow: `0 0 10px ${slide.accent}80` } : {}}
            />
          ))}
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" className="w-full" preserveAspectRatio="none">
          <path d="M0,60 C360,0 1080,60 1440,20 L1440,60 Z" fill="rgba(15,23,42,0.5)" />
        </svg>
      </div>
    </section>
  )
}
