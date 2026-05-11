// components/layout/Layout.js
import Navbar from './Navbar'
import Footer from './Footer'
import WhatsAppButton from '../ui/WhatsAppButton'
import Head from 'next/head'

export default function Layout({ children, title, description }) {
  const pageTitle = title ? `${title} | Ilias Tech` : 'Ilias Tech — Premium Electronics & Tech Store'
  const pageDesc = description || 'Shop computers, PC components, gaming gear, Arduino, Raspberry Pi, sensors and tech gadgets at Ilias Tech. Fast shipping. Cash on Delivery.'

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
      </Head>
      <div className="min-h-screen flex flex-col bg-dark-900">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </>
  )
}
