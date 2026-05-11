// pages/about.js
import Link from 'next/link'
import Layout from '../components/layout/Layout'
import { storeConfig } from '../data/products'

const teamMembers = [
  {
    name: 'Ilias Mansour',
    role: 'Founder & CEO',
    bio: 'Tech enthusiast with 10+ years in the electronics industry. Started Ilias Tech to make premium tech accessible to everyone.',
    avatar: 'https://picsum.photos/seed/team1/200/200',
    social: { linkedin: '#', twitter: '#' },
  },
  {
    name: 'Sara El Amrani',
    role: 'Head of Operations',
    bio: 'Supply chain expert ensuring every order is fulfilled fast and perfectly. Obsessed with customer satisfaction.',
    avatar: 'https://picsum.photos/seed/team2/200/200',
    social: { linkedin: '#' },
  },
  {
    name: 'Youssef Khalid',
    role: 'Lead Tech Specialist',
    bio: 'PC builder and hardware guru. Helps customers choose the right components and builds custom rigs to spec.',
    avatar: 'https://picsum.photos/seed/team3/200/200',
    social: { twitter: '#' },
  },
  {
    name: 'Nadia Berrada',
    role: 'Customer Support Lead',
    bio: 'The friendly voice behind our WhatsApp support. Dedicated to solving every customer problem with a smile.',
    avatar: 'https://picsum.photos/seed/team4/200/200',
    social: { linkedin: '#' },
  },
]

const milestones = [
  { year: '2018', event: 'Ilias Tech founded in a small garage with 50 products.' },
  { year: '2019', event: 'First 1,000 customers served. Launched Arduino & Raspberry Pi section.' },
  { year: '2020', event: 'Expanded to gaming peripherals and custom PC builds.' },
  { year: '2021', event: 'Reached 5,000 customers. Moved to a dedicated warehouse.' },
  { year: '2022', event: 'Launched international shipping. Now serving 50+ countries.' },
  { year: '2023', event: '10,000+ happy customers. 500+ products in catalog.' },
  { year: '2024', event: 'Launched same-day local delivery and custom PC configurator.' },
]

const values = [
  {
    icon: '🎯',
    title: 'Quality First',
    desc: 'We stock only genuine, warranty-backed products from authorized distributors. No fakes, ever.',
    color: '#0ea5e9',
  },
  {
    icon: '💡',
    title: 'Expert Advice',
    desc: 'Our team are passionate tech enthusiasts who use the products we sell. Real advice from real people.',
    color: '#f97316',
  },
  {
    icon: '⚡',
    title: 'Fast Delivery',
    desc: 'Orders shipped same day when placed before 2PM. We know you can\'t wait to unbox your new gear.',
    color: '#8b5cf6',
  },
  {
    icon: '🤝',
    title: 'Customer Promise',
    desc: '30-day returns, real warranty support, and 24/7 WhatsApp help. We\'ve got your back, always.',
    color: '#22c55e',
  },
]

