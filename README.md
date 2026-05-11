# 🖥️ Ilias Tech — Premium Electronics E-Commerce Store

A complete, production-ready e-commerce website for **Ilias Tech** — a modern electronics, computers, gaming gear, and maker components store.

Built with **Next.js 14** + **Tailwind CSS** — responsive, dark-themed, and feature-packed.

---

## 🚀 Quick Start

### 1. Prerequisites
- Node.js 18+ installed
- npm or yarn

### 2. Install Dependencies
```bash
cd ilias-tech
npm install
```

### 3. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — the site will be live.

### 4. Build for Production
```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
ilias-tech/
├── components/
│   ├── home/
│   │   ├── HeroSection.js          # Homepage hero with rotating slides
│   │   ├── FeaturedProducts.js     # Featured products grid
│   │   ├── CategoriesSection.js    # Categories showcase
│   │   ├── PromoBanners.js         # Promo banners + trust badges
│   │   ├── ReviewsPreview.js       # Review cards on homepage
│   │   └── FAQPreview.js           # FAQ accordion on homepage
│   ├── layout/
│   │   ├── Layout.js               # Page wrapper with Head/Navbar/Footer
│   │   ├── Navbar.js               # Sticky responsive navbar
│   │   └── Footer.js               # Footer with newsletter + social links
│   ├── product/
│   │   └── ProductCard.js          # Reusable product card component
│   └── ui/
│       ├── WhatsAppButton.js       # Floating WhatsApp button
│       └── StarRating.js           # Star rating display component
├── context/
│   └── CartContext.js              # Global cart state management
├── data/
│   ├── products.js                 # 26 products + categories + storeConfig
│   ├── reviews.js                  # 12 fake customer reviews + stats
│   └── faq.js                      # 20 FAQ questions across 5 categories
├── pages/
│   ├── _app.js                     # Next.js app wrapper
│   ├── _document.js                # Next.js document
│   ├── index.js                    # Home page
│   ├── shop.js                     # Shop with filters/search/sort
│   ├── categories.js               # All categories page
│   ├── cart.js                     # Shopping cart
│   ├── checkout.js                 # Checkout with COD + 3-step form
│   ├── faq.js                      # Full FAQ page with search
│   ├── reviews.js                  # All reviews with stats
│   ├── contact.js                  # Contact form + social links + map
│   ├── about.js                    # About page with team + timeline
│   ├── 404.js                      # Custom 404 page
│   └── product/
│       └── [slug].js               # Dynamic product detail page
├── styles/
│   └── globals.css                 # Global styles + Tailwind directives
├── public/                         # Static assets (add favicon here)
├── tailwind.config.js              # Tailwind configuration
├── next.config.js                  # Next.js configuration
├── postcss.config.js               # PostCSS configuration
├── package.json                    # Dependencies
└── README.md                       # This file
```

---

## ⚙️ Configuration

### 🔧 Store Settings (`data/products.js`)
Edit the `storeConfig` object to customize your store:

```js
export const storeConfig = {
  name: 'Ilias Tech',
  whatsapp: '+212600000000',      // ← Your WhatsApp number
  email: 'contact@iliastech.com', // ← Your email
  phone: '+1 (555) 000-0000',     // ← Your phone
  address: '123 Tech Boulevard...', // ← Your address
  facebook: 'https://facebook.com/iliastech', // ← Facebook URL
  instagram: 'https://instagram.com/iliastech', // ← Instagram URL
  freeShippingThreshold: 100,      // Free shipping above this
  shippingCost: 9.99,
}
```

### 🎨 Brand Colors (`tailwind.config.js`)
The primary brand color is sky blue (`#0ea5e9`) and accent is orange (`#f97316`).
To change: edit the `brand` and `accent` color scales in `tailwind.config.js`.

