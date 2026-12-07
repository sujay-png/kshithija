// src/data/seo.ts
// Centralized SEO Configuration & Dynamic Metadata Generator for Kshithija Enterprises
// Titles & Descriptions synced word-for-word from https://kshithija.in/

export interface SeoMeta {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  exactTitle?: boolean;
  canonical: string;
  image: string;
  imageAlt?: string;
  keywords: string[];
  robots: string;
  type: 'website' | 'article' | 'product';
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  price?: string | number;
  currency?: string;
  availability?: string;
  jsonLd?: Record<string, any> | Record<string, any>[];
}

export interface SiteConfig {
  siteName: string;
  siteUrl: string;
  defaultTitle: string;
  titleSuffix: string;
  defaultDescription: string;
  defaultImage: string;
  defaultKeywords: string[];
  locale: string;
  twitterHandle: string;
  organization: {
    name: string;
    legalName: string;
    url: string;
    logo: string;
    phone: string;
    email: string;
    address: {
      streetAddress: string;
      addressLocality: string;
      addressRegion: string;
      postalCode: string;
      addressCountry: string;
    };
    socialLinks: string[];
    priceRange: string;
  };
}

export const siteConfig: SiteConfig = {
  siteName: 'Kshithija Enterprises',
  siteUrl: 'https://kshithija.in',
  defaultTitle: 'Ayurvedic wellness and vitality supplements Mangaluru | kshithija',
  titleSuffix: 'Kshithija Enterprises',
  defaultDescription:
    '100% natural ayurvedic wellness and vitality supplements by trusted partner Kshithija enterprises offering 100% natural products for health and wellness needs.',
  defaultImage: 'https://kshithija.in/wp-content/uploads/2025/11/kshithija-posters-31-e1787741341677.webp',
  defaultKeywords: [
    'Natural products Mangaluru',
    'Kshithija Enterprises',
    '100% natural wellness products',
    'plant-based skincare India',
    'aloe vera skin cream Mangalore',
    'natural vitalizer oil',
    'chaithanya 2000 plus energy supplement',
    'sugar free natural vitality',
    'chemical free moisturizers',
    'clean beauty Karnataka',
  ],
  locale: 'en_US',
  twitterHandle: '@kshithija_in',
  organization: {
    name: 'Kshithija Enterprises',
    legalName: 'Kshithija Enterprises Mangaluru',
    url: 'https://kshithija.in',
    logo: 'https://kshithija.in/wp-content/uploads/2025/11/kshithija-1.png',
    phone: '+91 7975310662',
    email: 'kshithijamlr@gmail.com',
    address: {
      streetAddress: '1st Cross Rd, opposite Ananya Apartment, West Road',
      addressLocality: 'Mangaluru',
      addressRegion: 'Karnataka',
      postalCode: '575003',
      addressCountry: 'India',
    },
    socialLinks: [
      'https://www.facebook.com/profile.php?id=61586210368954',
      'https://www.instagram.com/kshithija_enterprises',
    ],
    priceRange: '₹99 - ₹4050',
  },
};

/**
 * Exact reference SEO map for static pages (synced word-for-word from https://kshithija.in/)
 */
