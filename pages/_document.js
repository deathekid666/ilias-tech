// pages/_document.js
import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#0a0f1a" />
        <meta name="description" content="Ilias Tech - Premium electronics, computers, PC components, gaming gear, Arduino, Raspberry Pi and tech gadgets. Shop the best tech at unbeatable prices." />
        <meta property="og:site_name" content="Ilias Tech" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <body className="bg-dark-900 text-slate-100">
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