### 🛍️ Products (`data/products.js`)
Each product has these fields:
```js
{
  id: 1,
  name: 'Product Name',
  slug: 'product-slug',       // URL: /product/product-slug
  category: 'laptops',        // Must match a category id
  price: 199.99,
  originalPrice: 249.99,      // Set same as price if no discount
  discount: 20,               // Percentage (0 if no discount)
  rating: 4.8,
  reviews: 127,
  stock: 10,
  badge: 'Best Seller',       // Small badge text (optional)
  badgeColor: '#0ea5e9',      // Badge background color
  image: 'https://...',       // Main product image URL
  images: ['...', '...'],     // Array of image URLs for gallery
  description: 'Full description...',
  specs: { Key: 'Value' },    // Object of specifications
  featured: true,             // Show in Featured section
  new: false,                 // Show "New" badge
}
```

### 📦 Adding Products
1. Open `data/products.js`
2. Add a new object to the `products` array
3. Follow the format above
4. The product will auto-appear in Shop, Categories, and search

### 📂 Adding Categories
1. Open `data/products.js`
2. Add to the `categories` array:
```js
{ id: 'headsets', name: 'Headsets', icon: '🎧', color: '#ec4899', description: 'Gaming & studio headsets' }
```
3. Use this `id` as `category` on your products

---

## 🌟 Features

| Feature | Details |
|--------|---------|
| 🏠 Home Page | Hero slider, featured products, categories, promo banners, reviews, FAQ, newsletter |
| 🛍️ Shop Page | Search, filter by category, price range, sort, in-stock toggle, sale toggle |
| 📦 Product Detail | Image gallery, specs table, related products, WhatsApp inquiry, add to cart |
| 🗂️ Categories | Visual category cards with product counts and price averages |
| 🛒 Cart | Quantity controls, remove items, order summary, WhatsApp order option |
| 💳 Checkout | 3-step form (Shipping → Payment → Review), COD, Card, PayPal UI |
| ⭐ Reviews | Star breakdown, filterable reviews, verified badges, helpful counter |
| ❓ FAQ | Searchable, categorized accordion FAQ |
| 📞 Contact | Contact form, Google Maps placeholder, all social links |
| ℹ️ About | Story, team, timeline, values |
| 📱 WhatsApp | Floating button + product-specific inquiry links |
| 🔍 SEO | Meta tags, OG tags, slug-based product URLs |
| 🌙 Dark Theme | Full dark electronics shop aesthetic |
| 📱 Responsive | Mobile-first, works on all devices |
| 🛒 Cart State | localStorage persistence across sessions |

---

## 🗺️ Google Maps Integration

In `pages/contact.js`, find the Maps placeholder section and replace with:
```jsx
<iframe 
  src="https://www.google.com/maps/embed?pb=YOUR_MAP_EMBED_URL" 
  width="100%" 
  height="208" 
  allowFullScreen 
  loading="lazy"
  className="border-0 w-full h-full"
/>
```

---

## 📸 Images

Product images use [picsum.photos](https://picsum.photos) with consistent seeds.
Replace any image URL in `data/products.js` with real product photos.

---

## 🚢 Deployment

### Vercel (Recommended — free)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload the .next folder or connect your Git repo to Netlify
```

### Self-hosted
```bash
npm run build
npm start
# Runs on port 3000 by default
```

---

## 📝 Customization Checklist

- [ ] Update `storeConfig` in `data/products.js` with real contact info
- [ ] Replace placeholder WhatsApp number with real number
- [ ] Add real Facebook and Instagram URLs
- [ ] Replace placeholder products with real product data and images
- [ ] Add Google Maps embed in `pages/contact.js`
- [ ] Add real favicon to `/public/favicon.ico`
- [ ] Set up email service for the contact form
- [ ] Configure payment gateway for checkout
- [ ] Add analytics (Google Analytics, Plausible, etc.)

---

## 🧑‍💻 Tech Stack

- **Framework**: Next.js 14 (Pages Router)
- **Styling**: Tailwind CSS 3
- **Animations**: CSS animations + transitions
- **State**: React Context API (Cart)
- **Notifications**: react-hot-toast
- **Icons**: Inline SVGs
- **Images**: next/image with picsum.photos

---

## 📄 License

MIT — Free to use and modify for personal and commercial projects.

---

Built with ❤️ for **Ilias Tech** — *Power Your World with Premium Tech*