export const pageSeoMap: Record<string, Partial<SeoMeta>> = {
  '/': {
    title: 'Ayurvedic wellness and vitality supplements Mangaluru | kshithija',
    description:
      '100% natural ayurvedic wellness and vitality supplements by trusted partner Kshithija enterprises offering 100% natural products for health and wellness needs.',
    keywords: [
      'Ayurvedic wellness Mangaluru',
      'vitality supplements',
      'Kshithija Enterprises',
      'aloe vera skin cream',
      'plant-based cosmetics',
      'herbal healing vasel',
    ],
    type: 'website',
    robots: 'follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large',
  },
  '/products': {
    title: 'Natural beauty products manufacturers | Kshithija',
    description:
      'Leading natural beauty products manufacturers, Kshithija delivers safe, eco-friendly, and herbal formulations',
    keywords: [
      'buy natural products online',
      'natural face cream',
      'hair vitalizer oil',
      'chaithanya 2000 plus',
      'kshithija store',
    ],
    type: 'website',
    robots: 'follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large',
  },
  '/beauty': {
    title: 'Natural personal care products from botanicals | kshithija',
    description:
      'Natural personal care products made from 100% natural botanicals which are chemical free and no side effects | Shop now with kshithija enterprises.',
    keywords: ['clean beauty products', 'aloe vera skin cream', 'paraben free moisturizer', 'botanical skincare India'],
    type: 'website',
    robots: 'follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large',
  },
  '/wellness': {
    title: 'Lab Tested, 100% Natural wellness Products',
    description:
      'Enhance your wellness products journey with lab-tested natural products designed to support a healthy lifestyle.',
    keywords: ['vitality supplement', 'natural rasayana', 'sugar free vitality', 'pure natural honey', 'energy supplement'],
    type: 'website',
    robots: 'follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large',
  },
  '/wellness-products': {
    title: 'Lab Tested, 100% Natural wellness Products',
    description:
      'Enhance your wellness products journey with lab-tested natural products designed to support a healthy lifestyle.',
    type: 'website',
    robots: 'follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large',
  },
  '/blogs': {
    title: 'Natural Beauty and Wellness | natural skincare manufacturers',
    description:
      'natural skincare manufacturers creating organic, herbal, and chemical-free skincare solutions for modern life',
    keywords: ['natural skincare blog', 'natural hair care tips', 'aloe vera benefits', 'botanical wisdom'],
    type: 'website',
    robots: 'follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large',
  },
  '/blog': {
    title: 'Natural Beauty and Wellness | natural skincare manufacturers',
    description:
      'natural skincare manufacturers creating organic, herbal, and chemical-free skincare solutions for modern life',
    keywords: ['natural skincare blog', 'natural hair care tips', 'aloe vera benefits', 'botanical wisdom'],
    type: 'website',
    canonical: 'https://kshithija.in/blog',
    robots: 'follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large',
  },
  '/contact': {
    title: 'Natural Products - Contact kshithija Enterprises',
    description:
      'contact kshithija for product inquiries, bulk orders, sustainable packaging solutions, and customer support across India.',
    keywords: ['contact kshithija', 'mangaluru store location', 'natural products store contact', 'order support'],
    type: 'website',
    robots: 'follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large',
  },
  '/contact-us': {
    title: 'Natural Products - Contact kshithija Enterprises',
    description:
      'contact kshithija for product inquiries, bulk orders, sustainable packaging solutions, and customer support across India.',
    type: 'website',
    robots: 'follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large',
  },
  '/testimonials': {
    title: 'Real Customer Stories & Verified Reviews | Kshithija Enterprises',
    description:
      'Read verified customer feedback and real experiences from families across India using Kshithija natural skincare and wellness formulations.',
    type: 'website',
    robots: 'follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large',
  },
  '/career': {
    title: 'Organic Skin Care Products | Natural Beauty Solutions',
    description:
      'Discover premium organic skin care products made with natural, herbal ingredients. Organic Skin Care Products | Natural Beauty Solutions',
    type: 'website',
    robots: 'follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large',
  },
  '/affiliate-registration': {
    title: 'Affiliate Registration - Kshithija Enterprises',
    description:
      'Join the Kshithija affiliate partner program. Share authentic plant-based wellness and skincare formulations while earning generous referral rewards.',
    keywords: ['affiliate registration', 'natural products affiliate program', 'earn referral rewards', 'kshithija partner'],
    type: 'website',
    robots: 'follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large',
  },
  '/affiliate-dashboard': {
    title: 'Affiliate dashboard - Kshithija Enterprises',
    description: 'Log in to track referral clicks, rewards, promotional affiliate links, and partner performance.',
    type: 'website',
    robots: 'noindex, follow',
  },
  '/affiliate-login': {
    title: 'Affiliate Partner Login | Kshithija Enterprises',
    description: 'Secure partner portal login for registered Kshithija affiliate ambassadors.',
    type: 'website',
    robots: 'noindex, follow',
  },
  '/dashboard': {
    title: 'My Account - Kshithija Enterprises',
    description: 'Manage your active orders, delivery addresses, and personal profile in one secure customer portal.',
    type: 'website',
    robots: 'noindex, follow',
  },
  '/orders': {
    title: 'My Orders & Shipment Tracking | Kshithija Enterprises',
    description: 'View order status, Blue Dart courier AWB tracking, and download official GST tax invoices.',
    type: 'website',
    robots: 'noindex, follow',
  },
  '/cart': {
    title: 'Cart - Kshithija Enterprises',
    description: 'Review your selected botanical formulations and calculate instant discounts before checkout.',
    type: 'website',
    robots: 'noindex, follow',
  },
  '/viewcart': {
    title: 'Cart - Kshithija Enterprises',
    description: 'Review your selected botanical formulations and calculate instant discounts before checkout.',
    type: 'website',
    robots: 'noindex, follow',
  },
  '/checkout': {
    title: 'Checkout - Kshithija Enterprises',
    description: 'Complete your order with secure UPI, Cards, NetBanking via Razorpay or Cash on Delivery.',
    type: 'website',
    robots: 'noindex, follow',
  },
  '/login': {
    title: 'Customer Sign In | Kshithija Enterprises',
    description: 'Sign in to access your orders, saved addresses, and exclusive member discounts.',
    type: 'website',
    robots: 'noindex, follow',
  },
  '/forgotpassword': {
    title: 'Reset Your Password | Kshithija Enterprises',
    description: 'Securely recover access to your Kshithija customer account with your registered email or username.',
    type: 'website',
    robots: 'noindex, follow',
  },
  '/my-account/lost-password': {
    title: 'Reset Your Password | Kshithija Enterprises',
    description: 'Securely recover access to your Kshithija customer account with your registered email or username.',
    type: 'website',
    robots: 'noindex, follow',
  },
  '/addresses': {
    title: 'Delivery Addresses | Kshithija Enterprises',
    description: 'Manage your primary billing and doorstep shipping addresses for quick checkout.',
    type: 'website',
    robots: 'noindex, follow',
  },
  '/delivery-addresses': {
    title: 'Delivery Addresses | Kshithija Enterprises',
    description: 'Manage your primary billing and doorstep shipping addresses for quick checkout.',
    type: 'website',
    robots: 'noindex, follow',
  },
  '/account-details': {
    title: 'Account Details | Kshithija Enterprises',
    description: 'Update your customer profile, contact information, and security preferences.',
    type: 'website',
    robots: 'noindex, follow',
  },
  '/my-account/edit-account': {
    title: 'Account Details | Kshithija Enterprises',
    description: 'Update your customer profile, contact information, and security preferences.',
    type: 'website',
    robots: 'noindex, follow',
  },
};

