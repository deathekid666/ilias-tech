// components/home/PromoBanners.js
import Link from 'next/link'

const banners = [
  {
    tag: 'Limited Time',
    title: 'Gaming PC Deals',
    subtitle: 'Up to 21% off custom builds',
    description: 'Fully assembled, tested, and ready to ship. Choose from our pre-configured builds or contact us for a custom quote.',
    cta: 'Shop Gaming PCs',
    href: '/shop?category=gaming-pcs',
    image: 'https://picsum.photos/seed/banner1/800/500',
    gradient: 'from-purple-900/80 via-dark-900/60 to-dark-900',
    accent: '#8b5cf6',
    badge: 'FREE Assembly',
  },
  {
    tag: '🔌 Maker Zone',
    title: 'Arduino & Raspberry Pi',
    subtitle: 'Everything for your next project',
    description: 'Starter kits, sensors, components, and accessories. Perfect for beginners and experienced makers alike.',
    cta: 'Explore Maker Kits',
    href: '/shop?category=arduino',
    image: 'https://picsum.photos/seed/banner2/800/500',
    gradient: 'from-green-900/80 via-dark-900/60 to-dark-900',
    accent: '#22c55e',
    badge: 'Expert Support',
  },
]

const minibanners = [
  {
    icon: '🚚',
    title: 'Free Shipping',
    desc: 'On all orders above $100',
    color: '#0ea5e9',
  },
  {
    icon: '💵',
    title: 'Cash on Delivery',
    desc: 'Pay when your order arrives',
    color: '#f97316',
  },
  {
    icon: '🔄',
    title: '30-Day Returns',
    desc: 'Hassle-free return policy',
    color: '#22c55e',
  },
  {
    icon: '🔒',
    title: 'Secure Payment',
    desc: '256-bit SSL encryption',
    color: '#8b5cf6',
  },
]

export default function PromoBanners() {
  return (
    <section className="py-20 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Large promo banners */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {banners.map((banner, i) => (
            <Link key={i} href={banner.href} className="group block">
              <div className="relative rounded-3xl overflow-hidden h-64 cyber-border">
                {/* Background image */}
                <img
                  src={banner.image}
                  alt={banner.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-r ${banner.gradient}`} />

                {/* Content */}
                <div className="relative h-full flex flex-col justify-end p-8">
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className="badge text-white"
                      style={{ backgroundColor: `${banner.accent}90` }}
                    >
                      {banner.tag}
                    </span>
                    <span
                      className="badge bg-dark-800/80 border"
                      style={{ color: banner.accent, borderColor: `${banner.accent}40` }}
                    >
                      {banner.badge}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold font-display text-white mb-1">
                    {banner.title}
                  </h3>
                  <p style={{ color: banner.accent }} className="font-semibold mb-2">
                    {banner.subtitle}
                  </p>
                  <p className="text-slate-400 text-sm mb-4 max-w-xs">{banner.description}</p>

                  <span
                    className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-xl w-fit transition-all group-hover:gap-3"
                    style={{
                      backgroundColor: `${banner.accent}20`,
                      color: banner.accent,
                      border: `1px solid ${banner.accent}40`,
                    }}
                  >
                    {banner.cta} →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Mini banners / trust badges */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {minibanners.map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-4 p-5 rounded-2xl bg-dark-800 border border-white/5 hover:border-white/10 transition-all"
            >
              <span
                className="text-2xl w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${item.color}15`, border: `1px solid ${item.color}20` }}
              >
                {item.icon}
              </span>
              <div>
                <p className="text-white font-semibold text-sm">{item.title}</p>
                <p className="text-slate-500 text-xs mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
