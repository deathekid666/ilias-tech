// pages/404.js
import Link from 'next/link'
import Layout from '../components/layout/Layout'

export default function NotFoundPage() {
  return (
    <Layout title="404 — Page Not Found">
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="text-center">
          <div className="relative mb-8">
            <p className="text-[120px] sm:text-[180px] font-black font-display leading-none text-dark-700 select-none">
              404
            </p>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <p className="text-5xl mb-2">🔌</p>
                <p className="text-brand-400 font-bold font-display text-xl">Connection Lost</p>
              </div>
            </div>
          </div>
          <h1 className="text-3xl font-bold font-display text-white mb-3">
            Page Not Found
          </h1>
          <p className="text-slate-400 mb-8 max-w-md mx-auto">
            The page you're looking for doesn't exist or has been moved. Let's get you back on track.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/" className="btn-primary">Go Home</Link>
            <Link href="/shop" className="btn-outline">Browse Products</Link>
          </div>
        </div>
      </div>
    </Layout>
  )
}