export default function AboutPage() {
  return (
    <Layout title="About Us" description="Learn about Ilias Tech — your trusted electronics and tech gadget store since 2018. Meet the team and our story.">

      {/* Hero */}
      <section className="relative bg-dark-800 border-b border-white/5 py-24 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-500/10 rounded-full blur-3xl" />

        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <p className="text-brand-400 font-medium uppercase tracking-widest text-sm mb-3">✦ Our Story</p>
          <h1 className="text-5xl sm:text-6xl font-bold font-display text-white mb-6">
            About <span className="text-gradient">Ilias Tech</span>
          </h1>
          <p className="text-slate-300 text-xl leading-relaxed mb-8 max-w-2xl mx-auto">
            We started with a simple mission: make premium technology accessible, affordable, and supported by people who actually understand it.
          </p>
          <div className="flex flex-wrap gap-6 justify-center">
            {[
              { value: '6+', label: 'Years in Business' },
              { value: '10K+', label: 'Happy Customers' },
              { value: '500+', label: 'Products' },
              { value: '50+', label: 'Countries Served' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-3xl font-black font-display text-brand-400">{stat.value}</p>
                <p className="text-slate-500 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-brand-400 font-medium uppercase tracking-widest text-sm mb-3">Our Mission</p>
              <h2 className="text-4xl font-bold font-display text-white mb-6">
                Technology for <span className="text-gradient">Everyone</span>
              </h2>
              <p className="text-slate-400 leading-relaxed mb-4">
                Founded in 2018, Ilias Tech grew from a passion project into one of the most trusted tech stores in the region. What started as selling Arduino kits and Raspberry Pi boards has expanded to a full catalog of laptops, gaming PCs, GPUs, peripherals, and electronic components.
              </p>
              <p className="text-slate-400 leading-relaxed mb-6">
                We believe everyone deserves access to quality technology — whether you're a student building your first PC, a professional upgrading your workstation, a gamer chasing the next FPS, or a maker bringing ideas to life with microcontrollers.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/shop" className="btn-primary">Shop Now</Link>
                <Link href="/contact" className="btn-outline">Contact Us</Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                'https://picsum.photos/seed/about1/400/300',
                'https://picsum.photos/seed/about2/400/300',
                'https://picsum.photos/seed/about3/400/300',
                'https://picsum.photos/seed/about4/400/300',
              ].map((img, i) => (
                <div key={i} className={`rounded-2xl overflow-hidden ${i === 0 ? 'col-span-2 h-48' : 'h-36'}`}>
                  <img
                    src={img}
                    alt={`About Ilias Tech ${i + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-dark-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-brand-400 font-medium uppercase tracking-widest text-sm mb-2">What Drives Us</p>
            <h2 className="text-4xl font-bold font-display text-white">Our <span className="text-gradient">Values</span></h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, i) => (
              <div key={i} className="card-dark p-7 text-center group hover:-translate-y-2 transition-all duration-300">
                <span
                  className="text-4xl w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 transition-all group-hover:scale-110"
                  style={{ background: `${val.color}15`, border: `1px solid ${val.color}25` }}
                >
                  {val.icon}
                </span>
                <h3 className="text-white font-bold font-display text-xl mb-3">{val.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-brand-400 font-medium uppercase tracking-widest text-sm mb-2">Since 2018</p>
            <h2 className="text-4xl font-bold font-display text-white">Our <span className="text-gradient">Journey</span></h2>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-brand-500/50 via-brand-500/20 to-transparent" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <div key={i} className="flex gap-6 items-start group">
                  <div className="w-16 shrink-0 text-right">
                    <span className="text-brand-400 font-bold font-display text-sm">{m.year}</span>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[27px] top-1.5 w-4 h-4 rounded-full border-2 border-brand-500 bg-dark-900 group-hover:bg-brand-500 transition-colors" />
                  </div>
                  <div className="flex-1 pb-2">
                    <p className="text-slate-300 text-sm leading-relaxed group-hover:text-white transition-colors">{m.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-dark-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-brand-400 font-medium uppercase tracking-widest text-sm mb-2">The People Behind the Store</p>
            <h2 className="text-4xl font-bold font-display text-white">Meet the <span className="text-gradient">Team</span></h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, i) => (
              <div key={i} className="card-dark p-6 text-center group hover:-translate-y-1 transition-all duration-300">
                <div className="relative w-20 h-20 mx-auto mb-4">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-full h-full rounded-full object-cover border-2 border-brand-500/30 group-hover:border-brand-500/70 transition-all"
                    onError={(e) => { e.target.src = `https://placehold.co/80/1e293b/0ea5e9?text=${member.name[0]}` }}
                  />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-dark-800" title="Available" />
                </div>
                <h3 className="text-white font-bold font-display text-lg">{member.name}</h3>
                <p className="text-brand-400 text-xs font-medium mb-3">{member.role}</p>
                <p className="text-slate-500 text-xs leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="p-10 rounded-3xl bg-gradient-to-r from-brand-900/40 via-dark-800 to-accent-600/20 border border-brand-800/30">
            <h2 className="text-4xl font-bold font-display text-white mb-4">
              Ready to <span className="text-gradient">Power Up?</span>
            </h2>
            <p className="text-slate-400 mb-8">
              Join 10,000+ satisfied customers. Shop our full range of tech products today.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/shop" className="btn-primary px-8 py-4 text-base">Browse Products</Link>
              <a
                href={`https://wa.me/${storeConfig.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-8 py-4 rounded-xl font-semibold bg-green-500/10 border border-green-500/20 text-green-400 hover:bg-green-500/20 transition-all"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Chat with Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