/**
 * Exact reference SEO map for all product pages (synced word-for-word from https://kshithija.in/product/*)
 */
export const productSeoMap: Record<
  string,
  { title: string; description: string; ogTitle?: string; ogDescription?: string }
> = {
  'grow-hair-30-g': {
    title: 'Natural Anti Dandruff Hair Cream For Itchy Sclap | Kshithija',
    description:
      '100% natural anti Dandruff Hair Cream controls itch & flakes. Lemon, Aloe & 6 botanicals control Malassezia fungus. Lab-tested for sensitive scalp.',
  },
  'chaithanya-2000-plus-without-sugar': {
    title: 'Natural Wellness Products for Everyday Health & Vitality',
    description:
      'Natural Wellness Products for daily vitality. Rich in antioxidants, 100% natural ingredients without sugar traditionally inspired natural food supplement.',
  },
  'chaithanya-2000-plus': {
    title: 'Natural Wellness for Healthy Life | Kshithija',
    description:
      "Shop Kshithija's 100% natural wellness- honey, herbal creams & supplements Lab-tested, chemical-free, Ayurvedic.",
  },
  'kshithija-pure-honey': {
    title: 'Buy Pure Honey Online | 100% Natural | Kshithija |',
    description:
      'Buy pure, honey online unprocessed honey from Kshithija Enterprises Mangalore. Natural, hygienically packed.',
  },
  vasel: {
    title: 'Natural Healing Cream for Cuts & Fungal Infection | Kshithija',
    description:
      'Natural healing cream for cuts, fungal infection & dry cracks. No petroleum jelly, no mineral oil. Safe for all skin.',
  },
  'vishaka-aloe-vera-multipurpose-skin-cream-80g': {
    title: 'Aloe vera multipurpose skin cream for humid climate | Kshithija',
    description:
      'aloe vera multipurpose skin cream for humid climate with Vishaka All Day Smart Aloe Vera Skin Cream. Fast-absorbing, non greasy & easy to use with no added chemicals.',
    ogTitle: 'Day & Night Cream for Everyday Skin Care',
    ogDescription:
      'All Day Smart Cream is a completely natural, all-season face & skin cream crafted to nourish, repair, and protect your skin throughout the day.',
  },
  'best-anti-dandruff-hair-cream': {
    title: 'Natural Hair Growth Cream | Reduce Hair Fall Naturally',
    description:
      'Looking for a solution for hair fall? Natural Hair Growth Cream nourishes the scalp, strengthens roots, and supports hair growth naturally.',
  },
};

