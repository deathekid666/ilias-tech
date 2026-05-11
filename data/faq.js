// data/faq.js
// ============================================================
// FAQ DATA - Edit questions and answers here
// ============================================================

export const faqs = [
  // ===== ORDERS & SHIPPING =====
  {
    id: 1,
    category: 'Orders & Shipping',
    question: 'How long does shipping take?',
    answer: 'Standard shipping takes 3-5 business days within the continental US. Express shipping (1-2 business days) is available at checkout for an additional fee. International orders typically take 7-14 business days depending on the destination country and customs processing.',
  },
  {
    id: 2,
    category: 'Orders & Shipping',
    question: 'Do you offer free shipping?',
    answer: 'Yes! We offer free standard shipping on all orders over $100. Orders below $100 have a flat shipping rate of $9.99. Free shipping is automatically applied at checkout when your order qualifies.',
  },
  {
    id: 3,
    category: 'Orders & Shipping',
    question: 'Can I track my order?',
    answer: 'Absolutely. Once your order is shipped, you will receive an email with your tracking number and a link to track your package in real time. You can also check your order status by logging into your account on our website.',
  },
  {
    id: 4,
    category: 'Orders & Shipping',
    question: 'Do you ship internationally?',
    answer: 'Yes, we ship to over 50 countries worldwide. International shipping rates and estimated delivery times are calculated at checkout based on your location. Please note that customs fees and import duties may apply depending on your country\'s regulations.',
  },
  {
    id: 5,
    category: 'Orders & Shipping',
    question: 'Can I change or cancel my order after placing it?',
    answer: 'Orders can be modified or cancelled within 1 hour of placement. After that window, your order enters our fulfillment system and changes become difficult. Please contact us immediately via WhatsApp or email if you need to make changes.',
  },

  // ===== PAYMENT =====
  {
    id: 6,
    category: 'Payment',
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards (Visa, Mastercard, American Express), PayPal, Apple Pay, Google Pay, and Cash on Delivery (COD) for eligible locations. All online payments are secured with 256-bit SSL encryption.',
  },
  {
    id: 7,
    category: 'Payment',
    question: 'Is Cash on Delivery available?',
    answer: 'Yes! Cash on Delivery (COD) is available for most locations within the US. You can select this option at checkout. Please have the exact amount ready when your order arrives. Note that a small COD handling fee of $2.99 may apply.',
  },
  {
    id: 8,
    category: 'Payment',
    question: 'Is my payment information secure?',
    answer: 'Your security is our top priority. We use industry-standard 256-bit SSL encryption for all transactions. We never store your full credit card details on our servers. All payments are processed through PCI DSS compliant payment gateways.',
  },
  {
    id: 9,
    category: 'Payment',
    question: 'Do you offer installment or buy-now-pay-later options?',
    answer: 'Yes! We partner with Klarna and Afterpay to offer flexible payment options. You can split your purchase into 4 interest-free payments. This option is available at checkout for orders between $50 and $2,000.',
  },

  // ===== RETURNS & WARRANTY =====
  {
    id: 10,
    category: 'Returns & Warranty',
    question: 'What is your return policy?',
    answer: 'We offer a 30-day hassle-free return policy on all items. Products must be returned in their original packaging, unused, and in the same condition you received them. To initiate a return, contact our support team and we\'ll provide a prepaid return label.',
  },
  {
    id: 11,
    category: 'Returns & Warranty',
    question: 'What if my product arrives damaged or defective?',
    answer: 'If you receive a damaged or defective product, please contact us within 48 hours of delivery with photos of the damage. We\'ll arrange an immediate replacement or full refund at no cost to you. This is covered under our product guarantee.',
  },
  {
    id: 12,
    category: 'Returns & Warranty',
    question: 'How long does the warranty last?',
    answer: 'Warranty periods vary by product and manufacturer. Most electronics carry a 1-year manufacturer warranty, while some products like PSUs can have up to 10 years. Warranty details are listed on each product page under "Specifications". We also assist with warranty claims.',
  },
  {
    id: 13,
    category: 'Returns & Warranty',
    question: 'Can I return a product I built into my PC?',
    answer: 'Unfortunately, components that have been installed and used cannot be returned unless they are defective. Defective installed components are covered under manufacturer warranty. Please test components before full installation when possible.',
  },

  // ===== PRODUCTS =====
  {
    id: 14,
    category: 'Products',
    question: 'Are all your products genuine and authentic?',
    answer: 'Yes, 100%. We are an authorized retailer for all brands we carry. Every product is sourced directly from manufacturers or official distributors. We provide original manufacturer warranties on all products. Counterfeit goods are never sold on our platform.',
  },
  {
    id: 15,
    category: 'Products',
    question: 'Do you offer PC building services?',
    answer: 'Absolutely! Our expert technicians can build a custom PC tailored to your budget and needs. Whether you want a gaming rig, workstation, or home server, we handle everything from component selection to cable management and testing. Contact us for a custom quote.',
  },
  {
    id: 16,
    category: 'Products',
    question: 'Can I get help choosing the right product?',
    answer: 'Of course! Our tech support team is available via WhatsApp, email, and phone to help you choose the right products. We can help with compatibility checks, build recommendations, and budget planning. Just reach out and we\'ll guide you.',
  },
  {
    id: 17,
    category: 'Products',
    question: 'Do you price match?',
    answer: 'Yes! If you find the same product at a lower price from an authorized retailer, we\'ll match it. Simply send us a screenshot or link to the competitor\'s listing. Price matching is subject to verification and excludes third-party marketplace listings.',
  },

  // ===== TECHNICAL SUPPORT =====
  {
    id: 18,
    category: 'Technical Support',
    question: 'Do you offer technical support after purchase?',
    answer: 'Yes! We provide post-purchase technical support for all products bought from us. Our team can help with installation guides, driver updates, compatibility issues, and troubleshooting. Support is available via WhatsApp, email, and our support ticket system.',
  },
  {
    id: 19,
    category: 'Technical Support',
    question: 'I bought an Arduino/Raspberry Pi — can you help me with my project?',
    answer: 'We love maker projects! Our team includes experienced hobbyists who can help with basic project guidance, component selection, and code troubleshooting. Join our community Discord for peer-to-peer help on more complex projects.',
  },
  {
    id: 20,
    category: 'Technical Support',
    question: 'How do I contact support?',
    answer: 'You can reach us via WhatsApp (fastest response), email at contact@iliastech.com, or by phone during business hours (Mon-Fri 9AM-6PM EST). For technical issues, please include your order number, product name, and a description of the problem.',
  },
]

export const faqCategories = [...new Set(faqs.map(f => f.category))]
