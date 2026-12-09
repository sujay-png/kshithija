// src/lib/media.ts
// Resolves WordPress upload URLs safely when kshithija.in points to Vercel instead of WordPress.

const RAW_WP_BASE = (process.env.NEXT_PUBLIC_WP_BASE_URL || 'https://dashboard.kshithija.in').replace(/\/+$/, '');

function getHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '').toLowerCase();
  } catch {
    return '';
  }
}

const WP_HOST = getHostname(RAW_WP_BASE);
export const HAS_SEPARATE_WP_ORIGIN = Boolean(WP_HOST && WP_HOST !== 'kshithija.in');

export const LOCAL_PRODUCT_IMAGES: Record<string, string> = {
  'vishaka-aloe-vera-multipurpose-skin-cream-80g': '/beauty-aloe-jar.png',
  'grow-hair-30-g': '/products/grow-hair-cream.png',
  'best-anti-dandruff-hair-cream': '/products/grow-hair-cream.png',
  'chaithanya-2000-plus': '/products/chaithanya-2000.png',
  'chaithanya-2000-plus-without-sugar': '/products/wellness-products.png',
  'kshithija-pure-honey': '/products/raw-honey.png',
  vasel: '/philosophy-turmeric.jpg',
};

const BLOG_LOCAL_IMAGES = [
  '/beauty-aloe-jar.png',
  '/products/grow-hair-cream.png',
  '/products/chaithanya-2000.png',
  '/products/raw-honey.png',
  '/philosophy-turmeric.jpg',
  '/philosophy-science.jpg',
  '/hero-aloe-hd.png',
  '/beauty-hero-aloe-hd.png',
];

export function getLocalProductImage(slug: string): string {
  if (LOCAL_PRODUCT_IMAGES[slug]) return LOCAL_PRODUCT_IMAGES[slug];
  const s = slug.toLowerCase();
  if (s.includes('hair') || s.includes('dandruff')) return '/products/grow-hair-cream.png';
  if (s.includes('honey')) return '/products/raw-honey.png';
  if (s.includes('chaithanya') && s.includes('without-sugar')) return '/products/wellness-products.png';
  if (s.includes('chaithanya')) return '/products/chaithanya-2000.png';
  if (s.includes('vasel')) return '/philosophy-turmeric.jpg';
  return '/beauty-aloe-jar.png';
}

export function getLocalBlogImage(seed: string): string {
  const s = (seed || '').toLowerCase();
  if (s.includes('hair') || s.includes('scalp') || s.includes('dandruff')) return '/products/grow-hair-cream.png';
  if (s.includes('honey')) return '/products/raw-honey.png';
  if (s.includes('energy') || s.includes('supplement') || s.includes('weight') || s.includes('wellness')) {
    return '/products/chaithanya-2000.png';
  }
  if (s.includes('aloe') || s.includes('moistur') || s.includes('cream') || s.includes('dry-skin')) {
    return '/beauty-aloe-jar.png';
  }
  let hash = 0;
  for (let i = 0; i < s.length; i++) hash = (hash * 31 + s.charCodeAt(i)) >>> 0;
  return BLOG_LOCAL_IMAGES[hash % BLOG_LOCAL_IMAGES.length];
}

export function isLegacyWpUploadUrl(url?: string): boolean {
  if (!url) return false;
  return /^https?:\/\/(?:www\.)?kshithija\.in\/wp-content\//i.test(url);
}

/**
 * Resolves a WordPress media URL:
 * - If NEXT_PUBLIC_WP_BASE_URL points to a separate WordPress host (e.g. wp.kshithija.in),
 *   rewrites kshithija.in/wp-content/... to that WordPress host.
 * - Otherwise (when kshithija.in itself points to Vercel), returns the verified local asset fallback
 *   so images never 404.
 */
export function resolveWpImageUrl(url: string | undefined, localFallback: string): string {
  if (!url || !url.trim()) return localFallback;
  const trimmed = url.trim();

  if (isLegacyWpUploadUrl(trimmed)) {
    if (HAS_SEPARATE_WP_ORIGIN) {
      return trimmed.replace(/^https?:\/\/(?:www\.)?kshithija\.in/i, RAW_WP_BASE);
    }
    return localFallback;
  }

  if (trimmed.startsWith('/wp-content/')) {
    return HAS_SEPARATE_WP_ORIGIN ? `${RAW_WP_BASE}${trimmed}` : localFallback;
  }

  return trimmed;
}