/**
 * Exact reference SEO map for all blog posts (synced word-for-word from https://kshithija.in/blog/*)
 */
export const blogSeoMap: Record<string, { title: string; description: string }> = {
  'best-chemical-free-moisturizer': {
    title: 'Buy the Best Chemical-Free Moisturizer in managlore | Kshithija',
    description:
      'Perfect chemical free moisturizer for your all day care. Discover trusted Mangaluru suppliers, evaluate product features, and get the latest quotes all in one place.',
  },
  'best-face-cream-for-oily-skin': {
    title: 'Best Face Cream for Oily Skin | Kshithija',
    description:
      'Discover the best cream for oily skin. Our lightweight, non-comedogenic botanical formula hydrates without clogging pores. Shop Kshithija today!',
  },
  'day-and-night-cream-for-dry-skin-routine': {
    title: 'Best Day and Night Cream for Dry Skin Routine | Kshithija',
    description:
      "Looking for a day and night cream for dry skin? Simplify your routine with Kshithija's natural cream that hydrates by day and repairs your skin by night.",
  },
  'skin-barrier-repair-cream': {
    title: 'Skin Barrier Repair Cream: Why It Matters | Kshithija',
    description:
      'Discover why your skin barrier matters and how All Day Multipurpose Cream works as a natural skin barrier repair cream for daily protection.',
  },
  'how-to-build-a-natural-hair-care-routine-with-kshithija-grow-hair': {
    title: 'Best Natural Hair Care Products in Mangalore | Kshithija',
    description:
      'Struggling with hair fall in coastal humidity? Discover the best natural hair care products in Mangalore with Kshithija Grow Hair Cream. 100% chemical-free.',
  },
  'sugar-free-natural-energy-supplement': {
    title: 'Sugar-Free Natural Energy Supplement for Lasting Stamina',
    description:
      'Discover our sugar-free natural energy supplement. Formulated with nuts, millets, and Ashwagandha for real strength, stamina, and recovery. Shop now!',
  },
  'improve-scalp-health-naturally': {
    title: 'Improve Scalp Health Naturally & Reduce Inflammation',
    description:
      'Discover natural ways to improve scalp health and reduce inflammation with soothing ingredients and daily habits that protect your scalp long-term.',
  },
  'natural-hair-growth-cream-for-hair-fall': {
    title: 'Best Natural Hair Growth Cream for Hair Fall Control | Kshithija',
    description:
      "Stop hair fall and nourish your scalp with Kshithija's natural hair growth cream. Discover a chemical-free, botanical solution for stronger, thicker hair.",
  },
  'all-day-smart-cream-benefits': {
    title: 'Botanical All Day Smart Cream by Kshithija',
    description:
      "Learn how Kshithija's Botanical All Day Smart Cream hydrates, repairs, and protects your skin with powerful botanical ingredients",
  },
  'natural-wellness-products-to-better-every-day': {
    title: 'Natural Health Products to Boost Daily Wellness | Kshithija',
    description:
      'Discover how natural health products from Kshithija support better sleep, steady energy, and stronger immunity. Explore our chemical-free wellness range!',
  },
  'benefits-of-plant-based-personal-care-products': {
    title: 'Plant-Based Personal Care Products: Benefits for Skin & Hair | Kshithija',
    description:
      'Discover the benefits of plant-based personal care products, from eco-friendly beauty solutions for healthier skin and hair.',
  },
  'best-botanical-skincare-products': {
    title: 'Organic Skincare Products | Perfect Botanical Skincare | Kshithija',
    description:
      'Discover premium organic skincare products and pure herbal skin care formulated for naturally glowing skin. Shop gentle, plant-based remedies at Kshithija today!',
  },
  'what-are-botanical-skincare-products-and-why-are-they-used': {
    title: 'Why botanical products Are Becoming Popular | kshithija',
    description:
      'Learn the benefits of plant-based ingredients and discover what botanical products are, how they work, for healthy skin.',
  },
  'why-choose-natural-beauty-products-for-better-skin-health': {
    title: 'Natural Beauty Products for Better Skin Health: Why Switch Now',
    description:
      'hy natural beauty products are better for your skin. Explore the benefits of organic beauty products, and chemical-free skincare,',
  },
  'best-natural-moisturizers-for-every-skin-type': {
    title: 'Natural Moisturizer for Healthy & Glowing Skin | kshithija.in',
    description:
      'Discover the best natural moisturizer for soft, healthy, and glowing skin. Made with natural and plant-based ingredients.',
  },
  'how-natural-skincare-benefits-health-and-beauty': {
    title: 'Natural Skincare for Holistic Health & Glowing Beauty | Kshithija',
    description:
      'Discover how natural skincare and organic skincare can transform your skin and overall wellness. AloeVera for glowing skin with Kshithija.',
  },
  'ultimate-anti-aging-skin-care-routine-with-natural-ingredients': {
    title: 'Ultimate Anti Aging Skin Care Routine with Natural Ingredients',
    description:
      'Learn Anti aging skin care routine, effective skin tightening remedies, and simple ways to achieve glowing skin naturally.',
  },
  'prevent-face-tanning-mangalore': {
    title: 'Best Ways to prevent tanning on face',
    description:
      'Discover effective sun tanning tips, how to prevent tanning on face, and proven ways for how to protect skin from sun tan using natural skincare.',
  },
  'natural-benefits-of-aloe-vera-for-skin-and-hair': {
    title: 'aloe vera uses | Top Benefits of Aloe Vera for Skin and Hair',
    description:
      'Aloe vera uses and related product benefits for skin and hair. Learn the benefits of aloe vera gel for hydration, soothing, and glowing skin.',
  },
  'best-remedy-for-dry-skin-summer': {
    title: 'The Best Remedy for Dry Skin in Summer (Natural Solutions)',
    description:
      'Struggling with dry, flaky skin in the heat? Discover the best remedy for dry skin in summer, featuring hydrating botanical ingredients and chemical-free care.',
  },
  'natural-skincare-sensitive-skin': {
    title: 'Best Natural Skincare for Sensitive Skin | Kshithija',
    description:
      'Struggling with redness or irritation? Discover the best skincare for sensitive skin, featuring aloe vera gel and the perfect dry sensitive skin care routine.',
  },
  'best-natural-weight-gain-powder-for-lasting-results': {
    title: 'Best Weight Gain Powder for Lasting & Healthy Results',
    description:
      'Discover weight gain powder for lasting results. Learn how to gain healthy weight safely with the right nutrition and muscle-building support.',
  },
  'what-causes-acne-breakouts': {
    title: 'What Causes Acne? 5 Main Reasons & How to Prevent Breakouts',
    description:
      'Discover what causes acne breakouts, from hormones and excess oil to chemical skincare. Learn natural, botanical ways to get clear skin today.',
  },
  'harmful-chemicals-to-avoid-in-skincare': {
    title: 'Skincare | What Harmful Chemicals Should You Avoid in Skincare Products?',
    description:
      'Discover which harmful chemicals you should avoid in skincare products to protect your health, especially if you need hydrating skincare products for dry skin.',
  },
  'why-plant-based-skincare-is-better-than-chemical-based-products': {
    title: 'plant based products | Why Plant-Based The Best Choice',
    description:
      'plant based products skincare is better than chemical-based products. Learn how natural ingredients help repair, nourish, and protect your skin.',
  },
  'how-plant-based-skincare-helps-repair-skin-damage': {
    title: 'Best Acne Treatment Cream for Clear Skin | Natural Products',
    description:
      "Looking for the best acne treatment cream? Discover how Kshithija's plant-based, chemical-free skincare repairs skin damage, reduces pimples, and fades acne scars.",
  },
  'how-natural-skincare-suits-every-skin-type': {
    title: 'How natural skincare for all skin types adapts to Oily, Dry & Sensitive Skin',
    description:
      'natural skincare for all skin types works for all skin types oily, dry, combination, and sensitive. Discover how chemical-free, botanical formulas restore skin health naturally.',
  },
  'top-benefits-of-using-a-natural-hair-cream-daily': {
    title: 'Top Benefits of Using Natural Hair Cream Daily | Hair Care',
    description:
      'Discover the top benefits of using natural hair cream daily: deep hydration, frizz control, anti-dandruff relief, shine & growth.',
  },
  'why-choose-natural-skincare-products-for-dry-skin': {
    title: 'Best Natural Skincare Products for Dry Skin | Kshithija',
    description:
      "Discover why natural skincare products for dry skin are the best choice for deep hydration. Learn how Kshithija's chemical-free, lab-tested formulas restore your skin's moisture.",
  },
  'how-to-switch-to-organic-skincare': {
    title: 'Face Cream | How to Switch to Organic Skincare & Choose a Natural Face Cream',
    description:
      'Learn how to transition to chemical-free skincare. Discover the right natural face cream for glowing skin and build a plant-based routine with Kshithija.',
  },
  'benefits-of-chemical-free-skincare': {
    title: 'Benefits of Chemical Free Skincare | kshithija',
    description:
      '100% natural skincare and avoid harsh chemicals. Explore the skin, health, and environmental Benefits of Chemical Free Skincare products.',
  },
  'plant-based-vs-chemical-skincare-mangalore': {
    title: 'plant-based vs chemical skincare Mangalore | Kshithija',
    description:
      "Wondering why plant-based skincare is better than chemical-based products? Discover plant-based vs chemical skincare products in Mangalore's humidity.",
  },
  'benefits-of-herbal-skincare': {
    title: 'herbal skincare benefits coastal climate | Kshithija',
    description:
      'Discover the real benefits of herbal skincare benefits coastal climate. Learn how our lab-tested, petroleum-free botanical creams protect your skin in coastal climates',
  },
  'chemical-free-skincare-for-humid-climates': {
    title: 'chemical-free skincare for humid climates is Crucial for Coastal Climates | Kshithija',
    description:
      'Struggling with sensitive skin in humid, coastal weather? Learn why chemical-free skincare for humid climates formulated in Mangaluru is your best defense.',
  },
};

/**
 * Format title with standard suffix unless already present
 */
export function formatTitle(title?: string): string {
  if (!title || !title.trim()) {
    return siteConfig.defaultTitle;
  }
  const clean = title.trim();
  if (clean.toLowerCase().includes('kshithija')) {
    return clean;
  }
  return `${clean} | ${siteConfig.titleSuffix}`;
}

/**
 * Clean path helper to match static map
 */
function normalizePath(pathname: string): string {
  if (!pathname || pathname === '') return '/';
  let clean = pathname.replace(/\/+$/, '');
  if (!clean.startsWith('/')) clean = '/' + clean;
  return clean || '/';
}

/**
 * Core dynamic SEO resolver used across Next.js buildMetadata
 */
export function getPageSeo(pathname: string, custom?: Partial<SeoMeta>): SeoMeta {
  const path = normalizePath(pathname);
  const matchedConfig = pageSeoMap[path] || {};

  const hasExactCustomTitle = Boolean(custom?.exactTitle && custom?.title?.trim());
  const rawTitle = custom?.title || matchedConfig.title || siteConfig.defaultTitle;
  const title =
    hasExactCustomTitle || (!custom?.title && Boolean(matchedConfig.title))
      ? rawTitle.trim()
      : formatTitle(rawTitle);

  const description =
    custom?.description?.trim() ||
    matchedConfig.description ||
    siteConfig.defaultDescription;

  const canonical =
    custom?.canonical ||
    matchedConfig.canonical ||
    `${siteConfig.siteUrl}${path === '/' ? '' : path}`;

  const image =
    custom?.image ||
    matchedConfig.image ||
    siteConfig.defaultImage;

  const imageAlt =
    custom?.imageAlt ||
    matchedConfig.imageAlt ||
    title;

  const keywords = Array.from(
    new Set([
      ...(custom?.keywords || []),
      ...(matchedConfig.keywords || []),
      ...siteConfig.defaultKeywords,
    ])
  );

  const robots =
    custom?.robots ||
    matchedConfig.robots ||
    'follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large';

  const type = custom?.type || matchedConfig.type || 'website';

  const jsonLd = custom?.jsonLd || [
    {
      '@context': 'https://schema.org',
      '@type': ['HealthAndBeautyBusiness', 'Organization'],
      '@id': `${siteConfig.siteUrl}/#organization`,
      name: siteConfig.organization.name,
      legalName: siteConfig.organization.legalName,
      url: siteConfig.siteUrl,
      logo: {
        '@type': 'ImageObject',
        '@id': `${siteConfig.siteUrl}/#logo`,
        url: siteConfig.organization.logo,
        caption: siteConfig.organization.name,
      },
      image: siteConfig.defaultImage,
      telephone: siteConfig.organization.phone,
      email: siteConfig.organization.email,
      priceRange: siteConfig.organization.priceRange,
      sameAs: siteConfig.organization.socialLinks,
      address: {
        '@type': 'PostalAddress',
        streetAddress: siteConfig.organization.address.streetAddress,
        addressLocality: siteConfig.organization.address.addressLocality,
        addressRegion: siteConfig.organization.address.addressRegion,
        postalCode: siteConfig.organization.address.postalCode,
        addressCountry: siteConfig.organization.address.addressCountry,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${siteConfig.siteUrl}/#website`,
      url: siteConfig.siteUrl,
      name: siteConfig.siteName,
      publisher: {
        '@id': `${siteConfig.siteUrl}/#organization`,
      },
      potentialAction: {
        '@type': 'SearchAction',
        target: `${siteConfig.siteUrl}/products?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
  ];

  return {
    title,
    description,
    ogTitle: custom?.ogTitle || matchedConfig.ogTitle,
    ogDescription: custom?.ogDescription || matchedConfig.ogDescription,
    canonical,
    image,
    imageAlt,
    keywords,
    robots,
    type,
    publishedTime: custom?.publishedTime,
    modifiedTime: custom?.modifiedTime,
    author: custom?.author,
    price: custom?.price,
    currency: custom?.currency,
    availability: custom?.availability,
    jsonLd,
  };
}

/**
 * Dynamic Product SEO generator (prefers exact ref-site productSeoMap match)
 */
export function getProductSeo(product: {
  id?: string | number;
  name: string;
  description?: string;
  shortDescription?: string;
  image?: string;
  price?: string | number;
  regularPrice?: string | number;
  category?: string;
  inStock?: boolean;
}): Partial<SeoMeta> {
  const slugKey = product.id ? String(product.id).replace(/^\/+|\/+$/g, '') : '';
  const refSeo = slugKey ? productSeoMap[slugKey] : undefined;

  const cleanDesc = (product.shortDescription || product.description || '')
    .replace(/<[^>]*>/g, '')
    .trim()
    .slice(0, 160);

  const priceNum =
    typeof product.price === 'string' ? parseFloat(product.price.replace(/[^0-9.]/g, '')) : product.price;

  const title = refSeo?.title || `${product.name} | Kshithija Enterprises`;
  const description =
    refSeo?.description ||
    cleanDesc ||
    `Buy authentic ${product.name} formulated with pure botanical extracts from Kshithija Enterprises Mangaluru.`;

  return {
    title,
    exactTitle: Boolean(refSeo?.title),
    description,
    ogTitle: refSeo?.ogTitle,
    ogDescription: refSeo?.ogDescription,
    canonical: `${siteConfig.siteUrl}/product/${product.id}`,
    image: product.image || siteConfig.defaultImage,
    imageAlt: product.name,
    type: 'product',
    price: priceNum,
    currency: 'INR',
    availability: product.inStock === false ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
    keywords: [
      product.name,
      product.category || 'Natural Product',
      'Kshithija Enterprises',
      'Mangaluru botanical care',
    ],
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      image: product.image || siteConfig.defaultImage,
      description,
      brand: {
        '@type': 'Brand',
        name: siteConfig.siteName,
      },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'INR',
        price: priceNum || '0',
        availability: product.inStock === false ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
        url: `${siteConfig.siteUrl}/product/${product.id}`,
        seller: {
          '@type': 'Organization',
          name: siteConfig.siteName,
        },
      },
    },
  };
}

/**
 * Dynamic Blog Article SEO generator (prefers exact ref-site blogSeoMap match)
 */
export function getBlogSeo(article: {
  slug?: string;
  title: string;
  excerpt?: string;
  content?: string;
  image?: string;
  date?: string;
  author?: string;
}): Partial<SeoMeta> {
  const slugKey = article.slug ? article.slug.replace(/^\/+|\/+$/g, '') : '';
  const refSeo = slugKey ? blogSeoMap[slugKey] : undefined;

  const cleanExcerpt = (article.excerpt || article.content || '')
    .replace(/<[^>]*>/g, '')
    .trim()
    .slice(0, 160);

  const title = refSeo?.title || `${article.title} | Kshithija Botanical Journal`;
  const description =
    refSeo?.description || cleanExcerpt || `Read ${article.title} on Kshithija Enterprises Botanical Journal.`;

  return {
    title,
    exactTitle: Boolean(refSeo?.title),
    description,
    canonical: article.slug ? `${siteConfig.siteUrl}/blog/${article.slug}` : `${siteConfig.siteUrl}/blog`,
    image: article.image || siteConfig.defaultImage,
    imageAlt: article.title,
    type: 'article',
    author: article.author || 'Kshithija Research Team',
    publishedTime: article.date,
    keywords: [article.title, 'Botanical Skincare', 'Natural Care Advice', 'Kshithija Journal'],
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: article.title,
      image: article.image || siteConfig.defaultImage,
      description,
      author: {
        '@type': 'Person',
        name: article.author || 'Kshithija Research Team',
      },
      publisher: {
        '@type': 'Organization',
        name: siteConfig.siteName,
        logo: {
          '@type': 'ImageObject',
          url: siteConfig.organization.logo,
        },
      },
      datePublished: article.date,
    },
  };
}
